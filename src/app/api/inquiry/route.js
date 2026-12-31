import { createHash } from 'node:crypto';
import { setTimeout as delay } from 'node:timers/promises';

const INBOX = 'info@zefit.co.kr';
const SEND_URL = 'https://api.resend.com/emails';
const MAX_BYTES = 32 * 1024;
const LIMIT = 2048;
const FIELDS = new Set(['name','email','company','title','content','lang','privacy','terms','website','requestId']);
const badLine = /[\p{Cc}\p{Zl}\p{Zp}\u202a-\u202e\u2066-\u2069]/u;
const uuid4 = /^[a-f\d]{8}-[a-f\d]{4}-4[a-f\d]{3}-[89ab][a-f\d]{3}-[a-f\d]{12}$/i;
const digest = input => createHash('sha256').update(input).digest('hex');

function response(status, error) {
  const result = status === 200 ? { ok: true }
    : status === 202 ? { ok: true, notification: 'pending' }
    : { ok: false, error };
  const headers = { 'Cache-Control':'no-store', 'X-Content-Type-Options':'nosniff' };
  if (status === 405) headers.Allow = 'POST';
  if (status === 429) headers['Retry-After'] = '60';
  return Response.json(result, { status, headers });
}

function validAddress(s) {
  return s.length <= 254 && !s.startsWith('.') && !s.includes('..') && !s.includes('.@')
    && /^[a-z0-9.!#$%&'*+/=?^_`{|}~-]{1,64}@[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)+$/i.test(s);
}

function settings(env) {
  const url = env.SUPABASE_URL || env.NEXT_PUBLIC_SUPABASE_URL || '';
  const key = env.SUPABASE_PUBLISHABLE_KEY || env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';
  const token = env.RESEND_API_KEY || '';
  const from = env.INQUIRY_FROM || '';
  // Only server-side settings determine the endpoints and the sender.
  if (!/^https:\/\/[a-z\d-]+\.supabase\.co\/?$/i.test(url) || badLine.test(url)
    || !key || /\s/.test(key)) return null;
  // Existing sites may still use database-triggered notifications. Never lose a submission.
  const storage = { db: new URL('/rest/v1/inquirys',url).href, key };
  if (!token || !from || /\s/.test(token) || badLine.test(from)) return storage;
  const email = from.match(/^(?:[a-z0-9 ._-]{1,64})<([^<>]+)>$/i)?.[1] || from;
  if (!validAddress(email) || !/@(?:[a-z\d-]+\.)*zefit\.co\.kr$/i.test(email)) return storage;
  return { ...storage, token, from };
}

async function readInput(request) {
  const stream = request.body?.getReader();
  if (!stream) return null;
  const chunks = [];
  let total = 0;
  try {
    for (;;) {
      const { done, value } = await stream.read();
      if (done) break;
      total += value.byteLength;
      if (total > MAX_BYTES) {
        await stream.cancel();
        return null;
      }
      chunks.push(value);
    }
    return JSON.parse(new TextDecoder('utf-8', { fatal:true }).decode(Buffer.concat(chunks)));
  } catch {
    return null;
  } finally {
    stream.releaseLock();
  }
}

function parse(data) {
  if (!data || typeof data !== 'object' || Array.isArray(data)
    || Object.keys(data).some(k => !FIELDS.has(k))
    || data.website !== '' || data.privacy !== true || data.terms !== true
    || !['ko','en'].includes(data.lang) || typeof data.requestId !== 'string'
    || !uuid4.test(data.requestId)) return null;

  const row = {};
  for (const [field,max] of Object.entries({name:50,email:254,company:80,title:160,content:4000})) {
    const value = data[field];
    if (typeof value !== 'string' || !value.trim() || value.length > max) return null;
    if (badLine.test(field === 'content' ? value.replace(/[\r\n\t]/g,'') : value)) return null;
    row[field] = value.trim().replace(/\r\n?/g,'\n');
  }
  if (!validAddress(row.email)) return null;
  return { row, lang:data.lang, id:data.requestId.toLowerCase() };
}

async function storeRow(cfg, row, send) {
  const headers = { apikey:cfg.key, 'Content-Type':'application/json', Prefer:'return=minimal' };
  // The original site used a legacy anon JWT. New publishable keys are not JWTs.
  if (cfg.key.startsWith('eyJ') && cfg.key.split('.').length === 3) {
    headers.Authorization = 'Bearer ' + cfg.key;
  }
  try {
    const result = await send(cfg.db, {
      method:'POST', headers, body:JSON.stringify([row]),
      redirect:'error', signal:AbortSignal.timeout(5000)
    });
    return result.ok;
  } catch {
    return false;
  }
}

async function notify(cfg, { row, lang, id }, send, sleep) {
  const text = [
    '제핏 홈페이지 문의 (' + lang.toUpperCase() + ')',
    '담당자명  ' + row.name, '소속  ' + row.company, '이메일  ' + row.email,
    '제목  ' + row.title, '', row.content
  ].join('\n');
  const body = JSON.stringify({
    from:cfg.from, to:[INBOX], reply_to:row.email,
    subject:'[제핏 홈페이지 문의] ' + row.title, text
  });
  const headers = {
    Authorization:'Bearer ' + cfg.token, 'Content-Type':'application/json',
    'Idempotency-Key':'zefit-inquiry/' + id
  };
  for (let attempt=0; attempt<3; attempt++) {
    let waitMs = 400 * (2 ** attempt);
    try {
      const result = await send(SEND_URL, {
        method:'POST', headers, body, redirect:'error', signal:AbortSignal.timeout(4000)
      });
      if (result.ok) {
        const payload = await result.json();
        if (typeof payload?.id === 'string' && payload.id.trim()) return true;
      } else if (result.status !== 408 && result.status !== 429 && result.status < 500) {
        return false;
      } else {
        const seconds = Number(result.headers.get('retry-after'));
        if (seconds > 3) return false;
        if (seconds > 0) waitMs = Math.max(waitMs, seconds * 1000);
      }
    } catch {
      // A response can be lost after acceptance. Keep the same idempotency key.
    }
    if (attempt < 2) await sleep(waitMs);
  }
  return false;
}

function prune(cache, now) {
  for (const [key, value] of cache) {
    if (value.until <= now) cache.delete(key);
  }
}

// Per-instance caches limit accidental duplicates and bursts. No personal data is logged.
// For multiple instances, add a Vercel Firewall limit on POST /api/inquiry.
function createInquiryHandler({
  env=process.env, send=globalThis.fetch, sleep=delay, warn=console.warn, now=Date.now
}={}) {
  const submissions = new Map();
  const visitors = new Map();

  async function submit(cfg, input) {
    if (!await storeRow(cfg, input.row, send)) {
      warn('inquiry_store_failed');
      return 502;
    }
    if (!cfg.token) {
      warn('inquiry_mail_unconfigured');
      return 202;
    }
    if (await notify(cfg, input, send, sleep)) return 200;
    // The admin inbox is still authoritative. Do not ask the visitor to submit again.
    warn('inquiry_notification_pending');
    return 202;
  }

  return async function handle(request) {
    if (request.method !== 'POST') return response(405,'method_not_allowed');
    const origin = request.headers.get('origin');
    const source = request.headers.get('sec-fetch-site');
    if (origin !== new URL(request.url).origin || (source && source !== 'same-origin')) {
      return response(403,'invalid_origin');
    }
    if (!/^application\/json(?:\s*;|$)/i.test(request.headers.get('content-type') || '')) {
      return response(415,'invalid_content_type');
    }
    if (Number(request.headers.get('content-length')) > MAX_BYTES) return response(413,'too_large');
    const cfg = settings(env);
    if (!cfg) {
      warn('inquiry_config_missing');
      return response(503,'unavailable');
    }

    const time = now();
    prune(visitors,time);
    prune(submissions,time);
    const ip = request.headers.get('x-vercel-forwarded-for') || request.headers.get('x-real-ip') || 'unknown';
    const visitor = digest(ip.split(',')[0].trim());
    const burst = visitors.get(visitor) || { count:0, until:time+60_000 };
    if ((!visitors.has(visitor) && visitors.size >= LIMIT) || ++burst.count > 8) {
      return response(429,'too_many_requests');
    }
    visitors.set(visitor,burst);
    const input = parse(await readInput(request));
    if (!input) return response(400,'invalid_submission');

    const fingerprint = digest(JSON.stringify([input.lang,input.row]));
    let attempt = submissions.get(input.id);
    if (attempt && attempt.fingerprint !== fingerprint) return response(409,'request_id_reused');
    if (!attempt) {
      if (submissions.size >= LIMIT) submissions.delete(submissions.keys().next().value);
      attempt = { fingerprint, until:time+86_400_000, task:submit(cfg,input) };
      submissions.set(input.id,attempt);
    }
    const status = await attempt.task;
    if (status === 502 && submissions.get(input.id) === attempt) submissions.delete(input.id);
    return response(status,'store_failed');
  };
}

export const runtime = 'nodejs';
export const maxDuration = 30;
const handle = createInquiryHandler();
export async function POST(request) { return handle(request); }

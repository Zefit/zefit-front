/* ZEFIT · Whole-organism view. Original animated anatomical schematic.
 * Coordinates are illustrative. Moving traces describe alternative examples, not measurements.
 * References for anatomy: Isogai et al. 2001, Wallace et al. 2003 (ZFIN).
 */
(()=>{
'use strict';
if(customElements.get('zf-larva'))return;
const TAU=Math.PI*2,{sin,cos,pow,abs,min,max,exp}=Math;
const sat=x=>max(0,min(1,x)),mix=(a,b,f)=>a+(b-a)*f;
const assays=[[["발작 빈도·지속 시간 감소","자극에 대한 반응 회복","비정상적인 유영 행동","신경세포 손상"],["Fewer or shorter seizures","Restored stimulus responses","Abnormal swimming patterns","Neuronal injury"]],[["불규칙한 심장 박동 개선","심실 수축 기능 회복","서맥 또는 빈맥","심장 주변 부종"],["More regular heart rhythm","Improved ventricular contraction","Slow or rapid heartbeat","Pericardial edema"]],[["간 내 지방 축적 감소","간세포 손상 완화","간 크기·형태 이상","간세포 사멸 증가"],["Reduced liver fat","Reduced liver cell injury","Abnormal liver size or shape","Increased liver cell death"]],[["사구체 여과 기능 회복","신세뇨관 손상 완화","여과 기능 저하","신세뇨관 형태 이상"],["Restored glomerular filtration","Reduced renal tubule injury","Impaired filtration","Abnormal tubule structure"]],[["과도한 혈관 신생 억제","혈류 회복","혈관 발달 이상","혈관 누출·출혈"],["Reduced excess vessel growth","Restored blood flow","Abnormal vessel development","Vascular leakage or bleeding"]],[["근섬유 구조 보존","근육 수축력 회복","근섬유 손상","근육 수축력 저하"],["Preserved muscle fibers","Restored muscle strength","Muscle fiber damage","Weaker muscle contractions"]],[["장 염증 완화","장 장벽 기능 회복","장 상피세포 손상","장 운동 이상"],["Reduced gut inflammation","Restored barrier function","Intestinal epithelial injury","Abnormal gut motility"]]];
const organs=[
 ['뇌','Brain',193,114,137,24,'#d2aeff','신경 반응과 행동','Neural activity and behavior','자극에 대한 반응과 유영 패턴을 함께 살펴봅니다. 움직임에는 신경계와 근육이 모두 관여합니다.','Responses to stimuli and swimming patterns reflect the combined activity of the nervous system and muscles.'],
 ['심장','Heart',217,223,144,310,'#ff8795','박동과 혈액 순환','Heartbeat and circulation','심장 박동이 느려지면 혈류와 움직임도 달라질 수 있어 세 가지 변화를 함께 비교합니다.','A slower heartbeat can affect circulation and movement. We compare all three responses.'],
 ['간','Liver',317,225,337,310,'#ffb470','약물 대사와 간 손상','Drug metabolism and liver injury','간은 약물을 대사합니다. 약물을 처리한 뒤 간의 크기와 형태가 달라지는지 관찰합니다.','The liver processes many drugs. Changes in its size and shape can signal liver injury.'],
 ['신장','Kidney',345,170,406,24,'#6af5d2','여과와 수분 조절','Filtration and fluid balance','신장은 혈액을 여과하고 체액의 균형을 조절합니다. 여과 기능의 변화와 부종을 함께 살펴봅니다.','The kidney filters blood and regulates fluid balance. We look for changes in filtration and signs of swelling.'],
 ['혈관','Blood vessels',605,182,801,310,'#84d2ff','약물 분포와 혈류','Drug distribution and blood flow','흡수된 약물은 혈류를 따라 여러 조직에 도달할 수 있습니다. 혈류가 달라지면 장기별 노출도 달라질 수 있습니다.','Circulation carries absorbed compounds to different tissues. Changes in blood flow can alter organ exposure.'],
 ['근육','Muscle',698,146,792,24,'#9cecff','신경 신호와 움직임','Nerve signals and movement','근육은 신경 신호에 따라 수축합니다. 꼬리 움직임과 유영 거리를 비교해 개체의 운동 반응을 살펴봅니다.','Muscles contract in response to nerve signals. Tail motion and distance swum help characterize the behavioral response.'],
 ['장','Intestine',414,226,546,310,'#ffaed7','소화·흡수와 장 운동','Digestion, absorption and gut motility','장은 먹이를 소화하고 영양분을 흡수합니다. 약물 처리 전후에 장의 수축과 내용물의 이동이 어떻게 달라지는지 관찰할 수 있습니다.','The intestine digests food and absorbs nutrients. We can compare intestinal contractions and the movement of gut contents before and after drug exposure.']
];
const stages=[
 ['약물 분포','Distribution','약물이 여러 장기로 이동합니다','One compound reaches multiple organs','노란 점은 혈류를 따라 이동하는 약물입니다. 과도하게 움직이는 치어를 예로 들어 두 가지 반응을 비교해 보세요.','Yellow dots represent a compound moving through the blood. Compare two possible responses in a larva with excessive movement.','과활동','High','기준 수준','Baseline'],
 ['약효 예시','Efficacy','과도한 움직임이 줄어듭니다','Excess movement eases','심장 박동과 혈류가 유지되면서 과도한 움직임이 정상 대조군 수준에 가까워지면 약효의 단서가 됩니다.','Movement closer to that of healthy controls, with heartbeat and blood flow maintained, suggests a possible therapeutic effect.','정상 수준에 근접','Near normal','유지','Stable'],
 ['독성 신호','Toxicity','심장 박동까지 느려진다면요?','What if the heart also slows?','움직임은 비슷하게 줄었지만 심장 박동과 혈류도 느려졌습니다. 이 경우 독성의 영향인지 추가로 확인합니다.','Movement falls by a similar amount, but heartbeat and blood flow also slow. This pattern warrants further checks for toxicity.','비슷하게 감소','Reduced','느려짐','Slower']
];
// Small silhouettes use the same colors as their matching anatomical markers.
const organIcons={
 Brain:'<path d="M14.9 5.8C14.7 1.3 8.4 1.8 7.5 6.3Q2.7 7.5 3.4 13C.4 15.3 1.2 20.4 4.4 21.7Q3.8 26 8.6 26.5C10 31 15 30.5 15 26.1Z"/><path d="M14.9 5.8C14.7 1.3 8.4 1.8 7.5 6.3Q2.7 7.5 3.4 13C.4 15.3 1.2 20.4 4.4 21.7Q3.8 26 8.6 26.5C10 31 15 30.5 15 26.1Z" transform="translate(32 0) scale(-1 1)"/><path class="detail" d="M7 6Q6.6 11 11.1 11 M3.8 13Q10 14.1 8.5 18.5 M14.8 16.2Q10 17.2 12 22 M8.4 26.8Q7.2 22.8 4.4 22 M25 6Q25.4 11 21 11 M28.2 13Q22 14.1 23.5 18.5 M17.2 16.2Q22 17.2 20 22 M23.6 26.8Q24.8 22.8 27.6 22"/>',
 Heart:'<path d="M9 12C1 10 1 21 9 24L21 29Q27 30 27 23C27 17 23 12 19 11C18 8 23 7 28 8L28 4Q20 2 16 8L15 5L11 6L12 10Z"/><path d="M5 14L4 5L8 4L10 14Z M10 10C9 3 20 1 22 7L19 10Q16 6 14 12Z"/><path class="detail" d="M7 14Q15 19 23 14 M17 17Q15 21 20 26 M17 21L22 20 M13 16Q12 11 17 8"/><path fill="none" stroke="currentColor" stroke-width="2" d="M12 6L11 2M15 5L15 1.7M18 5L19 2"/>',
 Liver:'<path d="M2 17C2 9 6 5 14 5Q20 5 29 8Q32 9 29 12L22 17Q20 19 15 19Q12 19 10 22L6 26C2 29 2 22 2 17Z"/><path class="detail" d="M18 5Q15 7 16 12Q17 17 13 19 M7 18Q12 14 16 15 M16 12L22 10"/><path d="M13.5 21Q10 24 12 26C15 28 16 23 15 21Z"/>',
 Kidney:'<path d="M12 5C5 1 1 9 1.5 17C1.8 24 8 28 11 23C13 20 9 19 10 16C10.5 13 17 10 12 5ZM20 5C27 1 31 9 30.5 17C30.2 24 24 28 21 23C19 20 23 19 22 16C21.5 13 15 10 20 5Z"/><path fill="none" stroke="currentColor" stroke-width="2" d="M9 16Q16 15 14 29 M23 16Q16 15 18 29"/><path class="detail" d="M12 11Q6 14 9 20M20 11Q26 14 23 20"/>',
 'Blood vessels':'<path fill="none" stroke="currentColor" stroke-width="5.5" d="M6 28C6 19 15 17 15 11V4 M10 20Q19 14 27 17"/><path fill="none" stroke="currentColor" stroke-width="3.5" d="M14 11Q22 11 25 4M21 16Q24 20 26 25M8 22Q8 15 3 11"/><path class="detail" d="M6 29C6 19 15 17 15 11V3 M11 19Q19 14 28 17" style="stroke-width:1.2"/>',
 Muscle:'<path d="M2 25L6 21C7 10 14 8 21 6L25 2L30 7L26 11C24 22 17 24 11 26L7 30Z"/><path class="detail" d="M6 20L12 26 M20 6L26 12 M9 21Q10 15 21 9 M11 23Q21 18 23 11"/>',
 Intestine:'<path fill="none" stroke="currentColor" stroke-width="4.5" d="M6 25Q4 25 4 21V9Q4 5 8 5H24Q28 5 28 9V22Q28 26 24 26H18Q15 26 15 30"/><path fill="none" stroke="currentColor" stroke-width="3.2" d="M10 10H20C23.6 10 23.6 15.5 20 15.5H12C8 15.5 8 21 12 21H22"/><path class="detail" d="M7 2V5 M15 2V5 M23 2V5 M1 11H4 M1 18H4 M31 11H28 M31 18H28 M22 29V26"/>'
};
function organIcon(name){
 return '<svg class="organ-icon" viewBox="0 0 32 32" fill="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">'+organIcons[name]+'</svg>'
}
const styles=`
:host{display:block;width:100%;min-width:0;margin:4px auto 30px;font-family:inherit;color:#122c48;line-height:1.5;letter-spacing:-.02em;word-break:keep-all;overflow-wrap:break-word;container-type:inline-size;text-align:left}
*,*:before,*:after{box-sizing:border-box}
h3,h4,p{margin:0;font-weight:inherit}button{appearance:none;cursor:pointer;color:inherit;line-height:1.25;font-family:inherit;font-size:inherit;padding:0;border:0;background:none;letter-spacing:inherit;touch-action:manipulation}button:focus-visible{outline:3px solid #55d9fc;outline-offset:3px}
.frame{background:#061d38;border-radius:19px;color:white;overflow:hidden;box-shadow:0 10px 32px #082e5410}
.scene{position:relative;isolation:isolate;background:radial-gradient(ellipse at 29% 53%,#0d4e71 0%,#083458 34%,#072444 64%,#071d39 100%)}
.scene:before{content:"";position:absolute;inset:0;z-index:-1;opacity:.35;pointer-events:none;background-image:linear-gradient(#71ceff16 1px,transparent 1px),linear-gradient(90deg,#71ceff16 1px,transparent 1px);background-size:46px 46px;mask-image:linear-gradient(transparent 8%,#000 52%,transparent 100%)}
.top{padding:26px 3.8% 0;display:flex;gap:16px;align-items:center;justify-content:space-between}
h3{font-size:clamp(20px,2.35cqw,28px);font-weight:700;letter-spacing:-.035em;line-height:1.35;text-wrap:balance}
.meta{display:flex;gap:22px;align-items:center;flex-shrink:0;font-size:14px;font-weight:500;color:#e0f3ff}
.key,.dynamic{display:inline-flex;align-items:center;gap:9px}
.key i{display:inline-block;height:8px;width:8px;border-radius:50%;background:#ffed78;box-shadow:0 0 9px #ffe75eaa}
.run{width:40px;height:40px;display:grid;place-items:center;border-radius:50%;border:1px solid #a7d7ef75;background:#05193230;color:white}
.run:hover,.run:focus-visible{background:#20557a}
.run svg{width:17px;height:17px;fill:currentColor}
.tank{position:relative;aspect-ratio:1120/350;margin:5px 2% 4px}
canvas{display:block;width:100%;height:100%}
.tank canvas{position:absolute;inset:0}
.tag{position:absolute;transform:translate(-50%,-50%);display:flex;align-items:center;justify-content:center;gap:7px;padding:0 12px;min-width:52px;min-height:40px;font-size:clamp(15px,1.55cqw,18px);font-weight:650;border-radius:24px;border:1px solid transparent;text-shadow:0 1px 4px #071d3988;white-space:nowrap}
.organ-icon{display:block;flex:none;width:clamp(23px,2.58cqw,30px);height:auto;aspect-ratio:1;color:var(--cl);pointer-events:none;filter:drop-shadow(0 1px 2px #0005)}.organ-icon .detail{stroke:#112e4b;stroke-width:1.95;fill:none}.tag[aria-pressed=true] .organ-icon{filter:drop-shadow(0 0 4px color-mix(in srgb,var(--cl) 45%,transparent))}
.tag:hover,.tag[aria-pressed=true]{border-color:var(--cl);background:#092a49}

.tag[aria-pressed=true]{color:#fff;background:#12334f;border-color:var(--cl);box-shadow:inset 0 0 0 1px var(--cl),0 0 14px color-mix(in srgb,var(--cl) 40%,transparent)}
.read:has(.assays:not([hidden])){grid-template-columns: minmax(0,40fr) minmax(0,60fr);gap:3%}
.read:has(.assays:not([hidden])) p{font-size:clamp(14px,1.39cqw,16px);line-height:1.55}
.assays{display:grid;grid-template-columns:1fr 1fr;align-self:stretch;gap:4%;align-items:center}
.assays section{padding-left:9%;border-left:1px solid #bdd6e6;--tone:#006d63}
.assays section+section{--tone:#af354c}
.assays h5{display:flex;align-items:center;gap:8px;color:var(--tone);font-size:clamp(16px,1.6cqw,19px);font-weight:750;margin:0 0 7px;line-height:1.4}
.assays h5:before{content:"";height:.84em;width:4px;border-radius:3px;background:currentColor}
.assays ul{list-style:disc;margin:0;padding-left:1.12em;font-size:clamp(14px,1.38cqw,16px);line-height:1.48;color:#163858}
.assays li::marker{color:var(--tone);font-size:.83em}
.assays li+li{margin-top:5px}
@container(max-width:835px){
.read:has(.assays:not([hidden])){grid-template-columns:1fr;gap:13px}
.assays{border-top:1px solid #c9dfed;padding-top:13px;align-items:start}
.assays section{padding-left:0;border:0}
}
@container(max-width:570px){
.read:has(.assays:not([hidden])) p{display:none}
.read:has(.assays:not([hidden])) .back{margin-top:4px}
.assays h5{font-size:15px}.assays ul{font-size:13px;padding-left:1em;word-break:keep-all;overflow-wrap:anywhere}
}
@container(max-width:325px){.assays{grid-template-columns:1fr;gap:11px}}

.phases{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;padding:2px 3.8% 0}
.phase{position:relative;display:flex;justify-content:center;align-items:center;gap:10px;color:#b4cee4;padding:16px 0 19px;font-size:clamp(15px,1.67cqw,19px);font-weight:650;border-top:2px solid #a6d4ff32}
.phase:before{display:block;content:"";position:absolute;top:-2px;left:0;width:100%;height:3px;transform-origin:left;transform:scaleX(var(--progress,0));background:var(--accent);border-radius:2px}
.phase em{font-style:normal;font-size:.78em;font-weight:600;letter-spacing:.04em;opacity:.82;font-variant-numeric:tabular-nums}
.phase[aria-pressed=true],.phase:hover{color:var(--accent)}
.phase[aria-pressed=true]{border-color:color-mix(in srgb,var(--accent) 48%,transparent)}
.read{display:grid;grid-template-columns:minmax(0,1fr) minmax(265px,34%);gap:4%;align-items:center;min-height:157px;background:#f0f7fc;border:1px solid #d6e8f3;border-top:0;border-radius:0 0 19px 19px;padding:22px 3.8%;color:#123452}
.read h4{font-size:clamp(19px,2.08cqw,24px);line-height:1.4;letter-spacing:-.03em;color:#104883;font-weight:750;margin-bottom:6px}
.read p{color:#34506a;font-size:clamp(15px,1.56cqw,18px);line-height:1.65}
.meters{border-left:1px solid #c1dce9;padding-left:8%;display:grid;gap:12px}
.readout{display:flex;gap:8px;align-items:center;justify-content:space-between;white-space:nowrap;font-size:clamp(13px,1.37cqw,16px);font-weight:600}
.readout strong{font-weight:700;min-width:3em}
.readout span{text-align:right;color:#185888;font-size:.93em}
.readout svg{flex:1;min-width:32px;max-width:141px;height:34px;overflow:visible}
.readout path{fill:none;stroke-width:2.1;stroke-linecap:round;stroke-linejoin:round;vector-effect:non-scaling-stroke}
.note{padding-right:38px;display:flex;justify-content:space-between;align-items:baseline;gap:8px 18px;flex-wrap:wrap;font-size:14px;margin:13px 0 0;color:#566a7e}
.hint{color:#1d5ba2;font-weight:600}
.back{color:#145e93;margin:9px 0 0;font-size:14px;font-weight:700;text-decoration:underline;text-underline-offset:4px}
[hidden]{display:none!important}
@container (max-width:835px){
.top{padding:22px 4% 0}.read{grid-template-columns:1fr;gap:12px;padding:20px 4%}.meters{border:0;border-top:1px solid #cadfe9;grid-template-columns:1fr 1fr;padding:13px 0 0;gap:7%}.readout{font-size:14px}.meta{gap:13px}.tag{padding:0 8px}.tank{aspect-ratio:1120/397;margin:2px 1% 5px}.note{font-size:13px}.read h4{margin-bottom:4px}.phase{gap:6px}
}
@container(max-width:570px){
.frame,.read{border-radius:14px}.read{border-radius:0 0 14px 14px}.top{align-items:flex-start;padding:19px 5% 0;gap:10px}.meta{flex-direction:column-reverse;gap:8px;align-items:flex-end;font-size:12px}.run{width:35px;height:35px}.key{gap:5px}.key i{width:6px;height:6px}h3{font-size:clamp(18px,5.15cqw,22px);max-width:78%;text-wrap:balance}.tank{aspect-ratio:1120/610;margin:0 1% 6px}.tag{font-size:clamp(12px,3.5cqw,15px);min-width:40px;min-height:39px;gap:5px;padding:0 5px}.organ-icon{width:clamp(20px,6.6cqw,26px)}.tank.en{aspect-ratio:auto;height:calc(31cqw + 132px);margin-block:7px 8px}.en .tag{flex-direction:column;gap:2px;min-width:44px;min-height:48px;border-radius:12px;padding:3px 5px}.en .organ-icon{width:clamp(22px,7cqw,26px)}.phases{padding-inline:4%;gap:6px}.phase{font-size:clamp(12px,3.65cqw,15px);padding:13px 0 14px;gap:4px}.phase em{font-size:.75em}.read{padding:17px 5% 15px;gap:13px}.meters{grid-template-columns:1fr;gap:1px}.readout svg{max-width:none;height:29px}.readout span{min-width:6.75em;font-size:13px}.note{font-size:12px;gap:4px;padding-right:40px}
}
@container(max-width:335px){.phase em{display:none}.tag{font-size:12px;gap:3px;padding:0 2px}.en .tag{padding:3px 2px}.meta{gap:7px}.readout span{min-width:6.3em}.top{gap:2px}}
`;
class LarvaView extends HTMLElement{
 connectedCallback(){
  if(this.stopView)return;
  const root=this.shadowRoot||this.attachShadow({mode:'open'}),en=this.lang==='en',pick=(a,b)=>en?b:a,k=en?1:0;
  const title=pick('한 개체에서 약효와 독성 신호를 함께 봅니다','Drug effects and toxicity in one living larva');
  const colors=['#71e2ff','#7ef6ce','#ffac9d'];
  root.innerHTML=`<style>${styles}</style><section class="frame" aria-label="${title}"><div class="scene">
  <div class="top"><h3>${title}</h3><div class="meta"><span class="key"><i></i>${pick('약물','Drug')}</span><button class="run" type="button"></button></div></div>
  <div class="tank${en?" en":""}"><canvas role="img" aria-label="${pick('투명한 제브라피쉬 치어의 뇌, 심장, 간, 장, 신장과 근육이 혈관으로 연결된 모습. 노란 점은 약물의 이동을 나타냅니다.','A transparent zebrafish larva with a beating heart and blood vessels linking its brain, liver, intestine, kidney and muscles. Yellow dots illustrate drug distribution.')}"></canvas>
  ${organs.map(([ko,eng,x,y,tx,ty,color])=>`<button class="tag" type="button" aria-controls="assay-info" aria-pressed="false" style="--cl:${color}">${organIcon(eng)}${pick(ko,eng)}</button>`).join('')}</div>
  <div class="phases" role="group" aria-label="${pick('약물 반응 예시 선택','Select an example')}">${stages.map((p,i)=>`<button class="phase" type="button" aria-pressed="false" style="--accent:${colors[i]}"><em>0${i+1}</em>${p[k]}</button>`).join('')}</div></div>
  <div class="read" id="assay-info"><div><h4></h4><p></p><button class="back" type="button" hidden>${pick('전체 반응 보기','View whole-body response')}</button></div>
  <div class="meters">${[pick('유영','Swim'),pick('심박','Heart')].map((label,i)=>`<div class="readout"><strong>${label}</strong><svg viewBox="0 0 145 36" preserveAspectRatio="none" aria-hidden="true"><line x1="0" x2="145" y1="18" y2="18" stroke="#b6cddc" stroke-dasharray="2 3"/><path stroke="${i?'#da4867':'#087cc1'}"/></svg><span></span></div>`).join('')}</div><div class="assays" role="status" aria-atomic="true" hidden></div></div></section>
  <div class="note"><span class="hint">${pick('장기 아이콘을 눌러 약효와 독성 평가 예시를 확인하세요.','Select an organ to explore efficacy and toxicity endpoints.')}</span><span>${pick('제브라피쉬 치어의 반응을 설명하는 모식도이며 실제 시험값은 아닙니다.','Illustrative larval responses. Traces are simulated, not measured data.')}</span></div>`;
  const $=s=>root.querySelector(s),all=s=>Array.from(root.querySelectorAll(s)),tags=all('.tag'),phases=all('.phase'),meters=all('.readout span'),waves=all('.readout path');
  const canvas=$('canvas'),tank=$('.tank'),g=canvas.getContext('2d'),run=$('.run'),back=$('.back'),pref=matchMedia('(prefers-reduced-motion: reduce)');
  let playing=!pref.matches,onScreen=false,raf=0,last=0,sec=0,progress=0,stage=0,focus=-1,phase=0,swim=0,rate=2,amplitude=1,flow=0,ratio=1,wide=0,H=350,shift=0,compact=false;
  const tagPos=[],duration=7.5;
  function syncUI(){
   const cur=stages[stage],o=focus>=0?organs[focus]:null;
   $('h4').textContent=o?o[k]+' · '+o[7+k]:cur[2+k];$('p').textContent=o?o[9+k]:cur[4+k];
   
   back.hidden=!o;
   const box=$('.assays');
   $('.meters').hidden=!!o;box.hidden=!o;
   $('.hint').textContent=o?pick('평가 예시입니다. 실제 항목은 질환 모델과 시험 조건에 따라 달라집니다.','Examples vary by disease model and study design.'):pick('장기 아이콘을 눌러 약효와 독성 평가 예시를 확인하세요.','Select an organ to explore efficacy and toxicity endpoints.');
   if(o){
    const items=assays[focus][k];
    box.setAttribute('aria-label',o[k]+pick(' 평가 예시',' endpoint examples'));
    box.innerHTML=[pick('약효 평가','Efficacy'),pick('독성 평가','Toxicity')].map((label,j)=>
     '<section><h5>'+label+'</h5><ul>'+items.slice(j*2,j*2+2).map(item=>'<li>'+item+'</li>').join('')+'</ul></section>').join('');
   }else box.innerHTML='';

   const label=playing?pick('일시정지','Pause animation'):pick('재생','Play animation');
   run.title=label;run.setAttribute('aria-label',label);
   run.innerHTML=`<svg viewBox="0 0 20 20" aria-hidden="true"><path d="${playing?'M4 2H8V18H4ZM12 2H16V18H12Z':'M4 2L18 10L4 18Z'}"/></svg>`;
   tags.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===focus)));
   phases.forEach((b,i)=>{b.setAttribute('aria-pressed',String(i===stage));b.style.setProperty('--progress',i===stage?'1':'0')});
   meters.forEach((s,i)=>{s.textContent=cur[6+k+i*2];s.style.color=stage===2&&i?'#b63049':stage===1&&!i?'#086a63':'#185888'});
  }
  function chooseStage(i){stage=i;progress=0;focus=-1;syncUI();redraw()}
  phases.forEach((b,i)=>b.onclick=()=>chooseStage(i));
  tags.forEach((b,i)=>b.onclick=()=>{focus=focus===i?-1:i;syncUI();redraw();if(focus>=0&&this.getBoundingClientRect){const box=$(".assays");if(box.getBoundingClientRect().bottom>window.innerHeight-14)box.scrollIntoView({block:"nearest",behavior:pref.matches?"instant":"smooth"})}});
  back.onclick=()=>{const at=focus;focus=-1;syncUI();redraw();tags[at]?.focus({preventScroll:true})};
  root.onkeydown=e=>{if(e.key==='Escape'&&focus>=0)back.click()};
  run.onclick=()=>{playing=!playing;syncUI();manage()};
  function resize(){
   const r=tank.getBoundingClientRect();if(r.width<1)return;
   wide=r.width;H=1120*r.height/r.width;shift=(H-350)/2;compact=H>505;
   const dpr=min(2,window.devicePixelRatio||1);canvas.width=Math.round(wide*dpr);canvas.height=Math.round(r.height*dpr);
   ratio=canvas.width/1120;
   for(let i=0;i<tags.length;i++){
    const o=organs[i],x=compact?(en?[160,117,340,505,922,880,594]:[145,138,365,482,934,838,619])[i]:o[4];
    const edge=compact?(en?30:22)*1120/wide:0;
    const y=o[5]<50?(compact?edge:H>365?42:26):H-(compact?edge:H>365?43:37);
    tags[i].style.left=x/11.2+'%';tags[i].style.top=100*y/H+'%';tagPos[i]=[x,y-shift];
   }
   redraw()
  }


  // Fixed lateral profile. Only the internal signals and physiological responses animate.
  const pathCache=new Map();
  function shape(d,fill,stroke,w=1){
   let p=typeof d==='string'?pathCache.get(d):d;
   if(!p){p=new Path2D(d);pathCache.set(d,p)}
   if(fill){g.fillStyle=fill;g.fill(p)}
   if(stroke){g.strokeStyle=stroke;g.lineWidth=w;g.stroke(p)}
   return p
  }
  function oval(x,y,rx,ry,fill,stroke,w=1,angle=0){
   g.beginPath();g.ellipse(x,y,rx,ry,angle,0,TAU);
   if(fill){g.fillStyle=fill;g.fill()}
   if(stroke){g.strokeStyle=stroke;g.lineWidth=w;g.stroke()}
  }
  function grad(x,y,u,v,colors){const p=g.createLinearGradient(x,y,u,v);colors.forEach((c,i)=>p.addColorStop(i/(colors.length-1),c));return p}
  function halo(x,y,r,c,end){const p=g.createRadialGradient(x,y,0,x,y,r);p.addColorStop(0,c);p.addColorStop(1,end||c.slice(0,7)+'00');return p}
  function glow(x,y,r,c){g.fillStyle=halo(x,y,r,c);g.fillRect(x-r,y-r,r*2,r*2)}
  function line(pts,color,w=1,closed=false,fill=null){let p=new Path2D();pts.forEach(([x,y],i)=>i?p.lineTo(x,y):p.moveTo(x,y));if(closed)p.closePath();shape(p,fill,color,w);return p}
  let seed=221;const rand=()=>{seed=seed*16807%2147483647;return seed/2147483647};
  const dust=Array.from({length:92},()=>[rand()*1120,rand(),rand(),rand()*TAU]);
  const specks=Array.from({length:330},()=>[rand(),rand(),rand(),rand()]);
  const pigments=Array.from({length:56},()=>[rand(),rand(),rand()]);
  // Draw tracers on the main canvas so they survive tab suspension and GPU surface recycling.
  function drug(x,y,r=10){
   const core=r*(compact?.59:.36);
   glow(x,y,core*2.85,'#ffe337c9');
   oval(x,y,core,core,'#ffdf24','#775116c9',compact?1.5:.95);
   oval(x-.16*core,y-.16*core,core*.63,core*.63,'#fffbb4')
  }
  // Preserve the natural curve of the body across all three examples.
  function bend(x){const u=sat((x-401)/666);return -11*u+6*sin(u*3.9)}
  const dorsal=x=>112+(x-275)*.046+19*pow(sat((x-605)/401),2);
  const belly=x=>241-42*sat((x-390)/260)-21*sat((x-650)/355);
  const art=x=>177-9*sat((x-405)/600);
  const vein=x=>190-15*sat((x-405)/600);
  function sample(from,to,yfn,n=60){const pts=[];for(let i=0;i<=n;i++){let x=mix(from,to,i/n);pts.push([x,yfn(x)+bend(x)])}return pts}
  function mantle(){
    // The translucent fin fold wraps continuously around the larval tail.
    const foldTop=x=>dorsal(x)-max(0,34*sin(Math.PI*sat((x-385)/660)))-18*sat((x-800)/200);
    const foldBase=x=>belly(x)+max(0,24*sin(Math.PI*sat((x-533)/480)))+17*sat((x-833)/185);
    let p=new Path2D();p.moveTo(387,dorsal(387));for(let [x,y] of sample(387,998,foldTop))p.lineTo(x,y);
    p.bezierCurveTo(1031,123+bend(1031),1067,125+bend(1067),1062,160+bend(1062));
    p.bezierCurveTo(1060,198+bend(1060),1031,206+bend(1031),994,foldBase(994)+bend(994));
    for(let [x,y] of sample(994,535,foldBase))p.lineTo(x,y);
    p.closePath();shape(p,grad(500,102,507,228,['#b8f8ff20','#8ad6fb5e','#e1fbff20']),'#aff2fa96',1.15);
    g.save();g.clip(p);
    for(let i=0;i<82;i++){
     let x=398+i*7.55;
     line([[x,dorsal(x)+bend(x)+3],[x+13,foldTop(x+13)+bend(x+13)]],'#a9eaf434',.8);
     if(x>530)line([[x-8,belly(x-8)+bend(x-8)],[x+12,foldBase(x+12)+bend(x+12)]],'#b6f2fb2b',.9)
    }
    for(let i=0;i<20;i++){
     const z=i/19,edgeX=1013+54*sin(z*Math.PI),edgeY=121+85*z;let ray=new Path2D();
     ray.moveTo(942,159+19*z+bend(942));ray.quadraticCurveTo(1005,144+40*z+bend(1005),edgeX,edgeY+bend(edgeX));shape(ray,null,'#e5fdff6b',.9)
    }
    g.restore();
    let body=new Path2D('M56 196 Q54 177 73 161 C80 138 92 112 120 102 C151 83 193 81 231 92 Q255 99 275 112');
    for(let [x,y] of sample(275,994,dorsal))body.lineTo(x,y);
    body.quadraticCurveTo(1022,171+bend(1022),994,belly(994)+bend(994));
    for(let [x,y] of sample(994,508,belly))body.lineTo(x,y);
    body.bezierCurveTo(460,231,415,247,358,251);body.bezierCurveTo(332,256,310,266,278,262);body.bezierCurveTo(253,261,234,245,202,243);body.bezierCurveTo(174,243,149,233,117,225);
    body.bezierCurveTo(90,221,78,222,64,209);body.quadraticCurveTo(55,205,56,196);body.closePath();
    shape(body,grad(157,83,157,266,['#cbf6ffa8','#64b4d77a','#407da869','#89d3e280','#cafbffba']),'#cafaffdc',2.05);
    g.save();g.clip(body);
    glow(170,146,113,'#99f5fb4d');glow(300,198,110,'#a9f1ee60');
    // Axial myotomes, notochord, spinal cord and pigment rows.
    for(let i=0;i<33;i++){
      let x=262+22.2*i,s=1-sat((x-480)/720)*.62,top=dorsal(x),low=belly(x),ax=art(x)-13;
      const arc=(a,b)=>[a,b+bend(a)];
      let pts=[arc(x,top),arc(x-7*s,top+(ax-top)*.42),arc(x+13*s,ax),arc(x-2*s,low-5),arc(x+18,low-5),arc(x+34*s,ax),arc(x+12,top+(ax-top)*.42),arc(x+20,top)];
      line(pts,'#c3fafb35',.8,true,grad(x-6,ax,x+21,ax,['#cbf8ff34','#9fd9f111','#cffbff46']));
      line(pts.slice(0,4),'#c9f6ff85',1.35);line(pts.slice(0,3).map(([u,v])=>[u+2,v]),'#21497966',1);
    }
    for(const [offset,w,col] of [[-16,13,'#326a92a6'],[-16,9,'#80cdeaa0'],[-19,1.25,'#dbfbffce'],[-11,1.2,'#d7f6ff97'],[-25,3,'#b8a8f5a8']]){
      line(sample(231,996,x=>art(x)+offset*(1-.55*sat((x-632)/367))),col,w)
    }
    for(let i=0;i<45;i++){let x=266+i*16;let h=art(x)-16*(1-.55*sat((x-632)/367))+bend(x);line([[x,h-3.5],[x+1,h+3.5]],'#cdffff85',.85)}
    for(const [t,u,r,v] of specks){
     let x=63+t*929,y=x<255?96+u*145:mix(dorsal(x),belly(x),u)+bend(x);oval(x,y,.4+1.55*r,.5+.83*r,v<.5?'#08254f45':'#eaffff71')
    }
    for(let i=0;i<pigments.length;i++){
     let [a,b,c]=pigments[i],x=84+a*885,y;
     if(x<258)y=90+6*b+4*sin(x);
     else y=(i%3===0?art(x)-8:i%3===1?dorsal(x)+3+b*5:belly(x)-5)+bend(x);
     let r=(1.3+2.1*c)*(x>705?.66:1);
     oval(x,y,r*1.28,r,'#0c3049a1');
     for(let j=0;j<5;j++)line([[x,y],[x+2*r*cos(j*1.24+b),y+1.7*r*sin(j*1.24+b)]],'#0e2c4266',.9)
    }
    line(sample(279,988,x=>dorsal(x)+3),'#f5ffffa8',1.7);
    g.restore();
    shape('M72 161 C106 92 187 75 269 111 M71 210 Q109 216 131 226 Q192 245 229 245',null,'#e1ffff88',1.35);
    shape('M56 195 Q72 198 90 196 Q94 202 103 205 M60 202 Q80 203 91 199',null,'#12374e',1.9);
    oval(81,174,4.6,3.2,'#173a5f9e','#ebffff8c',1.2,-.3);oval(80,173,1.4,1,'#ccfcff');
    // Yolk remnant, gas bladder and intestine behind the colored organs.
    shape('M227 227 Q245 200 310 224 Q345 242 337 249 C291 271 250 251 227 227Z',grad(251,217,269,257,['#ffe3a334','#ffdb928c','#ffd99443']),'#ffedba87',1);
    oval(418,201,52,17,halo(401,196,57,'#d9ffffa0','#6dcce31c'),'#d4f6ffba',1.25,-.04);
    shape('M378 195 Q392 185 433 189',null,'#fffefaad',2.2);
    // Lateral digestive tract: esophagus, intestinal bulb and tapered distal gut.
    shape('M227 198 C274 185 311 206 352 218',null,'#8c5774',8);
    shape('M227 198 C274 185 311 206 352 218',null,'#ffc4bc',5);
    const gut='M322 207 C341 206 351 209 370 213 Q398 219 422 219 C468 219 487 197 536 207 Q549 208 552 214 L546 216 Q542 212 531 212 C485 209 466 230 419 233 Q367 239 340 225 Q321 218 322 207Z';
    shape(gut,grad(423,208,423,236,['#f494ab','#fdc5c8','#ee89a6','#994063']),'#844963',1.8);
    shape('M335 214 C367 226 395 229 425 226 C468 224 494 202 540 210',null,'#a23b64',3.3);
    shape('M335 214 C367 226 395 229 425 226 C468 224 494 202 540 210',null,'#ffe4d8',1.65);
    shape('M358 214 Q379 222 402 221 M376 233 Q403 235 430 230',null,'#fff3dfad',1.4);
    for(let i=0;i<9;i++){const x=357+8.5*i;line([[x,217+Math.min(i,4)],[x+2,221+Math.min(i,5)]],'#992f5966',1.4)}
  }
  function anatomy(){
    // Brain lobes and otic vesicle.
    glow(189,121,66,'#b584ff6b');
    shape('M105 140 Q102 121 126 114 Q137 98 164 102 C176 89 213 96 216 111 C241 108 249 128 272 135 Q293 141 306 151 L250 147 Q226 138 201 140 L162 147Z',grad(151,95,155,151,['#efd4ff','#b295eb','#695cbd','#4a5591']),'#e3d6ff',1.5);
    shape('M135 119 Q131 111 145 106 Q162 98 167 111 M168 135 Q152 104 178 101 Q206 94 209 118 Q209 130 197 133 M219 116 Q235 126 230 138 M209 124 Q224 125 223 135 M239 126 Q253 130 256 143',null,'#5b4d999e',2);
    for(let i=0;i<41;i++){let [x,y,s]=specks[i],xx=143+80*x,yy=107+24*y;oval(xx,yy,.6+s,.6+s,'#f8ecffbb')}
    oval(236,153,17,13,'#ccf1ff22','#bde4f7ca',1.5);oval(229,155,4.9,4.4,'#e2ffffa6');oval(241,150,3.5,3.5,'#e2ffffcc');
    // Pronephric tubules beneath the axial muscle.
    glow(347,171,33,'#45f5c14a');
    shape('M313 170 Q310 160 326 161 C336 162 327 174 337 172 C350 170 333 158 350 158 Q359 158 357 166 Q358 173 374 170 Q418 165 466 171 T538 181 Q566 184 574 202',null,'#0a665db3',7);
    shape('M313 170 Q310 160 326 161 C336 162 327 174 337 172 C350 170 333 158 350 158 Q359 158 357 166 Q358 173 374 170 Q418 165 466 171 T538 181 Q566 184 574 202',null,'#5ceaca',4.5);
    oval(315,168,9,8,halo(312,165,11,'#d0ffdd','#22b89a'),'#aeffe9',1.2);
    // Liver, left lobe.
    glow(312,222,45,'#ff933049');
    shape('M275 222 C267 213 284 195 304 199 C321 200 342 209 352 219 Q364 236 339 236 C320 249 298 243 275 222Z',grad(316,198,304,244,['#ffd381','#ef9250','#af5429']),'#ffdb9e',1.7);
    shape('M285 211 Q303 204 312 214 Q326 222 345 224 M311 214 L314 208 M309 213 Q300 220 300 231 M324 221 Q329 226 325 237 M302 222 L290 218',null,'#ffdb999b',1.4);
    for(let i=0;i<27;i++){let [x,y,s]=specks[i+35];oval(290+45*x,212+y*17,s+1,s+.4,'#ffe4a97e')}
    oval(346,236,7,4,'#a9d579c9','#dcedbc',.8,-.5);
    // Gill arches and translucent pectoral fin.
    for(let i=0;i<4;i++){let x=176+i*8;let p=new Path2D();p.moveTo(x,168);p.quadraticCurveTo(x+25,185,x+4,209);shape(p,null,'#df989887',3);p.moveTo(x+2,168);p.quadraticCurveTo(x+27,185,x+6,210);shape(p,null,'#ffc9be8a',1)}
    g.save();g.translate(251,183);
    shape('M0 0 Q17 -4 55 15 C76 30 21 43 16 33 Q5 23 0 0Z','#9fe4f42e','#c8f8ffab',1.3);
    for(let i=0;i<8;i++)line([[4,3],[20+5*i,34-1.9*i]],'#ccfeff66',1);
    g.restore();
  }


  function eye(){
    const x=134,y=168;
    oval(x,y,43,45,halo(125,158,56,'#0b304d','#234662'),'#dafaffc4',2.2,-.16);
    oval(x,y,39,40,grad(x,130,x,204,['#8bd4ea','#f2f5e4','#8fb69c','#e8cb81']),'#113857',1.9);
    for(let i=0;i<96;i++){
      let a=i/96*TAU,l=31+specks[i][0]*6;
      line([[x+l*cos(a),y+l*sin(a)],[x+38*cos(a),y+39*sin(a)]],i%3?'#09233579':'#ffffed9a',1.2);
    }
    oval(132,168,33,34,'#03172c','#478097',1.35);
    oval(128,165,26,28,halo(121,149,40,'#2c5269','#010d22'),'#8ec5d844',1.5);
    shape('M107 155 C112 142 127 135 142 141 Q122 142 107 155Z','#e8ffff99');
    oval(118,151,7.5,4.6,'#ffffffdb',null,1,-.48);oval(128,146,2.2,2.1,'#ebffff');
    shape('M115 190 Q127 202 143 191',null,'#89c3c277',1.65);
    shape('M79 156 Q89 132 113 119 M82 181 Q86 190 92 191 M105 211 Q130 222 153 211',null,'#a8eff599',1.7)
  }
  function pulse(){let v=phase%1;return exp(-pow((v-.26)*7.7,2))}
  function heart(){
    const pump=pulse(),atr=exp(-pow((phase%1-.055)*10,2)),red=stage===2;
    glow(217,219,43+pump*7,red?'#fe433991':'#fe5e8966');
    g.save();g.translate(226,222);g.scale(1-.14*atr,1-.22*atr);
    shape('M-6 4 C-15 -13 2 -22 13 -12 C27 0 11 17 -4 14Z',grad(7,-16,0,14,['#ffb5b4','#fc6a79','#9d3359']),'#ffb5ba',1.3);
    g.restore();g.save();g.translate(209,216);g.scale(1-.17*pump,1-.2*pump);
    shape('M-12 -1 C-15 -11 -5 -21 7 -15 C21 -6 18 14 4 19 Q-12 13 -12 -1Z',grad(0,-16,0,18,['#ffb8a2','#ff5064','#a91c4b']),'#ffd0c8',1.6);
    shape('M-7 -5 Q-3 -13 4 -10',null,'#fff1deae',2.8);g.restore();
  }
  // Each path carries tracer particles by distance, with a pulsatile velocity.
  function cubic(a,b,c,d,n=24){let pts=[];for(let i=0;i<=n;i++){let t=i/n,u=1-t;pts.push([0,1].map(k=>u*u*u*a[k]+3*t*u*u*b[k]+3*t*t*u*c[k]+t*t*t*d[k]))}return pts}
  const routes=[
   [[210,208],[185,193],[168,200],[165,185],[179,176],[199,173],[224,177],[256,177],[279,177]],
   [[260,190],[244,193],[238,203],[230,217]],
   [[197,174],[204,155],[188,141],[191,116],[216,115],[237,129],[254,150],[254,178],[258,190]],
   [[192,135],[171,120],[150,113],[134,119],[126,130]],
   [[286,177],[289,194],[308,207],[318,216],[340,221],[353,205],[348,189]],
   [[338,177],[332,166],[319,168],[303,181],[301,190]],
   [[478,179],[454,195],[472,217],[512,209],[526,191]]
  ].map(points=>{let pts=[points[0]];for(let i=1;i<points.length-1;i++){let a=points[i],b=points[i+1];pts.push(...cubic(pts[pts.length-1],a,a,[(a[0]+b[0])/2,(a[1]+b[1])/2],7).slice(1))}pts.push(points.at(-1));return pts});
  function distribute(pts,count,off,speed=1,r=9){
    let sums=[0],len=0;for(let i=1;i<pts.length;i++){let [x,y]=pts[i];len+=Math.hypot(x-pts[i-1][0],y-pts[i-1][1]);sums.push(len)}
    for(let i=0;i<count;i++){
      let dist=(flow*speed+len*(i/count+off))%len,j=1;
      while(j<sums.length-1&&sums[j]<dist)j++;
      let f=(dist-sums[j-1])/(sums[j]-sums[j-1]||1);
      let x=mix(pts[j-1][0],pts[j][0],f),y=mix(pts[j-1][1],pts[j][1],f);
      drug(x,y,r*(stage===0?1.08:.82))
    }
  }
  function blood(){
    const a=sample(279,974,art,77),v=sample(974,260,vein,77),tip=cubic(a.at(-1),[994,169+bend(990)],[985,176+bend(986)],v[0],10);
    const bright=focus===4,col1=bright?'#ff6577':'#f27d89',col2=bright?'#5ae6ff':'#70c9f5';
    const trunk=sample(296,930,x=>dorsal(x)+6,70);line(trunk,'#81c5ecab',1.7);
    for(let i=0;i<27;i++){
     let x=300+24.1*i,high=dorsal(x)+6+bend(x),ar=i%2===0,low=(ar?art(x):vein(x))+bend(x);
     let branch=cubic([x,low],[x+17,low-14],[x-16,high+7],[x+2,high],15);
     line(branch,bright?(ar?'#ffa3ac':'#b5f4ff'):(ar?'#ff9c9cbd':'#9fe3ffbd'),bright?2.6:1.45);
     if(i%5===0)distribute(ar?branch:branch.reverse(),1,.13*i,.32,6.3)
    }
    function vessel(pts,color,width){if(bright)width+=compact?3:1.7;line(pts,'#112e5690',width+1.6);line(pts,color,width);line(pts,'#ffffff49',width*.28)}
    vessel(a,col1,4.4);vessel(v,col2,4.3);vessel(tip,'#ddb1bc',3);
    for(let i=0;i<routes.length;i++)vessel(routes[i],i===1||i===3||i===5?col2:col1,i<2?4:2.25);
    shape('M213 170 Q212 136 239 145 M227 171 Q236 181 264 175 M185 174 C168 157 177 127 158 123 M332 215 Q332 230 307 232 M302 202 Q305 220 283 216',null,'#ff8e90d6',1.65);
    distribute([...routes[0],...a.slice(1),...tip.slice(1),...v.slice(1),...routes[1].slice(1)],compact?16:22,0,1,10);
    for(let i=2;i<routes.length;i++)distribute(routes[i],i===2?4:i===3?1:2,.22*i,.52,8.4);
  }
  const outlines=["M105 140 Q102 121 126 114 Q137 98 164 102 C176 89 213 96 216 111 C241 108 249 128 272 135 Q293 141 306 151 L250 147 Q226 138 201 140 L169 144 Q144 109 105 131Z","M194 216 C191 195 213 188 224 204 C252 196 259 238 222 240 Q196 242 194 216Z","M275 222 C267 213 284 195 304 199 C321 200 342 209 352 219 Q364 236 339 236 C320 249 298 243 275 222Z",null,null,null,"M322 207 C341 206 351 209 370 213 Q398 219 422 219 C468 219 487 197 536 207 Q549 208 552 214 L546 216 Q542 212 531 212 C485 209 466 230 419 233 Q367 239 340 225 Q321 218 322 207Z"];
  const nephron="M313 170 Q310 160 326 161 C336 162 327 174 337 172 C350 170 333 158 350 158 Q359 158 357 166 Q358 173 374 170 Q418 165 466 171 T538 181 Q566 184 574 202";

  function spotlight(){
   const color=organs[focus][6],scale=min(3,max(1,1120/wide)),rim=scale*1.65;
   g.save();
   const mask=new Path2D();
   mask.rect(-1,-shift-1,1123,H+2);
   let outline=outlines[focus]?new Path2D(outlines[focus]):null;
   if(focus===5){
    outline=new Path2D();
    const pts=sample(530,903,x=>dorsal(x)+3).concat(sample(903,530,x=>art(x)-6));
    pts.forEach(([x,y],i)=>i?outline.lineTo(x,y):outline.moveTo(x,y));outline.closePath();
   }
   if(outline)mask.addPath(outline);
   g.fillStyle=grad(0,45,0,299,['#03172b00','#03172b9e','#03172bb5','#03172ba8','#03172b00']);
   g.fill(mask,'evenodd');
   if(outline){
    g.shadowColor=color;g.shadowBlur=10*ratio*scale;
    shape(outline,color+'26',color,rim*2.6);
    g.shadowBlur=0;shape(outline,null,'#ffffffed',rim*.8);
   }else if(focus===3){
    g.shadowColor=color;g.shadowBlur=9*ratio*scale;
    shape(nephron,null,color,6+rim);g.shadowBlur=0;
    shape(nephron,null,'#eafffa',2.1);
    oval(315,168,10,9,'#52dfba','#edffff',rim);
   }else if(focus===4){
    blood();
   }
   g.restore();
  }
  function highlights(){
    if(focus>=0){spotlight();return}
    let lead=stage===0?[4,2,3,6]:stage===1?[0,5]:[1,4];

    for(const i of lead){
      const [,,x,y,,,cl]=organs[i],b=y+bend(x),radius=[49,37,41,27,30,38,38][i],t=(sec*.69+i*.17)%1,cc=stage===2&&focus<0?'#ff8c86':cl;
      g.save();g.globalAlpha=focus>=0?.92:.62;glow(x,b,radius*1.37,cc+'7e');g.globalAlpha=(1-t)*(focus>=0?.92:.56);
      oval(x,b,radius*(.43+t*.77),radius*(.43+t*.77),null,cc,1.7);g.restore()
    }
    const signal=(swim/TAU*.56)%1,maxX=242+signal*645;
    let tail=sample(max(235,maxX-120),maxX,x=>art(x)-25*(1-.55*sat((x-632)/367)),15);
    if(focus<0||focus===0||focus===5){
     g.save();g.globalAlpha=(focus>=0?.98:amplitude*.75)*sin(Math.PI*signal);
     line(tail,grad(tail[0][0],0,maxX,0,['#c6bbff00','#f2daff']),2.6);
     let [xx,yy]=tail.at(-1);glow(xx,yy,13,'#e7d0ffee');g.restore()
    }
  }
  function pointers(){
    const fac=1120/max(320,wide),lw=compact?2.6:max(1,fac*.94);
    for(let i=0;i<organs.length;i++){
      let [,,x,y,,,cl]=organs[i],[tx,ty]=tagPos[i],up=ty<120;
      const end=ty+(up?1:-1)*(compact?(en?27:20)*1120/wide:21*fac),pin=y+bend(x);
      const active=i===focus;
      g.save();g.globalAlpha=focus>=0&&!active?.28:1;
      const pivot=up?min(pin-22,end+33):max(pin+22,end-31);
      let ex=x+(tx-x)*.62;
      line([[x,pin],[ex,pivot],[tx,pivot],[tx,end]],active?cl:'#c9eeffb0',lw*(active?2.35:1));
      if(focus>=0&&!active){g.restore();continue}const r=compact?7.8:4.3*min(1.65,fac);
      oval(x,pin,r+1.4,r+1.4,'#0d2a46',cl,lw*1.35);oval(x,pin,r*.54,r*.54,cl);g.restore()
    }
  }
  function trace(){
    for(let i=0;i<2;i++){
      let d='';
      for(let x=0;x<=145;x++){
       let age=(145-x)/145;
       let z=i?(phase+100-age*2.45*rate)%1:swim-TAU*age*(stage===0?4.75:2.9);
       let val=i?(-12*exp(-pow((z-.26)*9,2))+4*exp(-pow((z-.455)*10,2))):amplitude*12*(.84+.16*cos(z*.34))*sin(z);
       d+=(x?'L':'M')+x+' '+(18+val).toFixed(1)
      }
      waves[i].setAttribute('d',d)
    }
  }
  function draw(){
   if(!wide)return;
   g.setTransform(ratio,0,0,ratio,0,0);g.clearRect(0,0,1121,H+1);g.lineJoin='round';g.lineCap='round';
   for(let [x,y,r,t] of dust){let u=x+8*sin(t+sec*.21),v=((y*H+H-(sec*(r+1)*1.8)%H)%H);oval(u,v,r*1.8+.3,r*1.8+.3,r>.7?'#98e9ff49':'#afe8f92c')}
   // The body and callout anchors share the same fixed origin.
   g.save();g.translate(0,shift);
   glow(182,178,170,'#74e9fb21');mantle();anatomy();blood();heart();eye();highlights();
   pointers();g.restore();if(focus<0)trace();
   phases[stage].style.setProperty('--progress',!playing||focus>=0?'1':String(max(.018,progress/duration)));
  }
  function redraw(){
    amplitude=stage===0?1:.44;rate=stage===2?.96:2;draw()
  }
  function frame(now){
   if(!playing||!onScreen||document.hidden||!thisView.isConnected){raf=0;return}
   raf=requestAnimationFrame(frame);
   if(last&&now-last<32)return;
   const dt=last?min(.065,(now-last)/1000):0;last=now;sec+=dt;
   if(focus<0){progress+=dt;if(progress>=duration){stage=(stage+1)%3;progress=0;syncUI()}}
   const blend=1-exp(-dt*5);
   amplitude=mix(amplitude,stage===0?1:.44,blend);rate=mix(rate,stage===2?.96:2,blend);
   phase+=dt*rate;swim+=dt*(stage===0?9.7:5.4);
   flow+=dt*(102+116*pulse())*(stage===2?.44:1);
   draw()
  }
  const thisView=this;
  function manage(){
    if(raf)cancelAnimationFrame(raf);last=0;raf=0;
    if(playing&&onScreen&&!document.hidden)raf=requestAnimationFrame(frame);
    else draw()
  }
  const reduce=()=>{if(pref.matches){playing=false;syncUI();manage()}};
  const observer=new IntersectionObserver(entries=>{onScreen=entries[0].isIntersecting;manage()},{threshold:0});
  const resizer=new ResizeObserver(resize);
  this.stopView=()=>{observer.disconnect();resizer.disconnect();if(raf)cancelAnimationFrame(raf);document.removeEventListener('visibilitychange',manage);pref.removeEventListener?.('change',reduce);root.onkeydown=null};
  document.addEventListener('visibilitychange',manage);pref.addEventListener?.('change',reduce);
  syncUI();resize();resizer.observe(tank);observer.observe(this)
 }
 disconnectedCallback(){this.stopView?.();this.stopView=null}
}
customElements.define('zf-larva',LarvaView)
})();


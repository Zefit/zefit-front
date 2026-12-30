'use client';

import { useEffect, useState } from 'react';
import { useSetRecoilState } from 'recoil';
import MainHeader from '@/components/common/MainHeader';
import Popup from '@/components/common/Popup';
import ScrollGuide from '@/components/page/LandingPage/ScrollGuide';
import { isLoading } from '@/modules/loading';
import { supabase } from '@/utils/Supabase';
import { businessNavList } from '@/data/navData';
import './style.css';

const media = 'https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public/';
const services = businessNavList.find(item => item.criteria === '/content/service');
const serviceAreas: Record<string, [string, string]> = {
    CNS_FIT: ['중추신경계 질환', 'Central nervous system disorders'],
    Meta_FIT: ['대사질환', 'Metabolic disorders'],
    Onco_FIT: ['항암 효능 평가', 'Oncology'],
    Gene_FIT: ['유전자 편집 및 질환 모델 제작', 'Gene editing and disease models'],
    Tox_FIT: ['독성 평가', 'Toxicology'],
};

type Partner = { image: string; title: string };
type Resource = { name: string; summary: string; url: string };

function ResourceList({ items }: { items: Resource[] }) {
    return (
        <ul className="zf-resource-list">
            {items.map(({ name, summary, url }) => (
                <li key={url}>
                    <a href={url}>
                        <strong>{name}</strong>
                        <span>{summary}</span>
                        <span aria-hidden="true">{url.startsWith('https:') ? '↗' : '→'}</span>
                    </a>
                </li>
            ))}
        </ul>
    );
}

export default function DiscoveryHome({ english = false }: { english?: boolean }) {
    const [partners, setPartners] = useState<Partner[]>([]);
    const [notices, setNotices] = useState<unknown[]>([]);
    const setLoading = useSetRecoilState(isLoading);
    const local = (url: string) => english ? '/en' + url : url;
    const text = (ko: string, en: string) => english ? en : ko;
    const cro = (english ? services?.href_en : services?.href) || local('/content/service/Overview');

    useEffect(() => {
        setLoading(false);
        // ClientProvider mounts the page after the browser's initial anchor lookup.
        if (window.location.hash === '#platforms') {
            document.getElementById('platforms')?.scrollIntoView();
        }

        let active = true;
        async function getNotices() {
            const { data, error } = await supabase.from('notices').select('*')
                .eq('is_special', true).order('created_at', { ascending: false }).limit(3);
            if (error) throw error;
            if (active) setNotices(data ?? []);
        }
        async function getPartners() {
            const { data, error } = await supabase.from('partners').select('*')
                .eq('state', 'partner').order('created_at', { ascending: true });
            if (error) throw error;
            if (active) setPartners(data ?? []);
        }
        getNotices().catch(error => console.error('Notices', error));
        getPartners().catch(error => console.error('Partners', error));
        return () => { active = false; };
    }, [setLoading]);

    const companyLinks = [
        {
            name: text('회사 개요', 'About Zefit'), url: local('/content/company'),
            summary: text('AI 플랫폼과 비임상 시험 역량', 'Our AI and research capabilities'),
        },
        {
            name: text('회사 연혁', 'History'), url: local('/content/history'),
            summary: text('제핏의 주요 발자취', 'Company milestones'),
        },
    ];
    const business = [
        {
            name: text('AI 플랫폼', 'AI Platforms'), url: '#platforms', image: 'static_main_img10.jpg',
            summary: text('후보물질 선별과 작용기전 탐색', 'Candidate selection and mechanism prediction'),
        },
        {
            name: text('CRO 서비스', 'CRO Services'), url: cro, image: 'static_main_img3.jpg',
            summary: text('제브라피쉬를 이용한 약효·독성 평가', 'In vivo efficacy and toxicity testing'),
        },
        {
            name: text('제브라피쉬 모델', 'Zebrafish Models'), url: local('/content/zebrafish'), image: 'static_main_img2.jpg',
            summary: text('질환별 시험 모델과 연구 활용', 'Disease models for preclinical research'),
        },
    ];
    const platforms: Resource[] = [
        {
            name: 'AcuteFIT', url: 'https://acutefit.zefit.co.kr/?lang=' + text('ko', 'en'),
            summary: text('급성독성 예측과 후보물질 비교', 'Predict acute toxicity and rank compounds'),
        },
        {
            name: 'NeuroFIT AI', url: 'https://neurofitai.zefit.co.kr/',
            summary: text('신경활성 예측과 표적·적응증 탐색', 'Explore neuroactivity, targets and indications'),
        },
        {
            name: 'Pro:FIT AI', url: local('/content/ai_platform/Pro_FIT'),
            summary: text('후보물질의 표적과 적응증 발굴', 'Identify targets and indications for a compound'),
        },
        {
            name: 'Re:FIT AI', url: local('/content/ai_platform/Re_FIT'),
            summary: text('환자 유전자 변이에 따른 기존 약물 탐색', 'Match existing drugs to patient variants'),
        },
    ];
    const tests: Resource[] = (services?.list || []).filter(item => item.id !== 'Overview').map(item => ({
        name: english ? item.en : item.id,
        summary: serviceAreas[item.id]?.[english ? 1 : 0] ?? '',
        url: english ? item.href_en : item.href,
    }));

    return (
        <article className="zf-home" lang={english ? 'en' : 'ko'}>
            {notices.length > 0 && <Popup popupData={notices} />}
            <MainHeader />

            <section className="landing_top_banner_container">
                <div className="landing_top_banner" />
                <div className="top_banner_text_box">
                    <h1 className="top_banner_title">
                        {text('AI로 후보물질을 선별하고', 'Prioritize candidates with AI.')}<br />
                        {text('제브라피쉬로 검증합니다', 'Test them in zebrafish.')}
                    </h1>
                    <p className="top_banner_caption">
                        {text('제핏은 제브라피쉬 시험 데이터 기반 AI 플랫폼과 비임상 CRO 서비스를 제공합니다.',
                            'Zefit combines AI trained on zebrafish data with preclinical CRO services.')}
                    </p>
                    <div className="zf-hero-links">
                        <a href="#platforms">{text('AI 플랫폼 보기', 'AI Platforms')} <span aria-hidden="true">↓</span></a>
                        <a href={cro}>{text('CRO 서비스 보기', 'CRO Services')} <span aria-hidden="true">→</span></a>
                    </div>
                </div>
                <ScrollGuide />
            </section>

            <div className="landing_content_wrapper">
                <section className="landing_company_intro_wrapper">
                    <h2 className="company_title">ABOUT COMPANY</h2>
                    <p className="company_sub_title">
                        {text('수백 개의 후보물질 중 무엇을 먼저 시험해야 할까요?', 'Which compounds should you test first?')}
                        {' '}
                        <b className="company_bold_text">{text('제핏', 'Zefit')}</b>
                        {text('은 AI로 급성독성과 신경활성을 예측해 시험할 후보를 좁힙니다. 연구 목적에 맞는 제브라피쉬 모델에서 약효와 독성을 평가하고, 그 결과를 바탕으로 다음 시험을 설계합니다.',
                            ' uses AI to predict acute toxicity and neuroactivity so researchers can focus on the most promising candidates. Our CRO team evaluates efficacy and toxicity in zebrafish models and uses the results to plan follow-up studies.')}
                    </p>
                    <img className="company_image" src={media + 'static_main_img1.jpg'}
                        width="800" height="400" alt={text('실험실에서 시료를 관찰하는 연구자', 'A researcher examining a sample')} />
                    <ul className="company_link_button_wrapper">
                        {companyLinks.map(item => (
                            <li key={item.url} className="company_link_button_box">
                                <a href={item.url} className="company_link_button">
                                    <div className="link_button_text_wrapper">
                                        <strong className="link_button_title">{item.name}</strong>
                                        <p className="link_button_content">{item.summary}</p>
                                    </div>
                                    <span className="link_button_arrow" aria-hidden="true">→</span>
                                </a>
                            </li>
                        ))}
                    </ul>
                </section>

                <section className="landing_business_content">
                    <div className="business_content_wrapper">
                        <h2 className="business_title">OUR BUSINESS</h2>
                        <ul className="business_card_wrapper">
                            {business.map(item => (
                                <li key={item.url} className="business_card_out_wrapper">
                                    <a href={item.url} className="business_card_box">
                                        <div className="business_card_image" style={{ backgroundImage: 'url(' + media + item.image + ')' }} />
                                        <div className="business_card_text_box">
                                            <strong className="business_card_title">{item.name}</strong>
                                            <p className="business_card_content">{item.summary}</p>
                                        </div>
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>

                <div className="zf-resources" id="platforms">
                    <section>
                        <h2 className="company_title">AI PLATFORMS</h2>
                        <ResourceList items={platforms} />
                    </section>
                    <section>
                        <h2 className="company_title">CRO SERVICES</h2>
                        <ResourceList items={tests} />
                        <a className="zf-all-services" href={cro}>{text('CRO 서비스 전체 보기', 'Explore all CRO services')} →</a>
                    </section>
                </div>

                {partners.length > 0 && (
                    <section className="landing_partner_content">
                        <h2 className="partner_title">OUR PARTNERS</h2>
                        <ul className="partner_list">
                            {partners.map((partner, index) => (
                                <li key={index} className="partner_link_box">
                                    <a href={local('/status')} className="partner_link">
                                        <img className="partner_link_logo" loading="lazy" src={partner.image}
                                            alt={partner.title || text('파트너 현황', 'Our partners')} />
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </section>
                )}

                <section className="landing_contact_container">
                    <div className="landing_contact_content_wrapper">
                        <h2 className="contact_title">CONTACT US</h2>
                        <p className="contact_content">
                            {text('후보물질 선별이나 제브라피쉬 시험을 계획하고 계신가요?', 'Planning a screening project or a zebrafish study?')}
                        </p>
                        <a href={local('/requests')} className="contact_button">
                            <svg className="contact_button_svg" viewBox="0 0 182 56" preserveAspectRatio="none" aria-hidden="true">
                                <rect className="contact_button_svg_child" x="1" y="1" width="180" height="54" />
                            </svg>
                            <span className="contact_button_text">
                                {text('시험 문의하기', 'Contact us')}
                                <img className="contact_button_arrow" src="/icons/arrow.png" alt="" />
                            </span>
                        </a>
                    </div>
                </section>
            </div>
        </article>
    );
}

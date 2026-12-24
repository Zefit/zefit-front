'use client';

import PageBanner from '@/components/common/PageBanner';
import PageHeader from '@/components/common/PageHeader';
import PageTap from '@/components/common/PageTap';
import SideTap from '@/components/common/SideTap';
import MetaTagTitle from '@/utils/MetaTagTitle';
import { businessNavList } from '@/data/navData';
import { isLoading } from '@/modules/loading';
import { useRecoilState } from 'recoil';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import '../../service/[service]/style.css';
import '../Pro_FIT/style.css';

const content = {
    ko: {
        headline: '신약 후보물질의 초기 치사독성 평가,',
        emphasis: 'AcuteFIT으로 시작하세요.',
        intro: 'AcuteFIT은 제브라피쉬 시험 데이터와 화합물 구조 정보를 활용하여 급성 치사독성 관련 지표를 예측하는 AI 플랫폼입니다. 후보물질의 우선순위 선정과 후속 비임상 시험 계획 수립을 지원합니다.',
        access: 'AcuteFIT 서비스 접속',
        workflow: '화합물 구조 기반 예측',
        steps: [
            ['화합물 구조 입력', 'SMILES 또는 MOL / SDF 파일'],
            ['급성 치사독성 지표 예측', '제브라피쉬 및 설치류의 종별 예측 결과'],
            ['후보물질 비교 및 시험 계획', '단일 물질 또는 Excel 일괄 스크리닝'],
        ],
        features: 'AcuteFIT 주요 예측 지표',
        cards: [
            ['제브라피쉬 LC50 · BMC10', '화합물 구조를 기반으로 누적 치사율 50%에 해당하는 농도(LC50)와 120 hpf 치사 관련 BMC10을 예측합니다.'],
            ['마우스 · 랫드 경구 LD50', '마우스와 랫드의 경구 급성 치사독성 지표(LD50)를 각각 예측하여 후보물질 비교를 지원합니다.'],
            ['랫드 경구 MTD', '회원 계정에 등록된 제브라피쉬 실측 LC50과 화합물 구조를 활용하여 반복투여 최대내약용량(MTD) 추정을 지원합니다.'],
        ],
        cta: '연구용 무료 AI 예측 서비스',
        notice: '예측값은 연구용 참고 정보이며, 실제 시험 결과를 대체하거나 안전성을 보장하지 않습니다. 예측값만으로 투여량이나 안전성을 결정하지 마세요.',
        description: '제브라피쉬 LC50·BMC10 및 설치류 경구 LD50·MTD를 예측하는 연구용 AI 플랫폼 AcuteFIT.',
    },
    en: {
        headline: 'Early-stage acute lethality assessment',
        emphasis: 'with AcuteFIT.',
        intro: 'AcuteFIT is an AI platform that uses zebrafish experimental data and compound structures to estimate acute lethality-related endpoints. It helps researchers prioritize candidates and plan follow-up preclinical studies.',
        access: 'Launch AcuteFIT',
        workflow: 'Structure-based prediction',
        steps: [
            ['Enter a compound structure', 'SMILES or MOL / SDF file'],
            ['Predict acute lethality endpoints', 'Species-specific estimates for zebrafish and rodents'],
            ['Compare candidates and plan studies', 'Single-compound or Excel batch screening'],
        ],
        features: 'Key AcuteFIT endpoints',
        cards: [
            ['Zebrafish LC50 · BMC10', 'Estimate the concentration associated with 50% cumulative mortality (LC50) and an exploratory 120 hpf mortality BMC10 from the compound structure.'],
            ['Mouse · rat oral LD50', 'Estimate oral acute lethal doses (LD50) separately for mice and rats to support candidate comparison.'],
            ['Rat oral MTD', 'Estimate repeated-dose maximum tolerated dose (MTD) using compound structures and measured zebrafish LC50 values registered to the member account.'],
        ],
        cta: 'Free AI prediction service for research use',
        notice: 'Predictions are for research reference only. They do not replace experimental results or guarantee safety. Do not determine doses or safety solely from predictions.',
        description: 'AcuteFIT is a research AI platform for zebrafish LC50 and BMC10, rodent oral LD50, and rat oral MTD estimation.',
    },
};

const icons = [
    <svg key='fish' className='ai_platform_features_icon_svg' viewBox='0 0 24 24' aria-hidden='true'><path d='M3 12c4-6 9-6 14-2l4-3v10l-4-3c-5 4-10 4-14-2Z' /><path d='M7 12h.01' /></svg>,
    <svg key='chart' className='ai_platform_features_icon_svg' viewBox='0 0 24 24' aria-hidden='true'><path d='M3 3v16a2 2 0 0 0 2 2h16M8 17v-3m5 3V9m5 8V5' /></svg>,
    <svg key='flask' className='ai_platform_features_icon_svg' viewBox='0 0 24 24' aria-hidden='true'><path d='M10 2v5l-5 8a4 4 0 0 0 3.4 6h7.2a4 4 0 0 0 3.4-6l-5-8V2M7 16h10' /></svg>,
];

export default function AcuteFIT() {
    const english = usePathname()?.startsWith('/en/') ?? false;
    const t = english ? content.en : content.ko;
    const [, setLoading] = useRecoilState(isLoading);
    const developmentData = businessNavList[2].list?.map(item => english ? item.en : item.id);
    const serviceUrl = english ? 'https://acutefit.zefit.co.kr/?lang=en' : 'https://acutefit.zefit.co.kr/?lang=ko';

    useEffect(() => { setLoading(false); }, [setLoading]);

    return (
        <article>
            <MetaTagTitle title='AcuteFIT' ko={!english} description={t.description} keywords={['AcuteFIT', 'Zebrafish', 'LC50', 'BMC10', 'LD50', 'MTD']} />
            <PageHeader />
            <PageBanner pageTitle={english ? 'Drug discovery' : 'AI 플랫폼'} />
            <PageTap tap='business' />
            <SideTap tap={developmentData} content='ai_platform' />
            <div className='page_layout'>
                <section className='ai_platform_section_block ai_platform_section_block--intro'>
                    <div className='ai_platform_section_inner' style={{ flexWrap: 'wrap', gap: 32, alignItems: 'center' }}>
                        <div className='ai_platform_text_box'>
                            <span className='ai_platform_section_kicker'>AcuteFIT</span>
                            <h2 className='ai_platform_title'>{t.headline}<br /><span className='ai_platform_title_em'>{t.emphasis}</span></h2>
                            <p className='ai_platform_text'>{t.intro}</p>
                            <div className='ai_platform_cta_actions' style={{ justifyContent: 'flex-start' }}>
                                <a className='ai_platform_cta_button' href={serviceUrl} target='_blank' rel='noopener noreferrer'>{t.access} ↗</a>
                            </div>
                        </div>
                        <div className='ai_platform_features_card' style={{ flex: '1 1 420px', width: '100%', maxWidth: 520, minWidth: 0, boxSizing: 'border-box', alignItems: 'stretch', textAlign: 'left', padding: 28, gap: 20, alignSelf: 'center' }}>
                            <h3 className='ai_platform_features_card_title' style={{ color: '#1e64c8', textAlign: 'left' }}>{t.workflow}</h3>
                            {t.steps.map(([title, text], index) => (
                                <div key={title} style={{ borderTop: '1px solid #e1ebf6', paddingTop: 16, display: 'flex', gap: 14, alignItems: 'center' }}>
                                    <div className='ai_platform_features_icon_wrap' style={{ flexShrink: 0 }}>
                                        {icons[index]}
                                    </div>
                                    <div style={{ minWidth: 0 }}>
                                        <h4 className='ai_platform_features_card_title' style={{ textAlign: 'left', marginBottom: 5 }}>{title}</h4>
                                        <p className='ai_platform_features_card_text' style={{ textAlign: 'left' }}>{text}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
                <section className='ai_platform_section_block ai_platform_section_block--features'>
                    <div className='ai_platform_features_section'>
                        <h3 className='ai_platform_features_title'>{t.features}</h3>
                        <div className='ai_platform_features_grid'>
                            {t.cards.map(([title, text], index) => (
                                <article key={title} className='ai_platform_features_card'>
                                    <div className='ai_platform_features_icon_wrap'>{icons[index]}</div>
                                    <h4 className='ai_platform_features_card_title'>{title}</h4>
                                    <p className='ai_platform_features_card_text'>{text}</p>
                                </article>
                            ))}
                        </div>
                    </div>
                </section>
                <section className='bottom_content_container'>
                    <div className='ai_platform_cta_section'>
                        <div className='ai_platform_cta_inner'>
                            <div className='ai_platform_cta_text'>
                                <h3 className='ai_platform_cta_title'>{t.cta}</h3>
                                <p className='ai_platform_cta_subtitle'>{t.notice}</p>
                            </div>
                            <div className='ai_platform_cta_actions'>
                                <a href={serviceUrl} className='ai_platform_cta_button' target='_blank' rel='noopener noreferrer'>{t.access} ↗</a>
                            </div>
                        </div>
                        <div className='ai_platform_cta_wave' />
                    </div>
                </section>
            </div>
        </article>
    );
}

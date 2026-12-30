import type { Metadata } from 'next';
import DiscoveryHome from './DiscoveryHome';

const title = '제핏 | 제브라피쉬 기반 신약개발 AI 플랫폼 및 비임상 CRO';
const description = 'AcuteFIT과 NeuroFIT AI로 후보물질을 선별하고, 제브라피쉬 모델을 활용한 비임상 CRO 서비스로 약효와 독성을 평가합니다.';

export const metadata: Metadata = { title, description, openGraph: { title, description } };

export default function Home() {
    return <DiscoveryHome />;
}

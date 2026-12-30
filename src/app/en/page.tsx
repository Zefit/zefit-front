import type { Metadata } from 'next';
import DiscoveryHome from '../DiscoveryHome';

const title = 'Zefit | Zebrafish AI Platforms and Preclinical CRO Services';
const description = 'Prioritize drug candidates with AcuteFIT and NeuroFIT AI. Evaluate efficacy and toxicity with Zefit’s preclinical zebrafish CRO services.';

export const metadata: Metadata = { title, description, openGraph: { title, description } };

export default function HomeEN() {
    return <DiscoveryHome english />;
}

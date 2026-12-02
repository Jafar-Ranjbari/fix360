import SeoKeywordPage from '../../components/SeoKeywordPage';
import {
  buildServiceMetadata,
  resolveServicePage,
} from '../../lib/servicePage';

const page = resolveServicePage('24h-hinaus-helsinki');

export const metadata = buildServiceMetadata(page, [
    'Hinaus 24h Helsinki',
    'hinaus yöllä Helsinki',
    'hinaus viikonloppu Helsinki',
    'Wrench24',
]);

export default function Page() {
  return <SeoKeywordPage page={page} />;
}

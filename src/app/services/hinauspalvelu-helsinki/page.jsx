import SeoKeywordPage from '../../components/SeoKeywordPage';
import {
  buildServiceMetadata,
  resolveServicePage,
} from '../../lib/servicePage';

const page = resolveServicePage('hinauspalvelu-helsinki');

export const metadata = buildServiceMetadata(page, [
    'Hinauspalvelu Helsinki',
    'hinaus Helsinki',
    'tiepalvelu Helsinki',
    'Wrench24',
    'hinaus 24/7 Helsinki',
]);

export default function Page() {
  return <SeoKeywordPage page={page} />;
}

import SeoKeywordPage from '../../components/SeoKeywordPage';
import {
  buildServiceMetadata,
  resolveServicePage,
} from '../../lib/servicePage';

const page = resolveServicePage('hinauspalvelu-helsinki-hinta');

export const metadata = buildServiceMetadata(page, [
    'Hinauspalvelu Helsinki hinta',
    'hinaus hinta Helsinki',
    'hinauspalvelu hinnasto',
    'Wrench24',
]);

export default function Page() {
  return <SeoKeywordPage page={page} />;
}

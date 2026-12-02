import SeoKeywordPage from '../../components/SeoKeywordPage';
import {
  buildServiceMetadata,
  resolveServicePage,
} from '../../lib/servicePage';

const page = resolveServicePage('hinauspalvelu-hinta');

export const metadata = buildServiceMetadata(page, [
    'Hinauspalvelu hinta',
    'hinaus hinnasto',
    'mitä hinaus maksaa',
    'Wrench24',
]);

export default function Page() {
  return <SeoKeywordPage page={page} />;
}

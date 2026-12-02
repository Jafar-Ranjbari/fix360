import SeoKeywordPage from '../../components/SeoKeywordPage';
import {
  buildServiceMetadata,
  resolveServicePage,
} from '../../lib/servicePage';

const page = resolveServicePage('halvin-hinaus-helsinki');

export const metadata = buildServiceMetadata(page, [
    'Halvin hinaus Helsinki',
    'edullinen hinaus Helsinki',
    'hinaus hintavertailu',
    'Wrench24',
]);

export default function Page() {
  return <SeoKeywordPage page={page} />;
}

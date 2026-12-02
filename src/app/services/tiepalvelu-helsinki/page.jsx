import SeoKeywordPage from '../../components/SeoKeywordPage';
import {
  buildServiceMetadata,
  resolveServicePage,
} from '../../lib/servicePage';

const page = resolveServicePage('tiepalvelu-helsinki');

export const metadata = buildServiceMetadata(page, [
    'Tiepalvelu Helsinki',
    'akkuapu Helsinki',
    'renkaanvaihto Helsinki',
    'polttoaineapu Helsinki',
    'Wrench24',
]);

export default function Page() {
  return <SeoKeywordPage page={page} />;
}

import SeoKeywordPage from '../../components/SeoKeywordPage';
import {
  buildServiceMetadata,
  resolveServicePage,
} from '../../lib/servicePage';

const page = resolveServicePage('akkuapu-helsinki');

export const metadata = buildServiceMetadata(page, [
    'Akkuapu Helsinki',
    'starttiapu Helsinki',
    'akun vaihto Helsinki',
    'Wrench24',
]);

export default function Page() {
  return <SeoKeywordPage page={page} />;
}

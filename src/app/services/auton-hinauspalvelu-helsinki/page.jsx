import SeoKeywordPage from '../../components/SeoKeywordPage';
import {
  buildServiceMetadata,
  resolveServicePage,
} from '../../lib/servicePage';

const page = resolveServicePage('auton-hinauspalvelu-helsinki');

export const metadata = buildServiceMetadata(page, [
    'Auton hinauspalvelu Helsinki',
    'autonkuljetus Helsinki',
    'lavakuljetus Helsinki',
    'Wrench24',
]);

export default function Page() {
  return <SeoKeywordPage page={page} />;
}

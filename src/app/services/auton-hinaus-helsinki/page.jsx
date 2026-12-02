import SeoKeywordPage from '../../components/SeoKeywordPage';
import {
  buildServiceMetadata,
  resolveServicePage,
} from '../../lib/servicePage';

const page = resolveServicePage('auton-hinaus-helsinki');

export const metadata = buildServiceMetadata(page, [
    'Auton hinaus Helsinki',
    'rikkinäisen auton siirto',
    'auton kuljetus korjaamolle Helsinki',
    'Wrench24',
]);

export default function Page() {
  return <SeoKeywordPage page={page} />;
}

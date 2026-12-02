import fs from 'fs';
import path from 'path';

const services = [
  {
    slug: 'hinauspalvelu-helsinki',
    keywords: [
      'Hinauspalvelu Helsinki',
      'hinaus Helsinki',
      'tiepalvelu Helsinki',
      'Wrench24',
      'hinaus 24/7 Helsinki',
    ],
  },
  {
    slug: 'hinauspalvelu-helsinki-hinta',
    keywords: [
      'Hinauspalvelu Helsinki hinta',
      'hinaus hinta Helsinki',
      'hinauspalvelu hinnasto',
      'Wrench24',
    ],
  },
  {
    slug: 'auton-hinauspalvelu-helsinki',
    keywords: [
      'Auton hinauspalvelu Helsinki',
      'autonkuljetus Helsinki',
      'lavakuljetus Helsinki',
      'Wrench24',
    ],
  },
  {
    slug: 'halvin-hinaus-helsinki',
    keywords: [
      'Halvin hinaus Helsinki',
      'edullinen hinaus Helsinki',
      'hinaus hintavertailu',
      'Wrench24',
    ],
  },
  {
    slug: 'hinauspalvelu-hinta',
    keywords: [
      'Hinauspalvelu hinta',
      'hinaus hinnasto',
      'mitä hinaus maksaa',
      'Wrench24',
    ],
  },
  {
    slug: 'tiepalvelu-helsinki',
    keywords: [
      'Tiepalvelu Helsinki',
      'akkuapu Helsinki',
      'renkaanvaihto Helsinki',
      'polttoaineapu Helsinki',
      'Wrench24',
    ],
  },
  {
    slug: '24h-hinaus-helsinki',
    keywords: [
      'Hinaus 24h Helsinki',
      'hinaus yöllä Helsinki',
      'hinaus viikonloppu Helsinki',
      'Wrench24',
    ],
  },
  {
    slug: 'auton-hinaus-helsinki',
    keywords: [
      'Auton hinaus Helsinki',
      'rikkinäisen auton siirto',
      'auton kuljetus korjaamolle Helsinki',
      'Wrench24',
    ],
  },
  {
    slug: 'akkuapu-helsinki',
    keywords: [
      'Akkuapu Helsinki',
      'starttiapu Helsinki',
      'akun vaihto Helsinki',
      'Wrench24',
    ],
  },
];

function servicePageSource(slug, keywords) {
  const kw = keywords.map((k) => `    '${k}',`).join('\n');
  return `import SeoKeywordPage from '../../components/SeoKeywordPage';
import {
  buildServiceMetadata,
  resolveServicePage,
} from '../../lib/servicePage';

const page = resolveServicePage('${slug}');

export const metadata = buildServiceMetadata(page, [
${kw}
]);

export default function Page() {
  return <SeoKeywordPage page={page} />;
}
`;
}

function areaPageSource(slug) {
  return `import AreaServicePage from '../../components/AreaServicePage';
import { getAreaBySlug, areaHref } from '../../data/areaPages';
import { SITE } from '../../lib/site';

const area = getAreaBySlug('${slug}');

export const metadata = {
  title: area.title,
  description: area.description,
  keywords: [
    area.keyword,
    \`Hinauspalvelu \${area.name}\`,
    'Hinauspalvelu Helsinki',
    'Wrench24',
  ],
  alternates: { canonical: \`\${SITE.url}\${areaHref(area.slug)}\` },
  openGraph: {
    title: area.title,
    description: area.description,
    locale: SITE.locale,
    type: 'website',
    siteName: SITE.name,
    url: \`\${SITE.url}\${areaHref(area.slug)}\`,
  },
  robots: { index: true, follow: true },
};

export default function Page() {
  return <AreaServicePage area={area} />;
}
`;
}

for (const s of services) {
  const dir = path.join('src/app/services', s.slug);
  fs.mkdirSync(dir, { recursive: true });
  const file = path.join(dir, 'page.jsx');
  fs.writeFileSync(file, servicePageSource(s.slug, s.keywords), 'utf8');
  console.log('wrote', file);
}

const areaSlugs = [
  'helsinki-keskusta',
  'kamppi',
  'kallio',
  'toolo',
  'pasila',
  'lauttasaari',
  'kalasatama',
  'malmi',
  'herttoniemi',
  'vuosaari',
];

for (const slug of areaSlugs) {
  const folder = `hinauspalvelu-${slug}`;
  const dir = path.join('src/app/services', folder);
  fs.mkdirSync(dir, { recursive: true });
  const file = path.join(dir, 'page.jsx');
  fs.writeFileSync(file, areaPageSource(slug), 'utf8');
  console.log('wrote', file);
}

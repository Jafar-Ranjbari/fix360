/**
 * Helsinki SEO-palvelusivut — sama page.jsx-rakenne kaikilla:
 * services/<slug>/page.jsx → SeoKeywordPage + metadata (kuten hinauspalvelu-helsinki-hinta)
 */
export const seoPages = [
  {
    priority: 1,
    slug: 'hinauspalvelu-helsinki',
    keyword: 'Hinauspalvelu Helsinki',
    href: '/services/hinauspalvelu-helsinki',
    title: 'Hinauspalvelu Helsinki | Wrench24 24/7 hinaus',
    h1: 'Hinauspalvelu Helsinki — nopea apu 24/7',
    description:
      'Hinauspalvelu Helsinki Wrench24:lta. Nopea hinaus Kampissa, Kalliossa, Pasilassa, Itäkeskuksessa ja koko pääkaupunkiseudulla. 24/7.',
    goal: 'Pääsivu hinauspalvelulle Helsingissä',
    icon: '🚙',
  },
  {
    priority: 2,
    slug: 'hinauspalvelu-helsinki-hinta',
    keyword: 'Hinauspalvelu Helsinki hinta',
    href: '/services/hinauspalvelu-helsinki-hinta',
    title: 'Hinauspalvelu Helsinki hinta | Selkeä hinnasto',
    h1: 'Hinauspalvelu Helsinki hinta — mitä hinaus maksaa?',
    description:
      'Hinauspalvelu Helsinki hinta: paikallinen hinaus alkaen 69 €. Katso hinnasto Espoo, Vantaa ja kaupunginosat. Wrench24.',
    goal: 'Hintasivu',
    icon: '💶',
  },
  {
    priority: 3,
    slug: 'auton-hinauspalvelu-helsinki',
    keyword: 'Auton hinauspalvelu Helsinki',
    href: '/services/auton-hinauspalvelu-helsinki',
    title: 'Auton hinauspalvelu Helsinki | Kuljetus & lavakuljetus',
    h1: 'Auton hinauspalvelu Helsinki — turvallinen kuljetus',
    description:
      'Auton hinauspalvelu Helsinki: lavakuljetus, hinaus ja auton siirto korjaamolle. Helsinki, Espoo, Vantaa. Wrench24 24/7.',
    goal: 'Autonkuljetussivu',
    icon: '🚛',
  },
  {
    priority: 4,
    slug: 'halvin-hinaus-helsinki',
    keyword: 'Halvin hinaus Helsinki',
    href: '/services/halvin-hinaus-helsinki',
    title: 'Halvin hinaus Helsinki | Vertaa kustannuksia',
    h1: 'Halvin hinaus Helsinki — vertaa hintoja',
    description:
      'Halvin hinaus Helsinki: vertaa kustannuksia, vältä piilomaksut. Wrench24 tarjoaa selkeän hinnan ennen lähtöä.',
    goal: 'Hintavertailu',
    icon: '📉',
  },
  {
    priority: 5,
    slug: 'hinauspalvelu-hinta',
    keyword: 'Hinauspalvelu hinta',
    href: '/services/hinauspalvelu-hinta',
    title: 'Hinauspalvelu hinta | Opas hinnoitteluun',
    h1: 'Hinauspalvelu hinta — opas kuljettajalle',
    description:
      'Hinauspalvelu hinta: mistä hinta muodostuu? Matka, ajoneuvotyyppi ja aika. Helsinki-opas Wrench24:lta.',
    goal: 'Hintojen opas',
    icon: '📋',
  },
  {
    priority: 6,
    slug: 'tiepalvelu-helsinki',
    keyword: 'Tiepalvelu Helsinki',
    href: '/services/tiepalvelu-helsinki',
    title: 'Tiepalvelu Helsinki | Akku, rengas & polttoaine',
    h1: 'Tiepalvelu Helsinki — apua paikan päällä',
    description:
      'Tiepalvelu Helsinki: akkuapu, renkaanvaihto, polttoaineapu ja ovenavaus. Korjaus paikan päällä — hinaus vain jos tarvitaan.',
    goal: 'Tiepalvelu paikan päällä',
    icon: '🧰',
  },
  {
    priority: 7,
    slug: '24h-hinaus-helsinki',
    keyword: 'Hinaus 24h Helsinki',
    href: '/services/24h-hinaus-helsinki',
    title: 'Hinaus 24h Helsinki | Apua myös öisin',
    h1: 'Hinaus 24h Helsinki — apua vuorokauden ympäri',
    description:
      'Hinaus 24h Helsinki: ohjeet yö- ja viikonlopputilauksiin, mitä tietoja tarvitaan ja milloin kannattaa tilata heti.',
    goal: 'Ympärivuorokautinen hinaus',
    icon: '🌙',
  },
  {
    priority: 8,
    slug: 'auton-hinaus-helsinki',
    keyword: 'Auton hinaus Helsinki',
    href: '/services/auton-hinaus-helsinki',
    title: 'Auton hinaus Helsinki | Siirto korjaamolle',
    h1: 'Auton hinaus Helsinki — rikkinäisen auton siirto',
    description:
      'Auton hinaus Helsinki: rikkinäisen tai liikkumattoman auton kuljetus korjaamolle. Vaiheet tilauksesta lastaukseen.',
    goal: 'Rikkinäisen auton siirto',
    icon: '🚗',
  },
  {
    priority: 9,
    slug: 'akkuapu-helsinki',
    keyword: 'Akkuapu Helsinki',
    href: '/services/akkuapu-helsinki',
    title: 'Akkuapu Helsinki | Starttiapu 24/7',
    h1: 'Akkuapu Helsinki — starttiapu ja akun vaihto',
    description:
      'Akkuapu Helsinki: starttiapu, heikon akun arviointi ja akun vaihto paikan päällä. Kun auto ei käynnisty — Wrench24.',
    goal: 'Starttiapu ja akkujen vaihto',
    icon: '🔋',
  },
];

export function getSeoPageBySlug(slug) {
  return seoPages.find((p) => p.slug === slug);
}

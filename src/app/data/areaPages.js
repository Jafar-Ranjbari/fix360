/**
 * Helsinki-alueiden palvelusivut — uniikki sisältö, FAQ ja kommentit
 */
export const areaPages = [
  {
    slug: 'helsinki-keskusta',
    name: 'Helsinki Keskusta',
    keyword: 'Hinauspalvelu Helsinki Keskusta',
    title: 'Hinauspalvelu Helsinki Keskusta | Wrench24 24/7',
    h1: 'Hinauspalvelu Helsinki Keskusta — nopea apu 24/7',
    description:
      'Hinauspalvelu Helsinki Keskustassa. Nopea hinaus, lavakuljetus ja akkuapu ydinkeskustassa. Wrench24 24/7.',
    intro:
      'Helsinki Keskusta on tiheää liikennettä ja kapeita katuja. Wrench24 tuntee keskustan reitit ja saapuu usein 15–25 minuutissa. Hinaus, lavakuljetus ja starttiapu ilman turhaa odottelua.',
    distance: '5–10',
    duration: '15–25 min',
    priceFrom: '69',
    landmarks: ['Rautatientori', 'Esplanadi', 'Kauppatori', 'Stockmann'],
    faqItems: [
      {
        question: 'Kuinka nopeasti hinaus saapuu Helsinki Keskustaan?',
        answer:
          'Tyypillisesti 15–25 minuuttia. Ruuhka-aikaan voi kestää hieman pidempään, mutta ilmoitamme arvioidun ajan heti.',
      },
      {
        question: 'Voitteko hakea auton parkkihallista keskustassa?',
        answer:
          'Kyllä, jos halli sallii hinauskaluston. Kerro kerros ja sisäänkäynti tilauksen yhteydessä.',
      },
      {
        question: 'Mikä on hinauspalvelu Helsinki Keskusta hinta?',
        answer:
          'Paikallinen hinaus keskustassa alkaa noin 69 €. Saat tarkan hinnan ennen lähtöä.',
      },
    ],
    comments: [
      {
        id: 1,
        name: 'Pekka Hämäläinen',
        rating: 5,
        date: '2026-09-12',
        text: 'Auto sammui Esplanadin lähellä. Hinaus tuli nopeasti eikä tukkunut katua turhaan.',
      },
      {
        id: 2,
        name: 'Liisa Korpela',
        rating: 5,
        date: '2026-08-01',
        text: 'Lavakuljetus keskustasta korjaamolle — hinta selkeä, kuski ammattilainen.',
      },
    ],
  },
  {
    slug: 'kamppi',
    name: 'Kamppi',
    keyword: 'Hinauspalvelu Kamppi',
    title: 'Hinauspalvelu Kamppi Helsinki | Wrench24',
    h1: 'Hinauspalvelu Kamppi — Helsinki 24/7',
    description:
      'Hinauspalvelu Kampissa Helsingissä. Nopea apu Kampin keskuksen, Fredan ja Bulevardin alueella. Wrench24.',
    intro:
      'Kamppi on yksi Helsingin vilkkaimmista alueista. Wrench24 tarjoaa hinauspalvelua Kampissa ympäri vuorokauden — bussiterminaalin, kauppakeskuksen ja asuinalueiden läheisyydessä.',
    distance: '5–12',
    duration: '15–25 min',
    priceFrom: '69',
    landmarks: ['Kampin keskus', 'Narinkkatori', 'Fredrikinkatu', 'Bulevardi'],
    faqItems: [
      {
        question: 'Toimitteko Kampin parkkihalleissa?',
        answer:
          'Kyllä, kun tila riittää kalustolle. Ilmoita hallin nimi ja sisäänajoreitti.',
      },
      {
        question: 'Voinko odottaa sisätiloissa apua?',
        answer:
          'Suosittelemme turvallista odotuspaikkaa. Saat ilmoituksen kun teknikko on perillä.',
      },
      {
        question: 'Onko yöhinaus kalliimpi Kampissa?',
        answer:
          'Yö- ja pyhälisä kerrotaan tarjouksessa etukäteen. Perushinta paikalliselle hinaukselle alkaa 69 €.',
      },
    ],
    comments: [
      {
        id: 1,
        name: 'Maria Lehtonen',
        rating: 5,
        date: '2026-09-05',
        text: 'Rengas puhkesi Fredalla. Vaihto tehtiin paikan päällä — ei tarvinnut hinausa.',
      },
      {
        id: 2,
        name: 'Jussi Aalto',
        rating: 4,
        date: '2026-07-22',
        text: 'Akku loppu Kampin hallissa. Starttiapu tuli noin 20 minuutissa.',
      },
    ],
  },
  {
    slug: 'kallio',
    name: 'Kallio',
    keyword: 'Hinauspalvelu Kallio',
    title: 'Hinauspalvelu Kallio Helsinki | Wrench24',
    h1: 'Hinauspalvelu Kallio — nopea hinaus 24/7',
    description:
      'Hinauspalvelu Kalliossa. Sörnäinen, Harju ja ympäröivät kadut. Wrench24 hinaus Helsinki.',
    intro:
      'Kallion kapeat kadut vaativat paikallistuntemusta. Wrench24 hoitaa hinauksen ja lavakuljetuksen Kalliossa turvallisesti — myös iltaisin ja viikonloppuisin.',
    distance: '6–12',
    duration: '15–25 min',
    priceFrom: '69',
    landmarks: ['Senaatintori–Kallio', 'Karhupuisto', 'Hämeentie', 'Sörnäinen'],
    faqItems: [
      {
        question: 'Pääseekö hinausauto Kallion pienille kaduille?',
        answer:
          'Kyllä. Käytämme tilanteeseen sopivaa kalustoa. Kerro tarkka katuosoite ja mahdolliset rajoitukset.',
      },
      {
        question: 'Voitteko viedä auton suoraan korjaamolle Kalliosta?',
        answer:
          'Kyllä — kerro kohdeosoite tilauksessa, niin kuljetamme perille.',
      },
      {
        question: 'Paljonko hinaus Kallioon maksaa?',
        answer:
          'Paikallinen hinaus alkaa noin 69 €. Saat kiinteän arvion ennen työn aloitusta.',
      },
    ],
    comments: [
      {
        id: 1,
        name: 'Sanni Mäkelä',
        rating: 5,
        date: '2026-08-18',
        text: 'Polttoaine loppui Hämeentiellä. Kanisteri tuli nopeasti, jatkoin matkaa heti.',
      },
      {
        id: 2,
        name: 'Tomi Saarinen',
        rating: 5,
        date: '2026-06-30',
        text: 'Lavakuljetus Kalliosta — auto kiinnitettiin huolellisesti, suosittelen.',
      },
    ],
  },
  {
    slug: 'toolo',
    name: 'Töölö',
    keyword: 'Hinauspalvelu Töölö',
    title: 'Hinauspalvelu Töölö Helsinki | Wrench24',
    h1: 'Hinauspalvelu Töölö — Helsinki 24/7',
    description:
      'Hinauspalvelu Töölössä. Etu-Töölö, Taka-Töölö ja Mannerheimintie. Wrench24 hinaus.',
    intro:
      'Töölössä palvelemme sekä asuinkatuja että Mannerheimintien varsia. Automaattivaihteiset autot kuljetetaan tarvittaessa lavalla — turvallisesti ja selkeällä hinnalla.',
    distance: '6–14',
    duration: '15–30 min',
    priceFrom: '72',
    landmarks: ['Mannerheimintie', 'Töölöntori', 'Olympiastadion', 'Sibelius-monumentti'],
    faqItems: [
      {
        question: 'Sopiiko lava Töölön kapeille kaduille?',
        answer:
          'Usein kyllä. Jos tila on tiukka, sovimme turvallisen noutopaikan läheltä.',
      },
      {
        question: 'Teettekö akkuapua Töölössä yöllä?',
        answer:
          'Kyllä, 24/7. Yölisä ilmoitetaan etukäteen tarjouksessa.',
      },
      {
        question: 'Voinko tilata vain lavakuljetuksen?',
        answer:
          'Kyllä. Auton hinauspalvelu Töölöstä korjaamolle onnistuu lavalla.',
      },
    ],
    comments: [
      {
        id: 1,
        name: 'Helena Koskela',
        rating: 5,
        date: '2026-09-01',
        text: 'Automaatti meni lavalle Töölöstä. Hinta kerrottiin heti, ei yllätyksiä.',
      },
      {
        id: 2,
        name: 'Marko Vainio',
        rating: 4,
        date: '2026-07-11',
        text: 'Jarruvika Mannerheimintiellä — hinaus saapui reilusti alle puolessa tunnissa.',
      },
    ],
  },
  {
    slug: 'pasila',
    name: 'Pasila',
    keyword: 'Hinauspalvelu Pasila',
    title: 'Hinauspalvelu Pasila Helsinki | Wrench24',
    h1: 'Hinauspalvelu Pasila — nopea apu 24/7',
    description:
      'Hinauspalvelu Pasilassa. Tripla, ratapiha ja toimistoalueet. Wrench24 Helsinki.',
    intro:
      'Pasila on liikenteen solmukohta. Wrench24 tarjoaa hinauspalvelua Triplan ympäristössä, toimistokaduilla ja asuinalueilla — päivällä ja yöllä.',
    distance: '7–15',
    duration: '15–30 min',
    priceFrom: '72',
    landmarks: ['Tripla', 'Pasilan asema', 'Messukeskus', 'Ratapihantie'],
    faqItems: [
      {
        question: 'Löydättekö Triplan parkkihallit?',
        answer:
          'Kyllä. Kerro hallin nimi ja sisäänajo — opastamme tarvittaessa puhelimitse.',
      },
      {
        question: 'Kuinka nopeasti apu tulee Pasilaan?',
        answer:
          'Yleensä 15–30 minuuttia. Saat saapumisajan heti tilauksen jälkeen.',
      },
      {
        question: 'Voitteko hakea pakettiauton Pasilasta?',
        answer:
          'Kyllä, kevyemmät hyötyajoneuvot onnistuvat. Kerro merkki ja mitat etukäteen.',
      },
    ],
    comments: [
      {
        id: 1,
        name: 'Rita Nieminen',
        rating: 5,
        date: '2026-08-25',
        text: 'Puolenyön jälkeen Pasila — hinaus tuli nopeasti, ammattimaista palvelua.',
      },
      {
        id: 2,
        name: 'Arttu Laakso',
        rating: 5,
        date: '2026-06-17',
        text: 'Akkuapu Triplan hallissa. Selkeä hinta ja nopea suoritus.',
      },
    ],
  },
  {
    slug: 'lauttasaari',
    name: 'Lauttasaari',
    keyword: 'Hinauspalvelu Lauttasaari',
    title: 'Hinauspalvelu Lauttasaari | Wrench24 Helsinki',
    h1: 'Hinauspalvelu Lauttasaari — 24/7',
    description:
      'Hinauspalvelu Lauttasaarella. Silta, Katajaharju ja asuinalueet. Wrench24.',
    intro:
      'Lauttasaari vaatii usein nopeaa reagointia sillan ja asuinalueiden välillä. Wrench24 hoitaa hinauksen ja renkaanvaihdon saarella turvallisesti.',
    distance: '8–16',
    duration: '20–35 min',
    priceFrom: '75',
    landmarks: ['Lauttasaaren silta', 'Lauttasaarentie', 'Katajaharju', 'Vattuniemi'],
    faqItems: [
      {
        question: 'Tuleeko hinaus sillan yli Lauttasaareen?',
        answer:
          'Kyllä. Palvelemme koko saarta — kerro tarkka osoite saapumisen nopeuttamiseksi.',
      },
      {
        question: 'Voitteko vaihtaa renkaan Lauttasaarella?',
        answer:
          'Kyllä, jos vararengas tai uusi rengas on saatavilla. Muuten järjestämme hinauksen.',
      },
      {
        question: 'Mikä on tyypillinen hinta Lauttasaarella?',
        answer:
          'Paikallinen hinaus alkaa noin 75 €. Saat tarkan tarjouksen ennen lähtöä.',
      },
    ],
    comments: [
      {
        id: 1,
        name: 'Noora Eloranta',
        rating: 5,
        date: '2026-08-21',
        text: 'Rengas hajosi sillan jälkeen. Vaihto tehtiin siististi reunakaistalle.',
      },
      {
        id: 2,
        name: 'Kimmo Heikkinen',
        rating: 4,
        date: '2026-05-20',
        text: 'Hinaus Lauttasaaresta korjaamolle — sujuvaa ja rehellistä hinnoittelua.',
      },
    ],
  },
  {
    slug: 'kalasatama',
    name: 'Kalasatama',
    keyword: 'Hinauspalvelu Kalasatama',
    title: 'Hinauspalvelu Kalasatama Helsinki | Wrench24',
    h1: 'Hinauspalvelu Kalasatama — nopea apu',
    description:
      'Hinauspalvelu Kalasatamassa. Redi, tornitalot ja rantareitit. Wrench24 Helsinki.',
    intro:
      'Kalasatama kasvaa nopeasti. Wrench24 tuntee Redin ympäristön ja uudet asuinkadut — hinaus ja starttiapu ilman turhaa etsintää.',
    distance: '7–14',
    duration: '15–30 min',
    priceFrom: '72',
    landmarks: ['Redi', 'Kalasataman metro', 'Sompasaaari', 'Verkkosaari'],
    faqItems: [
      {
        question: 'Toimitteko Redin parkkihalleissa?',
        answer:
          'Kyllä. Kerro hallitaso ja sisäänkäynti — saapuminen sujuu nopeammin.',
      },
      {
        question: 'Onko palvelu auki pyhinä Kalasatamassa?',
        answer:
          'Kyllä, 24/7 myös pyhinä. Mahdollinen pyhälisä kerrotaan etukäteen.',
      },
      {
        question: 'Voinko saada vain starttiapua?',
        answer:
          'Kyllä. Jos akku on heikko, vaihto tai starttiapu riittää usein ilman hinausa.',
      },
    ],
    comments: [
      {
        id: 1,
        name: 'Otto Salmi',
        rating: 5,
        date: '2026-09-03',
        text: 'Akku tyhjeni Kalasatamassa aamuruuhkassa. Auto käynnistyi viidessä minuutissa.',
      },
      {
        id: 2,
        name: 'Emilia Räsänen',
        rating: 5,
        date: '2026-07-08',
        text: 'Hinaus Redin läheltä — kuski löysi perille heti ja hinta piti.',
      },
    ],
  },
  {
    slug: 'malmi',
    name: 'Malmi',
    keyword: 'Hinauspalvelu Malmi',
    title: 'Hinauspalvelu Malmi Helsinki | Wrench24',
    h1: 'Hinauspalvelu Malmi — Helsinki 24/7',
    description:
      'Hinauspalvelu Malmilla. Malmin asema, lentokenttäalue ja koillinen Helsinki. Wrench24.',
    intro:
      'Malmi ja koillinen Helsinki kuuluvat päivystykseemme. Hinauspalvelu Malmilla on nopea vaihtoehto sekä kaupunkikaduilla että isommilla väylillä.',
    distance: '10–18',
    duration: '20–35 min',
    priceFrom: '79',
    landmarks: ['Malmin asema', 'Malmintori', 'Longinoja', 'Tattariharju'],
    faqItems: [
      {
        question: 'Kuinka kauan saapuminen Malmille kestää?',
        answer:
          'Tyypillisesti 20–35 minuuttia sijainnista ja liikenteestä riippuen.',
      },
      {
        question: 'Voitteko kuljettaa auton Malmilta keskustaan?',
        answer:
          'Kyllä. Hinta perustuu matkaan — saat arvion ennen lähtöä.',
      },
      {
        question: 'Teettekö renkaanvaihtoa Malmilla?',
        answer:
          'Kyllä, kun se on turvallista tien reunassa. Muuten järjestämme hinauksen.',
      },
    ],
    comments: [
      {
        id: 1,
        name: 'Jari Tolonen',
        rating: 5,
        date: '2026-08-10',
        text: 'Hinaus Malmilta korjaamolle. Saapuminen noin 25 min, hyvä kommunikaatio.',
      },
      {
        id: 2,
        name: 'Pauliina Metsä',
        rating: 4,
        date: '2026-06-03',
        text: 'Yöhinaus Malmilla — tuli luvatussa ajassa, suosittelen.',
      },
    ],
  },
  {
    slug: 'herttoniemi',
    name: 'Herttoniemi',
    keyword: 'Hinauspalvelu Herttoniemi',
    title: 'Hinauspalvelu Herttoniemi | Wrench24 Helsinki',
    h1: 'Hinauspalvelu Herttoniemi — 24/7',
    description:
      'Hinauspalvelu Herttoniemessä. Metro, yritysalue ja asuinalueet. Wrench24.',
    intro:
      'Herttoniemi yhdistää asuinalueet ja yrityskadut. Wrench24 tarjoaa hinauspalvelua Herttoniemessä selkeällä hinnalla — vertailun arvoinen vaihtoehto.',
    distance: '9–16',
    duration: '20–35 min',
    priceFrom: '75',
    landmarks: ['Herttoniemen metro', 'Länsi-Herttoniemi', 'Roihuvuori', 'Itäväylä'],
    faqItems: [
      {
        question: 'Onko Wrench24 edullinen vaihtoehto Herttoniemessä?',
        answer:
          'Annamme hinnan etukäteen ilman piilokuluja. Katso myös Halvin hinaus Helsinki -sivumme.',
      },
      {
        question: 'Voitteko hakea auton yritysalueelta?',
        answer:
          'Kyllä. Kerro portti tai kiinteistön nimi, niin löydämme perille.',
      },
      {
        question: 'Toimitteko Roihuvuoreen?',
        answer:
          'Kyllä — Herttoniemi ja lähiympäristö kuuluvat palvelualueeseen.',
      },
    ],
    comments: [
      {
        id: 1,
        name: 'Elias Niemi',
        rating: 5,
        date: '2026-07-02',
        text: 'Vertasin firmoja Herttoniemessä. Wrench24 antoi selkeimmän tarjouksen.',
      },
      {
        id: 2,
        name: 'Kaisa Ahlgren',
        rating: 5,
        date: '2026-05-15',
        text: 'Lavakuljetus Herttoniemestä — turvallinen kiinnitys ja ystävällinen kuski.',
      },
    ],
  },
  {
    slug: 'vuosaari',
    name: 'Vuosaari',
    keyword: 'Hinauspalvelu Vuosaari',
    title: 'Hinauspalvelu Vuosaari Helsinki | Wrench24',
    h1: 'Hinauspalvelu Vuosaari — nopea hinaus 24/7',
    description:
      'Hinauspalvelu Vuosaaressa. Satama, metro ja asuinalueet. Wrench24 Helsinki.',
    intro:
      'Vuosaari on itäisin päivystysalueemme Helsingissä. Wrench24 hoitaa hinauksen ja lavakuljetuksen Vuosaaressa — sataman ja asuinalueiden välillä.',
    distance: '12–20',
    duration: '20–35 min',
    priceFrom: '79',
    landmarks: ['Vuosaaren metro', 'Columbus', 'Satama', 'Aurinkolahti'],
    faqItems: [
      {
        question: 'Kuinka nopeasti apu saapuu Vuosaareen?',
        answer:
          'Yleensä 20–35 minuuttia. Saat saapumisajan heti tilauksen jälkeen.',
      },
      {
        question: 'Voitteko hakea auton satama-alueelta?',
        answer:
          'Kyllä, jos alueelle on ajo-oikeus. Kerro tarkka sijainti ja ohjeet.',
      },
      {
        question: 'Mikä on hinaus Vuosaaresta keskustaan?',
        answer:
          'Hinta riippuu matkasta ja kalustosta. Saat tarkan arvion ennen lähtöä.',
      },
    ],
    comments: [
      {
        id: 1,
        name: 'Onni Laitinen',
        rating: 5,
        date: '2026-05-28',
        text: 'Lavakuljetus Vuosaaresta — renkaat suojattiin huolellisesti.',
      },
      {
        id: 2,
        name: 'Minna Jokela',
        rating: 5,
        date: '2026-04-19',
        text: 'Hinaus Aurinkolahdesta. Saapui ajallaan, hinta piti paikkansa.',
      },
    ],
  },
];

export function getAreaBySlug(slug) {
  return areaPages.find((a) => a.slug === slug);
}

export function areaHref(slug) {
  return `/services/hinauspalvelu-${slug}`;
}

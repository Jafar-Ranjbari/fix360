import Link from "next/link";
import { SITE } from "../../lib/site";
import { seoPages } from "../../data/seoPages";

export const metadata = {
  title: "Tietoa Wrench24 | Hinauspalvelu Helsinki",
  description:
    "Wrench24 — hinauspalvelu Helsinki 24/7. Ammattimainen hinaus ja autonkuljetus Helsingissä ja pääkaupunkiseudulla.",
  alternates: {
    canonical: `${SITE.url}/about`,
  },
  openGraph: {
    title: "Tietoa Wrench24 — Hinauspalvelu Helsinki",
    description: "24/7 hinauspalvelu Helsingissä",
    locale: SITE.locale,
    type: "website",
    siteName: SITE.name,
  },
  robots: { index: true, follow: true },
};

export default function AboutUs() {
  return (
    <div className="p-6 max-w-4xl mx-auto leading-8" dir="ltr">
      <h1 className="text-2xl md:text-3xl font-bold mb-4">
        Tietoa Wrench24 — Hinauspalvelu Helsinki
      </h1>

      <p className="text-gray-700 mb-4">
        Wrench24 tarjoaa hinauspalvelua Helsingissä ympäri vuorokauden. Palveluihimme
        kuuluvat hinaus, lavakuljetus, akkuapu ja auton siirto korjaamolle —
        Kampista Itäkeskukseen, Espooseen ja Vantaalle.
      </p>

      <p className="text-gray-700 mb-4">
        Tavoitteemme on olla ensimmäinen valinta haulla{' '}
        <strong>Hinauspalvelu Helsinki</strong>. Katso palvelusivut:
      </p>

      <ul className="mb-6 space-y-2">
        {seoPages.map((p) => (
          <li key={p.slug}>
            <Link href={p.href} className="text-blue-700 underline">
              {p.keyword}
            </Link>
          </li>
        ))}
      </ul>

      <p className="text-gray-700 mb-2">Osoite: {SITE.address}</p>
      <p className="text-gray-700 mb-2">Sähköposti: {SITE.email}</p>
      <p className="text-gray-700 mb-2">www.wrench24.com</p>
    </div>
  );
}

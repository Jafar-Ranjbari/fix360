import Link from "next/link";
import { SITE } from "../../lib/site";
import { seoPages } from "../../data/seoPages";

export const metadata = {
  title: "Yhteystiedot Wrench24 | Hinauspalvelu Helsinki",
  description: `Hinauspalvelu Helsinki — yhteystiedot. Osoite: ${SITE.address}. www.wrench24.com`,
  alternates: {
    canonical: `${SITE.url}/contact`,
  },
  openGraph: {
    title: `Yhteystiedot Wrench24 | ${SITE.address}`,
    description: "Hinauspalvelu Helsinki 24/7",
    url: `${SITE.url}/contact`,
    locale: SITE.locale,
    type: "website",
    siteName: SITE.name,
  },
  robots: { index: true, follow: true },
};

export default function ContactUs() {
  return (
    <div className="p-6 max-w-4xl mx-auto leading-8" dir="ltr">
      <h1 className="text-2xl md:text-3xl font-bold mb-4">
        Yhteystiedot — Hinauspalvelu Helsinki
      </h1>

      <p className="text-gray-700 mb-6">
        Tarvitsetko hinauspalvelua Helsingissä? Ota yhteyttä — palvelemme 24/7
        Helsingissä, Espoossa ja Vantaalla.
      </p>

      <div className="bg-green-50 border border-green-200 rounded-2xl p-5 mb-6 space-y-2">
        <p className="text-gray-900 font-bold text-lg">
          Osoite: <span className="text-green-700">{SITE.address}</span>
        </p>
        <p className="text-gray-700">Sähköposti: {SITE.email}</p>
        <p className="text-gray-700">www.wrench24.com</p>
      </div>

      <ul className="mb-8 space-y-2 text-gray-700">
        {seoPages.map((p) => (
          <li key={p.slug}>
            •{' '}
            <Link href={p.href} className="text-blue-700 underline">
              {p.keyword}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

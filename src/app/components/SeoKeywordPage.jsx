import Link from 'next/link';
import { MapPin, CheckCircle } from 'lucide-react';
import { SITE } from '../lib/site';
import { seoPages } from '../data/seoPages';
import { areaPages, areaHref } from '../data/areaPages';
import EmergencyCTA from './EmergencyCTA';
import RequestForm from './RequestForm';
import FaqSection from './FaqSection';
import Testimonials from './Testimonials';
import pageData from '../data/dataMainPage.json';

export default function SeoKeywordPage({ page }) {
  const related = seoPages.filter((p) => p.slug !== page.slug);

  return (
    <div className="min-h-screen bg-white" dir="ltr">
      <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
        <div className="max-w-5xl mx-auto px-3 sm:px-4 py-8 sm:py-12 md:py-16">
          <p className="text-amber-400 text-sm font-semibold mb-2">
            Wrench24 · {SITE.primaryCity}
          </p>
          <h1 className="text-2xl sm:text-3xl md:text-5xl font-extrabold leading-tight mb-4">
            {page.h1}
          </h1>
          <p className="text-base sm:text-lg text-slate-300 max-w-3xl leading-relaxed">
            {page.description}
          </p>
          <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm">
            <MapPin className="h-4 w-4 text-amber-400" />
            {SITE.address} · www.wrench24.com
          </div>
        </div>
      </section>

      <article className="max-w-5xl mx-auto px-4 py-10 space-y-10">
        <section>
          <h2 className="text-2xl font-bold text-slate-900 mb-3">
            {page.keyword} — Wrench24
          </h2>
          <p className="text-slate-700 leading-8">
            Etsitkö palvelua <strong>{page.keyword}</strong>? Wrench24 tarjoaa
            ammattimaista hinauspalvelua Helsingissä ympäri vuorokauden.
            Palvelemme kaupunginosissa Kampista Vuosaareen.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-slate-900 mb-4">
            Palvelualueet — Helsinki
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {areaPages.map((area) => (
              <Link
                key={area.slug}
                href={areaHref(area.slug)}
                className="rounded-2xl border border-slate-100 bg-slate-50 p-4 text-center hover:border-amber-400 hover:shadow-md transition"
              >
                <h3 className="font-bold text-slate-900 text-sm">{area.name}</h3>
              </Link>
            ))}
          </div>
        </section>

        {page.slug.includes('hinta') || page.slug.includes('halvin') ? (
          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">
              Hinnoittelu — {page.keyword}
            </h2>
            <p className="md:hidden text-[11px] text-slate-500 mb-2 text-center">
              ← Pyyhkäise nähdäksesi kaikki sarakkeet →
            </p>
            <div className="overflow-x-auto -mx-4 px-4 sm:mx-0 sm:px-0 rounded-2xl border border-slate-200 overscroll-x-contain">
              <table className="w-full min-w-[420px] text-sm">
                <thead className="bg-slate-900 text-white">
                  <tr>
                    <th className="text-left px-4 py-3">Palvelu</th>
                    <th className="text-left px-4 py-3">Alue</th>
                    <th className="text-left px-4 py-3">Alkaen</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  <tr>
                    <td className="px-4 py-3 font-medium">Paikallinen hinaus</td>
                    <td className="px-4 py-3">Helsinki kaupunki</td>
                    <td className="px-4 py-3 font-bold text-green-700">69 €</td>
                  </tr>
                  <tr className="bg-slate-50">
                    <td className="px-4 py-3 font-medium">Hinaus Espoo / Vantaa</td>
                    <td className="px-4 py-3">Pääkaupunkiseutu</td>
                    <td className="px-4 py-3 font-bold text-green-700">85–99 €</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium">Lavakuljetus</td>
                    <td className="px-4 py-3">Helsinki</td>
                    <td className="px-4 py-3 font-bold text-green-700">99 €</td>
                  </tr>
                  <tr className="bg-slate-50">
                    <td className="px-4 py-3 font-medium">Yö / pyhä</td>
                    <td className="px-4 py-3">Kaikki alueet</td>
                    <td className="px-4 py-3 font-bold text-green-700">+15–25 %</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-sm text-slate-600">
              Saat tarkan hinnan ennen lähtöä — ei piilokuluja.
            </p>
          </section>
        ) : (
          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">
              Mitä palvelu sisältää?
            </h2>
            <ul className="space-y-3">
              {[
                'Nopea hinaus henkilöautoille Helsingissä',
                'Lavakuljetus automaattivaihteisille ja nelivetoisille',
                'Kuljetus korjaamolle tai kotiin',
                '24/7 päivystys Helsingin kaupunginosissa',
                'Selkeä hinta ennen työn aloitusta',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2 text-slate-700">
                  <CheckCircle className="h-5 w-5 text-green-600 shrink-0 mt-0.5" />
                  {item}
                </li>
              ))}
            </ul>
          </section>
        )}

        <section>
          <h2 className="text-2xl font-bold text-slate-900 mb-4">
            Liittyvät sivut
          </h2>
          <div className="grid sm:grid-cols-2 gap-3">
            {related.map((p) => (
              <Link
                key={p.slug}
                href={p.href}
                className="rounded-xl border border-slate-200 p-4 hover:border-amber-400 hover:shadow-md transition"
              >
                <span className="text-lg mr-2">{p.icon}</span>
                <span className="font-bold text-slate-900">{p.keyword}</span>
                <p className="text-xs text-slate-500 mt-1">{p.goal}</p>
              </Link>
            ))}
          </div>
        </section>
      </article>

      <FaqSection
        cityName={SITE.primaryCity}
        serviceName={page.keyword}
        faqItems={pageData.faqItems}
        siteName={SITE.name}
      />

      <Testimonials
        comments={pageData.comments}
        cityName={SITE.primaryCity}
        serviceName={page.keyword}
      />

      <RequestForm
        title={`Pyydä: ${page.keyword}`}
        cityName={SITE.primaryCity}
        serviceOptions={[page.keyword]}
      />
      <EmergencyCTA service={page.keyword} city={SITE.primaryCity} />
    </div>
  );
}

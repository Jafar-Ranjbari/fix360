import Link from 'next/link';
import { MapPin, CheckCircle, Clock } from 'lucide-react';
import { SITE } from '../lib/site';
import { helsinkiAreas } from '../lib/cities';
import { areaPages, areaHref } from '../data/areaPages';
import { seoPages } from '../data/seoPages';
import EmergencyCTA from './EmergencyCTA';
import RequestForm from './RequestForm';
import FaqSection from './FaqSection';
import Testimonials from './Testimonials';

export default function AreaServicePage({ area }) {
  const otherAreas = areaPages.filter((a) => a.slug !== area.slug);

  return (
    <div className="min-h-screen bg-white" dir="ltr">
      <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
        <div className="max-w-5xl mx-auto px-4 py-12 md:py-16">
          <p className="text-amber-400 text-sm font-semibold mb-2">
            Wrench24 · Hinauspalvelu Helsinki
          </p>
          <h1 className="text-3xl md:text-5xl font-extrabold leading-tight mb-4">
            {area.h1}
          </h1>
          <p className="text-lg text-slate-300 max-w-3xl leading-relaxed">
            {area.description}
          </p>
          <div className="mt-6 flex flex-wrap gap-3 text-sm">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2">
              <MapPin className="h-4 w-4 text-amber-400" />
              {area.name}
            </span>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2">
              <Clock className="h-4 w-4 text-amber-400" />
              {area.duration}
            </span>
            <span className="rounded-full bg-emerald-500/20 text-emerald-300 px-4 py-2 font-semibold">
              Alkaen {area.priceFrom} €
            </span>
          </div>
        </div>
      </section>

      <article className="max-w-5xl mx-auto px-4 py-10 space-y-10">
        <section>
          <h2 className="text-2xl font-bold text-slate-900 mb-3">
            {area.keyword} — Wrench24
          </h2>
          <p className="text-slate-700 leading-8">{area.intro}</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-slate-900 mb-4">
            Mitä palvelu sisältää {area.name}ssa?
          </h2>
          <ul className="space-y-3">
            {[
              `Nopea hinaus ${area.name}ssa`,
              'Lavakuljetus automaatti- ja nelivetoisille',
              'Akkuapu ja renkaanvaihto paikan päällä',
              'Kuljetus korjaamolle tai kotiin',
              'Selkeä hinta ennen lähtöä',
            ].map((item) => (
              <li key={item} className="flex items-start gap-2 text-slate-700">
                <CheckCircle className="h-5 w-5 text-green-600 shrink-0 mt-0.5" />
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-slate-900 mb-4">
            Tunnetut paikat — {area.name}
          </h2>
          <div className="flex flex-wrap gap-2">
            {area.landmarks.map((place) => (
              <span
                key={place}
                className="text-sm bg-slate-50 border border-slate-200 rounded-full px-3 py-1.5 text-slate-700"
              >
                {place}
              </span>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-slate-900 mb-4">
            Hinta — {area.name}
          </h2>
          <div className="overflow-x-auto rounded-2xl border border-slate-200">
            <table className="w-full text-sm">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="text-left px-4 py-3">Palvelu</th>
                  <th className="text-left px-4 py-3">Saapuminen</th>
                  <th className="text-left px-4 py-3">Alkaen</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                <tr>
                  <td className="px-4 py-3 font-medium">Paikallinen hinaus</td>
                  <td className="px-4 py-3">{area.duration}</td>
                  <td className="px-4 py-3 font-bold text-green-700">{area.priceFrom} €</td>
                </tr>
                <tr className="bg-slate-50">
                  <td className="px-4 py-3 font-medium">Lavakuljetus</td>
                  <td className="px-4 py-3">{area.duration}</td>
                  <td className="px-4 py-3 font-bold text-green-700">99 €</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-medium">Akkuapu</td>
                  <td className="px-4 py-3">{area.duration}</td>
                  <td className="px-4 py-3 font-bold text-green-700">39 €</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-sm text-slate-600">
            Katso myös{' '}
            <Link href="/services/hinauspalvelu-helsinki-hinta" className="text-blue-700 underline">
              Hinauspalvelu Helsinki hinta
            </Link>
            .
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-slate-900 mb-4">
            Muut palvelualueet
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {otherAreas.map((a) => (
              <Link
                key={a.slug}
                href={areaHref(a.slug)}
                className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-center text-sm font-semibold text-slate-800 hover:border-amber-400 hover:shadow-md transition"
              >
                {a.name}
              </Link>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-slate-900 mb-4">Liittyvät sivut</h2>
          <div className="grid sm:grid-cols-2 gap-3">
            {seoPages.slice(0, 4).map((p) => (
              <Link
                key={p.slug}
                href={p.href}
                className="rounded-xl border border-slate-200 p-4 hover:border-amber-400 transition"
              >
                <span className="mr-2">{p.icon}</span>
                <span className="font-bold text-slate-900">{p.keyword}</span>
              </Link>
            ))}
          </div>
        </section>
      </article>

      <FaqSection
        cityName={area.name}
        serviceName={area.keyword}
        faqItems={area.faqItems}
        siteName={SITE.name}
      />

      <Testimonials
        comments={area.comments}
        cityName={area.name}
        serviceName={area.keyword}
      />

      <RequestForm
        title={`Pyydä hinauspalvelua — ${area.name}`}
        cityName={area.name}
        serviceOptions={[area.keyword, 'Lavakuljetus', 'Akkuapu']}
      />
      <EmergencyCTA service="hinauspalvelua" city={area.name} />

      <div className="max-w-5xl mx-auto px-4 pb-10">
        <p className="text-xs text-slate-400 text-center">
          Palvelualueet: {helsinkiAreas.join(' · ')}
        </p>
      </div>
    </div>
  );
}

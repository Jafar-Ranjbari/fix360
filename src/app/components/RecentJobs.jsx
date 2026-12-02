import React from 'react';
import { CheckCircle2, MapPin, ShieldCheck } from 'lucide-react';
import { SITE } from '../lib/site';

export default function RecentJobs({ city = SITE.primaryCity }) {
  const jobs = [
    {
      id: 1,
      area: 'Helsinki Keskusta',
      service: 'Hinauspalvelu',
      car: 'Toyota Corolla',
      status: 'Valmis',
      desc: 'Hinaus keskustasta korjaamolle alle 25 minuutissa.',
    },
    {
      id: 2,
      area: 'Kalasatama',
      service: 'Akkuapu',
      car: 'Volkswagen Golf',
      status: 'Valmis',
      desc: 'Starttiapu Kalasatamassa aamuruuhkan aikaan.',
    },
    {
      id: 3,
      area: 'Töölö',
      service: 'Lavakuljetus',
      car: 'Volvo V60',
      status: 'Valmis',
      desc: 'Automaattivaihteinen auto lavalla Töölöstä.',
    },
    {
      id: 4,
      area: 'Lauttasaari',
      service: 'Renkaanvaihto',
      car: 'Ford Focus',
      status: 'Valmis',
      desc: 'Renkaanvaihto Lauttasaaren sillan jälkeen.',
    },
    {
      id: 5,
      area: 'Herttoniemi',
      service: 'Hinaus',
      car: 'Mercedes-Benz',
      status: 'Valmis',
      desc: 'Hinaus Herttoniemestä sovittuun korjaamoon.',
    },
    {
      id: 6,
      area: 'Vuosaari',
      service: 'Hinaus',
      car: 'Skoda Octavia',
      status: 'Valmis',
      desc: 'Lavakuljetus Vuosaaresta — turvallinen kiinnitys.',
    },
  ];

  const areas = [
    'Helsinki Keskusta',
    'Kamppi',
    'Kallio',
    'Töölö',
    'Pasila',
    'Lauttasaari',
    'Kalasatama',
    'Malmi',
    'Herttoniemi',
    'Vuosaari',
  ];

  return (
    <section
      className="w-full max-w-7xl mx-auto px-4 py-8 md:py-12 text-left"
      dir="ltr"
      aria-label={`Viimeisimmät hinauspalvelut ${city}ssa`}
    >
      <div className="bg-white border border-slate-200 rounded-3xl p-6 md:p-8 shadow-sm">
        <div className="mb-8">
          <div className="flex items-center gap-2 border-l-4 border-amber-500 pl-3 mb-2">
            <CheckCircle2 className="h-6 w-6 text-emerald-500" />
            <h2 className="text-xl md:text-2xl font-bold text-slate-900">
              Viimeisimmät hinauspalvelut Helsingissä
            </h2>
          </div>
          <p className="text-sm md:text-base text-slate-700 leading-relaxed max-w-4xl">
            Wrench24 — hinauspalvelu Helsinki 24/7. Esimerkkejä onnistuneista tehtävistä
            kaupunginosissa ja pääkaupunkiseudulla.
          </p>
        </div>

        <div className="mb-6 p-4 bg-amber-50/50 border border-amber-200 rounded-xl">
          <h3 className="text-sm font-bold text-amber-800 flex items-center gap-2 mb-2">
            <MapPin className="h-4 w-4" />
            Alueet:
          </h3>
          <div className="flex flex-wrap gap-2 text-xs text-slate-700">
            {areas.map((area) => (
              <span
                key={area}
                className="bg-white px-2.5 py-1 rounded-full border border-amber-200"
              >
                {area}
              </span>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {jobs.map((job) => (
            <article
              key={job.id}
              className="bg-slate-50/50 border border-slate-200 p-5 rounded-2xl hover:border-amber-300 hover:bg-white transition-all flex flex-col"
            >
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center gap-1.5 text-sm font-semibold text-slate-900">
                  <MapPin className="h-4 w-4 text-amber-500" />
                  <span>{job.area}</span>
                </div>
                <span className="text-xs bg-emerald-500/10 text-emerald-600 px-2.5 py-0.5 rounded-full font-bold">
                  {job.status}
                </span>
              </div>
              <h3 className="text-sm font-bold text-slate-900 mt-1">
                {job.service} — {job.area}
              </h3>
              <p className="text-xs text-slate-600 mt-1">Auto: {job.car}</p>
              <p className="text-xs text-slate-600 mt-2">{job.desc}</p>
              <div className="mt-3 pt-3 border-t border-slate-200 flex justify-end text-[10px] text-slate-400">
                <span className="flex items-center gap-1">
                  <ShieldCheck className="h-3 w-3 text-emerald-500" />
                  Vahvistettu
                </span>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8 pt-6 border-t border-slate-200 text-sm text-slate-600">
          Osoite: {SITE.address} · www.wrench24.com
        </div>
      </div>
    </section>
  );
}

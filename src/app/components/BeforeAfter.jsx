import React from 'react';
import Image from 'next/image';
import { Camera, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { SITE } from '../lib/site';

export default function BeforeAfter({ city = SITE.primaryCity }) {
  const cases = [
    {
      id: 1,
      title: 'Maastoauton kiinnitys lavalle',
      desc: 'Renkaiden kiinnitys pehmeillä hihnoilla turvallista lavakuljetusta varten.',
      beforeImg: '/images/BeforeAfter/b1.webp',
      beforeTag: 'Ennen kiinnitystä',
      afterImg: '/images/BeforeAfter/f1.webp',
      afterTag: 'Kiinnitetty turvallisesti',
    },
    {
      id: 2,
      title: 'Sähkövian korjaus paikan päällä',
      desc: 'Starttiongelman diagnosointi ja korjaus ilman kuljetusta korjaamolle.',
      beforeImg: '/images/BeforeAfter/b2.webp',
      beforeTag: 'Auto ei käynnisty',
      afterImg: '/images/BeforeAfter/f2.webp',
      afterTag: 'Käynnistys onnistui',
    },
  ];

  return (
    <section
      className="w-full max-w-6xl mx-auto px-4 py-8 md:py-12 space-y-8 text-left"
      dir="ltr"
      aria-label={`Ennen ja jälkeen — tiepalvelu ${city}`}
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-l-4 border-amber-500 pl-3">
        <div className="flex items-center gap-3">
          <div className="bg-amber-100 p-2.5 rounded-2xl">
            <Camera className="h-6 w-6 text-amber-600" />
          </div>
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900">
              Ennen ja jälkeen — FIX360 {city}ssa
            </h2>
            <p className="text-sm md:text-base text-slate-600 mt-1 leading-relaxed max-w-2xl">
              Kuljetus- ja korjaustyöt dokumentoidaan turvallisuusstandardien mukaisesti:
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {cases.map((item) => (
          <article
            key={item.id}
            className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300"
          >
            <div className="p-4 md:p-5 border-b border-slate-100">
              <h3 className="text-base md:text-lg font-bold text-slate-900">
                {item.title}
              </h3>
              <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                {item.desc}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-0">
              <div className="relative h-48 md:h-56 bg-slate-100 overflow-hidden">
                <Image
                  src={item.beforeImg}
                  alt={`Ennen: ${item.title} ${city}`}
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
                <div className="absolute top-3 left-3 bg-red-600 text-white text-[10px] md:text-xs font-bold px-2.5 py-1 rounded-full shadow-lg">
                  {item.beforeTag}
                </div>
                <div className="absolute bottom-3 left-3 bg-black/60 text-white text-[10px] px-2.5 py-0.5 rounded-full">
                  Ennen
                </div>
              </div>

              <div className="relative h-48 md:h-56 bg-slate-100 overflow-hidden">
                <Image
                  src={item.afterImg}
                  alt={`Jälkeen: ${item.title}`}
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
                <div className="absolute top-3 left-3 bg-emerald-600 text-white text-[10px] md:text-xs font-bold px-2.5 py-1 rounded-full shadow-lg flex items-center gap-1">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  {item.afterTag}
                </div>
                <div className="absolute bottom-3 left-3 bg-black/60 text-white text-[10px] px-2.5 py-0.5 rounded-full">
                  Jälkeen
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-4 bg-amber-50 border border-amber-200 rounded-2xl p-4 md:p-5">
        <ShieldCheck className="h-8 w-8 text-amber-600 flex-shrink-0" />
        <p className="text-sm text-slate-700 leading-relaxed flex-1">
          <span className="font-bold text-amber-700">Laatutakuu:</span> Palvelumme
          tehdään vastuullisesti. FIX360 <span className="font-bold">{city}</span>ssa
          on valmiina ammattikalustolla.
        </p>
      </div>
    </section>
  );
}

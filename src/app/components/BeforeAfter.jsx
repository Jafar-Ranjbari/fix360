import React from 'react';
import Image from 'next/image';
import { Camera, ShieldCheck } from 'lucide-react';
import { SITE } from '../lib/site';

function Shot({ src, alt, badge, badgeTone, label }) {
  const badgeClass =
    badgeTone === 'after'
      ? 'bg-emerald-600'
      : 'bg-red-600';

  return (
    <figure className="relative min-w-0">
      <div className="relative aspect-[4/3] sm:aspect-[16/11] bg-slate-100 overflow-hidden rounded-xl sm:rounded-none">
        <Image
          src={src}
          alt={alt}
          fill
          className="object-cover"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        />
        <span
          className={`absolute top-2 left-2 sm:top-3 sm:left-3 ${badgeClass} text-white text-[10px] sm:text-xs font-bold px-2 py-1 rounded-full shadow-lg max-w-[90%] truncate`}
        >
          {badge}
        </span>
        <span className="absolute bottom-2 left-2 sm:bottom-3 sm:left-3 bg-black/65 text-white text-[10px] font-semibold px-2 py-0.5 rounded-full">
          {label}
        </span>
      </div>
      <figcaption className="sr-only">{alt}</figcaption>
    </figure>
  );
}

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
      className="w-full max-w-6xl mx-auto px-4 py-8 md:py-12 space-y-6 sm:space-y-8 text-left"
      dir="ltr"
      aria-label={`Ennen ja jälkeen — tiepalvelu ${city}`}
    >
      <div className="flex items-start gap-3 border-l-4 border-amber-500 pl-3">
        <div className="bg-amber-100 p-2 sm:p-2.5 rounded-2xl shrink-0">
          <Camera className="h-5 w-5 sm:h-6 sm:w-6 text-amber-600" />
        </div>
        <div className="min-w-0">
          <h2 className="text-lg sm:text-2xl md:text-3xl font-bold text-slate-900 leading-snug">
            Ennen ja jälkeen — Wrench24 {city}ssa
          </h2>
          <p className="text-xs sm:text-sm md:text-base text-slate-600 mt-1 leading-relaxed max-w-2xl">
            Kuljetus- ja korjaustyöt dokumentoidaan turvallisuusstandardien mukaisesti.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
        {cases.map((item) => (
          <article
            key={item.id}
            className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm"
          >
            <div className="p-3.5 sm:p-4 md:p-5 border-b border-slate-100">
              <h3 className="text-sm sm:text-base md:text-lg font-bold text-slate-900 leading-snug">
                {item.title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                {item.desc}
              </p>
            </div>

            {/* Mobile: stack; sm+: side by side */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-0 p-2 sm:p-0">
              <Shot
                src={item.beforeImg}
                alt={`${item.title} — ennen`}
                badge={item.beforeTag}
                badgeTone="before"
                label="Ennen"
              />
              <Shot
                src={item.afterImg}
                alt={`${item.title} — jälkeen`}
                badge={item.afterTag}
                badgeTone="after"
                label="Jälkeen"
              />
            </div>
          </article>
        ))}
      </div>

      <div className="flex items-start sm:items-center gap-3 bg-amber-50 border border-amber-200 rounded-2xl p-3.5 sm:p-4 md:p-5">
        <ShieldCheck className="h-7 w-7 sm:h-8 sm:w-8 text-amber-600 flex-shrink-0" />
        <p className="text-xs sm:text-sm text-slate-700 leading-relaxed min-w-0">
          <span className="font-bold text-amber-700">Laatutakuu:</span> Palvelumme
          tehdään vastuullisesti. Wrench24 <span className="font-bold">{city}</span>ssa
          on valmiina ammattikalustolla.
        </p>
      </div>
    </section>
  );
}

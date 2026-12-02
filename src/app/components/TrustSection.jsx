import React from 'react';
import {
  ShieldCheck,
  Award,
  FileText,
} from 'lucide-react';
import { SITE } from '../lib/site';

export default function TrustSection({
  city = SITE.primaryCity,
  serviceName = 'Wrench24',
}) {
  const credentials = [
    {
      title: 'Ammattimainen toiminta',
      desc: `${serviceName} tarjoaa turvallista hinaus- ja tiepalvelua ${city}ssa sekä muualla Suomessa alan käytäntöjen mukaisesti.`,
      id: 'Laatu',
    },
    {
      title: 'Vastuuvakuutus',
      desc: `Kuljetettavat ajoneuvot kuuluvat vastuuvakuutuksen piiriin. Mahdolliset vahingot käsitellään vakuutusehtojen mukaan.`,
      id: 'Turva',
    },
    {
      title: 'Koulutettu henkilöstö',
      desc: `${serviceName}-tiimillä on kokemus henkilö- ja hyötyajoneuvoista sekä modernista kalustosta.`,
      id: 'Osaaminen',
    },
  ];

  const trustBadges = [
    {
      icon: Award,
      text: `Laadukas ${serviceName}-palvelu`,
      color: 'text-amber-500',
    },
    {
      icon: ShieldCheck,
      text: `Turvallinen kuljetus ${city}`,
      color: 'text-emerald-600',
    },
    {
      icon: FileText,
      text: `24/7 asiakaspalvelu`,
      color: 'text-blue-600',
    },
  ];

  return (
    <section
      dir="ltr"
      aria-label={`${serviceName} luottamus`}
      className="w-full max-w-6xl mx-auto px-4 py-8 md:py-12"
    >
      <div className="bg-white border border-slate-200 rounded-3xl p-6 md:p-8 shadow-sm hover:shadow-lg transition-all duration-300">
        <div className="text-center mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900">
            Miksi luottaa {serviceName}en?
          </h2>
          <p className="mt-2 text-slate-600">
            Selkeä palvelu, nopea saapuminen ja ammattikalusto {city}ssa.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {credentials.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-slate-100 bg-slate-50 p-5"
            >
              <span className="text-xs font-bold text-amber-600 uppercase tracking-wide">
                {item.id}
              </span>
              <h3 className="mt-2 font-bold text-slate-900">{item.title}</h3>
              <p className="mt-2 text-sm text-slate-600 leading-6">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap justify-center gap-4">
          {trustBadges.map((badge) => {
            const Icon = badge.icon;
            return (
              <div
                key={badge.text}
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700"
              >
                <Icon className={`h-5 w-5 ${badge.color}`} />
                {badge.text}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

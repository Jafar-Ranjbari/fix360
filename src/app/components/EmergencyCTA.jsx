import React from 'react';
import { MapPin, ShieldCheck } from 'lucide-react';
import { SITE } from '../lib/site';

export default function EmergencyCTA({
  service = 'tiepalvelua',
  city = SITE.primaryCity,
}) {
  return (
    <section
      className="w-full max-w-7xl mx-auto px-4 py-8 md:py-12"
      dir="ltr"
      aria-label="Wrench24 yhteystiedot"
    >
      <div className="bg-gradient-to-br from-amber-500 to-amber-600 rounded-3xl p-6 md:p-10 text-slate-950 text-left space-y-6 relative overflow-hidden shadow-xl shadow-amber-500/20">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#000000_1px,transparent_1px)] [background-size:20px_20px]" />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-1 bg-slate-950/10 text-slate-950 font-bold px-3 py-1 rounded-full text-xs">
              <ShieldCheck className="h-4 w-4" />
              <span>Turvallinen, nopea ja selkeä hinnoittelu</span>
            </div>
            <h2 className="text-xl md:text-2xl lg:text-3xl font-extrabold text-slate-950 leading-tight">
              Tarvitsetko {service}a heti{city ? ` ${city}ssa` : ''}?
            </h2>
            <p className="text-sm md:text-base text-slate-900 leading-relaxed font-medium">
              Wrench24-tiimit ovat valmiina ympäri vuorokauden. Löydät meidät osoitteesta {SITE.address}.
            </p>
          </div>

          <div className="flex-shrink-0">
            <div className="inline-flex items-center gap-3 bg-slate-950 text-amber-500 font-extrabold px-6 py-4 md:px-8 md:py-5 rounded-2xl shadow-2xl text-sm md:text-base">
              <MapPin className="h-5 w-5 md:h-6 md:w-6" />
              <span>{SITE.address}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

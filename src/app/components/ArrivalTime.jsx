import React from 'react';
import { Clock, Navigation, MapPin, CheckCircle, Shield } from 'lucide-react';
import { SITE } from '../lib/site';

export default function ArrivalTime({ city = SITE.primaryCity }) {
  const data = {
    title: `Arvioitu saapumisaika ${city}ssa`,
    description: `Älykkään tiimien sijoittelun ansiosta saapumisaika ${city}n alueella on minimoitu. Keskimääräinen saapuminen alle 30 minuuttia.`,
    minutesValue: 25,
  };

  return (
    <section
      className="w-full max-w-6xl mx-auto px-4 py-8 md:py-12 text-left"
      dir="ltr"
      aria-label={`Arvioitu saapumisaika ${city}`}
    >
      <div className="bg-gradient-to-br from-slate-50 to-white border border-slate-200 rounded-3xl p-4 sm:p-6 md:p-8 shadow-sm hover:shadow-md transition-shadow duration-300 overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 sm:gap-6">
          <div className="space-y-2 max-w-2xl min-w-0">
            <div className="flex items-start sm:items-center gap-2 border-l-4 border-amber-500 pl-3">
              <Clock className="h-5 w-5 sm:h-6 sm:w-6 text-amber-500 animate-pulse shrink-0 mt-0.5 sm:mt-0" />
              <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-slate-900 leading-snug">
                {data.title}
              </h2>
            </div>
            <p className="text-xs sm:text-sm md:text-base text-slate-600 leading-relaxed pl-3 sm:pl-4">
              {data.description}
            </p>
          </div>

          <div className="flex flex-col items-center gap-3 bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 md:p-6 shadow-sm flex-shrink-0 w-full sm:w-auto sm:min-w-[180px] self-stretch sm:self-center md:self-auto">
            <div className="flex items-center gap-3 sm:gap-4">
              <div className="relative shrink-0">
                <div className="h-14 w-14 sm:h-16 sm:w-16 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 text-white flex items-center justify-center font-extrabold text-xl sm:text-2xl shadow-lg shadow-amber-200/50">
                  {data.minutesValue}
                </div>
                <div className="absolute inset-0 rounded-full border-2 border-amber-300/30 animate-ping" />
              </div>
              <div className="min-w-0">
                <span className="text-sm font-bold text-slate-900 block">
                  min keskimäärin
                </span>
                <span className="text-xs text-slate-500 flex items-center gap-1">
                  <Navigation className="h-3 w-3 text-amber-500 shrink-0" />
                  Nopea lähtö GPS:llä
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3 pt-2 border-t border-slate-100 w-full justify-center">
              <span className="flex items-center gap-1 text-[10px] text-emerald-600">
                <CheckCircle className="h-3 w-3" />
                Nopea apu
              </span>
              <span className="w-px h-4 bg-slate-200" />
              <span className="flex items-center gap-1 text-[10px] text-emerald-600">
                <Shield className="h-3 w-3" />
                Turvallinen
              </span>
            </div>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-slate-200">
          <div className="flex items-center gap-3 bg-amber-50 rounded-xl p-3">
            <MapPin className="h-5 w-5 text-amber-600 flex-shrink-0" />
            <div>
              <p className="text-xs text-slate-500">Kaupunkialue</p>
              <p className="text-sm font-bold text-slate-900">Koko {city}</p>
            </div>
          </div>
          <div className="flex items-center gap-3 bg-amber-50 rounded-xl p-3">
            <Navigation className="h-5 w-5 text-amber-600 flex-shrink-0" />
            <div>
              <p className="text-xs text-slate-500">Paikannus</p>
              <p className="text-sm font-bold text-slate-900">Tarkka GPS</p>
            </div>
          </div>
          <div className="flex items-center gap-3 bg-amber-50 rounded-xl p-3">
            <Clock className="h-5 w-5 text-amber-600 flex-shrink-0" />
            <div>
              <p className="text-xs text-slate-500">Palvelu</p>
              <p className="text-sm font-bold text-slate-900">24/7 joka päivä</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

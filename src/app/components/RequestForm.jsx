import React from 'react';
import { Clock, Mail, MapPin } from 'lucide-react';
import { SITE } from '../lib/site';

export default function RequestForm({
  cityName = SITE.primaryCity,
  title = 'Pyydä tiepalvelua',
  serviceOptions = [],
  success = false,
}) {
  return (
    <section
      className="w-full max-w-7xl mx-auto px-4 py-8 md:py-12 text-left"
      dir="ltr"
      aria-label="Yhteydenotto Wrench24"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 space-y-6">
          <div className="space-y-2 border-l-4 border-amber-500 pl-3">
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900">
              Yhteys Wrench24-keskukseen
            </h2>
            <p className="text-sm md:text-base text-slate-600 leading-relaxed max-w-2xl">
              Nopea 24/7-palvelu kuljettajille {cityName}ssa ja lähialueilla.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-white border border-slate-200 p-5 rounded-2xl flex gap-3 items-start shadow-sm hover:shadow-md transition-shadow">
              <MapPin className="h-5 w-5 text-amber-500 flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="text-sm font-bold text-slate-900">Osoite</h4>
                <p className="text-sm text-slate-600 mt-1">{SITE.address}</p>
                <span className="text-[10px] text-amber-600">www.wrench24.com</span>
              </div>
            </div>

            <div className="bg-white border border-slate-200 p-5 rounded-2xl flex gap-3 items-start shadow-sm hover:shadow-md transition-shadow">
              <Clock className="h-5 w-5 text-amber-500 flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="text-sm font-bold text-slate-900">Aukiolo</h4>
                <p className="text-sm text-slate-600 mt-1">24/7 / joka päivä</p>
                <span className="text-[10px] text-slate-500">Myös pyhinä</span>
              </div>
            </div>

            <div className="bg-white border border-slate-200 p-5 rounded-2xl flex gap-3 items-start shadow-sm hover:shadow-md transition-shadow">
              <MapPin className="h-5 w-5 text-amber-500 flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="text-sm font-bold text-slate-900">Palvelualue</h4>
                <p className="text-sm text-slate-600 mt-1">{cityName} & ympäristö</p>
                <span className="text-[10px] text-slate-500">Kaupunki ja tiet</span>
              </div>
            </div>

            <div className="bg-white border border-slate-200 p-5 rounded-2xl flex gap-3 items-start shadow-sm hover:shadow-md transition-shadow">
              <Mail className="h-5 w-5 text-amber-500 flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="text-sm font-bold text-slate-900">Sähköposti</h4>
                <p className="text-sm text-slate-600 mt-1 font-mono">{SITE.email}</p>
                <span className="text-[10px] text-slate-500">Kirjallinen pyyntö</span>
              </div>
            </div>
          </div>

          <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 text-sm text-slate-700 leading-relaxed">
            <span className="font-bold text-amber-700">Huom:</span>{' '}
            Wrench24 tarjoaa hinauksen, lavakuljetuksen, akkuavun, rengaspalvelun
            ja polttoaineavun {cityName}ssa.
            {serviceOptions.length > 0 && (
              <span> Palvelut: {serviceOptions.join(', ')}.</span>
            )}
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="bg-slate-50 border border-slate-200 p-6 rounded-3xl text-left shadow-sm">
            {success ? (
              <div className="py-8 text-center space-y-4">
                <div className="h-14 w-14 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto">
                  <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-base font-bold text-slate-900">Pyyntö vastaanotettu</h3>
                <p className="text-sm text-slate-600 leading-relaxed max-w-xs mx-auto">
                  Otamme sinuun yhteyttä mahdollisimman pian.
                </p>
                <a href="/" className="inline-block mt-2 text-amber-600 hover:text-amber-700 font-bold text-sm">
                  Palaa etusivulle
                </a>
              </div>
            ) : (
              <form action="/" method="GET" className="space-y-4">
                <h3 className="text-sm font-bold text-slate-900 mb-2 border-l-4 border-amber-500 pl-2">
                  {title}
                </h3>

                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">Nimi *</label>
                  <input
                    type="text"
                    name="name"
                    placeholder="Nimesi"
                    className="w-full border border-slate-200 bg-white rounded-xl px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">Sähköposti</label>
                  <input
                    type="email"
                    name="email"
                    placeholder="nimi@email.com"
                    className="w-full border border-slate-200 bg-white rounded-xl px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">Auton malli</label>
                  <input
                    type="text"
                    name="carModel"
                    placeholder="esim. Toyota Corolla"
                    className="w-full border border-slate-200 bg-white rounded-xl px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">Kuvaus</label>
                  <textarea
                    name="description"
                    placeholder="Kerro lyhyesti tilanteesta"
                    rows={2}
                    className="w-full border border-slate-200 bg-white rounded-xl px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:border-amber-500 resize-none"
                  />
                </div>

                <input type="hidden" name="success" value="true" />

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-slate-900 to-slate-950 hover:from-amber-500 hover:to-amber-600 hover:text-slate-950 text-white font-bold py-3 rounded-xl transition-all duration-300 text-sm flex items-center justify-center gap-1.5 cursor-pointer shadow-md"
                >
                  <span>Lähetä pyyntö</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

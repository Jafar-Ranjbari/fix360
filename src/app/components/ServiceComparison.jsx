import React from 'react';
import { HelpCircle, Check, X, ShieldAlert, Wrench, Truck, Car } from 'lucide-react';
import { SITE } from '../lib/site';

export default function ServiceComparison({ city = SITE.primaryCity }) {
  const comparisonData = [
    {
      problem: 'Moottori ylikuumenee kadulla',
      mechanic: { text: 'Ensisijainen (korjaus paikan päällä)', highlight: true },
      towTruck: { text: 'Kuljetus jos vakava vika', highlight: false },
      carrier: { text: 'Ei yleensä tarpeen', highlight: false },
    },
    {
      problem: 'Useampi rengasrikko kerralla',
      mechanic: { text: 'Mahdollinen (vaihto paikan päällä)', highlight: false },
      towTruck: { text: 'Sopii lyhyille matkoille', highlight: false },
      carrier: { text: 'Paras vaihtoehto suojaukseen', highlight: true },
    },
    {
      problem: 'Lukkiutunut pyörä tai akselivaurio',
      mechanic: { text: 'Ei korjattavissa paikan päällä', highlight: false, danger: true },
      towTruck: { text: 'Mahdollinen erikoiskalustolla', highlight: true },
      carrier: { text: 'Voi vaatia nosturia', highlight: false },
    },
    {
      problem: 'Moottori sammuu yhtäkkiä',
      mechanic: { text: 'Ensisijainen (diagnostiikka)', highlight: true },
      towTruck: { text: 'Kuljetus korjaamolle tarvittaessa', highlight: false },
      carrier: { text: 'Turvallinen kuljetus', highlight: false },
    },
    {
      problem: 'Tyhjä akku / ei käynnisty',
      mechanic: { text: 'Starttiapu tai akun vaihto', highlight: true },
      towTruck: { text: 'Ei suositella', highlight: false, danger: true },
      carrier: { text: 'Ei suositella', highlight: false, danger: true },
    },
    {
      problem: 'Neliveto / automaattivaihteisto',
      mechanic: { text: 'Pienet sähköviat ok', highlight: false },
      towTruck: { text: 'Riski vaihteistolle', highlight: false, danger: true },
      carrier: { text: 'Suositeltu turvallinen tapa', highlight: true },
    },
  ];

  return (
    <section
      className="w-full max-w-6xl mx-auto px-4 py-8 md:py-12 text-left"
      dir="ltr"
      aria-label={`Palveluiden vertailu ${city}`}
    >
      <div className="bg-white border border-slate-200 rounded-3xl p-6 md:p-8 shadow-sm hover:shadow-md transition-shadow duration-300">
        <div className="space-y-3">
          <div className="flex items-center gap-2 border-l-4 border-amber-500 pl-3">
            <div className="bg-amber-100 p-2 rounded-xl">
              <HelpCircle className="h-6 w-6 text-amber-600" />
            </div>
            <div>
              <h2 className="text-xl md:text-2xl font-bold text-slate-900">
                Valitse oikea palvelu ongelmasi mukaan — {city}
              </h2>
              <p className="text-sm md:text-base text-slate-600 mt-1 leading-relaxed">
                Vertaa yleisiä tilanteita ja löydä sopivin FIX360-palvelu:
              </p>
            </div>
          </div>
        </div>

        <div className="mt-6 overflow-x-auto -mx-6 px-6">
          <table className="w-full text-sm border-collapse min-w-[700px]">
            <thead>
              <tr className="border-b-2 border-slate-200">
                <th className="py-4 px-4 text-left font-extrabold text-slate-900 w-[240px] text-sm">
                  Ongelma
                </th>
                <th className="py-4 px-4 text-left font-extrabold bg-amber-500/5 rounded-t-xl">
                  <span className="flex items-center gap-1.5 text-amber-700">
                    <Wrench className="h-4 w-4" />
                    Mobiilikorjaus
                  </span>
                </th>
                <th className="py-4 px-4 text-left font-extrabold">
                  <span className="flex items-center gap-1.5 text-slate-700">
                    <Truck className="h-4 w-4" />
                    Hinaus
                  </span>
                </th>
                <th className="py-4 px-4 text-left font-extrabold">
                  <span className="flex items-center gap-1.5 text-slate-700">
                    <Car className="h-4 w-4" />
                    Lavakuljetus
                  </span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {comparisonData.map((row, index) => (
                <tr key={index} className="hover:bg-slate-50/70 transition-colors">
                  <td className="py-4 px-4 font-bold text-slate-800 text-xs md:text-sm">
                    {row.problem}
                  </td>
                  {[row.mechanic, row.towTruck, row.carrier].map((cell, i) => (
                    <td
                      key={i}
                      className={`py-4 px-4 text-xs md:text-sm ${
                        i === 0 ? 'bg-amber-500/5' : ''
                      } ${cell.highlight ? 'font-bold text-amber-700' : 'text-slate-600'} ${
                        cell.danger ? 'text-rose-600 line-through' : ''
                      }`}
                    >
                      <div className="flex items-center gap-1.5">
                        {cell.danger ? (
                          <X className="h-4 w-4 text-rose-500 flex-shrink-0" />
                        ) : (
                          <Check className="h-4 w-4 text-emerald-600 flex-shrink-0" />
                        )}
                        <span>{cell.text}</span>
                      </div>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-6 pt-4 border-t border-slate-200 text-xs text-slate-500">
          <span className="flex items-center gap-1.5">
            <Check className="h-4 w-4 text-emerald-600" />
            Sopiva vaihtoehto
          </span>
          <span className="flex items-center gap-1.5">
            <X className="h-4 w-4 text-rose-500" />
            Ei suositella
          </span>
          <span className="flex items-center gap-1.5">
            <span className="font-bold text-amber-700">Lihavoitu</span>
            Paras vaihtoehto
          </span>
          <span className="flex items-center gap-1.5 bg-amber-50 px-2 py-1 rounded-full">
            <ShieldAlert className="h-4 w-4 text-amber-600" />
            <span className="text-amber-700 font-bold">FIX360 {city}</span>
          </span>
        </div>

        <div className="mt-4 bg-slate-50 rounded-xl p-3 text-xs text-slate-600 leading-relaxed">
          <span className="font-bold text-slate-800">Huom:</span> Lopullinen
          valinta riippuu tilanteesta. Osoite: {SITE.address}.
        </div>
      </div>
    </section>
  );
}

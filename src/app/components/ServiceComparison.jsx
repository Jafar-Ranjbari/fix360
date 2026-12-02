import React from 'react';
import { HelpCircle, Check, X, ShieldAlert, Wrench, Truck, Car } from 'lucide-react';
import { SITE } from '../lib/site';

function CellIcon({ cell }) {
  if (cell.danger) {
    return <X className="h-4 w-4 text-rose-500 flex-shrink-0" />;
  }
  return <Check className="h-4 w-4 text-emerald-600 flex-shrink-0" />;
}

function cellClass(cell, highlightedCol = false) {
  return [
    'text-xs sm:text-sm',
    highlightedCol ? 'bg-amber-500/5' : '',
    cell.highlight ? 'font-bold text-amber-700' : 'text-slate-600',
    cell.danger ? 'text-rose-600 line-through' : '',
  ]
    .filter(Boolean)
    .join(' ');
}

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

  const columns = [
    { key: 'mechanic', label: 'Mobiilikorjaus', icon: Wrench, accent: true },
    { key: 'towTruck', label: 'Hinaus', icon: Truck, accent: false },
    { key: 'carrier', label: 'Lavakuljetus', icon: Car, accent: false },
  ];

  return (
    <section
      className="w-full max-w-6xl mx-auto px-3 sm:px-4 py-8 md:py-12 text-left"
      dir="ltr"
      aria-label={`Palveluiden vertailu ${city}`}
    >
      <div className="bg-white border border-slate-200 rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-8 shadow-sm">
        <div className="flex items-start gap-2 border-l-4 border-amber-500 pl-3">
          <div className="bg-amber-100 p-2 rounded-xl shrink-0">
            <HelpCircle className="h-5 w-5 sm:h-6 sm:w-6 text-amber-600" />
          </div>
          <div className="min-w-0">
            <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-slate-900 leading-snug">
              Valitse oikea palvelu — {city}
            </h2>
            <p className="text-sm text-slate-600 mt-1 leading-relaxed">
              Vertaa yleisiä tilanteita ja löydä sopivin Wrench24-palvelu.
            </p>
          </div>
        </div>

        {/* Mobile: stacked cards */}
        <div className="mt-5 space-y-3 md:hidden">
          {comparisonData.map((row) => (
            <article
              key={row.problem}
              className="rounded-xl border border-slate-200 bg-slate-50/60 p-3.5"
            >
              <h3 className="text-sm font-bold text-slate-900 mb-3 leading-snug">
                {row.problem}
              </h3>
              <ul className="space-y-2.5">
                {columns.map((col) => {
                  const cell = row[col.key];
                  const Icon = col.icon;
                  return (
                    <li
                      key={col.key}
                      className={`rounded-lg border border-slate-100 bg-white p-2.5 ${
                        col.accent ? 'ring-1 ring-amber-200' : ''
                      }`}
                    >
                      <div className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-500 mb-1">
                        <Icon className="h-3.5 w-3.5" />
                        {col.label}
                      </div>
                      <div className={`flex items-start gap-1.5 ${cellClass(cell)}`}>
                        <CellIcon cell={cell} />
                        <span className="leading-snug">{cell.text}</span>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </article>
          ))}
        </div>

        {/* Desktop/tablet: table */}
        <div className="mt-6 hidden md:block overflow-x-auto">
          <table className="w-full text-sm border-collapse min-w-[640px]">
            <thead>
              <tr className="border-b-2 border-slate-200">
                <th className="py-4 px-4 text-left font-extrabold text-slate-900 w-[240px]">
                  Ongelma
                </th>
                {columns.map((col) => {
                  const Icon = col.icon;
                  return (
                    <th key={col.key} className="py-4 px-4 text-left font-extrabold">
                      <span
                        className={`flex items-center gap-1.5 ${
                          col.accent ? 'text-amber-700' : 'text-slate-700'
                        }`}
                      >
                        <Icon className="h-4 w-4" />
                        {col.label}
                      </span>
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {comparisonData.map((row) => (
                <tr key={row.problem} className="hover:bg-slate-50/70 transition-colors">
                  <td className="py-4 px-4 font-bold text-slate-800 text-sm">
                    {row.problem}
                  </td>
                  {columns.map((col, i) => {
                    const cell = row[col.key];
                    return (
                      <td key={col.key} className={`py-4 px-4 ${cellClass(cell, i === 0)}`}>
                        <div className="flex items-center gap-1.5">
                          <CellIcon cell={cell} />
                          <span>{cell.text}</span>
                        </div>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3 sm:gap-6 pt-4 border-t border-slate-200 text-xs text-slate-500">
          <span className="flex items-center gap-1.5">
            <Check className="h-4 w-4 text-emerald-600" />
            Sopiva vaihtoehto
          </span>
          <span className="flex items-center gap-1.5">
            <X className="h-4 w-4 text-rose-500" />
            Ei suositella
          </span>
          <span className="flex items-center gap-1.5 bg-amber-50 px-2 py-1 rounded-full">
            <ShieldAlert className="h-4 w-4 text-amber-600" />
            <span className="text-amber-700 font-bold">Wrench24 {city}</span>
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

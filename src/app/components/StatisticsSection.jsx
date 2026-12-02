import React from 'react';
import {
  Award,
  Shield,
  Users,
  MapPin,
  CheckCircle,
  Star,
  Activity,
} from 'lucide-react';
import { SITE } from '../lib/site';

function StatCard({ value, label, icon: Icon, color }) {
  return (
    <div className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-200 p-4 sm:p-5 md:p-6 text-center group hover:border-amber-300 relative overflow-hidden">
      <div className="flex flex-col items-center space-y-2 min-w-0">
        {Icon && (
          <div className={`h-10 w-10 sm:h-12 sm:w-12 rounded-2xl ${color} flex items-center justify-center group-hover:scale-110 transition-transform`}>
            <Icon className="h-5 w-5 sm:h-6 sm:w-6" />
          </div>
        )}
        <div className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 transition-all duration-300">
          {value}
        </div>
        <p className="text-[11px] sm:text-xs md:text-sm text-slate-600 font-medium leading-snug">{label}</p>
      </div>
    </div>
  );
}

function BarChartSimple({ data, colors }) {
  const maxVal = Math.max(...data.map((d) => d.value), 1);
  return (
    <div className="flex items-end justify-around h-48 w-full gap-2">
      {data.map((item, idx) => {
        const height = (item.value / maxVal) * 100;
        return (
          <div key={idx} className="flex flex-col items-center flex-1">
            <div
              className="w-full rounded-t-lg transition-all duration-300"
              style={{
                height: `${Math.max(height, 5)}%`,
                backgroundColor: colors[idx % colors.length],
                minHeight: '8px',
              }}
            />
            <span className="text-[10px] text-slate-500 mt-1 truncate w-full text-center">
              {item.name}
            </span>
            <span className="text-[9px] font-bold text-slate-700">{item.value}</span>
          </div>
        );
      })}
    </div>
  );
}

function LineChartSimple({ data }) {
  const maxVal = Math.max(...data.map((d) => d.value), 1);
  const points = data
    .map((d, i) => {
      const x = (i / (data.length - 1)) * 100;
      const y = 100 - (d.value / maxVal) * 90;
      return `${x},${y}`;
    })
    .join(' ');

  return (
    <div className="w-full h-48 relative">
      <svg viewBox="0 0 100 100" className="w-full h-full">
        <line x1="0" y1="90" x2="100" y2="90" stroke="#e2e8f0" strokeWidth="0.5" />
        <line x1="0" y1="50" x2="100" y2="50" stroke="#e2e8f0" strokeWidth="0.5" strokeDasharray="2,2" />
        <polyline
          points={points}
          fill="none"
          stroke="#f59e0b"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {data.map((d, i) => {
          const x = (i / (data.length - 1)) * 100;
          const y = 100 - (d.value / maxVal) * 90;
          return <circle key={i} cx={x} cy={y} r="2" fill="#f59e0b" stroke="white" strokeWidth="1" />;
        })}
        {data.map((d, i) => {
          const x = (i / (data.length - 1)) * 100;
          return (
            <text key={i} x={x} y="98" fontSize="3" textAnchor="middle" fill="#94a3b8">
              {d.label}
            </text>
          );
        })}
      </svg>
    </div>
  );
}

export default function StatisticsSection({ city = SITE.primaryCity }) {
  const totalMissions = 156;
  const satisfaction = 94;
  const coveredAreas = 8;
  const experts = 12;

  const serviceData = [
    { name: 'Hinaus', value: 48 },
    { name: 'Akku', value: 36 },
    { name: 'Kuljetus', value: 28 },
    { name: 'Korjaus', value: 44 },
  ];

  const trendData = [
    { label: '8', value: 9 },
    { label: '10', value: 14 },
    { label: '12', value: 18 },
    { label: '14', value: 22 },
    { label: '16', value: 19 },
    { label: '18', value: 25 },
    { label: '20', value: 20 },
    { label: '22', value: 15 },
    { label: '24', value: 8 },
    { label: '2', value: 6 },
  ];

  const barColors = ['#f59e0b', '#10b981', '#3b82f6', '#8b5cf6'];

  const stats = [
    {
      value: `${totalMissions}+`,
      label: 'Onnistunutta tehtävää / kk',
      icon: CheckCircle,
      color: 'bg-emerald-500/10 text-emerald-600',
    },
    {
      value: `${satisfaction}%`,
      label: 'Asiakastyytyväisyys',
      icon: Star,
      color: 'bg-amber-500/10 text-amber-600',
    },
    {
      value: `${coveredAreas}`,
      label: `Alueita ${city}ssa`,
      icon: MapPin,
      color: 'bg-blue-500/10 text-blue-600',
    },
    {
      value: `${experts}`,
      label: 'Ammattilaisia',
      icon: Users,
      color: 'bg-purple-500/10 text-purple-600',
    },
  ];

  return (
    <section
      className="w-full max-w-7xl mx-auto px-4 py-8 md:py-12 text-left"
      dir="ltr"
      aria-label={`Wrench24-tilastot ${city}`}
    >
      <div className="bg-gradient-to-br from-slate-50 to-white border border-slate-200 rounded-3xl p-4 sm:p-6 md:p-8 shadow-sm hover:shadow-md transition-shadow duration-300 overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 sm:gap-4 border-l-4 border-amber-500 pl-3">
          <div className="flex items-start sm:items-center gap-3 min-w-0">
            <div className="bg-amber-100 p-2 sm:p-2.5 rounded-2xl shrink-0">
              <Award className="h-5 w-5 sm:h-6 sm:w-6 text-amber-600" />
            </div>
            <div className="min-w-0">
              <h2 className="text-lg sm:text-2xl md:text-3xl font-bold text-slate-900 leading-snug">
                Wrench24-tilastot — {city}
              </h2>
              <p className="text-xs sm:text-sm md:text-base text-slate-600 mt-1 leading-relaxed max-w-2xl">
                Kuukausittainen suorituskyky {city}ssa ja ympäristössä osoittaa nopeuden ja laadun:
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 bg-emerald-50 px-3 sm:px-4 py-2 rounded-full border border-emerald-200 shrink-0 self-start">
            <Shield className="h-4 w-4 text-emerald-600" />
            <span className="text-[11px] sm:text-xs font-bold text-emerald-700">Ammattipalvelu</span>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4 md:gap-5 mt-5 sm:mt-6">
          {stats.map((stat, index) => (
            <StatCard key={index} {...stat} />
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 mt-6 sm:mt-8">
          <div className="bg-white rounded-2xl border border-slate-200 p-3.5 sm:p-4 md:p-5 shadow-sm overflow-hidden">
            <h3 className="text-xs sm:text-sm font-bold text-slate-900 mb-2 flex items-center gap-2">
              <Activity className="h-4 w-4 sm:h-5 sm:w-5 text-amber-500 shrink-0" />
              Palveluiden osuus kuukaudessa
            </h3>
            <div className="w-full overflow-x-auto">
              <div className="min-w-0">
                <BarChartSimple data={serviceData} colors={barColors} />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-3.5 sm:p-4 md:p-5 shadow-sm overflow-hidden">
            <h3 className="text-xs sm:text-sm font-bold text-slate-900 mb-2 flex items-center gap-2">
              <Activity className="h-4 w-4 sm:h-5 sm:w-5 text-amber-500 shrink-0" />
              Tehtävät eri vuorokauden aikoina
            </h3>
            <div className="w-full overflow-x-auto">
              <div className="min-w-0">
                <LineChartSimple data={trendData} />
              </div>
            </div>
            <p className="text-[10px] text-slate-400 mt-2 text-center">
              * Vilkkain aika klo 16–20
            </p>
          </div>
        </div>

        <div className="mt-6 pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500">
          <span>Osoite: {SITE.address}</span>
          <span className="bg-amber-50 text-amber-700 px-3 py-1 rounded-full font-bold">
            www.wrench24.com
          </span>
        </div>
      </div>
    </section>
  );
}

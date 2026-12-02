import React from 'react';
import {
  AlertTriangle,
  ShieldCheck,
  CheckCircle,
  Flame,
  Car,
  Users,
  MapPin,
} from 'lucide-react';
import Image from 'next/image';
import { SITE } from '../lib/site';

export default function EmergencyChecklist({ city = SITE.primaryCity }) {
  const checklistItems = [
    {
      id: 1,
      title: "Kytke hätävilkut",
      description:
        "Pysähdytyksen jälkeen kytke hätävilkut, jotta muut kuljettajat huomaavat tilanteesi.",
      image: "/images/emergency/flasher.webp",
      icon: Flame,
      color: "red",
    },
    {
      id: 2,
      title: "Aseta varoituskolmio",
      description:
        "Taajamassa noin 50 m päähän, moottoritiellä 70–100 m päähän.",
      image: "/images/emergency/triangle.webp",
      icon: MapPin,
      color: "orange",
    },
    {
      id: 3,
      title: "Siirrä matkustajat turvaan",
      description:
        "Siirrä kaikki matkustajat turvalliseen paikkaan pois ajokaistalta.",
      image: "/images/emergency/passengers.webp",
      icon: Users,
      color: "blue",
    },
    {
      id: 4,
      title: "Sammuta moottori tarvittaessa",
      description:
        "Jos havaitset savua tai polttoaineen hajua, sammuta moottori.",
      image: "/images/emergency/engine.webp",
      icon: Car,
      color: "purple",
    },
    {
      id: 5,
      title: `Ota yhteyttä Wrench24:een`,
      description: `Ilmoita sijaintisi ${city}ssa — lähetämme apua paikalle.`,
      image: "/images/emergency/call.webp",
      icon: MapPin,
      color: "green",
    },
  ];

  const colorClasses = {
    red: 'border-red-200 bg-red-50 hover:border-red-300',
    orange: 'border-orange-200 bg-orange-50 hover:border-orange-300',
    blue: 'border-blue-200 bg-blue-50 hover:border-blue-300',
    purple: 'border-purple-200 bg-purple-50 hover:border-purple-300',
    green: 'border-green-200 bg-green-50 hover:border-green-300',
  };

  return (
    <section
      className="w-full max-w-6xl mx-auto px-4 py-8 md:py-12 space-y-6 text-left"
      dir="ltr"
      aria-label={`Hätätoimet ennen tiepalvelun saapumista ${city}ssa`}
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-l-4 border-amber-500 pl-3">
        <div className="flex items-center gap-3">
          <div className="bg-amber-100 p-2.5 rounded-2xl">
            <AlertTriangle className="h-6 w-6 text-amber-600" />
          </div>
          <div>
            <h2 className="text-lg sm:text-2xl md:text-3xl font-bold text-slate-900 leading-snug">
              Hätätoimet ennen tiepalvelun saapumista {city}ssa
            </h2>
            <p className="text-xs sm:text-sm md:text-base text-slate-600 mt-1 leading-relaxed max-w-2xl">
              Nämä turvallisuusohjeet suojaavat sinua, matkustajia ja ehkäisevät lisäonnettomuuksia:
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 bg-slate-900 text-amber-400 font-bold text-xs sm:text-sm px-4 sm:px-5 py-2.5 sm:py-3 rounded-2xl shrink-0 self-start">
          <MapPin className="h-4 w-4 sm:h-5 sm:w-5" />
          <span>{SITE.address}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-3 sm:gap-4">
        {checklistItems.map((item) => (
          <article
            key={item.id}
            className={`group border ${colorClasses[item.color]} bg-white rounded-2xl p-3.5 sm:p-5 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 flex flex-col`}
          >
            <div className="relative w-full aspect-[16/10] overflow-hidden rounded-xl mb-3 sm:mb-4">
              <Image
                src={item.image}
                alt={item.title}
                fill
                sizes="(max-width:640px) 100vw, (max-width:1200px) 33vw, 20vw"
                className="object-cover transition duration-500 group-hover:scale-110"
              />
            </div>
            <h3 className="text-sm font-bold text-slate-900 leading-snug flex-1">
              {item.title}
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed mt-1">
              {item.description}
            </p>
            <div className="mt-3 flex items-center gap-1.5 text-emerald-600 text-[10px] font-bold">
              <CheckCircle className="h-3.5 w-3.5" />
              <span>Tee näin</span>
            </div>
          </article>
        ))}
      </div>

      <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 md:p-5 flex items-center gap-4 flex-wrap">
        <ShieldCheck className="h-8 w-8 text-amber-600 flex-shrink-0" />
        <p className="text-sm text-slate-700 leading-relaxed flex-1">
          <span className="font-bold text-amber-700">Tärkeää:</span> Älä jätä
          autoa vartioimatta ennen kuin apu on paikalla. Wrench24 saapuu
          kalustolla <span className="font-bold">{city}</span>n alueelle mahdollisimman nopeasti.
        </p>
      </div>
    </section>
  );
}

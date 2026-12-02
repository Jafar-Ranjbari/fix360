import React from "react";
import { MapPin } from "lucide-react";
import CitySlider from "./CitySlider";
import { finlandRegions } from "../lib/cities";
import { SITE } from "../lib/site";

const citiesData = finlandRegions.flatMap((region) =>
  region.cities.slice(0, 2).map((name) => ({
    name,
    url: `/#alueet`,
    image: "/images/fix360-hero-banner.webp",
    description: `Wrench24 — ${region.name}`,
    region: region.name,
  }))
).slice(0, 12);

export default function NearbyCities() {
  return (
    <section
      dir="ltr"
      aria-label="Kaupungit joissa Wrench24 toimii"
      className="w-full px-3 sm:px-4 lg:px-6 py-8 md:py-12"
      id="alueet"
    >
      <div className="mx-auto max-w-7xl overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <div className="p-4 sm:p-6 lg:p-8">
          <div className="mb-6 flex flex-col gap-4 border-l-4 border-amber-500 pl-4 md:flex-row md:items-center md:justify-between">
            <div className="flex items-start gap-3 min-w-0">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-amber-100">
                <MapPin className="h-6 w-6 text-amber-600" />
              </div>

              <div className="min-w-0 flex-1">
                <h2 className="text-xl font-bold leading-8 text-slate-900 sm:text-2xl lg:text-3xl">
                  Kaupungit ja maakunnat
                </h2>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  Wrench24 palvelee {SITE.primaryCity}ssa ({SITE.address}), Pohjanmaalla
                  ja tärkeimmissä kaupungeissa ympäri Suomea.
                </p>
              </div>
            </div>

            <div className="self-start md:self-auto">
              <span className="inline-flex items-center rounded-full border border-emerald-200 bg-emerald-50 px-4 py-2 text-xs font-bold text-emerald-700">
                {finlandRegions.length} maakuntaa
              </span>
            </div>
          </div>

          <div className="mb-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {finlandRegions.map((region) => (
              <div
                key={region.id}
                className="rounded-2xl border border-slate-100 bg-slate-50 p-4"
              >
                <h3 className="font-bold text-slate-900 mb-2">{region.name}</h3>
                <p className="text-sm text-slate-600 leading-6">
                  {region.cities.join(', ')}
                </p>
              </div>
            ))}
          </div>

          <div className="w-full overflow-hidden">
            <CitySlider citiesData={citiesData} />
          </div>
        </div>
      </div>
    </section>
  );
}

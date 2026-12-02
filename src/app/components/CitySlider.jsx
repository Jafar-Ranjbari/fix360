import React from "react";
import Image from "next/image";
import { ExternalLink } from "lucide-react";

function CityCard({ name, url, image, description }) {
  const isExternal = url?.startsWith("http");

  return (
    <a
      href={url || "#"}
      {...(isExternal
        ? { target: "_blank", rel: "noopener noreferrer" }
        : {})}
      className="group flex h-full flex-col rounded-xl border border-slate-200 bg-white p-2 sm:p-4 shadow-sm transition-all duration-300 hover:border-amber-300 hover:shadow-lg"
    >
      <div className="mx-auto mb-2 sm:mb-4">
        <div className="relative h-14 w-14 sm:h-20 sm:w-20 overflow-hidden rounded-full border-4 border-amber-200 transition-all duration-300 group-hover:border-amber-500">
          <Image
            src={image}
            alt={`Wrench24 ${name}`}
            fill
            sizes="(max-width:640px) 56px, 80px"
            className="object-cover transition-transform duration-500 group-hover:scale-110"
          />
        </div>
      </div>

      <h3 className="text-center text-xs sm:text-base font-bold leading-5 sm:leading-7 text-slate-900 group-hover:text-amber-600">
        {name}
      </h3>

      <p className="hidden sm:block mt-2 flex-1 text-center text-sm leading-6 text-slate-500">
        {description || `Wrench24-palvelu – ${name}`}
      </p>

      <div className="mt-3 flex justify-center">
        <span className="inline-flex items-center gap-1 rounded-full bg-amber-500 px-2 py-1 sm:px-4 sm:py-2 text-[10px] sm:text-xs font-bold text-white transition-colors group-hover:bg-amber-600">
          Katso
          <ExternalLink className="h-3 w-3 sm:h-4 sm:w-4" />
        </span>
      </div>
    </a>
  );
}

export default function CityGrid({ citiesData }) {
  return (
    <div className="w-full">
      <div
        className="
          grid
          grid-cols-2
          gap-2.5
          sm:grid-cols-3
          sm:gap-4
          md:grid-cols-4
          lg:grid-cols-5
          xl:grid-cols-6
          2xl:grid-cols-7
        "
      >
        {citiesData.map((item) => (
          <CityCard key={`${item.name}-${item.region || ""}`} {...item} />
        ))}
      </div>
    </div>
  );
}

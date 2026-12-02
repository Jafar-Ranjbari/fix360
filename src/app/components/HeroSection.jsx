import Image from "next/image";
import { MapPin } from "lucide-react";
import { SITE } from "../lib/site";

export default function HeroSection({ city = SITE.primaryCity }) {
  const features = [
    { emoji: "⚡", title: "Nopea lähtö", desc: "Apu mahdollisimman pian" },
    { emoji: "🛡️", title: "Turvallinen kuljetus", desc: "Ammattikalusto" },
    { emoji: "🚚", title: "24/7", desc: "Aina tavoitettavissa" },
  ];

  return (
    <section className="relative w-full overflow-hidden" dir="ltr">
      {/* Full-bleed banner */}
      <div className="relative w-full h-[260px] sm:h-[380px] md:h-[520px] lg:h-[640px]">
        <Image
          src="/images/fix360-hero-banner.webp"
          alt="Hinauspalvelu Helsinki — Wrench24"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/25 to-black/10" />

        <div className="absolute inset-0 flex flex-col items-center justify-end pb-6 sm:pb-8 md:pb-14 px-4 text-center">
          <p className="text-white/90 text-xs sm:text-sm md:text-lg font-medium tracking-wide mb-2 md:mb-3 drop-shadow">
            Wrench24 — 24/7
          </p>
          <h1 className="text-2xl sm:text-4xl md:text-6xl font-extrabold text-white tracking-tight drop-shadow-lg mb-3 sm:mb-4 md:mb-6 leading-tight">
            Hinauspalvelu Helsinki
          </h1>
          <div className="inline-flex items-center gap-2 rounded-full bg-white/95 text-slate-900 px-3.5 py-2 md:px-5 md:py-2.5 text-xs sm:text-sm md:text-base font-semibold shadow-lg min-h-[44px]">
            <MapPin className="h-4 w-4 md:h-5 md:w-5 text-red-600 shrink-0" />
            <span>{SITE.address || city}</span>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-3 sm:px-4 text-center mt-5 sm:mt-6 md:mt-10 mb-4">
        <p className="text-sm sm:text-base md:text-xl text-gray-700 mb-5 sm:mb-6 md:mb-8 leading-relaxed">
          Hinauspalvelu Helsinki — hinaus, lavakuljetus ja autonkuljetus 24/7
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3 md:gap-4">
          {features.map((f) => (
            <div
              key={f.title}
              className="flex sm:flex-col items-center gap-3 sm:gap-0 p-3 sm:p-4 rounded-xl border border-slate-200 bg-white text-left sm:text-center"
            >
              <div className="text-2xl md:text-4xl shrink-0 sm:mb-2">{f.emoji}</div>
              <div className="min-w-0">
                <h2 className="text-sm md:text-base font-semibold mb-0.5 sm:mb-1">{f.title}</h2>
                <p className="text-xs md:text-sm text-gray-600 leading-snug">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

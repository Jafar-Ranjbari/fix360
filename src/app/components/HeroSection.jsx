import Image from "next/image";
import { MapPin } from "lucide-react";
import { SITE } from "../lib/site";

export default function HeroSection({ city = SITE.primaryCity }) {
  return (
    <section className="relative w-full overflow-hidden" dir="ltr">
      {/* Full-bleed banner */}
      <div className="relative w-full h-[280px] sm:h-[380px] md:h-[520px] lg:h-[640px]">
        <Image
          src="/images/fix360-hero-banner.jpg"
          alt="Hinauspalvelu Helsinki — FIX360"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/25 to-black/10" />

        <div className="absolute inset-0 flex flex-col items-center justify-end pb-8 md:pb-14 px-4 text-center">
          <p className="text-white/90 text-sm md:text-lg font-medium tracking-wide mb-2 md:mb-3 drop-shadow">
            FIX360 — 24/7
          </p>
          <h1 className="text-3xl sm:text-4xl md:text-6xl font-extrabold text-white tracking-tight drop-shadow-lg mb-4 md:mb-6">
            Hinauspalvelu Helsinki
          </h1>
          <div className="inline-flex items-center gap-2 rounded-full bg-white/95 text-slate-900 px-4 py-2 md:px-5 md:py-2.5 text-sm md:text-base font-semibold shadow-lg">
            <MapPin className="h-4 w-4 md:h-5 md:w-5 text-red-600 shrink-0" />
            <span>{SITE.address}</span>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-2 text-center mt-6 md:mt-10 mb-4">
        <p className="text-sm md:text-xl text-gray-700 mb-6 md:mb-8">
          Hinauspalvelu Helsinki — hinaus, lavakuljetus ja autonkuljetus 24/7
        </p>

        <div className="grid grid-cols-3 gap-2 md:gap-4">
          <div className="flex flex-col items-center p-2 md:p-4 rounded-lg border">
            <div className="text-2xl md:text-4xl shrink-0 mb-1 md:mb-2">⚡</div>
            <div className="text-center">
              <h2 className="text-xs md:text-base font-semibold mb-1">Nopea lähtö</h2>
              <p className="text-[9px] md:text-sm text-gray-600 leading-tight">Apu mahdollisimman pian</p>
            </div>
          </div>

          <div className="flex flex-col items-center p-2 md:p-4 rounded-lg border">
            <div className="text-2xl md:text-4xl shrink-0 mb-1 md:mb-2">🛡️</div>
            <div className="text-center">
              <h2 className="text-xs md:text-base font-semibold mb-1">Turvallinen kuljetus</h2>
              <p className="text-[9px] md:text-sm text-gray-600 leading-tight">Ammattikalusto</p>
            </div>
          </div>

          <div className="flex flex-col items-center p-2 md:p-4 rounded-lg border">
            <div className="text-2xl md:text-4xl shrink-0 mb-1 md:mb-2">🚚</div>
            <div className="text-center">
              <h2 className="text-xs md:text-base font-semibold mb-1">24/7</h2>
              <p className="text-[9px] md:text-sm text-gray-600 leading-tight">Aina tavoitettavissa</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

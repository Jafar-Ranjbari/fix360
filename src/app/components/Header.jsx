import { SITE } from "../lib/site";

export default function Header() {
  return (
    <header className="bg-black text-white p-4 sticky top-0 z-50 shadow-md" dir="ltr">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-3 md:gap-6">
        <a
          href={`tel:${SITE.phone}`}
          className="text-xl md:text-2xl font-bold hover:text-red-500 transition-colors"
          title="Soita Wrench24"
          aria-label="Wrench24-puhelinnumero"
        >
          {SITE.phoneDisplay}
        </a>

        <p className="text-sm md:text-base text-center font-medium flex-1">
          Wrench24 — 24/7 tiepalvelu Suomessa
        </p>
      </div>
    </header>
  );
}

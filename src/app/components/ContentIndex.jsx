import Link from "next/link";
import { seoPages } from "../data/seoPages";
import { areaPages, areaHref } from "../data/areaPages";

const ContentIndex = () => {
  return (
    <article className="max-w-5xl mx-auto px-3 sm:px-4 py-8 sm:py-10 space-y-10 sm:space-y-14" dir="ltr">
      <header className="bg-gradient-to-r from-blue-700 to-blue-600 text-white rounded-2xl sm:rounded-3xl p-5 sm:p-6 md:p-10">
        <h2 className="text-xl sm:text-2xl md:text-4xl font-extrabold leading-snug">
          Hinauspalvelu Helsinki | Wrench24 24/7
        </h2>

        <p className="mt-4 text-blue-100 leading-8 text-base md:text-lg">
          Wrench24 palvelee Helsingin keskeisissä kaupunginosissa — keskustasta
          Vuosaareen. Nopea hinaus, lavakuljetus ja selkeä hinnoittelu.
        </p>

        <div className="mt-6 flex flex-wrap gap-3 text-sm">
          <span className="bg-white/20 px-4 py-2 rounded-full">Hinauspalvelu Helsinki</span>
          <span className="bg-white/20 px-4 py-2 rounded-full">24/7</span>
          <span className="bg-white/20 px-4 py-2 rounded-full">www.wrench24.com</span>
        </div>
      </header>

      <section>
        <h2 className="text-2xl font-bold mb-4">Hakusanat & sivut</h2>
        <ul className="space-y-2">
          {seoPages.map((p) => (
            <li key={p.slug}>
              <Link href={p.href} className="text-blue-700 underline font-medium">
                {p.priority}. {p.keyword}
              </Link>
              <span className="text-slate-500 text-sm"> — {p.goal}</span>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-bold mb-4">Palvelualueet — Helsinki</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {areaPages.map((area) => (
            <Link
              key={area.slug}
              href={areaHref(area.slug)}
              className="rounded-xl border border-slate-100 bg-slate-50 p-4 text-center hover:border-amber-400 transition"
            >
              <h3 className="font-bold text-slate-900 text-sm">{area.name}</h3>
            </Link>
          ))}
        </div>
      </section>
    </article>
  );
};

export default ContentIndex;

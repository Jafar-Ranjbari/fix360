import { FaCheckCircle, FaMapMarkerAlt, FaRoad } from "react-icons/fa";
import { city, finlandRegions } from "../lib/cities";

const CoverageAreas = () => {
  const urbanAreas = city.coverageAreas.filter((_, i) => i < 15);

  const roadAreas = [
    "Valtatie 1 Helsinki–Turku",
    "Valtatie 3 Helsinki–Tampere",
    "Valtatie 4 Helsinki–Lahti",
    "Valtatie 7 Helsinki–Porvoo–Kotka",
    "Kehä I",
    "Kehä III",
    "Länsiväylä",
    "Hämeenlinnanväylä",
  ];

  const regionNames = finlandRegions.map((r) => r.name);

  return (
    <section className="py-12 bg-white" dir="ltr">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-3">
            Wrench24-palvelualueet Suomessa
          </h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Nopea tiepalvelu Helsingissä, Uudellamaalla ja tärkeimmissä kaupungeissa ympäri Suomea.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4 text-green-700 font-bold">
              <FaMapMarkerAlt />
              <h3>Kaupunkialueet</h3>
            </div>
            <ul className="space-y-2">
              {urbanAreas.map((area) => (
                <li key={area} className="flex items-start gap-2 text-sm text-slate-700">
                  <FaCheckCircle className="text-green-500 mt-0.5 shrink-0" />
                  {area}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="flex items-center gap-2 mb-4 text-green-700 font-bold">
              <FaRoad />
              <h3>Tiet & reitit</h3>
            </div>
            <ul className="space-y-2">
              {roadAreas.map((area) => (
                <li key={area} className="flex items-start gap-2 text-sm text-slate-700">
                  <FaCheckCircle className="text-green-500 mt-0.5 shrink-0" />
                  {area}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="flex items-center gap-2 mb-4 text-green-700 font-bold">
              <FaMapMarkerAlt />
              <h3>Maakunnat</h3>
            </div>
            <ul className="space-y-2">
              {regionNames.map((area) => (
                <li key={area} className="flex items-start gap-2 text-sm text-slate-700">
                  <FaCheckCircle className="text-green-500 mt-0.5 shrink-0" />
                  {area}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CoverageAreas;

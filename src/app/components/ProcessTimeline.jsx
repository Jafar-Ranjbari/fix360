import React from "react";
import {
  HelpCircle,
  PhoneCall,
  MapPin,
  Truck,
  CheckCircle,
  Wrench,
  Clock,
} from "lucide-react";
import { SITE } from "../lib/site";

function StepCard({ step, title, description, icon: Icon, isLast }) {
  return (
    <div className="relative group">
      {!isLast && (
        <div className="absolute left-7 top-14 bottom-0 w-0.5 bg-amber-200 md:hidden" />
      )}

      <div className="flex items-start gap-4">
        <div className="relative flex-shrink-0">
          <div className="flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-400 to-amber-600 text-white shadow-lg shadow-amber-200/50 transition-all duration-300 group-hover:scale-105">
            <Icon className="w-6 h-6" />
          </div>
          <span className="absolute -top-1 -left-1 w-5 h-5 rounded-full bg-slate-900 text-white text-[10px] font-bold flex items-center justify-center border-2 border-white">
            {step}
          </span>
        </div>

        <div className="flex-1 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:border-amber-300 hover:shadow-lg">
          <h3 className="font-bold text-slate-900 text-base mb-2">{title}</h3>
          <p className="text-sm leading-7 text-slate-600">{description}</p>
        </div>
      </div>
    </div>
  );
}

export default function ProcessTimeline({
  service = "Tiepalvelu",
  city = SITE.primaryCity,
}) {
  const data = {
    title: `${service}-vaiheet ${city}ssa`,
    description: `${service} ${city}ssa on suunniteltu niin, että yhteydenotosta ongelman ratkaisuun kaikki etenee nopeasti ja selkeästi.`,
    items: [
      {
        step: 1,
        icon: PhoneCall,
        title: "Ota yhteyttä Wrench24:een",
        description: `Ilmoita sijaintisi ja tilanteesi — vastaanotamme pyynnön ja tarvittavat tiedot.`,
      },
      {
        step: 2,
        icon: MapPin,
        title: "Lähetämme apua paikalle",
        description: `Lähin Wrench24-tiimi lähtee sijaintiisi mahdollisimman nopeasti.`,
      },
      {
        step: 3,
        icon: CheckCircle,
        title: "Tilanteen arviointi",
        description: `Teknikko tarkastaa auton ja valitsee parhaan ratkaisun.`,
      },
      {
        step: 4,
        icon: Wrench,
        title: "Korjaus paikan päällä",
        description: `Mahdollisuuksien mukaan hoidamme starttiavun, akun, renkaan tai polttoaineavun paikan päällä.`,
      },
      {
        step: 5,
        icon: Truck,
        title: "Tarvittaessa kuljetus",
        description: `Jos korjaus ei onnistu paikan päällä, auto kuljetetaan turvallisesti korjaamolle.`,
      },
      {
        step: 6,
        icon: CheckCircle,
        title: "Valmis jatkamaan",
        description: `Kun työ on tehty, auto on taas käyttövalmis. Palvelu noudattaa ammattistandardeja.`,
      },
    ],
  };

  return (
    <section
      dir="ltr"
      className="max-w-7xl mx-auto px-4 py-10 relative overflow-hidden bg-gradient-to-b from-slate-50 via-white to-amber-50"
      aria-label={`${service}-vaiheet ${city}ssa`}
    >
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 border-l-4 border-amber-500 pl-4 mb-10">
        <div className="flex gap-3">
          <div className="bg-amber-100 rounded-2xl p-3 h-fit">
            <HelpCircle className="w-6 h-6 text-amber-600" />
          </div>
          <div>
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900">
              {data.title}
            </h2>
            <p className="mt-3 text-slate-600 leading-8 max-w-3xl">
              {data.description}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-4 py-2 h-fit">
          <Clock className="w-4 h-4 text-emerald-600" />
          <span className="text-xs font-bold text-emerald-700">
            Keskimääräinen saapuminen alle 30 min
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 relative">
        {data.items.map((item, index) => (
          <StepCard
            key={index}
            {...item}
            isLast={index === data.items.length - 1}
          />
        ))}
      </div>
    </section>
  );
}

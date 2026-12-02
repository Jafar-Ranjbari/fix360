import {
  ShieldCheck,
  CarFront,
  MoonStar,
  Wrench,
} from "lucide-react";

const CommonSituations = ({
  service = "tiepalvelua",
  cityName = "Vaasa",
}) => {
  const situations = {
    title: `Yleiset tilanteet — ${service} ${cityName}ssa`,

    description: `Jos ajat ${cityName}ssa, voit kohdata rikkoontumisen, rengasrikon, kolarin tai tyhjän akun. ${service} auttaa siirtämään auton turvallisesti korjaamolle tai turvalliseen paikkaan ilman turhaa viivettä.`,

    items: [
      {
        icon: ShieldCheck,
        title: `Automaattivaihteiston suojaus ${cityName}ssa`,
        description: `Jos automaattivaihteinen auto rikkoutuu, väärä hinaus voi vahingoittaa vaihteistoa. Lavakuljetus siirtää auton turvallisesti.`,
      },
      {
        icon: CarFront,
        title: `Auton kuljetus kolarin jälkeen ${cityName}ssa`,
        description: `Kolarin jälkeen auto ei välttämättä liiku. Wrench24 kuljettaa auton turvallisesti korjaamolle ilman lisävahinkoja.`,
      },
      {
        icon: MoonStar,
        title: `Yöaikainen rikkoutuminen ${cityName}ssa`,
        description: `Rikkoutuminen yöllä tai syrjäisellä tiellä on stressaavaa. Tiimimme on valmiina 24/7.`,
      },
      {
        icon: Wrench,
        title: `Lukkiutunut ohjaus tai käsijarru`,
        description: `Lukkiutuneen ohjauksen tai käsijarrun kanssa ketjuhinaus voi aiheuttaa vahinkoa. Erikoiskalusto mahdollistaa turvallisen siirron.`,
      },
    ],
  };

  return (
    <section className="py-16" dir="ltr">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="mt-4 text-3xl md:text-4xl font-extrabold text-slate-900">
          {situations.title}
        </h2>
        <p className="mt-5 text-slate-600 leading-8">
          {situations.description}
        </p>
      </div>

      <div className="grid gap-6 mt-12 md:grid-cols-2 max-w-7xl mx-auto px-4">
        {situations.items.map((item, index) => {
          const Icon = item.icon;
          return (
            <article
              key={index}
              className="group rounded-3xl border border-slate-200 bg-white p-6 hover:border-amber-400 hover:shadow-xl transition-all duration-300"
            >
              <div className="flex items-start gap-4">
                <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-2xl bg-amber-100 text-amber-600 group-hover:bg-amber-500 group-hover:text-white transition-all">
                  <Icon size={28} />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-slate-600 leading-8">
                    {item.description}
                  </p>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
};

export default CommonSituations;

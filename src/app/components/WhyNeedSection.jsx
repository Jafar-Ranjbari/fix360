import {
  Car,
  BatteryCharging,
  Fuel,
  CircleAlert,
  TrafficCone,
  Wrench,
} from "lucide-react";

const WhyNeedSection = ({
  serviceName = "tiepalvelua",
  cityName = "Helsinki",
}) => {
  const data = {
    title: `Milloin tarvitset ${serviceName}a ${cityName}ssa?`,

    description: `Ajaminen ${cityName}n kaduilla ja teillä ei aina suju ilman ongelmia. Auton rikkoutuminen, rengasrikko, kolari tai polttoaineen loppuminen voi tapahtua milloin tahansa. Nopea apu säästää aikaa, vähentää stressiä ja estää lisävahinkoja.`,

    items: [
      {
        icon: Car,
        title: "Moottori sammuu eikä auto käynnisty",
      },
      {
        icon: CircleAlert,
        title: "Rengasrikko ilman vaihtovarusteita",
      },
      {
        icon: TrafficCone,
        title: "Kolari ja turvallisen kuljetuksen tarve",
      },
      {
        icon: BatteryCharging,
        title: "Tyhjä akku ja starttiavun tarve",
      },
      {
        icon: Fuel,
        title: "Polttoaine loppu kaukana asemasta",
      },
      {
        icon: Wrench,
        title: "Ylikuumeneminen tai tekninen vika",
      },
    ],
  };

  return (
    <section className="max-w-7xl mx-auto px-4 py-16" dir="ltr">
      <div className="text-center max-w-3xl mx-auto">
        <h2 className="text-3xl font-bold text-slate-900">
          {data.title}
        </h2>
        <p className="mt-4 text-slate-600 leading-7">
          {data.description}
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {data.items.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.title}
              className="flex items-start gap-4 p-5 rounded-2xl border border-slate-100 bg-white shadow-sm"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-green-50 text-green-700">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="font-semibold text-slate-800 leading-6">
                {item.title}
              </h3>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default WhyNeedSection;

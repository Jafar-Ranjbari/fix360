import { pricingData } from '../data/pricing';
import { SITE } from '../lib/site';

export default function PricingTable({ city = SITE.primaryCity }) {
  const cityPricing = pricingData.find(p => p.city === city) || pricingData[0];

  return (
    <div className="max-w-7xl mx-auto px-4" dir="ltr">
      <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4 mb-6 rounded">
        <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-center mb-3 sm:mb-4 leading-snug">
          Wrench24-hinnasto
        </h2>
        <p className="text-xs sm:text-sm text-gray-700 text-center sm:text-left">
          Hinnat ovat suuntaa-antavia ja riippuvat ajoneuvosta sekä olosuhteista.
        </p>
      </div>

      <div className="relative">
        <p className="md:hidden text-[11px] text-slate-500 mb-2 text-center">
          ← Pyyhkäise nähdäksesi kaikki sarakkeet →
        </p>
        <div className="overflow-x-auto -mx-4 px-4 sm:mx-0 sm:px-0 overscroll-x-contain">
          <table className="w-full min-w-[520px] bg-white shadow-lg rounded-lg overflow-hidden text-sm">
            <thead className="bg-green-600 text-white">
              <tr>
                <th className="px-3 sm:px-6 py-3 sm:py-4 text-left">Reitti</th>
                <th className="px-3 sm:px-6 py-3 sm:py-4 text-left">Matka</th>
                <th className="px-3 sm:px-6 py-3 sm:py-4 text-left">Hinaus</th>
                <th className="px-3 sm:px-6 py-3 sm:py-4 text-left">Premium</th>
              </tr>
            </thead>
            <tbody>
              {cityPricing?.routes.map((route, index) => (
                <tr
                  key={index}
                  className="border-b hover:bg-gray-50 transition"
                >
                  <td className="px-3 sm:px-6 py-3 sm:py-4 font-semibold whitespace-nowrap">
                    {route.from} → {route.to}
                  </td>
                  <td className="px-3 sm:px-6 py-3 sm:py-4 text-gray-600 whitespace-nowrap">
                    {route.distance} km
                  </td>
                  <td className="px-3 sm:px-6 py-3 sm:py-4 text-blue-600 font-bold whitespace-nowrap">
                    {route.priceStandard} €
                  </td>
                  <td className="px-3 sm:px-6 py-3 sm:py-4 text-green-600 font-bold whitespace-nowrap">
                    {route.priceLuxury} €
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="mt-6 sm:mt-8 text-center bg-green-50 p-4 sm:p-6 rounded-lg">
        <p className="text-base sm:text-lg mb-2">Osoite</p>
        <p className="inline-block bg-green-600 text-white px-5 sm:px-8 py-3 rounded-lg font-bold text-sm sm:text-base min-h-[44px]">
          📍 {SITE.address}
        </p>
      </div>
    </div>
  );
}

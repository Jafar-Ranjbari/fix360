import { pricingData } from '../data/pricing';
import { SITE } from '../lib/site';

export default function PricingTable({ city = SITE.primaryCity }) {
  const cityPricing = pricingData.find(p => p.city === city) || pricingData[0];

  return (
    <div className="max-w-7xl mx-auto px-4" dir="ltr">
      <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4 mb-6 rounded">
        <h2 className="text-3xl font-bold text-center mb-4">
          FIX360-hinnasto
        </h2>
        <p className="text-sm text-gray-700">
          Hinnat ovat suuntaa-antavia ja riippuvat ajoneuvosta sekä olosuhteista.
        </p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full bg-white shadow-lg rounded-lg overflow-hidden">
          <thead className="bg-green-600 text-white">
            <tr>
              <th className="px-6 py-4 text-left">Reitti</th>
              <th className="px-6 py-4 text-left">Matka</th>
              <th className="px-6 py-4 text-left">Hinaus</th>
              <th className="px-6 py-4 text-left">Premium</th>
            </tr>
          </thead>
          <tbody>
            {cityPricing?.routes.map((route, index) => (
              <tr
                key={index}
                className="border-b hover:bg-gray-50 transition"
              >
                <td className="px-6 py-4 font-semibold">
                  {route.from} → {route.to}
                </td>
                <td className="px-6 py-4 text-gray-600">
                  {route.distance} km
                </td>
                <td className="px-6 py-4 text-blue-600 font-bold">
                  {route.priceStandard} €
                </td>
                <td className="px-6 py-4 text-green-600 font-bold">
                  {route.priceLuxury} €
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-8 text-center bg-green-50 p-6 rounded-lg">
        <p className="text-lg mb-2">Osoite</p>
        <p className="inline-block bg-green-600 text-white px-8 py-3 rounded-lg font-bold">
          📍 {SITE.address}
        </p>
      </div>
    </div>
  );
}

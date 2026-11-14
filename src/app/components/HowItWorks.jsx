 
"use client";

import { useEffect, useRef, useState } from "react";
import { Phone, MapPin, Clock, CheckCircle, Navigation } from "lucide-react";

function fixLeafletIcon(L) {
  delete L.Icon.Default.prototype._getIconUrl;
  L.Icon.Default.mergeOptions({
    iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
    iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
    shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  });
}

function LocationPicker({ defaultCenter, onSelect, onCancel }) {
  const mapRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const markerRef = useRef(null);

  const [selected, setSelected] = useState(null);
  const [address, setAddress] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let L;
    async function initMap() {
      L = await import("leaflet");
      await import("leaflet/dist/leaflet.css");
      fixLeafletIcon(L);

      if (mapInstanceRef.current) return;

      const map = L.map(mapRef.current).setView(defaultCenter, 14);
      mapInstanceRef.current = map;

      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: "© OpenStreetMap contributors",
      }).addTo(map);

      // مارکر اولیه روی مراغه
      markerRef.current = L.marker(defaultCenter).addTo(map);
      setSelected({ lat: defaultCenter[0], lng: defaultCenter[1] });
      fetchAddress(defaultCenter[0], defaultCenter[1]);

      map.on("click", (e) => {
        const { lat, lng } = e.latlng;
        placeMarker(L, map, lat, lng);
      });
    }

    initMap();

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  function placeMarker(L, map, lat, lng) {
    if (markerRef.current) markerRef.current.remove();
    markerRef.current = L.marker([lat, lng]).addTo(map);
    setSelected({ lat, lng });
    fetchAddress(lat, lng);
  }

  async function fetchAddress(lat, lng) {
    setLoading(true);
    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lng}&format=json&accept-language=fa`
      );
      const data = await res.json();
      setAddress(data.display_name || "");
    } catch {
      setAddress("");
    } finally {
      setLoading(false);
    }
  }

  async function useMyLocation() {
    if (!navigator.geolocation) return;
    navigator.geolocation.getCurrentPosition(async (pos) => {
      const { latitude: lat, longitude: lng } = pos.coords;
      const L = await import("leaflet");
      const map = mapInstanceRef.current;
      if (!map) return;
      map.setView([lat, lng], 15);
      placeMarker(L, map, lat, lng);
    });
  }

  function confirm() {
    if (!selected) return;
    onSelect({ ...selected, address });
  }

  return (
    <div className="flex flex-col gap-3">
      <div ref={mapRef} style={{ height: "350px", width: "100%" }} className="rounded-xl z-0" />

      <div className="text-sm text-gray-600 bg-gray-50 rounded-lg p-3 text-right min-h-[44px]">
        {loading ? (
          <span>در حال دریافت آدرس...</span>
        ) : (
          <span>
            {address ||
              (selected
                ? `${selected.lat.toFixed(5)}, ${selected.lng.toFixed(5)}`
                : "روی نقشه کلیک کنید")}
          </span>
        )}
      </div>

      <div className="flex gap-2 flex-wrap">
        <button
          onClick={useMyLocation}
          className="flex items-center gap-1 text-sm bg-blue-50 text-blue-700 border border-blue-200 rounded-lg px-3 py-2 hover:bg-blue-100 transition"
        >
          <Navigation size={15} />
          موقعیت فعلی من
        </button>

        <button
          onClick={confirm}
          disabled={!selected || loading}
          className="flex-1 text-sm bg-green-600 text-white rounded-lg px-4 py-2 hover:bg-green-700 disabled:opacity-40 transition"
        >
          تایید موقعیت
        </button>

        <button
          onClick={onCancel}
          className="text-sm text-gray-500 border border-gray-200 rounded-lg px-3 py-2 hover:bg-gray-50 transition"
        >
          انصراف
        </button>
      </div>
    </div>
  );
}

const DEFAULT_STEPS = [
  {
    icon: Phone,
    title: "تماس و ثبت درخواست",
    description: ({ city, phone }) =>
      `با شماره ${phone} تماس بگیرید یا فرم آنلاین را تکمیل کنید. کارشناسان ما در ${city} آماده پاسخگویی هستند.`,
  },
  {
    icon: MapPin,
    title: "اعلام آدرس و تایید سفارش",
    description: ({ city }) =>
      `آدرس دقیق خود را در ${city} اعلام کنید. زمان مراجعه تایید و هماهنگ می‌شود.`,
  },
  {
    icon: Clock,
    title: "اعزام نیرو و رسیدن به محل",
    description: () => `تکنیسین متخصص در زمان توافق‌شده به محل شما می‌رسد.`,
  },
  {
    icon: CheckCircle,
    title: "انجام خدمات و تسویه",
    description: () => `خدمات با کیفیت انجام و هزینه پس از اتمام کار تسویه می‌شود.`,
  },
];

// مختصات دقیق مراغه
const MARAGHEH_CENTER = [37.3987, 46.2344];

export default function HowItWorks({
  city = "مراغه",
  phone = "شماره تماس",
  serviceName = "نام خدمات",
  steps = DEFAULT_STEPS,
  showArrows = true,
}) {
  const [mounted, setMounted] = useState(false);
  const [showMap, setShowMap] = useState(true); // ← از ابتدا باز
  const [location, setLocation] = useState(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  function handleLocationSelect(loc) {
    setLocation(loc);
    setShowMap(false);
  }

  function handleSubmit() {
    if (!location) return;
    console.log("ارسال موقعیت:", location);
    setSubmitted(true);
  }

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: `مراحل دریافت ${serviceName} در ${city}`,
    step: steps.map((s, i) => ({
      "@type": "HowToStep",
      position: i + 1,
      name: s.title,
      text: s.description({ city, phone }),
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <section className="py-16 bg-gray-50" dir="rtl">
        <div className="max-w-6xl mx-auto px-4">

          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              مراحل دریافت {serviceName} در {city}
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              فرآیند ساده و سریع دریافت خدمات ما در {city}
            </p>
          </div>

          <ol className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 mb-12">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <li
                  key={index}
                  className="relative bg-white rounded-2xl p-6 shadow-sm border border-gray-100"
                >
                  {showArrows && index < steps.length - 1 && (
                    <span className="hidden xl:block absolute -left-3 top-1/2 -translate-y-1/2 text-green-400 text-xl z-10">
                      ←
                    </span>
                  )}
                  <div className="flex items-center gap-3 mb-3">
                    <div className="bg-green-100 text-green-700 rounded-full p-2">
                      <Icon size={22} />
                    </div>
                    <span className="bg-green-600 text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center">
                      {index + 1}
                    </span>
                  </div>
                  <h3 className="font-semibold text-gray-800 mb-2">{step.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {step.description({ city, phone })}
                  </p>
                </li>
              );
            })}
          </ol>

          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 max-w-2xl mx-auto">
            <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
              <MapPin size={20} className="text-green-600" />
              انتخاب موقعیت مکانی
            </h3>

            {submitted ? (
              <div className="bg-green-50 text-green-700 rounded-xl p-4 text-center font-medium">
                موقعیت شما با موفقیت ثبت شد. به‌زودی با شما تماس می‌گیریم.
              </div>
            ) : (
              <>
                {location && !showMap && (
                  <div className="bg-gray-50 rounded-xl p-3 mb-4 text-sm text-gray-700 text-right">
                    <div className="font-medium mb-1">موقعیت انتخاب‌شده:</div>
                    <div>{location.address || `${location.lat.toFixed(5)}, ${location.lng.toFixed(5)}`}</div>
                    <div className="text-xs text-gray-400 mt-1">
                      {location.lat.toFixed(5)}, {location.lng.toFixed(5)}
                    </div>
                  </div>
                )}

                {/* نقشه — از ابتدا نمایش داده می‌شود */}
                {mounted && showMap && (
                  <div className="mb-3">
                    <LocationPicker
                      defaultCenter={MARAGHEH_CENTER}
                      onSelect={handleLocationSelect}
                      onCancel={() => setShowMap(false)}
                    />
                  </div>
                )}

                {!showMap && (
                  <button
                    onClick={() => setShowMap(true)}
                    className="w-full flex items-center justify-center gap-2 border border-green-300 text-green-700 rounded-xl py-3 hover:bg-green-50 transition mb-3"
                  >
                    <MapPin size={17} />
                    {location ? "تغییر موقعیت روی نقشه" : "انتخاب موقعیت روی نقشه"}
                  </button>
                )}

                {location && !showMap && (
                  <button
                    onClick={handleSubmit}
                    className="w-full bg-green-600 text-white rounded-xl py-3 font-semibold hover:bg-green-700 transition"
                  >
                    تایید و ارسال موقعیت
                  </button>
                )}
              </>
            )}
          </div>
        </div>
      </section>
    </>
  );
}


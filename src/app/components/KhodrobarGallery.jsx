import React from "react";
import Image from "next/image";

export default function KhodrobarGallery({
  title =  "امداد خودرو مراغه",
  subtitle = "امداد خودرو مراغه با بیش از 10 سال سابقه در امداد و حمل خودرو — کادری مجرب و متخصص",
  images = [
    "/images/emdad-batri.webp",
    "/images/emdad-benzin-hashtrod.webp",
    "/images/emdad-khodro.webp",
  ],
}) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "امداد خودرو مراغه",
    description: subtitle,
    image: images,
    url: "https://www.emdadkhodromaragheh.ir",
    telephone: "۹۳۶۱۴۳۱۴۱۰",
    areaServed: "مراغه، مراغه، بستان‌آباد و اطراف",
    service: {
      "@type": "Service",
      name: "حمل خودرو و امداد رسانی",
      description: "حمل خودرو، امداد و یدک‌کش با کادر مجرب",
    },
  };

  return (
    <section className="max-w-6xl mx-auto px-4 py-8">
      <header className="mb-6 text-center">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold leading-tight">
          {title}
        </h1>
        <p className="mt-2 text-sm sm:text-base text-gray-600">{subtitle}</p>
      </header>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 items-stretch" role="list" aria-label="گالری خدمات خودروبر مراغه">
        {images.map((src, idx) => (
          <figure
            key={src + idx}
            className="relative overflow-hidden rounded-2xl shadow-sm hover:shadow-lg transition-shadow duration-300 bg-gray-50 aspect-[4/3]"
            role="listitem"
          >
            <Image
              src={src}
              alt={`خدمات خودروبر مراغه - تصویر ${idx + 1}`}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              style={{ objectFit: "cover" }}
              placeholder="blur"
              blurDataURL="/images/placeholder-blur.png"
              loading={idx === 0 ? "eager" : "lazy"}
              priority={idx === 0}
            />
            <figcaption className="absolute left-0 bottom-0 w-full p-3 text-xs sm:text-sm bg-gradient-to-t from-black/40 to-transparent text-white">
              خدمات: حمل خودرو — تصویر {idx + 1}
            </figcaption>
          </figure>
        ))}
      </div>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
    </section>
  );
}

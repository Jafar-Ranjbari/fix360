import Link from "next/link";
import Image from "next/image";
import { MapPin, Clock, Mail, Globe } from "lucide-react";
import { SITE } from "../lib/site";
import { seoPages } from "../data/seoPages";
import { areaPages, areaHref } from "../data/areaPages";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-300 pt-12 pb-6" dir="ltr">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 sm:gap-8 mb-8">

          <div className="sm:col-span-2 lg:col-span-1">
            <Link href="/" className="inline-flex items-center gap-2 mb-4 hover:opacity-90 transition-opacity max-w-full">
              <Image
                src="/logo.webp"
                alt="Wrench24"
                width={48}
                height={48}
                className="h-10 w-10 sm:h-12 sm:w-12 object-contain shrink-0"
              />
              <span className="text-white font-bold text-base sm:text-lg leading-tight break-words">
                {SITE.name}
              </span>
            </Link>
            <p className="text-sm leading-7 text-gray-400">
              Hinauspalvelu Helsinki 24/7 — hinaus ja autonkuljetus Helsingissä
              ja pääkaupunkiseudulla. Osoite: {SITE.address}.
            </p>
            <div className="flex items-center mt-4 text-yellow-500">
              <Clock className="w-4 h-4 mr-2" />
              <span className="text-sm font-semibold">24/7, joka päivä</span>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold text-base mb-4">Palvelut</h4>
            <ul className="space-y-2 text-sm">
              {seoPages.slice(0, 4).map((p) => (
                <li key={p.slug}>
                  <Link href={p.href} className="hover:text-yellow-500 transition-colors">
                    {p.keyword}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold text-base mb-4">Alueet</h4>
            <ul className="space-y-2 text-sm">
              {areaPages.slice(0, 6).map((area) => (
                <li key={area.slug}>
                  <Link href={areaHref(area.slug)} className="hover:text-yellow-500 transition-colors">
                    {area.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold text-base mb-4 flex items-center">
              <Globe className="w-4 h-4 mr-2 text-yellow-500" />
              Lisää alueita
            </h4>
            <ul className="space-y-2 text-sm">
              {areaPages.slice(6).map((area) => (
                <li key={area.slug}>
                  <Link href={areaHref(area.slug)} className="hover:text-yellow-500 transition-colors">
                    {area.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold text-base mb-4">Yhteystiedot</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start">
                <MapPin className="w-4 h-4 mr-2 mt-1 text-yellow-500 flex-shrink-0" />
                <span className="text-gray-400">{SITE.address}</span>
              </li>
              <li className="flex items-start">
                <Mail className="w-4 h-4 mr-2 mt-1 text-yellow-500 flex-shrink-0" />
                <a href={`mailto:${SITE.email}`} className="hover:text-yellow-500 transition-colors">
                  {SITE.email}
                </a>
              </li>
              <li className="text-gray-400">www.wrench24.com</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-6">
          <div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
            <p>
              © {currentYear} {SITE.name}. Kaikki oikeudet pidätetään. www.wrench24.com
            </p>
            <div className="flex gap-4 mt-4 md:mt-0">
              <Link href="/about" className="hover:text-yellow-500 transition-colors">
                Tietoa meistä
              </Link>
              <Link href="/contact" className="hover:text-yellow-500 transition-colors">
                Yhteystiedot
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

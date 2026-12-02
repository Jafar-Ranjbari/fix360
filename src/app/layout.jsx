import "./globals.css";
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import { Manrope } from "next/font/google";
import "leaflet/dist/leaflet.css";
import { SITE } from './lib/site';

const manrope = Manrope({
  subsets: ["latin", "latin-ext"],
  display: 'swap',
  variable: '--font-manrope',
});

export const metadata = {
  metadataBase: new URL(SITE.url),

  title: {
    default: "Hinauspalvelu Helsinki | Wrench24",
    template: "%s | Hinauspalvelu Helsinki",
  },

  description:
    "Hinauspalvelu Helsinki — Wrench24. Nopea hinaus 24/7 Helsingissä, Espoossa ja Vantaalla. Katso myös hinta ja auton hinauspalvelu.",

  keywords: [
    "Hinauspalvelu Helsinki",
    "Hinauspalvelu Helsinki hinta",
    "Auton hinauspalvelu Helsinki",
    "Halvin hinaus Helsinki",
    "Hinauspalvelu hinta",
    "Wrench24",
    "hinaus 24/7 Helsinki",
  ],
  robots: {
    index: true,
    follow: true,
  },

  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icon-512.png', type: 'image/png', sizes: '512x512' },
    ],
    apple: [{ url: '/icon-512.png', sizes: '512x512', type: 'image/png' }],
    shortcut: '/favicon.ico',
  },

  openGraph: {
    siteName: SITE.name,
    locale: SITE.locale,
    type: "website",
    images: [{ url: '/logo.webp', width: 512, height: 512, alt: 'Wrench24' }],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="fi" dir="ltr" className={manrope.variable}>
      <head>
        <link rel="dns-prefetch" href="https://www.google-analytics.com" />
        <meta name="google" content="nositelinkssearchbox" />
        <meta name="google" content="notranslate" />
      </head>

      <body className={`${manrope.className} bg-gray-50 text-gray-900 antialiased overflow-x-hidden`}>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-green-600 focus:text-white focus:rounded"
        >
          Siirry sisältöön
        </a>

        <Navbar />

        <main id="main-content" className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}

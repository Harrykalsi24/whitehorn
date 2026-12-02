import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, DM_Sans, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { STORE_INFO } from "@/components/sites/whitehorn/data";
import { AgeGate } from "@/components/sites/whitehorn/AgeGate";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-bricolage",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-plex-mono",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#112C26",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://harrykalsi24.github.io/whitehorn"),
  title: {
    default: `${STORE_INFO.name} | Calgary NE Spirits, Wine & Beer`,
    template: `%s | ${STORE_INFO.name}`,
  },
  description:
    "Whitehorn's Liquor Store at 4525 52 Street NE, Unit 9, Calgary. Curated champagne, spirits, wine, cold beer, and mixers—open 10:00 AM to 2:00 AM daily.",
  keywords: [
    "Whitehorn's Liquor Store",
    "Calgary NE liquor store",
    "52 Street NE liquor store",
    "Whitehorn Calgary liquor",
    "late night liquor store Calgary",
    "champagne wine spirits beer Calgary",
  ],
  openGraph: {
    title: `${STORE_INFO.name} — 52 Street NE, Calgary`,
    description:
      "Curated spirits, champagne, wine, beer, and mixers in Northeast Calgary. Open 10:00 AM–2:00 AM daily.",
    type: "website",
    locale: "en_CA",
    siteName: STORE_INFO.name,
    url: "/",
    images: [
      {
        url: "/sites/whitehorn/absolut-vodka.webp",
        width: 1000,
        height: 1317,
        alt: "Absolut Vodka at Whitehorn's Liquor Store",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${STORE_INFO.name} | Calgary NE`,
    description:
      "Neighbourhood bottle shop at 4525 52 Street NE, Unit 9, Calgary. Open 10:00 AM–2:00 AM daily.",
    images: ["/sites/whitehorn/absolut-vodka.webp"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LiquorStore",
    name: STORE_INFO.name,
    url: "https://harrykalsi24.github.io/whitehorn/",
    image:
      "https://harrykalsi24.github.io/whitehorn/sites/whitehorn/absolut-vodka.webp",
    address: {
      "@type": "PostalAddress",
      streetAddress: "4525 52 Street NE, Unit 9",
      addressLocality: "Calgary",
      addressRegion: "AB",
      postalCode: "T1Y 7M3",
      addressCountry: "CA",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 51.09214,
      longitude: -113.9587,
    },
    telephone: "+1-403-568-1551",
    hasMap: STORE_INFO.mapsUrl,
    // Overnight hours split into two specs — a single 10:00–02:00 range
    // (closes before opens) is flagged as invalid by validators.
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "10:00",
        closes: "24:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "00:00",
        closes: "02:00",
      },
    ],
    priceRange: "$$",
  };

  return (
    <html
      lang="en-CA"
      className={`${bricolage.variable} ${dmSans.variable} ${plexMono.variable}`}
    >
      <body className="min-h-screen antialiased bg-stone-ground text-ink">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
        <AgeGate />
      </body>
    </html>
  );
}

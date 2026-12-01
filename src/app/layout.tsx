import type { Metadata } from "next";
import { Fraunces, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: {
    default: "Whitehorn's Liquor Store | Wine, Spirits & Craft Beer | Calgary NE",
    template: "%s | Whitehorn's Liquor Store",
  },
  description:
    "Whitehorn's Liquor Store in Calgary NE (4525 52 Street NE, Unit 9). Curated wines, rare whiskies, imported spirits, and cold craft beer. Open daily 10:00 AM – 2:00 AM.",
  keywords: [
    "Whitehorn's Liquor Store",
    "liquor store Calgary NE",
    "Whitehorn Calgary bottle shop",
    "wine spirits craft beer Calgary",
    "52 Street NE liquor store",
    "late night liquor store Calgary",
  ],
  openGraph: {
    type: "website",
    locale: "en_CA",
    siteName: "Whitehorn's Liquor Store",
    title: "Whitehorn's Liquor Store | Calgary NE Bottle Shop",
    description:
      "Curated wines, single malts, tequila, and cold craft beer at 4525 52 Street NE, Unit 9, Calgary. Open daily 10:00 AM – 2:00 AM.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Whitehorn's Liquor Store | Wine, Spirits & Craft Beer | Calgary NE",
    description:
      "Your neighbourhood bottle shop at 4525 52 Street NE, Unit 9, Calgary. Open daily 10:00 AM – 2:00 AM.",
  },
};

const LIQUOR_STORE_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "LiquorStore",
  name: "Whitehorn's Liquor Store",
  description:
    "Neighbourhood bottle shop in Whitehorn, Calgary NE offering curated wines, imported spirits, whiskies, and cold craft beer.",
  telephone: "+1-403-568-1551",
  address: {
    "@type": "PostalAddress",
    streetAddress: "4525 52 Street NE, Unit 9",
    addressLocality: "Calgary",
    addressRegion: "AB",
    postalCode: "T1Y 7M3",
    addressCountry: "CA",
  },
  hasMap: "https://maps.app.goo.gl/q1tyEWsur1xp2ffg7",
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
      closes: "02:00",
    },
  ],
  priceRange: "$$",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${plusJakarta.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-alabaster text-obsidian">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(LIQUOR_STORE_JSON_LD),
          }}
        />
        {children}
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { Cormorant_Garamond, Mulish } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
});

const mulish = Mulish({
  variable: "--font-mulish",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "MH2 Liquor Store | Wine, Spirits & Craft Beer | Calgary NW",
  description:
    "The premier neighbourhood bottle shop and wine cellar at 3106 A 4 St NW, Calgary. Curated allocations, imported spirits, craft brews, open daily 10:00 AM – 2:00 AM.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${mulish.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-cellar-cream text-cellar-dark">
        {children}
      </body>
    </html>
  );
}

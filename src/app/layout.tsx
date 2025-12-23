import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";

// Elegant serif for headings - editorial, sophisticated
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  weight: ["300", "400", "500", "600"],
});

// Clean sans-serif for body - modern, readable
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Astral — Precision Astrology",
  description: "Professional-grade astrological analysis. Natal charts, Draconic interpretation, karmic synastry, and personalized transits.",
  keywords: ["astrology", "natal chart", "draconic chart", "synastry", "karmic astrology", "transits"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${inter.variable}`}>
      <body className="font-body antialiased bg-void text-ivory">
        {children}
      </body>
    </html>
  );
}


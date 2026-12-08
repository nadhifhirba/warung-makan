import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { type ReactNode } from "react";
import { Anton, Space_Grotesk } from "next/font/google";

import { Nav } from "@/components/nav";
import "./globals.css";

const anton = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-anton",
  display: "swap",
});

const grotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-grotesk",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Warung Makan: peta pasar untuk cari makan sesuai mood",
  description: "Denah pasar berisi warung Jakarta. Pilih feeling atau tag, lalu jalan ke kios yang cocok.",
  openGraph: {
    title: "Warung Makan: peta pasar",
    description: "Cari warung Jakarta di denah pasar, sesuai mood kamu.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f6f1e4",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="id" className={`${anton.variable} ${grotesk.variable}`} suppressHydrationWarning>
      <body>
        <a href="#main" className="skip-link">
          Langsung ke konten
        </a>
        <header className="site-head">
          <div className="shell">
            <Link href="/" className="wordmark" aria-label="Warung Makan, ke peta pasar">
              Warung Makan
            </Link>
            <Nav />
          </div>
        </header>
        <main id="main" tabIndex={-1} className="shell page">
          {children}
        </main>
        <footer className="site-foot">
          <div className="shell">
            <span>Warung Makan, denah pasar kuliner Jakarta</span>
            <span>Skala 1:100, tanpa jalan pintas</span>
          </div>
        </footer>
      </body>
    </html>
  );
}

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
  title: "Pasar: denah kuliner Jakarta, kios per kios",
  description: "Denah pasar berisi 15 kios makan Jakarta. Pilih mood atau tag, baca warna papan dari harganya, lalu jalan ke kios yang cocok.",
  openGraph: {
    title: "Pasar: denah kuliner Jakarta",
    description: "Cari kios makan Jakarta di denah pasar, sesuai mood kamu.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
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
            <Link href="/" className="wordmark" aria-label="Pasar, ke denah">
              <svg className="wordmark-mark" viewBox="0 0 28 22" width="28" height="22" aria-hidden="true">
                <path d="M2 2h24l2 8H0z" fill="#c8282b" />
                <path d="M9.3 2h4.7l-.9 8H8.4zM18.7 2h4.7l1.3 8h-4.7z" fill="#ffffff" />
                <path d="M3 10v10M25 10v10" stroke="#141413" strokeWidth="2" />
                <path d="M0 10c2.3 3 5.7 3 7 0 1.3 3 5.7 3 7 0 1.3 3 5.7 3 7 0 1.3 3 5.7 3 7 0z" fill="#f2b705" />
              </svg>
              Pasar
            </Link>
            <Nav />
          </div>
        </header>
        <main id="main" tabIndex={-1} className="shell page">
          {children}
        </main>
        <footer className="site-foot">
          <div className="shell">
            <span>Pasar, denah kuliner Jakarta</span>
            <span>Diperbarui 9 Desember 2026</span>
          </div>
        </footer>
      </body>
    </html>
  );
}

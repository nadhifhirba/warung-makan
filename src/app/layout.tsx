import type { Metadata, Viewport } from "next";
import Link from "next/link";
import localFont from "next/font/local";
import { type ReactNode } from "react";

import { Nav } from "@/components/nav";
import "./globals.css";

const anton = localFont({
  src: "./fonts/anton-latin-400-normal.woff2",
  weight: "400",
  variable: "--font-anton",
  display: "swap",
});

const grotesk = localFont({
  src: [
    { path: "./fonts/space-grotesk-latin-400-normal.woff2", weight: "400" },
    { path: "./fonts/space-grotesk-latin-500-normal.woff2", weight: "500" },
    { path: "./fonts/space-grotesk-latin-700-normal.woff2", weight: "700" },
  ],
  variable: "--font-grotesk",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Pasar: denah kuliner Jakarta, kios per kios",
  description: "Daftar 15 kios makan Jakarta. Pilih mood atau jenis, baca warna papan dari harganya, lalu jalan ke kios yang cocok.",
  openGraph: {
    title: "Pasar: denah kuliner Jakarta",
    description: "Cari kios makan Jakarta sesuai mood kamu.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#141413",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="id" className={`${anton.variable} ${grotesk.variable}`} suppressHydrationWarning>
      <body>
        <a href="#main" className="skip-link">
          Langsung ke konten
        </a>
        <header className="bar">
          <div className="shell bar-in">
            <Link href="/" className="wordmark" aria-label="Pasar, ke denah">
              <svg className="wordmark-mark" viewBox="0 0 28 22" width="28" height="22" aria-hidden="true">
                <path d="M2 2h24l2 8H0z" fill="#c8282b" />
                <path d="M9.3 2h4.7l-.9 8H8.4zM18.7 2h4.7l1.3 8h-4.7z" fill="#ffffff" />
                <path d="M3 10v10M25 10v10" stroke="#ffffff" strokeWidth="2" />
                <path d="M0 10c2.3 3 5.7 3 7 0 1.3 3 5.7 3 7 0 1.3 3 5.7 3 7 0 1.3 3 5.7 3 7 0z" fill="#f2b705" />
              </svg>
              Pasar
            </Link>
            <Nav />
          </div>
        </header>
        <main id="main" tabIndex={-1}>
          {children}
        </main>
      </body>
    </html>
  );
}

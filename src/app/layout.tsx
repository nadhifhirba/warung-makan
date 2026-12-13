import type { Metadata, Viewport } from "next";
import { SwRegister } from '@/components/sw-register';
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
  appleWebApp: { capable: true, title: 'Pasar', statusBarStyle: 'default' },
  icons: { apple: '/icons/apple-touch-icon.png' },
  title: "Pasar: denah kuliner Jakarta, kios per kios",
  description: "Daftar 15 kios makan Jakarta di satu denah. Pilih mood atau jenis, lihat harganya, lalu jalan ke kios yang cocok.",
  openGraph: {
    title: "Pasar: denah kuliner Jakarta",
    description: "Cari kios makan Jakarta sesuai mood kamu.",
  },
};

export const viewport: Viewport = {
  viewportFit: 'cover',
  width: "device-width",
  initialScale: 1,
  themeColor: "#141413",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="id" className={`${anton.variable} ${grotesk.variable}`} suppressHydrationWarning>
      <body>
        <SwRegister />
        <a href="#main" className="skip-link">
          Langsung ke konten
        </a>
        <header className="bar">
          <div className="shell bar-in">
            <Link href="/" className="wordmark" aria-label="Pasar, ke denah">
              <svg className="wordmark-mark" viewBox="0 0 32 32" width="32" height="32" aria-hidden="true">
                <defs>
                  <clipPath id="mark-bowl">
                    <path d="M13 3h6a9 9 0 0 1 0 18h-6z" />
                  </clipPath>
                </defs>
                <rect x="4" y="3" width="9" height="26" fill="#fbfcf9" />
                <path d="M13 3h6a9 9 0 0 1 0 18h-6z" fill="#fbfcf9" />
                <g clipPath="url(#mark-bowl)">
                  <rect x="13" y="3" width="5" height="18" fill="#c8282b" />
                  <rect x="23" y="3" width="5" height="18" fill="#c8282b" />
                </g>
                <path d="M13 21h15l-2 3.5-3-2-3 2-3-2-3 2z" fill="#f2b705" />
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

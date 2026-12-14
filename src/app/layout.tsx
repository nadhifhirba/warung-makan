import type { Metadata, Viewport } from "next";
import { SwRegister } from '@/components/sw-register';
import Link from "next/link";
import localFont from "next/font/local";
import { type ReactNode } from "react";

import { Mark, Wordmark } from "@/components/logo";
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
  title: { default: 'Denah · Pasar', template: '%s · Pasar' },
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
              <Mark className="wordmark-mark" />
              <Wordmark className="wordmark-word" />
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

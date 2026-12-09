"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const items = [
  { href: "/", label: "Denah" },
  { href: "/add", label: "Pasang kios" },
  { href: "/about", label: "Tentang" },
];

export function Nav() {
  const pathname = usePathname();
  return (
    <nav className="nav" aria-label="Navigasi utama">
      {items.map((item) => {
        const active = item.href === "/" ? pathname === "/" || pathname.startsWith("/place") : pathname === item.href;
        return (
          <Link key={item.href} href={item.href} aria-current={active ? "page" : undefined}>
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}

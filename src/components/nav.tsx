"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { PlusIcon } from "@/components/icons";

const items = [
  { href: "/", label: "Denah" },
  { href: "/about", label: "Tentang" },
];

export function Nav() {
  const pathname = usePathname();
  return (
    <nav className="nav" aria-label="Navigasi utama">
      {items.map((item) => {
        const current =
          pathname === item.href ? "page" : item.href === "/" && pathname.startsWith("/place") ? "true" : undefined;
        return (
          <Link key={item.href} href={item.href} aria-current={current}>
            {item.label}
          </Link>
        );
      })}
      <Link href="/add" className="nav-add" aria-current={pathname === "/add" ? "page" : undefined}>
        <PlusIcon />
        Daftarkan kios
      </Link>
    </nav>
  );
}

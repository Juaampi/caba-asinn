import Image from "next/image";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site";

const links = [
  { href: "/", label: "Inicio" },
  { href: "/buscar", label: "Buscar" },
  { href: "/mis-reservas", label: "Mis reservas" },
  { href: "/admin/dashboard", label: "Admin" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/70 bg-white/88 backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="flex min-w-0 items-center gap-3">
          <div className="overflow-hidden rounded-2xl border border-line bg-white p-1.5 shadow-sm">
            <Image
              src="/branding/las-canas-inn-logo.png"
              alt="Logo Las Cañas Inn"
              width={54}
              height={54}
              className="h-11 w-11 object-contain"
            />
          </div>
          <div>
            <p className="font-display text-[2rem] leading-none text-foreground">
              {siteConfig.name}
            </p>
            <p className="text-xs uppercase tracking-[0.22em] text-muted">
              {siteConfig.subtitle} · {siteConfig.locationName}
            </p>
          </div>
        </Link>
        <nav className="hidden items-center gap-6 text-sm text-muted lg:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="transition hover:text-brand-blue"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="hidden items-center gap-3 sm:flex">
          <span className="rounded-full bg-[#eef5ff] px-3 py-2 text-xs font-semibold text-brand-blue">
            Reserva directa
          </span>
          <Button href="/buscar">Reservar ahora</Button>
        </div>
      </div>
    </header>
  );
}

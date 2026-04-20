import Link from "next/link";

const links = [
  { href: "/admin/dashboard", label: "Dashboard" },
  { href: "/admin/alojamientos", label: "Alojamientos" },
  { href: "/admin/reservas", label: "Reservas" },
  { href: "/admin/disponibilidad", label: "Disponibilidad" },
  { href: "/admin/pagos", label: "Pagos" },
  { href: "/admin/configuracion", label: "Configuracion" },
];

export function AdminShell({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#f3ece1]">
      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-6 lg:grid-cols-[260px_1fr] lg:px-8">
        <aside className="glass-panel h-fit rounded-[2rem] p-6">
          <p className="font-display text-3xl text-foreground">Cabanas Inn</p>
          <p className="mt-1 text-sm uppercase tracking-[0.24em] text-muted">
            Admin
          </p>
          <nav className="mt-8 space-y-2">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="block rounded-2xl px-4 py-3 text-sm text-muted transition hover:bg-white/70 hover:text-foreground"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </aside>
        <main className="space-y-6">
          <div className="glass-panel rounded-[2rem] p-8">
            <p className="text-xs uppercase tracking-[0.3em] text-clay">Panel</p>
            <h1 className="mt-3 font-display text-5xl leading-none text-foreground">
              {title}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-7 text-muted">
              {description}
            </p>
          </div>
          {children}
        </main>
      </div>
    </div>
  );
}

import type { Metadata } from "next";

import { AccommodationCard } from "@/components/booking/accommodation-card";
import { SearchBar } from "@/components/booking/search-bar";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { SectionHeading } from "@/components/ui/section-heading";
import { isValidDateRange, searchAccommodations } from "@/lib/booking";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Buscar disponibilidad",
  description: "Resultados reales de alojamientos con disponibilidad desde Neon.",
};

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const checkIn = typeof params.checkIn === "string" ? params.checkIn : "";
  const checkOut = typeof params.checkOut === "string" ? params.checkOut : "";
  const guests = typeof params.guests === "string" ? Number(params.guests) : 2;
  const petsAllowed = params.pets === "true";
  const bedrooms =
    typeof params.bedrooms === "string" ? Number(params.bedrooms) : undefined;

  const results = await searchAccommodations({
    checkIn,
    checkOut,
    guests,
    petsAllowed,
    bedrooms,
  });

  const validRange = isValidDateRange(checkIn, checkOut);

  return (
    <div className="page-shell">
      <SiteHeader />
      <main>
        <section className="section-dark">
          <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
            <SectionHeading
              eyebrow="Disponibilidad"
              title="Buscador renovado con una experiencia más hotelera y más clara"
              description="Campos con mejor jerarquía, feedback más simple y resultados conectados directamente a Neon."
            />
            <div className="mt-8">
              <SearchBar
                compact={false}
                defaultValues={{ checkIn, checkOut, guests: String(guests) }}
              />
            </div>
          </div>
        </section>

        <section className="section-spacing">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
              <SectionHeading
                eyebrow="Resultados"
                title={validRange ? `${results.length} alojamientos disponibles` : "Elegí fechas válidas"}
                description={
                  validRange
                    ? `Estadía del ${formatDate(checkIn, "d 'de' MMMM")} al ${formatDate(checkOut, "d 'de' MMMM")} para ${guests} personas.`
                    : "El check-out debe ser posterior al check-in para consultar disponibilidad real."
                }
              />
              <div className="rounded-[28px] border border-line bg-white px-5 py-4 text-sm text-muted shadow-sm">
                Datos filtrados sobre reservas y bloqueos guardados en base.
              </div>
            </div>

            <div className="mt-8 grid gap-8 lg:grid-cols-[290px_minmax(0,1fr)]">
              <aside className="surface-panel h-fit rounded-[28px] p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.28em] text-brand-blue">
                  Filtros
                </p>
                <form action="/buscar" className="mt-5 space-y-5">
                  <input type="hidden" name="checkIn" value={checkIn} />
                  <input type="hidden" name="checkOut" value={checkOut} />
                  <label className="block space-y-2">
                    <span className="text-sm font-semibold text-foreground">Capacidad</span>
                    <select
                      name="guests"
                      defaultValue={String(guests)}
                      className="w-full rounded-2xl border border-line bg-white px-4 py-3 outline-none"
                    >
                      {Array.from({ length: 8 }).map((_, index) => (
                        <option key={index + 1} value={index + 1}>
                          {index + 1}+ personas
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="flex items-center gap-3 text-sm text-muted">
                    <input type="checkbox" name="pets" value="true" defaultChecked={petsAllowed} />
                    Solo pet friendly
                  </label>
                  <label className="block space-y-2">
                    <span className="text-sm font-semibold text-foreground">Dormitorios</span>
                    <select
                      name="bedrooms"
                      defaultValue={bedrooms ? String(bedrooms) : ""}
                      className="w-full rounded-2xl border border-line bg-white px-4 py-3 outline-none"
                    >
                      <option value="">Cualquiera</option>
                      <option value="1">1 o más</option>
                      <option value="2">2 o más</option>
                    </select>
                  </label>
                  <button
                    type="submit"
                    className="w-full rounded-2xl bg-brand-blue px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#0057b8]"
                  >
                    Aplicar filtros
                  </button>
                </form>
              </aside>
              <div className="space-y-6">
                {!validRange ? (
                  <div className="rounded-[28px] border border-line bg-white p-10 text-center text-muted shadow-sm">
                    La salida debe ser posterior al check-in para mostrar resultados precisos.
                  </div>
                ) : results.length ? (
                  results.map((result) => (
                    <AccommodationCard key={result.id} accommodation={result} />
                  ))
                ) : (
                  <div className="rounded-[28px] border border-line bg-white p-10 text-center text-muted shadow-sm">
                    No encontramos unidades disponibles para esas fechas.
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}

import Image from "next/image";
import { CheckCircle2, Flame, Leaf, Waves, Wind } from "lucide-react";

import { SearchBar } from "@/components/booking/search-bar";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { MapCard } from "@/components/shared/map-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { getFeaturedAccommodations } from "@/lib/booking";
import { formatCurrency } from "@/lib/utils";

const experiences = [
  {
    title: "Aguas termales",
    description: "Piscina exterior y experiencia de descanso vinculada a calor, agua y silencio.",
    icon: Waves,
  },
  {
    title: "Naturaleza y aire libre",
    description: "Parque, verde y un entorno pensado para bajar el ritmo desde que llegás.",
    icon: Leaf,
  },
  {
    title: "Confort real",
    description: "Unidades equipadas, señal clara de valor y reserva directa sin fricciones.",
    icon: Wind,
  },
];

export default async function HomePage() {
  const featured = await getFeaturedAccommodations();
  const heroAccommodation = featured[0];

  return (
    <div className="page-shell">
      <SiteHeader />
      <main>
        <section className="border-b border-line bg-[linear-gradient(135deg,#edf5ff_0%,#f7fbff_48%,#fff5dc_100%)]">
          <div className="mx-auto grid max-w-7xl gap-8 px-4 py-8 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:py-14">
            <div className="flex flex-col justify-center">
              <Badge className="w-fit bg-[#fff1c8] text-[#6f5616]">
                Reserva directa del complejo
              </Badge>
              <h1 className="mt-6 max-w-4xl font-display text-6xl leading-[0.92] text-balance text-navy sm:text-7xl">
                Las Cañas Inn, una estadía termal con estética boutique y conversión tipo Booking.
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-muted">
                Disponibilidad real por fechas, precio claro por noche, resumen de estadía,
                reserva online y una experiencia visual más profesional, cálida y confiable.
              </p>
              <div className="mt-8 flex flex-wrap gap-3 text-sm text-muted">
                <span className="rounded-full border border-line bg-white/70 px-4 py-2">
                  Termas de Rio Hondo
                </span>
                <span className="rounded-full border border-line bg-white/70 px-4 py-2">
                  Pago de seña o total
                </span>
                <span className="rounded-full border border-line bg-white/70 px-4 py-2">
                  Backoffice propio
                </span>
              </div>
              <div className="mt-10">
                <SearchBar />
              </div>
            </div>
            <div className="hero-sheen relative overflow-hidden rounded-[34px] border border-white/10 bg-white/6 p-3 shadow-[0_28px_60px_rgba(0,0,0,0.24)]">
              {heroAccommodation?.images[0] ? (
                <Image
                  src={heroAccommodation.images[0].url}
                  alt={heroAccommodation.images[0].alt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="object-cover"
                />
              ) : null}
              <div className="absolute inset-0 bg-gradient-to-br from-black/68 via-black/26 to-black/56" />
              <div className="relative flex min-h-[540px] flex-col justify-between rounded-[28px] border border-white/10 p-6">
                <div className="flex items-start justify-between gap-4">
                  <div className="rounded-[24px] bg-white/10 p-3 backdrop-blur-sm">
                    <Image
                      src="/branding/las-canas-inn-logo.png"
                      alt="Logo Las Cañas Inn"
                      width={88}
                      height={88}
                      className="h-20 w-20 object-contain"
                    />
                  </div>
                  <div className="rounded-[24px] bg-white/10 px-4 py-3 text-right backdrop-blur-sm">
                    <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#febb02]">
                      Desde
                    </p>
                    <p className="mt-2 text-4xl font-extrabold text-white">
                      {heroAccommodation ? formatCurrency(heroAccommodation.pricePerNight) : ""}
                    </p>
                    <p className="text-sm text-white/74">por noche</p>
                  </div>
                </div>
                <div className="max-w-lg">
                  <p className="text-sm uppercase tracking-[0.32em] text-[#febb02]">
                    Experiencia termal
                  </p>
                  <p className="mt-4 font-display text-5xl leading-none text-balance">
                    Calor, agua, verde y una reserva directa que transmite confianza.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section-spacing">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeading
              eyebrow="Por qué funciona"
              title="Una home pensada para convertir mejor y parecer un complejo real"
              description="Orden visual claro, buscador arriba del fold, imágenes reales, pricing visible y señales de confianza inspiradas en la lógica de Booking sin perder identidad de marca."
            />
            <div className="mt-10 grid gap-6 lg:grid-cols-3">
              {experiences.map((experience) => (
                <article
                  key={experience.title}
                  className="surface-panel rounded-[28px] border border-line p-7"
                >
                  <experience.icon className="h-11 w-11 text-brand-blue" />
                  <h3 className="mt-6 font-display text-3xl text-foreground">
                    {experience.title}
                  </h3>
                  <p className="mt-4 leading-7 text-muted">{experience.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section-spacing">
          <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
            <div className="space-y-5">
              <SectionHeading
                eyebrow="Sobre el complejo"
                title="Una propuesta de descanso alineada a la marca del logo"
                description="Oscuros elegantes, dorado cálido, acentos azules y verdes del isotipo y una composición con más jerarquía visual para salir del look genérico."
              />
              <div className="grid gap-4">
                {[
                  "Reserva online con disponibilidad real.",
                  "3 unidades de muestra sembradas en Neon con precios y amenities.",
                  "Backoffice base para alojamientos, reservas y bloqueos.",
                  "Ubicación precisa por coordenadas para el mapa y cómo llegar.",
                ].map((item) => (
                  <div key={item} className="flex items-start gap-3 rounded-2xl bg-white px-4 py-4 shadow-sm">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 text-brand-green" />
                    <p className="text-sm leading-7 text-muted">{item}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="grid gap-5 xl:grid-cols-3">
              {featured.map((accommodation) => (
                <article
                  key={accommodation.id}
                  className="flex h-full flex-col overflow-hidden rounded-[28px] border border-line bg-white shadow-[0_18px_40px_rgba(15,23,42,0.08)]"
                >
                  <div className="relative h-64 shrink-0">
                    <Image
                      src={accommodation.images[0]?.url ?? "/branding/las-canas-inn-logo.png"}
                      alt={accommodation.images[0]?.alt ?? accommodation.name}
                      fill
                      sizes="(max-width: 1279px) 100vw, 33vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex flex-1 flex-col space-y-3 p-5">
                    <div className="flex min-h-10 flex-wrap items-center gap-2">
                      {accommodation.isFeatured ? <Badge>Destacada</Badge> : <Badge>Disponible</Badge>}
                      <span className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-blue">
                        {formatCurrency(accommodation.pricePerNight)} / noche
                      </span>
                    </div>
                    <h3 className="min-h-[96px] font-display text-3xl leading-[1.02] text-foreground">
                      {accommodation.name}
                    </h3>
                    <p className="min-h-[112px] text-sm leading-7 text-muted">
                      {accommodation.shortDescription}
                    </p>
                    <div className="mt-auto pt-2">
                      <Button
                        href={`/alojamiento/${accommodation.slug}`}
                        variant="secondary"
                        className="w-full"
                      >
                      Ver alojamiento
                      </Button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section-spacing">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="overflow-hidden rounded-[32px] border border-line bg-white shadow-[0_24px_48px_rgba(15,23,42,0.08)]">
              <div className="grid lg:grid-cols-[1.1fr_0.9fr]">
                <div className="space-y-6 p-8 lg:p-10">
                  <Badge className="w-fit">Narrativa de marca</Badge>
                  <h2 className="font-display text-5xl leading-none text-balance text-foreground">
                    El nuevo diseño toma el dorado, el azul, el verde y el contraste fuerte del logo para dar más presencia.
                  </h2>
                  <p className="max-w-2xl leading-8 text-muted">
                    El sitio deja de verse como landing genérica y pasa a tener una lógica más hotelera:
                    imagen, confianza, datos clave, disponibilidad y precio visible.
                  </p>
                  <div className="flex flex-wrap gap-3 text-sm">
                    <span className="rounded-full bg-[#fff1c8] px-4 py-2 font-semibold text-[#7d5d10]">
                      <Flame className="mr-2 inline h-4 w-4" />
                      Termal
                    </span>
                    <span className="rounded-full bg-[#e9f6ff] px-4 py-2 font-semibold text-brand-blue">
                      <Waves className="mr-2 inline h-4 w-4" />
                      Agua
                    </span>
                    <span className="rounded-full bg-[#ecf7d8] px-4 py-2 font-semibold text-[#4b7a0b]">
                      <Leaf className="mr-2 inline h-4 w-4" />
                      Naturaleza
                    </span>
                  </div>
                </div>
                <div className="relative min-h-[340px]">
                  <Image
                    src={featured[1]?.images[0]?.url ?? featured[0]?.images[0]?.url ?? "/branding/las-canas-inn-logo.png"}
                    alt="Vista del complejo"
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section-spacing">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <MapCard />
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}

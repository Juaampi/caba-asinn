import Image from "next/image";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Bath, BedDouble, PawPrint, ShieldCheck, Users } from "lucide-react";

import { SearchBar } from "@/components/booking/search-bar";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { MapCard } from "@/components/shared/map-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { getAccommodationBySlug } from "@/lib/booking";
import { formatCurrency } from "@/lib/utils";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const accommodation = await getAccommodationBySlug(slug);

  if (!accommodation) {
    return { title: "Alojamiento no encontrado" };
  }

  return {
    title: accommodation.name,
    description: accommodation.shortDescription,
  };
}

export default async function AccommodationDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const accommodation = await getAccommodationBySlug(slug);

  if (!accommodation) {
    notFound();
  }

  const [mainImage, ...secondaryImages] = accommodation.images;

  return (
    <div className="page-shell">
      <SiteHeader />
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-wrap items-center gap-3">
          {accommodation.badges.map((badge) => (
            <Badge key={badge}>{badge}</Badge>
          ))}
        </div>
        <section className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_360px]">
          <div className="space-y-6">
            <div className="space-y-4">
              <h1 className="font-display text-6xl leading-none text-balance text-foreground">
                {accommodation.name}
              </h1>
              <p className="max-w-3xl text-lg leading-8 text-muted">
                {accommodation.description}
              </p>
            </div>
            <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_240px]">
              <div className="relative min-h-[460px] overflow-hidden rounded-[32px]">
                {mainImage ? (
                  <Image
                    src={mainImage.url}
                    alt={mainImage.alt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 60vw"
                    className="object-cover"
                  />
                ) : null}
              </div>
              <div className="grid gap-4">
                {secondaryImages.slice(0, 2).map((image) => (
                  <div key={image.url} className="relative min-h-[220px] overflow-hidden rounded-[28px]">
                    <Image
                      src={image.url}
                      alt={image.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 240px"
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              <div className="rounded-[24px] border border-line bg-white p-5">
                <Users className="h-5 w-5 text-brand-blue" />
                <p className="mt-3 text-sm text-muted">Capacidad</p>
                <p className="text-2xl font-bold text-foreground">
                  Hasta {accommodation.maxGuests}
                </p>
              </div>
              <div className="rounded-[24px] border border-line bg-white p-5">
                <BedDouble className="h-5 w-5 text-brand-blue" />
                <p className="mt-3 text-sm text-muted">Dormitorios</p>
                <p className="text-2xl font-bold text-foreground">
                  {accommodation.bedrooms}
                </p>
              </div>
              <div className="rounded-[24px] border border-line bg-white p-5">
                <Bath className="h-5 w-5 text-brand-blue" />
                <p className="mt-3 text-sm text-muted">Baños</p>
                <p className="text-2xl font-bold text-foreground">
                  {accommodation.bathrooms}
                </p>
              </div>
              <div className="rounded-[24px] border border-line bg-white p-5">
                <PawPrint className="h-5 w-5 text-brand-blue" />
                <p className="mt-3 text-sm text-muted">Mascotas</p>
                <p className="text-2xl font-bold text-foreground">
                  {accommodation.petsAllowed ? "Sí" : "No"}
                </p>
              </div>
            </div>
            <div className="grid gap-8 xl:grid-cols-[minmax(0,1fr)_320px]">
              <div className="space-y-6 rounded-[32px] border border-line bg-white p-8">
                <div>
                  <h2 className="font-display text-4xl text-foreground">Comodidades</h2>
                  <div className="mt-5 flex flex-wrap gap-3">
                    {accommodation.amenities.map((amenity) => (
                      <span
                        key={amenity.id}
                        className="rounded-full bg-[#eef5ff] px-4 py-2 text-sm font-medium text-brand-blue"
                      >
                        {amenity.name}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <h2 className="font-display text-4xl text-foreground">Políticas</h2>
                  <div className="mt-5 space-y-3">
                    {accommodation.policies.map((policy) => (
                      <div key={policy} className="rounded-2xl bg-surface-alt px-4 py-3 text-sm text-muted">
                        {policy}
                      </div>
                    ))}
                  </div>
                </div>
                {accommodation.videoUrl ? (
                  <div>
                    <h2 className="font-display text-4xl text-foreground">Video</h2>
                    <div className="mt-5 overflow-hidden rounded-[28px] border border-line">
                      <iframe
                        src={accommodation.videoUrl}
                        title={`Video de ${accommodation.name}`}
                        className="aspect-video w-full"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    </div>
                  </div>
                ) : null}
              </div>
              <aside className="h-fit space-y-5 rounded-[32px] border border-line bg-white p-6 shadow-[0_24px_50px_rgba(15,23,42,0.08)]">
                <div>
                  <p className="text-sm font-semibold text-muted">Precio por noche</p>
                  <p className="mt-2 text-5xl font-extrabold tracking-tight text-foreground">
                    {formatCurrency(accommodation.pricePerNight)}
                  </p>
                  <p className="mt-2 text-sm text-muted">
                    Check-in {accommodation.checkInTime} · Check-out {accommodation.checkOutTime}
                  </p>
                </div>
                <div className="rounded-[24px] bg-[#eef5ff] p-4 text-sm text-brand-blue">
                  Disponibilidad y bloqueos administrados desde base.
                </div>
                <SearchBar compact />
                <Button href={`/reserva?slug=${accommodation.slug}`} className="w-full">
                  Reservar esta unidad
                </Button>
                <div className="rounded-[24px] border border-line bg-surface-alt p-4 text-sm text-muted">
                  <ShieldCheck className="mb-3 h-5 w-5 text-brand-green" />
                  Pago de seña o total, confirmación por email y control de estado de reserva.
                </div>
              </aside>
            </div>
          </div>
        </section>

        <section className="section-spacing">
          <MapCard />
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}

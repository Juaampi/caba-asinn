import Image from "next/image";
import { Bath, BedDouble, PawPrint, Star, Users } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatCurrency } from "@/lib/utils";
import type { SearchAccommodation } from "@/lib/types";

export function AccommodationCard({
  accommodation,
}: {
  accommodation: SearchAccommodation;
}) {
  const mainImage = accommodation.images[0];

  return (
    <article className="overflow-hidden rounded-[28px] border border-line bg-white shadow-[0_24px_50px_rgba(15,23,42,0.08)]">
      <div className="grid lg:grid-cols-[320px_minmax(0,1fr)_230px]">
        <div className="relative min-h-[260px] overflow-hidden bg-slate-200">
          {mainImage ? (
            <Image
              src={mainImage.url}
              alt={mainImage.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 320px"
              className="object-cover transition duration-500 hover:scale-[1.03]"
            />
          ) : null}
          <div className="absolute inset-x-4 top-4 flex flex-wrap gap-2">
            {accommodation.badges.slice(0, 2).map((badge) => (
              <Badge key={badge}>{badge}</Badge>
            ))}
          </div>
        </div>
        <div className="space-y-5 p-6">
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-3">
              <h3 className="font-display text-4xl leading-none text-foreground">
                {accommodation.name}
              </h3>
              <div className="hidden items-center gap-1 rounded-2xl bg-[#eef5ff] px-3 py-2 text-sm font-semibold text-brand-blue sm:flex">
                <Star className="h-4 w-4 fill-current" />
                9.1 Excepcional
              </div>
            </div>
            <p className="leading-7 text-muted">{accommodation.shortDescription}</p>
          </div>
          <div className="flex flex-wrap gap-2 text-sm text-muted">
            <span className="inline-flex items-center gap-2 rounded-full bg-surface-alt px-3 py-2">
              <Users className="h-4 w-4 text-brand-blue" />
              Hasta {accommodation.maxGuests}
            </span>
            <span className="inline-flex items-center gap-2 rounded-full bg-surface-alt px-3 py-2">
              <BedDouble className="h-4 w-4 text-brand-blue" />
              {accommodation.bedrooms} dormitorios
            </span>
            <span className="inline-flex items-center gap-2 rounded-full bg-surface-alt px-3 py-2">
              <Bath className="h-4 w-4 text-brand-blue" />
              {accommodation.bathrooms} baños
            </span>
            <span className="inline-flex items-center gap-2 rounded-full bg-surface-alt px-3 py-2">
              <PawPrint className="h-4 w-4 text-brand-blue" />
              {accommodation.petsAllowed ? "Acepta mascotas" : "Sin mascotas"}
            </span>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {accommodation.amenities.slice(0, 4).map((amenity) => (
              <div
                key={amenity.id}
                className="rounded-2xl border border-line bg-surface-alt px-4 py-3 text-sm text-muted"
              >
                {amenity.name}
              </div>
            ))}
          </div>
        </div>
        <div className="booking-divider flex flex-col justify-between bg-[#fbfdff] p-6 lg:border-l lg:border-t-0">
          <div>
            <p className="text-sm font-semibold text-muted">
              {accommodation.totalNights} {accommodation.totalNights === 1 ? "noche" : "noches"}
            </p>
            <p className="mt-3 text-4xl font-extrabold tracking-tight text-foreground">
              {formatCurrency(accommodation.estimatedTotal)}
            </p>
            <p className="mt-1 text-sm text-muted">
              {formatCurrency(accommodation.pricePerNight)} por noche
            </p>
            <p className="mt-4 text-sm text-muted">
              Confirmación directa del complejo y control de disponibilidad en tiempo real.
            </p>
          </div>
          <div className="space-y-3">
            <div className="rounded-2xl bg-[#eef5ff] px-4 py-3 text-sm font-semibold text-brand-blue">
              Quedan pocas opciones para estas fechas
            </div>
            <Button href={`/alojamiento/${accommodation.slug}`} className="w-full">
              Ver disponibilidad
            </Button>
            <Button
              href={`/reserva?slug=${accommodation.slug}`}
              variant="secondary"
              className="w-full"
            >
              Reservar directo
            </Button>
          </div>
        </div>
      </div>
    </article>
  );
}

import { MapPin, Navigation } from "lucide-react";

import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site";

const bbox = [
  siteConfig.longitude - 0.015,
  siteConfig.latitude - 0.01,
  siteConfig.longitude + 0.015,
  siteConfig.latitude + 0.01,
];

const mapUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${bbox[0]}%2C${bbox[1]}%2C${bbox[2]}%2C${bbox[3]}&layer=mapnik&marker=${siteConfig.latitude}%2C${siteConfig.longitude}`;

export function MapCard() {
  return (
    <section className="overflow-hidden rounded-[32px] border border-line bg-white shadow-[0_22px_48px_rgba(15,23,42,0.08)]">
      <div className="grid lg:grid-cols-[380px_minmax(0,1fr)]">
        <div className="space-y-5 bg-[#0f2744] p-8 text-white">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#febb02]">
            Ubicación
          </p>
          <h3 className="font-display text-5xl leading-none text-balance">
            Llegar debería ser tan simple como reservar
          </h3>
          <p className="leading-7 text-white/76">
            {siteConfig.locationName}. Coordenadas exactas del complejo para integrar
            con Google Maps u otra solución de mapas.
          </p>
          <div className="rounded-[24px] border border-white/10 bg-white/6 p-5 text-sm text-white/78">
            <div className="flex items-center gap-3">
              <MapPin className="h-5 w-5 text-[#febb02]" />
              <div>
                <p className="font-semibold text-white">{siteConfig.address}</p>
                <p className="mt-1">Pin listo para “Cómo llegar”.</p>
              </div>
            </div>
          </div>
          <Button href={siteConfig.mapsUrl} className="gap-2 bg-[#febb02] text-[#12253f] hover:bg-[#e9ab00]">
            <Navigation className="h-4 w-4" />
            Cómo llegar
          </Button>
        </div>
        <div className="min-h-[360px] bg-[#dbe7f2]">
          <iframe
            title="Mapa del complejo"
            src={mapUrl}
            className="h-full min-h-[360px] w-full border-0"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}

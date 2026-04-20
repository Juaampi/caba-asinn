import { siteConfig } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-[#f2f6fb]">
      <div className="mx-auto grid w-full max-w-7xl gap-8 px-4 py-10 text-sm text-muted sm:px-6 lg:grid-cols-3 lg:px-8">
        <div>
          <p className="font-display text-3xl text-foreground">{siteConfig.name}</p>
          <p className="mt-3 max-w-sm leading-7">
            Un complejo termal boutique pensado para vender mejor, transmitir
            confianza y convertir visitas en reservas directas.
          </p>
        </div>
        <div>
          <p className="font-semibold text-foreground">Contacto</p>
          <p className="mt-3">{siteConfig.locationName}</p>
          <p>{siteConfig.address}</p>
          <p>{siteConfig.phone}</p>
          <p>{siteConfig.email}</p>
        </div>
        <div>
          <p className="font-semibold text-foreground">Reserva directa</p>
          <p className="mt-3 leading-7">
            {siteConfig.bookingMessage}
          </p>
        </div>
      </div>
    </footer>
  );
}

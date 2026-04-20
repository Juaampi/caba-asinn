import type { Metadata } from "next";

import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Reserva",
  description: "Paso inicial de la reserva con datos del huesped y forma de pago.",
};

export default function ReservationPage() {
  return (
    <div className="page-shell">
      <SiteHeader />
      <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="glass-panel rounded-[2.5rem] p-8">
          <p className="text-xs uppercase tracking-[0.3em] text-clay">Fase 2</p>
          <h1 className="mt-4 font-display text-5xl text-foreground">Flujo de reserva</h1>
          <p className="mt-4 max-w-2xl leading-7 text-muted">
            Esta pantalla ya queda preparada para conectar el formulario del huesped,
            resumen economico, pago de sena o total y Mercado Pago en las siguientes fases.
          </p>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <div className="rounded-[2rem] bg-white/75 p-6">
              <p className="font-semibold text-foreground">Datos del cliente</p>
              <p className="mt-3 text-sm leading-7 text-muted">
                Nombre y apellido, email y telefono. Sin password, con acceso por email.
              </p>
            </div>
            <div className="rounded-[2rem] bg-white/75 p-6">
              <p className="font-semibold text-foreground">Pago</p>
              <p className="mt-3 text-sm leading-7 text-muted">
                Seleccion de sena o total, resumen de montos y confirmacion con webhook.
              </p>
            </div>
          </div>
          <div className="mt-8">
            <Button href="/reserva/confirmacion">Ver confirmacion demo</Button>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}

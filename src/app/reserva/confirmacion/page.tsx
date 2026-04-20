export default function ReservationConfirmationPage() {
  return (
    <main className="page-shell mx-auto flex min-h-screen max-w-3xl items-center px-4 py-10">
      <div className="glass-panel w-full rounded-[2.5rem] p-10 text-center">
        <p className="text-xs uppercase tracking-[0.3em] text-clay">Confirmacion</p>
        <h1 className="mt-4 font-display text-5xl text-foreground">
          Reserva registrada
        </h1>
        <p className="mt-5 leading-7 text-muted">
          La fase inicial deja esta vista lista para conectar email, estado de pago,
          acceso por link magico y detalle de la estadia.
        </p>
      </div>
    </main>
  );
}

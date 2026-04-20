export default function MyReservationsPage() {
  return (
    <main className="page-shell mx-auto flex min-h-screen max-w-4xl items-center px-4 py-10">
      <div className="glass-panel w-full rounded-[2.5rem] p-10">
        <p className="text-xs uppercase tracking-[0.3em] text-clay">Acceso simple</p>
        <h1 className="mt-4 font-display text-5xl text-foreground">Mis reservas</h1>
        <p className="mt-5 max-w-2xl leading-7 text-muted">
          Aqui vamos a implementar el ingreso por email sin contrasena, con link
          magico o codigo temporal para consultar reservas activas y pagos.
        </p>
      </div>
    </main>
  );
}

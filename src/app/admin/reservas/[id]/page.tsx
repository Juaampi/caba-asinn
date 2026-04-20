import { AdminShell } from "@/components/admin/admin-shell";

export default function AdminReservationDetailPage() {
  return (
    <AdminShell
      title="Detalle de reserva"
      description="Ficha completa de cliente, montos, observaciones internas y trazabilidad."
    >
      <section className="glass-panel rounded-[2rem] p-8 text-muted">
        Detalle listo para conectar con datos reales y acciones del backoffice.
      </section>
    </AdminShell>
  );
}

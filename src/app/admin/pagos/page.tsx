import { AdminShell } from "@/components/admin/admin-shell";

export default function AdminPaymentsPage() {
  return (
    <AdminShell
      title="Pagos"
      description="Panel preparado para historial de cobros, reintentos y conciliacion con Mercado Pago."
    >
      <section className="glass-panel rounded-[2rem] p-8 text-muted">
        Historico de pagos y estados listo para la fase de integracion.
      </section>
    </AdminShell>
  );
}

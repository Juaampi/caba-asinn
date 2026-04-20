import { AdminShell } from "@/components/admin/admin-shell";

export default function AdminSettingsPage() {
  return (
    <AdminShell
      title="Configuracion"
      description="Preferencias de cobro, condiciones de sena, textos operativos y ajustes del complejo."
    >
      <section className="glass-panel rounded-[2rem] p-8 text-muted">
        Configuracion base lista para conectar con persistencia real.
      </section>
    </AdminShell>
  );
}

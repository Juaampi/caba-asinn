import { AdminShell } from "@/components/admin/admin-shell";

export default function NewAccommodationPage() {
  return (
    <AdminShell
      title="Nuevo alojamiento"
      description="Formulario base para crear una unidad con nombre, slug, capacidad, precios y media."
    >
      <section className="glass-panel rounded-[2rem] p-8 text-muted">
        Formulario de alta preparado para la siguiente fase con validaciones y carga de imagenes.
      </section>
    </AdminShell>
  );
}

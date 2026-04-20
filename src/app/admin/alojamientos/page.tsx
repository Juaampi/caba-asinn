import { AdminShell } from "@/components/admin/admin-shell";
import { getAllAccommodations } from "@/lib/booking";
import { formatCurrency } from "@/lib/utils";

export default async function AdminAccommodationsPage() {
  const accommodations = await getAllAccommodations();

  return (
    <AdminShell
      title="Alojamientos"
      description="Alta, edicion, activacion y orden de aparicion de cabanas y aparts."
    >
      <section className="glass-panel rounded-[2rem] p-8">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="text-muted">
              <tr>
                <th className="pb-4">Nombre</th>
                <th className="pb-4">Capacidad</th>
                <th className="pb-4">Precio</th>
                <th className="pb-4">Mascotas</th>
                <th className="pb-4">Estado</th>
              </tr>
            </thead>
            <tbody>
              {accommodations.map((accommodation) => (
                <tr key={accommodation.id} className="border-t border-line">
                  <td className="py-4">{accommodation.name}</td>
                  <td className="py-4">{accommodation.maxGuests}</td>
                  <td className="py-4">{formatCurrency(accommodation.pricePerNight)}</td>
                  <td className="py-4">{accommodation.petsAllowed ? "Si" : "No"}</td>
                  <td className="py-4">{accommodation.isActive ? "Activa" : "Inactiva"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </AdminShell>
  );
}

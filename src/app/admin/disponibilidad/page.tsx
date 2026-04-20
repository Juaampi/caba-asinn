import { AdminShell } from "@/components/admin/admin-shell";
import { getAllAccommodations, getAvailabilityBlocks } from "@/lib/booking";
import { formatDate } from "@/lib/utils";

export default async function AdminAvailabilityPage() {
  const [accommodations, availabilityBlocks] = await Promise.all([
    getAllAccommodations(),
    getAvailabilityBlocks(),
  ]);

  return (
    <AdminShell
      title="Disponibilidad"
      description="Bloqueos manuales por fecha o rango, con motivo y control operativo contra overbooking."
    >
      <section className="grid gap-6 lg:grid-cols-[1fr_0.95fr]">
        <div className="glass-panel rounded-[2rem] p-8">
          <h2 className="font-display text-3xl text-foreground">Calendario por alojamiento</h2>
          <div className="mt-6 space-y-4">
            {accommodations.map((accommodation) => (
              <div key={accommodation.id} className="rounded-[1.5rem] bg-white/75 p-5">
                <p className="font-semibold text-foreground">{accommodation.name}</p>
                <p className="mt-2 text-sm text-muted">
                  Estado activo · check-in {accommodation.checkInTime} · check-out {accommodation.checkOutTime}
                </p>
              </div>
            ))}
          </div>
        </div>
        <div className="glass-panel rounded-[2rem] p-8">
          <h2 className="font-display text-3xl text-foreground">Bloqueos actuales</h2>
          <div className="mt-6 space-y-4">
            {availabilityBlocks.map((block) => (
              <div key={block.id} className="rounded-[1.5rem] bg-white/75 p-5">
                <p className="font-semibold text-foreground">{block.accommodation.name}</p>
                <p className="mt-2 text-sm text-muted">
                  {formatDate(block.startDate.toISOString())} - {formatDate(block.endDate.toISOString())}
                </p>
                <p className="mt-2 text-sm text-muted">{block.reason}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </AdminShell>
  );
}

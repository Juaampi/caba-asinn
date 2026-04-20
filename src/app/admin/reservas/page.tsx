import { AdminShell } from "@/components/admin/admin-shell";
import { getReservationsWithContext } from "@/lib/booking";
import { formatCurrency, formatDate } from "@/lib/utils";

export default async function AdminReservationsPage() {
  const reservations = await getReservationsWithContext();

  return (
    <AdminShell
      title="Reservas"
      description="Listado centralizado para filtrar, editar y revisar el estado economico de cada reserva."
    >
      <section className="glass-panel rounded-[2rem] p-8">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[840px] text-left text-sm">
            <thead className="text-muted">
              <tr>
                <th className="pb-4">Cliente</th>
                <th className="pb-4">Alojamiento</th>
                <th className="pb-4">Check-in</th>
                <th className="pb-4">Check-out</th>
                <th className="pb-4">Total</th>
                <th className="pb-4">Pago</th>
                <th className="pb-4">Estado</th>
              </tr>
            </thead>
            <tbody>
              {reservations.map((reservation) => (
                <tr key={reservation.id} className="border-t border-line">
                  <td className="py-4">{reservation.customer?.fullName ?? "-"}</td>
                  <td className="py-4">{reservation.accommodation?.name}</td>
                  <td className="py-4">{formatDate(reservation.checkIn)}</td>
                  <td className="py-4">{formatDate(reservation.checkOut)}</td>
                  <td className="py-4">{formatCurrency(reservation.totalAmount)}</td>
                  <td className="py-4">{reservation.paymentStatus}</td>
                  <td className="py-4">{reservation.reservationStatus}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </AdminShell>
  );
}

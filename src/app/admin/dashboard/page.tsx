import { AdminShell } from "@/components/admin/admin-shell";
import { StatCard } from "@/components/admin/stat-card";
import { getDashboardMetrics, getReservationsWithContext } from "@/lib/booking";
import { formatCurrency, formatDate } from "@/lib/utils";

export default async function AdminDashboardPage() {
  const [metrics, reservations] = await Promise.all([
    getDashboardMetrics(),
    getReservationsWithContext(),
  ]);

  return (
    <AdminShell
      title="Dashboard"
      description="Resumen operativo del complejo: llegadas, ocupacion, ingresos y pagos pendientes."
    >
      <section className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        <StatCard label="Reservas de hoy" value={String(metrics.todayReservations)} hint="Nuevas altas del dia" />
        <StatCard label="Proximas llegadas" value={String(metrics.upcomingArrivals)} hint="Reservas futuras activas" />
        <StatCard label="Ocupacion" value={`${metrics.occupancy}%`} hint="Sobre alojamientos activos" />
        <StatCard label="Ingresos" value={formatCurrency(metrics.income)} hint="Total acumulado sobre base real" />
        <StatCard label="Pagos pendientes" value={String(metrics.pendingPayments)} hint="Requieren seguimiento o reintento" />
        <StatCard label="Cabanas activas" value={String(metrics.activeUnits)} hint="Publicadas en el sitio" />
      </section>
      <section className="glass-panel rounded-[2rem] p-8">
        <h2 className="font-display text-3xl text-foreground">Calendario resumido</h2>
        <div className="mt-6 overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="text-muted">
              <tr>
                <th className="pb-4">Reserva</th>
                <th className="pb-4">Cliente</th>
                <th className="pb-4">Alojamiento</th>
                <th className="pb-4">Fechas</th>
                <th className="pb-4">Estado</th>
              </tr>
            </thead>
            <tbody>
              {reservations.map((reservation) => (
                <tr key={reservation.id} className="border-t border-line">
                  <td className="py-4">{reservation.id}</td>
                  <td className="py-4">{reservation.customer?.fullName}</td>
                  <td className="py-4">{reservation.accommodation?.name}</td>
                  <td className="py-4">
                    {formatDate(reservation.checkIn)} - {formatDate(reservation.checkOut)}
                  </td>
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

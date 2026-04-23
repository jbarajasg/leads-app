import { useLeadsStore } from "../store/leadStore";
import { getStats } from "../utils/stats";
import AISummary from "../components/ai/AISummary";

export default function DashboardPage() {
  const { leads } = useLeadsStore();

  const stats = getStats(leads);

  return (
    <>
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold">Dashboard</h1>

      {/* CARDS */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card title="Total Leads" value={stats.total} />
        <Card
          title="Promedio Presupuesto"
          value={`$${stats.promedio.toFixed(2)}`}
        />
        <Card title="Últimos 7 días" value={stats.ultimos7dias} />
      </div>

      {/* POR FUENTE */}
      <div className="bg-white p-4 rounded-xl shadow">
        <h2 className="font-semibold mb-2">Leads por fuente</h2>

        <ul>
          {Object.entries(stats.porFuente).map(([fuente, count]) => (
            <li key={fuente} className="flex justify-between py-1">
              <span className="capitalize">{fuente}</span>
              <span>{count}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
    <AISummary leads={leads} />
    </>
  );
}

function Card({ title, value }: { title: string; value: any }) {
  return (
    <div className="bg-white p-4 rounded-xl shadow">
      <p className="text-sm text-gray-500">{title}</p>
      <p className="text-xl font-bold">{value}</p>
    </div>
  );
}
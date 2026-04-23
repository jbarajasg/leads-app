import { useLeadsStore } from "../store/leadStore";
import { getStats } from "../utils/stats";
import AISummary from "../components/ai/AISummary";

const DashboardPage = () => {
  const { leads } = useLeadsStore();

  const stats = getStats(leads);

  return (
    <>
      <div className="flex justify-between mb-4">
        <h1 className="text-2xl font-bold">Dashboard</h1>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
        <Card title="Total Leads" value={stats.total} />
        <Card title="Promedio" value={`$${stats.promedio.toFixed(2)}`} />
        <Card title="Últimos 7 días" value={stats.ultimos7dias} />
      </div>
      <AISummary leads={leads} />
    </>
  );
};

export default DashboardPage;

const Card = ({ title, value }: { title: string; value: any }) => {
  return (
    <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
      <p className="text-sm text-gray-500">{title}</p>
      <p className="text-2xl font-semibold mt-2">{value}</p>
    </div>
  );
};

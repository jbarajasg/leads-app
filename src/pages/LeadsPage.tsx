import { useLeadsStore } from "../store/leadStore";

export default function LeadsPage() {
  const { leads } = useLeadsStore();

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Leads</h1>

      <div className="bg-white rounded-xl shadow p-4">
        {leads.length === 0 ? (
          <p>No hay leads</p>
        ) : (
          <ul>
            {leads.map((lead) => (
              <li key={lead.id} className="border-b py-2">
                <p className="font-semibold">{lead.nombre}</p>
                <p className="text-sm text-gray-500">{lead.email}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
import { useState } from "react";
import { useLeadsStore } from "../store/leadStore";
import LeadsTable from "../components/leads/LeadsTables";
import { filterLeads } from "../utils/filters";

export default function LeadsPage() {
  const { leads, deleteLead } = useLeadsStore();

  const [search, setSearch] = useState("");
  const [fuente, setFuente] = useState("all");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const filteredLeads = filterLeads(leads, {
    search,
    fuente,
    startDate,
    endDate,
  });

  // paginación simple
  const [page, setPage] = useState(1);
  const pageSize = 5;

  const paginated = filteredLeads.slice(
    (page - 1) * pageSize,
    page * pageSize
  );

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Leads</h1>

      {/* FILTROS */}
      <div className="bg-white p-4 rounded-xl shadow mb-4 flex flex-wrap gap-2">
        <input
          placeholder="Buscar..."
          className="border p-2 rounded"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          className="border p-2 rounded"
          value={fuente}
          onChange={(e) => setFuente(e.target.value)}
        >
          <option value="all">Todas</option>
          <option value="instagram">Instagram</option>
          <option value="facebook">Facebook</option>
          <option value="landing_page">Landing</option>
          <option value="referido">Referido</option>
          <option value="otro">Otro</option>
        </select>

        <input
          type="date"
          className="border p-2 rounded"
          value={startDate}
          onChange={(e) => setStartDate(e.target.value)}
        />

        <input
          type="date"
          className="border p-2 rounded"
          value={endDate}
          onChange={(e) => setEndDate(e.target.value)}
        />
      </div>

      {/* TABLA */}
      <div className="bg-white p-4 rounded-xl shadow">
        <LeadsTable leads={paginated} onDelete={deleteLead} />
      </div>

      {/* PAGINACIÓN */}
      <div className="mt-4 flex gap-2">
        <button
          onClick={() => setPage((p) => p - 1)}
          disabled={page === 1}
          className="px-3 py-1 bg-gray-200 rounded"
        >
          Anterior
        </button>

        <span>Página {page}</span>

        <button
          onClick={() => setPage((p) => p + 1)}
          disabled={page * pageSize >= filteredLeads.length}
          className="px-3 py-1 bg-gray-200 rounded"
        >
          Siguiente
        </button>
      </div>
    </div>
  );
}
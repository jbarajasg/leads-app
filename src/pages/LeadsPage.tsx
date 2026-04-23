import { useState } from "react";
import { useLeadsStore } from "../store/leadStore";
import LeadsTable from "../components/leads/LeadsTables";
import { filterLeads } from "../utils/filters";
import Modal from "../components/ui/Modal";
import LeadForm from "../components/leads/LeadForm";
import type { Lead } from "../types/lead";
import type { LeadFormValues } from "../utils/leadSchema";

const LeadsPage = () => {
  const { leads, deleteLead, addLead, updateLead } = useLeadsStore();

  // filtros
  const [search, setSearch] = useState("");
  const [fuente, setFuente] = useState("all");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  // modal / edición
  const [open, setOpen] = useState(false);
  const [editingLead, setEditingLead] = useState<Lead | null>(null);

  // paginación simple (SIN control avanzado aún)
  const [page, setPage] = useState(1);
  const pageSize = 5;

  // 🔹 filtrar + ordenar
  const filteredLeads = filterLeads(leads, {
    search,
    fuente,
    startDate,
    endDate,
  });

  // 🔹 paginación básica
  const paginatedLeads = filteredLeads.slice(
    (page - 1) * pageSize,
    page * pageSize,
  );

  // 🔹 submit form
  const handleSubmit = (data: LeadFormValues) => {
    if (editingLead) {
      updateLead({ ...editingLead, ...data });
    } else {
      addLead({
        ...data,
        id: crypto.randomUUID(),
        fecha_creacion: new Date().toISOString(),
      });
    }

    setOpen(false);
    setEditingLead(null);
  };

  return (
    <div className="p-2 md:p-6">
      <div className="flex justify-between mb-4">
        <h1 className="text-2xl font-bold">Leads</h1>

        <button
          onClick={() => setOpen(true)}
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          + Nuevo Lead
        </button>
      </div>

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

      <div className="bg-white p-4 rounded-xl shadow">
        {filteredLeads.length === 0 ? (
          <p className="text-center py-4">No hay resultados</p>
        ) : (
          <LeadsTable
            leads={paginatedLeads}
            onDelete={(id) => {
              if (confirm("¿Seguro que deseas eliminar este lead?")) {
                deleteLead(id);
              }
            }}
            onEdit={(lead) => {
              setEditingLead(lead);
              setOpen(true);
            }}
          />
        )}
      </div>

      {filteredLeads.length > pageSize && (
        <div className="mt-4 flex gap-2 items-center">
          <button
            onClick={() => setPage((p) => p - 1)}
            disabled={page === 1}
            className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50"
          >
            Anterior
          </button>

          <span>Página {page}</span>

          <button
            onClick={() => setPage((p) => p + 1)}
            disabled={page * pageSize >= filteredLeads.length}
            className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50"
          >
            Siguiente
          </button>
        </div>
      )}

      <Modal
        open={open}
        onClose={() => {
          setOpen(false);
          setEditingLead(null);
        }}
      >
        <h2 className="text-xl mb-4">
          {editingLead ? "Editar Lead" : "Nuevo Lead"}
        </h2>

        <LeadForm onSubmit={handleSubmit} defaultValues={editingLead || {}} />
      </Modal>
    </div>
  );
};

export default LeadsPage;

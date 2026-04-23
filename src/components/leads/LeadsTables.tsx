import type { Lead } from "../../types/lead";

type Props = {
  leads: Lead[];
  onDelete: (id: string) => void;
  onEdit: (lead: Lead) => void;
};

const LeadsTable = ({ leads, onDelete, onEdit }: Props) => {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[600px] text-sm">
        <thead>
          <tr className="text-gray-500 border-b">
            <th className="p-3 text-left">Nombre</th>
            <th className="p-3 text-left">Email</th>
            <th className="p-3 text-left">Fuente</th>
            <th className="p-3 text-left">Presupuesto</th>
            <th className="p-3 text-left">Fecha</th>
            <th className="p-3 text-left">Acciones</th>
          </tr>
        </thead>

        <tbody>
          {leads.map((lead) => (
            <tr key={lead.id} className="border-b hover:bg-gray-50">
              <td className="p-3 font-medium">{lead.nombre}</td>
              <td className="p-3 text-gray-500">{lead.email}</td>

              <td className="p-3">
                <span className="px-2 py-1 text-xs bg-blue-100 text-blue-600 rounded-full">
                  {lead.fuente}
                </span>
              </td>

              <td className="p-3">
                {lead.presupuesto ? `$${lead.presupuesto}` : "-"}
              </td>

              <td className="p-3 text-gray-500">
                {new Date(lead.fecha_creacion).toLocaleDateString()}
              </td>

              <td className="p-3 space-x-2">
                <button
                  onClick={() => onEdit(lead)}
                  className="text-blue-500 hover:underline"
                >
                  Editar
                </button>
                <button
                  onClick={() => onDelete(lead.id)}
                  className="text-red-500 hover:underline"
                >
                  Eliminar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default LeadsTable;

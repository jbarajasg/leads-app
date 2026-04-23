import type { Lead } from "../../types/lead";

type Props = {
  leads: Lead[];
  onDelete: (id: string) => void;
};

export default function LeadsTable({ leads, onDelete }: Props) {
  if (leads.length === 0) {
    return <p className="text-center py-4">No hay resultados</p>;
  }

  return (
    <table className="w-full border rounded-lg overflow-hidden">
      <thead className="bg-gray-200 text-left">
        <tr>
          <th className="p-2">Nombre</th>
          <th className="p-2">Email</th>
          <th className="p-2">Fuente</th>
          <th className="p-2">Presupuesto</th>
          <th className="p-2">Fecha</th>
          <th className="p-2">Acciones</th>
        </tr>
      </thead>
      <tbody>
        {leads.map((lead) => (
          <tr key={lead.id} className="border-t">
            <td className="p-2">{lead.nombre}</td>
            <td className="p-2">{lead.email}</td>
            <td className="p-2 capitalize">{lead.fuente}</td>
            <td className="p-2">
              {lead.presupuesto ? `$${lead.presupuesto}` : "-"}
            </td>
            <td className="p-2">{lead.fecha_creacion}</td>
            <td className="p-2">
              <button
                onClick={() => onDelete(lead.id)}
                className="text-red-500"
              >
                Eliminar
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
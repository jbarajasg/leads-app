import type { Lead } from "../types/lead";

type Filters = {
  search: string;
  fuente: string;
  startDate?: string;
  endDate?: string;
};

export const filterLeads = (leads: Lead[], filters: Filters) => {
  return leads
    .filter((lead) => {
      // búsqueda
      const searchMatch =
        lead.nombre.toLowerCase().includes(filters.search.toLowerCase()) ||
        lead.email.toLowerCase().includes(filters.search.toLowerCase());

      // fuente
      const fuenteMatch =
        filters.fuente === "all" || lead.fuente === filters.fuente;

      // fechas
      const date = new Date(lead.fecha_creacion);
      const start = filters.startDate ? new Date(filters.startDate) : null;
      const end = filters.endDate ? new Date(filters.endDate) : null;

      const dateMatch = (!start || date >= start) && (!end || date <= end);

      return searchMatch && fuenteMatch && dateMatch;
    })
    .sort(
      (a, b) =>
        new Date(b.fecha_creacion).getTime() -
        new Date(a.fecha_creacion).getTime(),
    );
};

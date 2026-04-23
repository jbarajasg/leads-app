import type { Lead } from "../types/lead";

export const getStats = (leads: Lead[]) => {
  const total = leads.length;

  // promedio presupuesto
  const presupuestos = leads
    .map((l) => l.presupuesto || 0)
    .filter((p) => p > 0);

  const promedio =
    presupuestos.length > 0
      ? presupuestos.reduce((a, b) => a + b, 0) / presupuestos.length
      : 0;

  // por fuente
  const porFuente: Record<string, number> = {};

  leads.forEach((lead) => {
    porFuente[lead.fuente] = (porFuente[lead.fuente] || 0) + 1;
  });

  // últimos 7 días
  const ahora = new Date();
  const hace7dias = new Date();
  hace7dias.setDate(ahora.getDate() - 7);

  const ultimos7dias = leads.filter(
    (l) => new Date(l.fecha_creacion) >= hace7dias,
  ).length;

  return {
    total,
    promedio,
    porFuente,
    ultimos7dias,
  };
};

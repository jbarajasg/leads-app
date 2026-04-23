import type { Lead } from "../types/lead";

export const generateSummary = (leads: Lead[]) => {
  if (leads.length === 0) {
    return {
      analisis: "No hay datos suficientes para generar un análisis.",
      fuente_principal: "-",
      recomendaciones: "Agrega más leads para obtener insights.",
    };
  }

  // fuente principal
  const fuenteCount: Record<string, number> = {};

  leads.forEach((l) => {
    fuenteCount[l.fuente] = (fuenteCount[l.fuente] || 0) + 1;
  });

  const fuentePrincipal = Object.entries(fuenteCount).sort(
    (a, b) => b[1] - a[1],
  )[0][0];

  // promedio presupuesto
  const promedio =
    leads.reduce((acc, l) => acc + (l.presupuesto || 0), 0) / leads.length;

  return {
    analisis: `Se analizaron ${leads.length} leads. La mayoría provienen de ${fuentePrincipal}. El presupuesto promedio es $${promedio.toFixed(
      2,
    )}.`,
    fuente_principal: fuentePrincipal,
    recomendaciones:
      fuentePrincipal === "instagram"
        ? "Aumentar inversión en campañas de Instagram Ads."
        : "Diversificar canales de adquisición para mejorar resultados.",
  };
};

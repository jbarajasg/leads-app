import { describe, it, expect } from "vitest";
import { getStats } from "../../utils/stats";

describe("getStats", () => {
  it("calcula total y promedio correctamente", () => {
    const leads = [
      { presupuesto: 100, fuente: "instagram", fecha_creacion: "2026-04-20" },
      { presupuesto: 300, fuente: "facebook", fecha_creacion: "2026-04-20" },
    ];

    const stats = getStats(leads as any);

    expect(stats.total).toBe(2);
    expect(stats.promedio).toBe(200);
  });
});

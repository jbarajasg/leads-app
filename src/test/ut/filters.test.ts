import { describe, it, expect } from "vitest";
import { filterLeads } from "../../utils/filters";
import type { Lead } from "../../types/lead";

describe("filterLeads", () => {
  const leads: Lead[] = [
    {
      id: "10",
      nombre: "Valentina Rojas",
      email: "valentina@test.com",
      telefono: "3216549870",
      fuente: "instagram",
      producto_interes: "Curso de redes sociales",
      presupuesto: 220,
      fecha_creacion: "2026-04-21",
    },
    {
      id: "11",
      nombre: "Sebastian",
      email: "sebastian@test.com",
      telefono: "3170001122",
      fuente: "facebook",
      producto_interes: "Curso de ventas avanzadas",
      presupuesto: 450,
      fecha_creacion: "2026-04-17",
    },
  ];

  it("filtra por búsqueda", () => {
    const result = filterLeads(leads, {
      search: "Valen",
      fuente: "all",
    });
    expect(result.length).toBe(1);
  });

  it("filtra por fuente", () => {
    const result = filterLeads(leads, { fuente: "facebook" });
    expect(result[0].nombre).toBe("Sebastian");
  });
});

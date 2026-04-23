import { z } from "zod";

export const leadSchema = z.object({
  nombre: z.string().min(2, "El nombre debe tener al menos 2 caracteres"),
  email: z.string().email("Email inválido"),
  telefono: z.string().optional(),
  fuente: z.enum(["instagram", "facebook", "landing_page", "referido", "otro"]),
  producto_interes: z.string().optional(),

  presupuesto: z.preprocess(
    (val) => (val === "" || val === null ? undefined : Number(val)),
    z.number().min(0, "Debe ser mayor o igual a 0").optional(),
  ),
});

// 👇 ESTE ES EL IMPORTANTE
export type LeadFormValues = z.infer<typeof leadSchema>;

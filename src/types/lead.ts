export type Fuente =
  | "instagram"
  | "facebook"
  | "landing_page"
  | "referido"
  | "otro";

export type Lead = {
  id: string;
  nombre: string;
  email: string;
  telefono?: string;
  fuente: Fuente;
  producto_interes?: string;
  presupuesto?: number;
  fecha_creacion: string;
};

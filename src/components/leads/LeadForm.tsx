import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { leadSchema, type LeadFormValues } from "../../utils/leadSchema";
import type { Lead } from "../../types/lead";

type Props = {
  onSubmit: (data: LeadFormValues) => void;
  defaultValues?: Partial<Lead>;
};

export default function LeadForm({ onSubmit, defaultValues }: Props) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LeadFormValues>({
    resolver: zodResolver(leadSchema) as any,
    defaultValues,
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
      {/* NOMBRE */}
      <div>
        <input
          placeholder="Nombre"
          {...register("nombre")}
          className="border p-2 w-full rounded"
        />
        {errors.nombre && (
          <p className="text-red-500 text-sm">{errors.nombre.message}</p>
        )}
      </div>

      {/* EMAIL */}
      <div>
        <input
          placeholder="Email"
          {...register("email")}
          className="border p-2 w-full rounded"
        />
        {errors.email && (
          <p className="text-red-500 text-sm">{errors.email.message}</p>
        )}
      </div>

      {/* TELÉFONO */}
      <input
        placeholder="Teléfono"
        {...register("telefono")}
        className="border p-2 w-full rounded"
      />

      {/* FUENTE */}
      <div>
        <select
          {...register("fuente")}
          className="border p-2 w-full rounded"
        >
          <option value="">Selecciona fuente</option>
          <option value="instagram">Instagram</option>
          <option value="facebook">Facebook</option>
          <option value="landing_page">Landing</option>
          <option value="referido">Referido</option>
          <option value="otro">Otro</option>
        </select>

        {errors.fuente && (
          <p className="text-red-500 text-sm">{errors.fuente.message}</p>
        )}
      </div>

      {/* PRODUCTO */}
      <input
        placeholder="Producto de interés"
        {...register("producto_interes")}
        className="border p-2 w-full rounded"
      />

      {/* PRESUPUESTO */}
      <div>
        <input
          type="number"
          placeholder="Presupuesto (USD)"
          {...register("presupuesto", { valueAsNumber: true })}
          className="border p-2 w-full rounded"
        />
        {errors.presupuesto && (
          <p className="text-red-500 text-sm">
            {errors.presupuesto.message}
          </p>
        )}
      </div>

      {/* BOTÓN */}
      <button className="bg-blue-500 text-white px-4 py-2 rounded w-full">
        Guardar
      </button>
    </form>
  );
}
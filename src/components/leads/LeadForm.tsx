import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { leadSchema, type LeadFormValues } from "../../utils/leadSchema";
import type { Lead } from "../../types/lead";

type Props = {
  onSubmit: (data: LeadFormValues) => void;
  defaultValues?: Partial<Lead>;
};

const LeadForm = ({ onSubmit, defaultValues }: Props) => {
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
      <div>
        <label>Nombre</label>
        <input
          placeholder="Nombre"
          {...register("nombre")}
          className="border p-2 w-full rounded"
        />
        {errors.nombre && (
          <p className="text-red-500 text-sm">{errors.nombre.message}</p>
        )}
      </div>

      <div>
        <label>Email</label>
        <input
          placeholder="Email"
          {...register("email")}
          className="border p-2 w-full rounded"
        />
        {errors.email && (
          <p className="text-red-500 text-sm">{errors.email.message}</p>
        )}
      </div>
      <label>Telefono</label>
      <input
        placeholder="Teléfono"
        {...register("telefono")}
        className="border p-2 w-full rounded"
      />
      <label>Fuente</label>
      <div>
        <select {...register("fuente")} className="border p-2 w-full rounded">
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
      <label>Producto</label>
      <input
        placeholder="Producto de interés"
        {...register("producto_interes")}
        className="border p-2 w-full rounded"
      />
      <label>Presupuesto</label>
      <div>
        <input
          type="number"
          placeholder="Presupuesto (USD)"
          {...register("presupuesto", { valueAsNumber: true })}
          className="border p-2 w-full rounded"
        />
        {errors.presupuesto && (
          <p className="text-red-500 text-sm">{errors.presupuesto.message}</p>
        )}
      </div>

      <button
        type="submit"
        className="bg-blue-500 text-white px-4 py-2 rounded w-full"
      >
        Guardar
      </button>
    </form>
  );
};

export default LeadForm;

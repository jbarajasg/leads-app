import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import LeadForm from "../../components/leads/LeadForm";
import userEvent from "@testing-library/user-event";

describe("LeadForm", () => {
  it("muestra error si el nombre está vacío", async () => {
    const onSubmit = vi.fn();

    render(<LeadForm onSubmit={onSubmit} />);

    fireEvent.click(screen.getByText("Guardar"));

    expect(
      await screen.findByText(/nombre debe tener al menos 2 caracteres/i),
    ).toBeInTheDocument();
  });

  it("llama onSubmit con datos válidos", async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();

    render(<LeadForm onSubmit={onSubmit} />);

    await user.type(screen.getByPlaceholderText("Nombre"), "Juan");
    await user.type(screen.getByPlaceholderText("Email"), "juan@test.com");
    await user.type(screen.getByPlaceholderText("Teléfono"), "123456");

    await user.selectOptions(
      screen.getByDisplayValue("Selecciona fuente"),
      "instagram",
    );

    await user.type(
      screen.getByPlaceholderText("Producto de interés"),
      "Curso",
    );

    await user.type(screen.getByPlaceholderText("Presupuesto (USD)"), "100");

    await user.click(screen.getByRole("button", { name: /guardar/i }));

    await new Promise((r) => setTimeout(r, 50));

    expect(onSubmit).toHaveBeenCalled();
  });
});

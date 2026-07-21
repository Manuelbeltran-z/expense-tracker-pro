import { describe, it, expect, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import GastosPageExtr from "../pages/GastosPage";
import useExpenseStore from "../expenseStore";

describe("GastosPage", () => {
  beforeEach(() => {
    useExpenseStore.setState({ expenses: [] });
  });

  it("agrega un gasto desde el formulario y lo muestra en la lista", async () => {
    render(
      <MemoryRouter>
        <GastosPageExtr />
      </MemoryRouter>,
    );

    await userEvent.click(screen.getByText("Agregar gasto"));

    await userEvent.type(screen.getByLabelText("Monto"), "150");
    await userEvent.type(screen.getByLabelText("Categoría"), "Comida");
    await userEvent.type(screen.getByLabelText("Descripción"), "Restaurante");
    // input type date
    const fechaInput = screen.getByLabelText("Fecha");
    await userEvent.type(fechaInput, "2026-07-21");

    await userEvent.click(screen.getByText("Guardar"));

    expect(await screen.findByText(/Restaurante/)).toBeInTheDocument();
    expect(screen.getByText("$150.00")).toBeInTheDocument();
  });
});

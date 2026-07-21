import { describe, it, expect, beforeEach } from "vitest";
import useExpenseStore from "../expenseStore";

describe("expenseStore", () => {
  beforeEach(() => {
    // Reseteamos el store antes de cada test para que no se contaminen entre sí
    useExpenseStore.setState({ expenses: [] });
  });

  it("agrega un gasto correctamente", () => {
    useExpenseStore.getState().addExpense({
      monto: 100,
      categoria: "Comida",
      descripcion: "Super",
      fecha: "2026-07-21",
    });

    const { expenses } = useExpenseStore.getState();
    expect(expenses).toHaveLength(1);
    expect(expenses[0].categoria).toBe("Comida");
  });

  it("edita un gasto existente", () => {
    useExpenseStore.getState().addExpense({
      monto: 100,
      categoria: "Comida",
      descripcion: "Super",
      fecha: "2026-07-21",
    });
    const id = useExpenseStore.getState().expenses[0].id;

    useExpenseStore.getState().updateExpense(id, {
      monto: 200,
      categoria: "Transporte",
      descripcion: "Uber",
      fecha: "2026-07-22",
    });

    const { expenses } = useExpenseStore.getState();
    expect(expenses).toHaveLength(1);
    expect(expenses[0].categoria).toBe("Transporte");
    expect(expenses[0].monto).toBe(200);
  });

  it("elimina un gasto", () => {
    useExpenseStore.getState().addExpense({
      monto: 50,
      categoria: "Ocio",
      descripcion: "Cine",
      fecha: "2026-07-21",
    });
    const id = useExpenseStore.getState().expenses[0].id;

    useExpenseStore.getState().deleteExpense(id);

    expect(useExpenseStore.getState().expenses).toHaveLength(0);
  });
});

// Interfaces compartidas entre páginas/componentes del proyecto

export interface Expense {
  id: string;
  monto: number;
  categoria: string;
  descripcion: string;
  fecha: string; // formato YYYY-MM-DD
}

export type ExpenseInput = Omit<Expense, "id">;

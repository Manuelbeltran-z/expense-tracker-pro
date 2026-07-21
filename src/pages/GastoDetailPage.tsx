// Ver/editar un gasto individual (ruta /dashboard/gastos/:id)

import { useNavigate, useParams } from "react-router-dom";
import useExpenseStore from "../expenseStore";
import ExpenseForm from "../components/ExpenseForm";
import { Box, Heading, Text } from "@chakra-ui/react";

export default function GastosDetailPageExTr() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { expenses, updateExpense } = useExpenseStore();

  const gasto = expenses.find((e) => e.id === id);

  if (!gasto) return <Text p={6}>Gasto no encontrado</Text>;

  return (
    <Box maxW="400px">
      <Heading size="lg" mb={4}>
        Editar gasto
      </Heading>
      <ExpenseForm
        defaultValues={{
          monto: gasto.monto,
          categoria: gasto.categoria,
          descripcion: gasto.descripcion,
          fecha: gasto.fecha,
        }}
        onSubmitForm={(data) => {
          updateExpense(gasto.id, data);
          navigate("/dashboard/gastos");
        }}
      />
    </Box>
  );
}

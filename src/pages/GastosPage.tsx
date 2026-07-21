// Lista de gastos + filtros + total (derived state con useMemo)

import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import useExpenseStore from "../expenseStore";
import ExpenseForm from "../components/ExpenseForm";
import {
  Box,
  Button,
  Flex,
  Heading,
  Select,
  Stat,
  StatLabel,
  StatNumber,
  Tag,
  Text,
  VStack,
  Wrap,
} from "@chakra-ui/react";

export default function GastosPageExtr() {
  const { expenses, addExpense, deleteExpense } = useExpenseStore();
  const [categoriaFiltro, setCategoriaFiltro] = useState("");
  const [showForm, setShowForm] = useState(false);

  const categorias = useMemo(
    () => Array.from(new Set(expenses.map((e) => e.categoria))),
    [expenses],
  );

  const gastosFiltrados = useMemo(
    () =>
      categoriaFiltro
        ? expenses.filter((e) => e.categoria === categoriaFiltro)
        : expenses,
    [expenses, categoriaFiltro],
  );

  // Derived state: el total NUNCA se guarda en su propio useState.
  // Se calcula directo a partir de gastosFiltrados en cada render.
  const total = useMemo(
    () => gastosFiltrados.reduce((acc, e) => acc + e.monto, 0),
    [gastosFiltrados],
  );

  const totalPorCategoria = useMemo(() => {
    return gastosFiltrados.reduce<Record<string, number>>((acc, e) => {
      acc[e.categoria] = (acc[e.categoria] ?? 0) + e.monto;
      return acc;
    }, {});
  }, [gastosFiltrados]);

  return (
    <Box>
      <Heading size="lg" mb={4}>
        Mis Gastos
      </Heading>

      <Select
        value={categoriaFiltro}
        onChange={(e) => setCategoriaFiltro(e.target.value)}
        maxW="250px"
        mb={4}
        bg="white"
      >
        <option value="">Todas las categorías</option>
        {categorias.map((c) => (
          <option key={c} value={c}>
            {c}
          </option>
        ))}
      </Select>

      <Stat mb={4} bg="white" p={4} borderRadius="md" maxW="250px">
        <StatLabel>Total</StatLabel>
        <StatNumber>${total.toFixed(2)}</StatNumber>
      </Stat>

      <Wrap mb={4}>
        {Object.entries(totalPorCategoria).map(([cat, monto]) => (
          <Tag key={cat} colorScheme="blue" size="lg">
            {cat}: ${monto.toFixed(2)}
          </Tag>
        ))}
      </Wrap>

      <Button
        colorScheme="blue"
        variant={showForm ? "outline" : "solid"}
        onClick={() => setShowForm(!showForm)}
        mb={4}
      >
        {showForm ? "Cancelar" : "Agregar gasto"}
      </Button>

      {showForm && (
        <Box mb={6} maxW="400px">
          <ExpenseForm
            onSubmitForm={(data) => {
              addExpense(data);
              setShowForm(false);
            }}
          />
        </Box>
      )}

      <VStack align="stretch" spacing={3}>
        {gastosFiltrados.map((gasto) => (
          <Flex
            key={gasto.id}
            justify="space-between"
            align="center"
            bg="white"
            p={4}
            borderRadius="md"
            boxShadow="sm"
          >
            <Link to={`/dashboard/gastos/${gasto.id}`}>
              <Text>
                <b>{gasto.descripcion}</b> - {gasto.categoria} - $
                {gasto.monto.toFixed(2)} - {gasto.fecha}
              </Text>
            </Link>
            <Button
              size="sm"
              colorScheme="red"
              onClick={() => deleteExpense(gasto.id)}
            >
              Eliminar
            </Button>
          </Flex>
        ))}
      </VStack>
    </Box>
  );
}

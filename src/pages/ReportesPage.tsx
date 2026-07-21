// Totales + tasas de cambio con React Query

import { useQuery } from "@tanstack/react-query";
import { useMemo } from "react";
import useExpenseStore from "../expenseStore";
import {
  Box,
  Button,
  Heading,
  SimpleGrid,
  Stat,
  StatLabel,
  StatNumber,
  Text,
} from "@chakra-ui/react";

interface ExchangeRates {
  rates: {
    MXN: number;
    EUR: number;
  };
}

export default function ReportesPageExTr() {
  const { expenses } = useExpenseStore();

  const totalUSD = useMemo(
    () => expenses.reduce((acc, e) => acc + e.monto, 0),
    [expenses],
  );

  const { data, isLoading, isError, refetch } = useQuery<ExchangeRates>({
    queryKey: ["exchange-rates"],
    queryFn: async () => {
      const res = await fetch("https://api.exchangerate-api.com/v4/latest/USD");
      return res.json();
    },
    staleTime: 1000 * 60 * 60, // 1 hora - las tasas no cambian a cada rato
  });

  if (isLoading) return <Text p={6}>Cargando tasas de cambio...</Text>;
  if (isError) return <Text p={6}>Error al cargar tasas de cambio</Text>;

  return (
    <Box>
      <Heading size="lg" mb={4}>
        Reportes
      </Heading>
      <SimpleGrid columns={{ base: 1, md: 3 }} spacing={4} mb={4}>
        <Stat bg="white" p={4} borderRadius="md">
          <StatLabel>Total USD</StatLabel>
          <StatNumber>${totalUSD.toFixed(2)}</StatNumber>
        </Stat>
        {data && (
          <>
            <Stat bg="white" p={4} borderRadius="md">
              <StatLabel>Total MXN</StatLabel>
              <StatNumber>${(totalUSD * data.rates.MXN).toFixed(2)}</StatNumber>
            </Stat>
            <Stat bg="white" p={4} borderRadius="md">
              <StatLabel>Total EUR</StatLabel>
              <StatNumber>€{(totalUSD * data.rates.EUR).toFixed(2)}</StatNumber>
            </Stat>
          </>
        )}
      </SimpleGrid>
      <Button colorScheme="blue" onClick={() => refetch()}>
        Actualizar tasas
      </Button>
    </Box>
  );
}

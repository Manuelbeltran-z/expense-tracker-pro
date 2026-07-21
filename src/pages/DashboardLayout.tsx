// Layout con sidebar + <Outlet /> para las rutas hijas de /dashboard

import { Link, Outlet, useNavigate } from "react-router-dom";
import useAuthStoreExTr from "../authStore";
import { Box, Button, Flex, Heading, HStack } from "@chakra-ui/react";

export default function DashboardLayoutExTr() {
  const navigate = useNavigate();
  const { logout } = useAuthStoreExTr();

  return (
    <Box width="100%">
      <Flex
        as="nav"
        bg="blue.600"
        color="white"
        px={6}
        py={4}
        align="center"
        justify="space-between"
        borderRadius="md"
        mb={6}
      >
        <Heading size="md">ExpenseTracker Pro</Heading>
        <HStack spacing={6}>
          <Link to="/dashboard/gastos">Gastos</Link>
          <Link to="/dashboard/reportes">Reportes</Link>
          <Button
            size="sm"
            colorScheme="red"
            onClick={() => {
              logout();
              navigate("/login");
            }}
          >
            Cerrar Sesión
          </Button>
        </HStack>
      </Flex>
      <Box px={6}>
        <Outlet />
      </Box>
    </Box>
  );
}

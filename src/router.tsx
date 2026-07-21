// Fase 1 - todas las <Route> del proyecto centralizadas aquí

import { Route, Routes } from "react-router-dom";
import DashboardLayoutExTr from "./pages/DashboardLayout";
import GastosPage from "./pages/GastosPage";
import ReportesPage from "./pages/ReportesPage";
import LoginPageExTr from "./pages/LoginPage";
import GastosDetailPageExTr from "./pages/GastoDetailPage";
import ProtectedRouteExTr from "./components/ProtectedRoute";

export default function AppRouterExTr() {
  return (
    <Routes>
      <Route path="login" element={<LoginPageExTr />} />
      <Route element={<ProtectedRouteExTr />}>
        <Route path="dashboard" element={<DashboardLayoutExTr />}>
          <Route path="gastos" element={<GastosPage />} />
          <Route path="reportes" element={<ReportesPage />} />
          <Route path="gastos/:id" element={<GastosDetailPageExTr />} />
        </Route>
      </Route>
    </Routes>
  );
}

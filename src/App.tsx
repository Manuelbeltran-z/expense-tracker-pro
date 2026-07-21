import { Navigate, Route, Routes } from "react-router-dom";
import AppRouterExTr from "./router";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/*" element={<AppRouterExTr />} />
    </Routes>
  );
}

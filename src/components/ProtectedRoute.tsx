// Redirige a /login si no hay user en authStore

import { Navigate, Outlet } from "react-router-dom";
import useAuthStoreExTr from "../authStore";

const ProtectedRouteExTr = () => {
  const { user } = useAuthStoreExTr();
  return user ? <Outlet /> : <Navigate to={"/login"} />;
};

export default ProtectedRouteExTr;

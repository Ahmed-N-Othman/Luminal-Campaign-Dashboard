import { Navigate, Outlet } from "react-router-dom";

const ProtectsRoutes = () => {
  const user = localStorage.getItem("luminalUser");

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
};

export default ProtectsRoutes;

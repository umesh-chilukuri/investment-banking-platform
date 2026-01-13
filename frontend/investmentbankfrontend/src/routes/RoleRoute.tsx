import { Navigate } from "react-router-dom";
import { useAppSelector } from "../app/hooks";

interface RoleRouteProps {
  children: React.ReactNode;
  role: "ADMIN" | "USER";
}

const RoleRoute = ({ children, role }: RoleRouteProps) => {
  const userRole = useAppSelector((state) => state.auth.role);

  return userRole === role ? <>{children}</> : <Navigate to="/dashboard" replace />;
};

export default RoleRoute;

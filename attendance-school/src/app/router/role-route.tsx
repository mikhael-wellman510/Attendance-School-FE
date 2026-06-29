import type { ROLE } from "../../shared/constant/role";
import { useAuth } from "../context/AuthContext";
import { Navigate, Outlet } from "react-router";

interface Props {
  roles: ROLE[];
}

export const RoleRoute = ({ roles }: Props) => {
  const { token, role } = useAuth();

  if (!token) {
    return <Navigate to="/login" />;
  }

  if (!roles.includes(role!)) {
    return <Navigate to="/403" />;
  }

  return <Outlet />;
};

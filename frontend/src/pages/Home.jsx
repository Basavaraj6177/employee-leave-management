import { useAuth } from "../context/AuthContext";
import EmployeeDashboard from "./EmployeeDashboard";
import ManagerDashboard from "./ManagerDashboard";

export default function Home() {
  const { user } = useAuth();
  if (!user) return null;
  return user.role === "manager" ? <ManagerDashboard /> : <EmployeeDashboard />;
}

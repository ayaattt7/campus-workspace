import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";

export default function ProtectedRoute() {
  const { allowed, loading } = useAuth();
  if (loading) return <p>Loading...</p>;
  return allowed ? <Outlet /> : <Navigate to="/login" replace />;
}

import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const userId = localStorage.getItem("userId");
  console.log("ProtectedRoute → userId:", userId);

  if (!userId) {
    console.log("ProtectedRoute → redirigir a /login");
    return <Navigate to="/login" replace />;
  }

  console.log("ProtectedRoute → permitiendo acceso");
  return <>{children}</>;
};

export default ProtectedRoute;

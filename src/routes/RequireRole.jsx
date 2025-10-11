import { Navigate, useLocation, useNavigate } from "react-router-dom";
import useAuth from "../auth/useAuth";

export default function RequireRole({ role = [], children }) {
  const { user, loading } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  if (loading) return <div>Loading...</div>;

  // If user not logged in → go to login
  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // If user has no roles OR does NOT match required role(s) → unauthorized
  if (!user.roles || !role.includes(user.roles)) {
    navigate("/unauthorised");
    return null;
  }

  // Otherwise → allow access
  return children;
}

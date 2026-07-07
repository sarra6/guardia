import { useContext } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

export default function ProtectedRoute({ allowedRoles, children }) {
const { user, isAuthenticated } = useContext(AuthContext);

if (!isAuthenticated) {
  return <Navigate to="/" replace />;
}

if (allowedRoles && !allowedRoles.includes(user?.role)) {
  return <Navigate to="/dashboard" replace />;
}

return children ? children : <Outlet />;
}

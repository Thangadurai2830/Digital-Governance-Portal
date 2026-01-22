import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

interface ProtectedRouteProps {
  children: React.ReactNode;
  requiredRole?: 'citizen' | 'department_officer' | 'admin' | 'system';
  allowedRoles?: Array<'citizen' | 'department_officer' | 'admin' | 'system'>;
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({
  children,
  requiredRole,
  allowedRoles,
}) => {
  const { isAuthenticated, user, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
        <div>Loading...</div>
      </div>
    );
  }

  if (!isAuthenticated) {
    // Redirect to login page with return url
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (user) {
    // Redirect admins/officers trying to access citizen dashboard to admin dashboard
    if (location.pathname === '/dashboard' && (user.role === 'admin' || user.role === 'department_officer')) {
      return <Navigate to="/admin" replace />;
    }

    // Redirect citizens trying to access admin routes to user dashboard
    if ((location.pathname.startsWith('/admin') || allowedRoles?.includes('admin')) && user.role === 'citizen') {
      return <Navigate to="/dashboard" replace />;
    }

    // Check role-based access
    if (requiredRole && user.role !== requiredRole) {
      return <Navigate to="/unauthorized" replace />;
    }

    if (allowedRoles && !allowedRoles.includes(user.role)) {
      return <Navigate to="/unauthorized" replace />;
    }
  }

  return <>{children}</>;
};


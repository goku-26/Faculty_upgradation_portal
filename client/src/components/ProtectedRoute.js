import React from 'react';
import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children, role }) => {
  // Get user data from localStorage
  const user = JSON.parse(localStorage.getItem('user')) || {};
  const userRole = user.role;
  const token = localStorage.getItem('token');

  // If no token, redirect to login
  if (!token) {
    return <Navigate to="/login" replace />;
  }

  // If role is specified and doesn't match, redirect to appropriate dashboard
  if (role && userRole !== role) {
    return userRole === 'teacher' 
      ? <Navigate to="/teacher/dashboard" replace /> 
      : <Navigate to="/student/dashboard" replace />;
  }

  return children;
};

export default ProtectedRoute;

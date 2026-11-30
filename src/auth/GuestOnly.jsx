import React from 'react'
import { useAuth } from './AuthContext';
import { Navigate, Outlet } from 'react-router-dom';

const GuestOnly = () => {
  const { isAuthenticated , isLoading } = useAuth();
  if (isLoading) {
    return <div>Loading...</div>;
  }
  // if user is authenticated, redirect to dashboard not allow access to login or register page
  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }
  return (
    <Outlet />
  )
}

export default GuestOnly
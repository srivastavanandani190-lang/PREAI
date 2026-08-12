import React from 'react';
import { Navigate } from 'react-router-dom';

/**
 * ProtectedRoute component:
 * - Checks if user has valid token/credentials in localStorage or sessionStorage.
 * - If logged in: Renders protected child components.
 * - If logged out: Immediately redirects to Home page ('/') with replace: true,
 *   preventing stale back-button access to protected interview/analytics state.
 */
export const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem('prepai_token') || sessionStorage.getItem('prepai_token');
  const user = localStorage.getItem('prepai_user') || sessionStorage.getItem('prepai_user');

  const isAuthenticated = Boolean(token || user);

  if (!isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  return children;
};

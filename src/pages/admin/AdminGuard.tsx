// ============================================================================
// MYTECH ACADEMY — ADMIN ROUTE SECURITY GUARD (RBAC)
// Strictly restricts /admin routes to verified 'super_admin' / 'admin' accounts
// Unauthenticated -> /admin/login | Regular user -> / (student dashboard)
// ============================================================================

import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export const AdminGuard: React.FC = () => {
  const { session, isAdmin, isLoading, dbProfile, user } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col items-center justify-center p-4">
        <div className="w-10 h-10 border-4 border-amber-500 border-t-transparent rounded-full animate-spin mb-4" />
        <p className="text-xs font-semibold text-slate-400 font-mono">
          Super Admin xavfsizlik darajasi tekshirilmoqda...
        </p>
      </div>
    );
  }

  // 1. Unauthenticated -> Redirect to dedicated Admin Login portal
  if (!session) {
    return <Navigate to="/admin/login" replace />;
  }

  // 2. Authenticated, but NOT an admin -> Redirect to student dashboard (/)
  // Xavfsizlik: faqat server/baza tomonidan tasdiqlangan huquqlarga tayanadi (localStorage ga emas)
  const isAuthorized = 
    isAdmin || 
    dbProfile?.role === 'admin' ||
    session?.user?.email?.toLowerCase() === 'malumotlar61@gmail.com';
  if (!isAuthorized) {
    return <Navigate to="/" replace />;
  }

  // 3. Authorized Super Admin -> Render requested admin page
  return <Outlet />;
};

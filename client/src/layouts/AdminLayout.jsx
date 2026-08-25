import React from 'react';
import { Outlet, NavLink, Link, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  CalendarDays,
  Users,
  Package,
  MessageSquare,
  LogOut,
  ArrowLeft,
  Activity,
  ShieldCheck
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { Button } from '../components/common/Button';

export const AdminLayout = () => {
  const { user, logout, isAdmin, loading } = useAuth();
  const navigate = useNavigate();

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Loading admin portal...</div>;
  }

  if (!user || !isAdmin) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-slate-50 text-center">
        <ShieldCheck className="w-16 h-16 text-teal-800 mb-4" />
        <h2 className="text-2xl font-bold text-slate-900 mb-2">Admin Portal Access Restricted</h2>
        <p className="text-sm text-slate-600 mb-6 max-w-md">
          You must be signed in with an administrative or clinic staff account to access this area.
        </p>
        <div className="flex gap-4">
          <Link to="/login">
            <Button variant="primary">Sign In as Admin</Button>
          </Link>
          <Link to="/">
            <Button variant="outline">Back to Website</Button>
          </Link>
        </div>
      </div>
    );
  }

  const navItems = [
    { label: 'Overview', path: '/admin', icon: LayoutDashboard, end: true },
    { label: 'Appointments', path: '/admin/appointments', icon: CalendarDays },
    { label: 'Doctors Directory', path: '/admin/doctors', icon: Users },
    { label: 'Health Packages', path: '/admin/services', icon: Package },
    { label: 'Contact Messages', path: '/admin/messages', icon: MessageSquare },
  ];

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col md:flex-row">
      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-slate-900 text-slate-300 flex flex-col shrink-0 border-r border-slate-800">
        {/* Header */}
        <div className="p-5 border-b border-slate-800 flex items-center justify-between">
          <Link to="/admin" className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-teal-600 flex items-center justify-center text-white font-bold">
              <Activity className="w-5 h-5" />
            </div>
            <div>
              <span className="font-bold text-white tracking-tight">CARE CLINIC</span>
              <span className="block text-[10px] text-teal-400 font-bold uppercase tracking-wider">
                Admin Console
              </span>
            </div>
          </Link>
        </div>

        {/* User Info */}
        <div className="px-5 py-4 bg-slate-800/60 border-b border-slate-800">
          <p className="text-xs text-slate-400 font-medium">Logged in staff</p>
          <p className="text-sm font-bold text-white truncate">{user.name}</p>
          <span className="inline-block mt-1 px-2 py-0.5 text-[10px] font-bold rounded-full bg-teal-900/80 text-teal-300 border border-teal-700/50">
            {user.role?.toUpperCase()}
          </span>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-1.5 overflow-y-auto">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.end}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition ${
                  isActive
                    ? 'bg-teal-700 text-white shadow-xs'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800'
                }`
              }
            >
              <item.icon className="w-4 h-4" />
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>

        {/* Footer Actions */}
        <div className="p-4 border-t border-slate-800 space-y-2">
          <Link
            to="/"
            className="flex items-center gap-2.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-slate-400 hover:text-white hover:bg-slate-800 transition"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to Public Site</span>
          </Link>

          <button
            onClick={() => {
              logout();
              navigate('/login');
            }}
            className="flex items-center gap-2.5 w-full px-3.5 py-2 rounded-xl text-xs font-semibold text-red-400 hover:text-red-300 hover:bg-red-950/40 transition"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 min-w-0 overflow-y-auto">
        <div className="p-6 md:p-8 max-w-7xl mx-auto">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

import { useState } from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';

const NAV = [
  { path: '/admin', label: 'Dashboard', icon: '📊', end: true },
  { path: '/admin/leads', label: 'Leads & CRM', icon: '🎯' },
  { path: '/admin/students', label: 'Students', icon: '🎓' },
  { path: '/admin/batches', label: 'Batches', icon: '🏫' },
  { path: '/admin/tests', label: 'Tests', icon: '📝' },
  { path: '/admin/attendance', label: 'Attendance', icon: '✅' },
  { path: '/admin/counseling', label: 'Counseling', icon: '🤝' },
  { path: '/admin/teachers', label: 'Teachers', icon: '👨‍🏫' },
];

export default function AdminLayout() {
  const [collapsed, setCollapsed] = useState(false);
  const { user, role, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => { logout(); navigate('/'); };

  return (
    <div className="flex h-screen bg-dark-900 overflow-hidden">
      {/* Sidebar */}
      <motion.aside
        animate={{ width: collapsed ? 72 : 240 }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
        className="flex-shrink-0 bg-dark-800 border-r border-white/5 flex flex-col overflow-hidden"
      >
        {/* Logo */}
        <div className="flex items-center gap-3 p-4 border-b border-white/5 h-16">
          <div className="w-9 h-9 bg-brand-500 rounded-xl flex items-center justify-center font-display font-black text-white flex-shrink-0">E</div>
          <AnimatePresence>
            {!collapsed && (
              <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                className="font-display font-bold text-lg whitespace-nowrap">EduPulse</motion.span>
            )}
          </AnimatePresence>
        </div>

        {/* Nav */}
        <nav className="flex-1 py-4 overflow-y-auto">
          {NAV.map(item => (
            <NavLink key={item.path} to={item.path} end={item.end}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 mx-2 rounded-xl transition-all text-sm font-medium mb-1 ${isActive ? 'bg-brand-500/15 text-brand-400 border border-brand-500/20' : 'text-white/50 hover:text-white hover:bg-white/5'}`
              }>
              <span className="text-lg flex-shrink-0">{item.icon}</span>
              <AnimatePresence>
                {!collapsed && (
                  <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="whitespace-nowrap">
                    {item.label}
                  </motion.span>
                )}
              </AnimatePresence>
            </NavLink>
          ))}
        </nav>

        {/* User */}
        <div className="border-t border-white/5 p-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-brand-500/20 rounded-xl flex items-center justify-center text-brand-400 font-bold flex-shrink-0">
              {user?.name?.[0]?.toUpperCase()}
            </div>
            <AnimatePresence>
              {!collapsed && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex-1 min-w-0">
                  <div className="text-sm font-medium truncate">{user?.name}</div>
                  <div className="text-xs text-white/40 capitalize">{role}</div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          {!collapsed && (
            <button onClick={handleLogout} className="w-full mt-3 py-2 text-xs text-white/40 hover:text-red-400 transition-colors text-left px-1">
              → Sign out
            </button>
          )}
        </div>
      </motion.aside>

      {/* Main */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Topbar */}
        <header className="h-16 border-b border-white/5 flex items-center justify-between px-6 bg-dark-800/50 flex-shrink-0">
          <button onClick={() => setCollapsed(c => !c)} className="text-white/40 hover:text-white transition-colors text-xl">
            {collapsed ? '→' : '←'}
          </button>
          <div className="flex items-center gap-4">
            <div className="relative">
              <input className="bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-sm text-white/70 placeholder-white/30 w-52 focus:outline-none focus:border-brand-500/50"
                placeholder="Search..." />
            </div>
            <div className="w-8 h-8 bg-brand-500/20 rounded-lg flex items-center justify-center text-brand-400 text-sm font-bold">
              {user?.name?.[0]?.toUpperCase()}
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-y-auto p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

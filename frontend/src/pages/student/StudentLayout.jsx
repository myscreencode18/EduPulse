import { useState } from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';

const NAV = [
  { path: '/student', label: 'Dashboard', icon: '📊', end: true },
  { path: '/student/tests', label: 'Tests', icon: '📝' },
  { path: '/student/results', label: 'Results', icon: '📈' },
  { path: '/student/attendance', label: 'Attendance', icon: '✅' },
  { path: '/student/referral', label: 'Referral', icon: '🎁' },
];

export default function StudentLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="flex h-screen bg-dark-900 overflow-hidden">
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex w-60 flex-shrink-0 bg-dark-800 border-r border-white/5 flex-col">
        <div className="flex items-center gap-3 p-4 border-b border-white/5 h-16">
          <div className="w-9 h-9 bg-brand-500 rounded-xl flex items-center justify-center font-display font-black text-white">E</div>
          <span className="font-display font-bold text-lg">EduPulse</span>
        </div>
        <nav className="flex-1 py-4">
          {NAV.map(item => (
            <NavLink key={item.path} to={item.path} end={item.end}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 mx-2 rounded-xl transition-all text-sm font-medium mb-1 ${isActive ? 'bg-brand-500/15 text-brand-400 border border-brand-500/20' : 'text-white/50 hover:text-white hover:bg-white/5'}`
              }>
              <span className="text-lg">{item.icon}</span>
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>
        <div className="border-t border-white/5 p-4">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-9 h-9 bg-brand-500/20 rounded-xl flex items-center justify-center text-brand-400 font-bold">{user?.name?.[0]}</div>
            <div>
              <div className="text-sm font-medium truncate">{user?.name}</div>
              <div className="text-xs text-white/40">Student</div>
            </div>
          </div>
          <button onClick={() => { logout(); navigate('/'); }} className="text-xs text-white/30 hover:text-red-400 transition-colors">→ Sign out</button>
        </div>
      </aside>

      {/* Mobile header */}
      <div className="md:hidden fixed top-0 left-0 right-0 h-14 bg-dark-800 border-b border-white/5 flex items-center justify-between px-4 z-40">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 bg-brand-500 rounded-lg flex items-center justify-center font-display font-black text-white text-sm">E</div>
          <span className="font-display font-bold">EduPulse</span>
        </div>
        <button onClick={() => setMobileOpen(o => !o)} className="text-white/60 text-xl">☰</button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div initial={{ x: -300 }} animate={{ x: 0 }} exit={{ x: -300 }}
            className="md:hidden fixed inset-y-0 left-0 w-64 bg-dark-800 z-50 p-4">
            <div className="flex justify-end mb-4"><button onClick={() => setMobileOpen(false)} className="text-white/40">✕</button></div>
            {NAV.map(item => (
              <NavLink key={item.path} to={item.path} end={item.end} onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium mb-1 ${isActive ? 'bg-brand-500/15 text-brand-400' : 'text-white/50'}`
                }>
                <span>{item.icon}</span><span>{item.label}</span>
              </NavLink>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <main className="flex-1 overflow-y-auto p-6 md:p-6 pt-20 md:pt-6">
        <Outlet />
      </main>
    </div>
  );
}

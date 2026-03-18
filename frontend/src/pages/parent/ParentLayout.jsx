import { Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export function ParentLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  return (
    <div className="flex h-screen bg-dark-900 overflow-hidden">
      <aside className="w-56 flex-shrink-0 bg-dark-800 border-r border-white/5 flex flex-col">
        <div className="flex items-center gap-2 p-4 border-b border-white/5 h-16">
          <div className="w-9 h-9 bg-brand-500 rounded-xl flex items-center justify-center font-display font-black text-white">E</div>
          <span className="font-display font-bold">EduPulse</span>
        </div>
        <div className="p-4 flex-1">
          <div className="text-xs text-white/40 mb-3">PARENT PORTAL</div>
          <a href="/parent" className="flex items-center gap-3 px-3 py-2 rounded-xl text-sm font-medium text-white/80 hover:bg-white/5">👨‍👩‍👧 Child's Progress</a>
        </div>
        <div className="border-t border-white/5 p-4">
          <div className="text-sm font-medium mb-1">{user?.name}</div>
          <button onClick={() => { logout(); navigate('/'); }} className="text-xs text-white/30 hover:text-red-400">Sign out</button>
        </div>
      </aside>
      <main className="flex-1 overflow-y-auto p-6"><Outlet /></main>
    </div>
  );
}

export default ParentLayout;

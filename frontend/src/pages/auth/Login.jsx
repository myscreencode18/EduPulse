import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import toast from 'react-hot-toast';

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '', role: 'student' });
  const [loading, setLoading] = useState(false);
  const { login, getDashboardPath } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const user = await login(form.email, form.password, form.role);
      toast.success(`Welcome back, ${user.name}!`);
      navigate(getDashboardPath(user.role));
    } catch (err) {
      toast.error(err.response?.data?.message || 'Invalid credentials');
    } finally {
      setLoading(false);
    }
  };

  const roles = [
    { value: 'student', label: '🎓 Student', desc: 'Access your dashboard & tests' },
    { value: 'admin', label: '⚙️ Admin', desc: 'Manage the institute' },
    { value: 'teacher', label: '👨‍🏫 Teacher', desc: 'Manage batches & tests' },
    { value: 'counselor', label: '🤝 Counselor', desc: 'Manage leads & admissions' },
    { value: 'parent', label: '👨‍👩‍👧 Parent', desc: "Track your child's progress" },
  ];

  return (
    <div className="min-h-screen bg-dark-900 flex items-center justify-center p-4 bg-grid">
      <div className="absolute top-1/3 left-1/3 w-64 h-64 bg-brand-500/10 rounded-full blur-3xl" />
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="max-w-md w-full relative z-10">
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2 mb-6">
            <div className="w-10 h-10 bg-brand-500 rounded-xl flex items-center justify-center font-display font-black text-white text-lg">E</div>
            <span className="font-display font-bold text-2xl">EduPulse</span>
          </Link>
          <h1 className="font-display text-3xl font-black mb-2">Welcome back</h1>
          <p className="text-white/50">Sign in to your account</p>
        </div>

        <div className="glass rounded-2xl p-8">
          {/* Role selector */}
          <div className="mb-6">
            <label className="text-xs text-white/50 uppercase tracking-widest mb-3 block">Login as</label>
            <div className="grid grid-cols-2 gap-2">
              {roles.map(r => (
                <button key={r.value} type="button"
                  onClick={() => setForm(f => ({ ...f, role: r.value }))}
                  className={`p-3 rounded-xl text-left transition-all ${form.role === r.value ? 'bg-brand-500/20 border border-brand-500/50 text-brand-400' : 'glass text-white/50 hover:text-white'}`}>
                  <div className="text-sm font-medium">{r.label}</div>
                </button>
              ))}
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-xs text-white/50 mb-2 block">Email</label>
              <input className="input-dark" type="email" placeholder="you@example.com"
                value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} required />
            </div>
            <div>
              <label className="text-xs text-white/50 mb-2 block">Password</label>
              <input className="input-dark" type="password" placeholder="••••••••"
                value={form.password} onChange={e => setForm(f => ({ ...f, password: e.target.value }))} required />
            </div>
            <button type="submit" className="btn-primary w-full py-4" disabled={loading}>
              {loading ? '⏳ Signing in...' : 'Sign In →'}
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-white/40 text-sm">Don't have an account? <Link to="/register" className="text-brand-500 hover:text-brand-400">Register</Link></p>
          </div>

          {/* Demo credentials */}
          <div className="mt-6 glass-orange rounded-xl p-4">
            <p className="text-xs text-white/50 text-center mb-2">Demo Credentials</p>
            <div className="text-xs text-white/60 space-y-1">
              <p>Admin: admin@edupulse.in / admin123</p>
              <p>Student: student@test.com / student123</p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

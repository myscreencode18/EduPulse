import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { registerStudent } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import toast from 'react-hot-toast';

export default function Register() {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', class: '', targetExam: '', weakSubjects: [], referralCode: '' });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const toggleSubject = (s) => setForm(f => ({
    ...f, weakSubjects: f.weakSubjects.includes(s) ? f.weakSubjects.filter(x => x !== s) : [...f.weakSubjects, s]
  }));

  const submit = async () => {
    setLoading(true);
    try {
      const { data } = await registerStudent(form);
      localStorage.setItem('ep_token', data.token);
      localStorage.setItem('ep_user', JSON.stringify(data.user));
      toast.success('Account created! Welcome to EduPulse 🎉');
      navigate('/student');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed');
    } finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen bg-dark-900 flex items-center justify-center p-4 bg-grid">
      <div className="absolute top-1/3 right-1/3 w-64 h-64 bg-brand-500/10 rounded-full blur-3xl" />
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="max-w-md w-full relative z-10">
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2 mb-6">
            <div className="w-10 h-10 bg-brand-500 rounded-xl flex items-center justify-center font-display font-black text-white text-lg">E</div>
            <span className="font-display font-bold text-2xl">EduPulse</span>
          </Link>
          <h1 className="font-display text-3xl font-black mb-2">Create Account</h1>
        </div>

        <div className="glass rounded-2xl p-8">
          <div className="flex gap-2 mb-8">
            {[1,2,3].map(i => <div key={i} className={`h-1 flex-1 rounded-full transition-all ${step >= i ? 'bg-brand-500' : 'bg-white/10'}`} />)}
          </div>

          {step === 1 && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-4">
              <h3 className="font-display font-bold text-lg mb-4">Basic Info</h3>
              <input className="input-dark" placeholder="Full name" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} />
              <input className="input-dark" placeholder="Email address" type="email" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} />
              <input className="input-dark" placeholder="Phone / WhatsApp" type="tel" value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} />
              <input className="input-dark" placeholder="Password (min 6 chars)" type="password" value={form.password} onChange={e => setForm(f => ({ ...f, password: e.target.value }))} />
              <button className="btn-primary w-full" onClick={() => form.name && form.email && form.phone && form.password.length >= 6 && setStep(2)}>Continue →</button>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
              <h3 className="font-display font-bold text-lg mb-4">Academic Profile</h3>
              <div className="grid grid-cols-3 gap-3 mb-4">
                {['9','10','11','12','Dropper'].map(c => (
                  <button key={c} onClick={() => setForm(f => ({ ...f, class: c }))}
                    className={`py-3 rounded-xl text-sm font-medium ${form.class === c ? 'bg-brand-500 text-white' : 'glass text-white/70'}`}>
                    Class {c}
                  </button>
                ))}
              </div>
              <div className="grid grid-cols-2 gap-3 mb-4">
                {[['JEE_MAIN','⚛️ JEE Main'],['JEE_ADVANCED','🚀 JEE Adv'],['NEET','🧬 NEET'],['BOARDS','📚 Boards']].map(([v, l]) => (
                  <button key={v} onClick={() => setForm(f => ({ ...f, targetExam: v }))}
                    className={`py-3 rounded-xl text-sm font-medium ${form.targetExam === v ? 'bg-brand-500 text-white' : 'glass text-white/70'}`}>
                    {l}
                  </button>
                ))}
              </div>
              <button className="btn-primary w-full mt-4" onClick={() => form.class && form.targetExam && setStep(3)}>Continue →</button>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
              <h3 className="font-display font-bold text-lg mb-2">Weak Subjects</h3>
              <p className="text-white/50 text-sm mb-4">We'll focus extra on these</p>
              <div className="flex flex-wrap gap-3 mb-4">
                {['Physics','Chemistry','Maths','Biology','English'].map(s => (
                  <button key={s} onClick={() => toggleSubject(s)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${form.weakSubjects.includes(s) ? 'bg-brand-500 text-white' : 'glass text-white/70'}`}>
                    {s}
                  </button>
                ))}
              </div>
              <input className="input-dark mb-6" placeholder="Referral code (optional)" value={form.referralCode} onChange={e => setForm(f => ({ ...f, referralCode: e.target.value }))} />
              <button className="btn-primary w-full py-4" onClick={submit} disabled={loading}>
                {loading ? '⏳ Creating account...' : '🚀 Create My Account'}
              </button>
            </motion.div>
          )}

          <p className="text-center text-white/40 text-sm mt-6">Already have an account? <Link to="/login" className="text-brand-500">Login</Link></p>
        </div>
      </motion.div>
    </div>
  );
}

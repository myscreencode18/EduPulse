import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { createLead } from '../../services/api';
import toast from 'react-hot-toast';

const PAGES = {
  'neet-indore-2026': { city: 'Indore', exam: 'NEET', batch: '2026 Batch', tagline: 'Indore\'s #1 NEET Coaching', promise: 'Target 700+ in NEET 2026', color: 'from-green-500 to-teal-500', icon: '🧬' },
  'jee-vijay-nagar': { city: 'Vijay Nagar', exam: 'JEE', batch: '2026 Batch', tagline: 'JEE Coaching in Vijay Nagar', promise: 'Crack JEE Main 2026 with 99%ile', color: 'from-blue-500 to-purple-500', icon: '⚛️' },
  'class10-maths-crash': { city: 'Indore', exam: 'BOARDS', batch: 'Crash Course', tagline: 'Class 10 Maths Crash Course', promise: '+40 marks in 60 days — guaranteed', color: 'from-orange-500 to-red-500', icon: '📐' },
};

export default function HyperLocalPage() {
  const { slug } = useParams();
  const page = PAGES[slug] || PAGES['neet-indore-2026'];
  const [form, setForm] = useState({ name: '', phone: '', class: '', targetExam: page.exam });
  const [submitted, setSubmitted] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    try {
      await createLead({ ...form, source: 'qr_code', landingPage: slug });
      setSubmitted(true);
      toast.success('Booked! We\'ll call you in 2 hours.');
    } catch { toast.error('Error. Try again.'); }
  };

  return (
    <div className="min-h-screen bg-dark-900 flex items-center justify-center p-4">
      <div className="max-w-lg w-full">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
          {/* Header */}
          <div className={`bg-gradient-to-r ${page.color} rounded-t-2xl p-8 text-center`}>
            <div className="text-5xl mb-3">{page.icon}</div>
            <div className="text-sm font-medium text-white/80 mb-1">{page.city} • {page.batch}</div>
            <h1 className="font-display text-2xl font-black text-white mb-2">{page.tagline}</h1>
            <div className="inline-block bg-white/20 backdrop-blur rounded-full px-4 py-2 text-sm font-bold text-white">✨ {page.promise}</div>
          </div>

          {/* Form */}
          <div className="glass rounded-b-2xl p-8">
            {!submitted ? (
              <>
                <h2 className="font-display text-xl font-bold mb-2">Book Your Free Spot</h2>
                <p className="text-white/50 text-sm mb-6">Limited seats. Diagnostic test included.</p>
                <form onSubmit={submit} className="space-y-4">
                  <input className="input-dark" placeholder="Your name" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} required />
                  <input className="input-dark" placeholder="WhatsApp number" type="tel" value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} required />
                  <select className="input-dark" value={form.class} onChange={e => setForm(f => ({ ...f, class: e.target.value }))} required>
                    <option value="">Select your class</option>
                    {['8','9','10','11','12','Dropper'].map(c => <option key={c} value={c}>Class {c}</option>)}
                  </select>
                  <button type="submit" className="btn-primary w-full py-4 text-base">🎯 Book Free Diagnostic Test</button>
                </form>
                <p className="text-center text-white/30 text-xs mt-4">No spam. Instant WhatsApp confirmation.</p>
              </>
            ) : (
              <div className="text-center py-8">
                <div className="text-6xl mb-4">✅</div>
                <h3 className="font-display text-2xl font-bold mb-2">You're in the list!</h3>
                <p className="text-white/60">Expect a call from us within 2 hours.</p>
                <p className="text-white/40 text-sm mt-2">Save our number: +91-9876543210</p>
              </div>
            )}
          </div>

          {/* Trust signals */}
          <div className="grid grid-cols-3 gap-3 mt-4">
            {[['🏆', '94%', 'Selection Rate'], ['👨‍🎓', '2400+', 'Students'], ['⭐', '4.9', 'Google Rating']].map(([icon, val, label]) => (
              <div key={label} className="glass rounded-xl p-3 text-center">
                <div className="text-xl">{icon}</div>
                <div className="font-display font-black text-brand-500">{val}</div>
                <div className="text-white/40 text-xs">{label}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

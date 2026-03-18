import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { createLead, getCourses } from '../../services/api';
import toast from 'react-hot-toast';

const NAV_LINKS = [
  { label: 'Courses', href: '#courses' },
  { label: 'Results', href: '#results' },
  { label: 'Teachers', href: '#teachers' },
  { label: 'Contact', href: '#contact' },
];

const STATS = [
  { value: '2400+', label: 'Students Enrolled' },
  { value: '94%', label: 'Selection Rate' },
  { value: '180+', label: 'Top 100 AIR' },
  { value: '8 yrs', label: 'of Excellence' },
];

const COURSES = [
  { name: 'JEE Foundation', class: '9th & 10th', duration: '2 Years', price: '₹48,000/yr', exam: 'JEE', color: 'from-orange-500 to-red-500', icon: '⚛️' },
  { name: 'JEE Main + Advanced', class: '11th & 12th', duration: '2 Years', price: '₹72,000/yr', exam: 'JEE', color: 'from-blue-500 to-purple-500', icon: '🚀' },
  { name: 'NEET Preparation', class: '11th & 12th', duration: '2 Years', price: '₹68,000/yr', exam: 'NEET', color: 'from-green-500 to-teal-500', icon: '🧬' },
  { name: 'Board Excellence', class: '10th & 12th', duration: '1 Year', price: '₹24,000/yr', exam: 'BOARDS', color: 'from-yellow-500 to-orange-500', icon: '📚' },
];

const RESULTS = [
  { name: 'Aryan Sharma', rank: 'AIR 47', exam: 'JEE Advanced 2024', score: '312/360', improvement: '+89 marks', img: '🎓' },
  { name: 'Priya Patel', rank: 'AIR 156', exam: 'NEET 2024', score: '710/720', improvement: '+72 marks', img: '👩‍🎓' },
  { name: 'Rohit Verma', rank: 'AIR 234', exam: 'JEE Main 2024', score: '99.2%ile', improvement: '+61 marks', img: '🎓' },
  { name: 'Sneha Gupta', rank: 'State 3rd', exam: 'Board 2024', score: '97.8%', improvement: '+23%', img: '👩‍🎓' },
];

const MultiStepLead = () => {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ name: '', phone: '', class: '', targetExam: '', weakSubjects: [] });
  const [loading, setLoading] = useState(false);

  const subjects = ['Physics', 'Chemistry', 'Maths', 'Biology', 'English'];

  const toggleSubject = (s) => setForm(f => ({
    ...f, weakSubjects: f.weakSubjects.includes(s) ? f.weakSubjects.filter(x => x !== s) : [...f.weakSubjects, s]
  }));

  const submit = async () => {
    setLoading(true);
    try {
      await createLead({ ...form, source: 'landing_page' });
      toast.success('🎉 We\'ll call you within 2 hours!');
      setStep(5);
    } catch { toast.error('Something went wrong. Try again.'); }
    finally { setLoading(false); }
  };

  return (
    <div className="glass rounded-2xl p-8 max-w-md w-full">
      {/* Progress */}
      <div className="flex gap-2 mb-8">
        {[1,2,3,4].map(i => (
          <div key={i} className={`h-1 flex-1 rounded-full transition-all duration-500 ${step > i ? 'bg-brand-500' : step === i ? 'bg-brand-500' : 'bg-white/10'}`} />
        ))}
      </div>

      {step === 1 && (
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
          <h3 className="font-display text-xl font-bold mb-2">Let's start your journey 🚀</h3>
          <p className="text-white/50 text-sm mb-6">Quick 4-step setup. No spam, ever.</p>
          <input className="input-dark mb-4" placeholder="Your full name" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} />
          <input className="input-dark mb-6" placeholder="WhatsApp number" type="tel" value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} />
          <button className="btn-primary w-full" onClick={() => form.name && form.phone && setStep(2)}>Continue →</button>
        </motion.div>
      )}

      {step === 2 && (
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
          <h3 className="font-display text-xl font-bold mb-2">Which class are you in?</h3>
          <p className="text-white/50 text-sm mb-6">This helps us recommend the right batch.</p>
          <div className="grid grid-cols-3 gap-3 mb-6">
            {['8', '9', '10', '11', '12', 'Dropper'].map(c => (
              <button key={c} onClick={() => setForm(f => ({ ...f, class: c }))}
                className={`py-3 rounded-xl font-medium text-sm transition-all ${form.class === c ? 'bg-brand-500 text-white' : 'glass text-white/70 hover:border-brand-500/50'}`}>
                Class {c}
              </button>
            ))}
          </div>
          <button className="btn-primary w-full" onClick={() => form.class && setStep(3)}>Continue →</button>
        </motion.div>
      )}

      {step === 3 && (
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
          <h3 className="font-display text-xl font-bold mb-2">What's your target?</h3>
          <p className="text-white/50 text-sm mb-6">We'll build your personalized path.</p>
          <div className="grid grid-cols-2 gap-3 mb-6">
            {[['JEE_MAIN', '⚛️ JEE Main'], ['JEE_ADVANCED', '🚀 JEE Advanced'], ['NEET', '🧬 NEET'], ['BOARDS', '📚 Boards']].map(([val, label]) => (
              <button key={val} onClick={() => setForm(f => ({ ...f, targetExam: val }))}
                className={`py-4 rounded-xl font-medium text-sm transition-all ${form.targetExam === val ? 'bg-brand-500 text-white' : 'glass text-white/70'}`}>
                {label}
              </button>
            ))}
          </div>
          <button className="btn-primary w-full" onClick={() => form.targetExam && setStep(4)}>Continue →</button>
        </motion.div>
      )}

      {step === 4 && (
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
          <h3 className="font-display text-xl font-bold mb-2">Weak subjects?</h3>
          <p className="text-white/50 text-sm mb-6">We'll focus extra attention here.</p>
          <div className="flex flex-wrap gap-3 mb-6">
            {subjects.map(s => (
              <button key={s} onClick={() => toggleSubject(s)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${form.weakSubjects.includes(s) ? 'bg-brand-500 text-white' : 'glass text-white/70'}`}>
                {s}
              </button>
            ))}
          </div>
          <button className="btn-primary w-full" onClick={submit} disabled={loading}>
            {loading ? '⏳ Sending...' : '🎯 Book Free Diagnostic Test'}
          </button>
        </motion.div>
      )}

      {step === 5 && (
        <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-8">
          <div className="text-6xl mb-4">🎉</div>
          <h3 className="font-display text-2xl font-bold mb-2">You're in!</h3>
          <p className="text-white/60 mb-6">Our counselor will call you within 2 hours on {form.phone}</p>
          <Link to="/diagnostic" className="btn-primary inline-block">Take Diagnostic Test Now</Link>
        </motion.div>
      )}
    </div>
  );
};

export default function LandingPage() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => { window.onscroll = () => setScrolled(window.scrollY > 50); }, []);

  return (
    <div className="min-h-screen bg-dark-900 noise">
      {/* Navbar */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'glass py-3' : 'py-5'}`}>
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-brand-500 rounded-lg flex items-center justify-center font-display font-black text-white">E</div>
            <span className="font-display font-bold text-xl">EduPulse</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map(l => <a key={l.label} href={l.href} className="text-white/60 hover:text-white text-sm transition-colors">{l.label}</a>)}
          </div>
          <div className="flex items-center gap-3">
            <Link to="/login" className="btn-ghost text-sm py-2 px-4">Login</Link>
            <a href="#enquire" className="btn-primary text-sm py-2 px-4">Free Test</a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="min-h-screen flex items-center justify-center pt-20 bg-grid relative overflow-hidden">
        {/* Glow blobs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-500/10 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-orange-700/10 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '2s' }} />

        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center relative z-10">
          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="inline-flex items-center gap-2 glass-orange rounded-full px-4 py-2 mb-6">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              <span className="text-sm text-white/70">2026 Batch Enrollments Open</span>
            </div>
            <h1 className="font-display text-5xl lg:text-7xl font-black leading-tight mb-6">
              <span className="gradient-text">Transform</span><br />
              Your Score.<br />
              <span className="text-white/80">In 60 Days.</span>
            </h1>
            <p className="text-white/50 text-lg mb-8 max-w-lg">
              Not just coaching. A complete growth system built around <strong className="text-white/80">your weak spots</strong>, tracked daily, proven by results.
            </p>
            <div className="flex flex-wrap gap-4 mb-10">
              <a href="#enquire" className="btn-primary text-base py-4 px-8">Book Free Diagnostic Test →</a>
              <a href="#results" className="btn-ghost text-base py-4 px-8">See Results</a>
            </div>
            {/* Stats */}
            <div className="grid grid-cols-4 gap-4">
              {STATS.map((s, i) => (
                <motion.div key={s.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 + i * 0.1 }}>
                  <div className="font-display text-2xl font-black gradient-text">{s.value}</div>
                  <div className="text-white/40 text-xs">{s.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div id="enquire" initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: 0.2 }} className="flex justify-center">
            <MultiStepLead />
          </motion.div>
        </div>
      </section>

      {/* Results */}
      <section id="results" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <h2 className="font-display text-4xl font-black mb-4">Real Students. <span className="gradient-text">Real Results.</span></h2>
            <p className="text-white/50">Not testimonials. Actual marksheets and rank cards.</p>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {RESULTS.map((r, i) => (
              <motion.div key={r.name} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="glass rounded-2xl p-6 stat-card">
                <div className="text-4xl mb-4">{r.img}</div>
                <div className="font-display font-bold text-lg">{r.name}</div>
                <div className="gradient-text font-black text-2xl my-1">{r.rank}</div>
                <div className="text-white/40 text-sm mb-3">{r.exam}</div>
                <div className="flex items-center justify-between">
                  <span className="text-white/60 text-sm">{r.score}</span>
                  <span className="badge badge-green">{r.improvement}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Courses */}
      <section id="courses" className="py-24 px-6 bg-dark-800/50">
        <div className="max-w-7xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <h2 className="font-display text-4xl font-black mb-4">Choose Your <span className="gradient-text">Battle Plan</span></h2>
            <p className="text-white/50">Each course is a precision-built system, not a random syllabus.</p>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {COURSES.map((c, i) => (
              <motion.div key={c.name} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="glass rounded-2xl p-6 stat-card group">
                <div className={`w-12 h-12 bg-gradient-to-br ${c.color} rounded-xl flex items-center justify-center text-2xl mb-4`}>{c.icon}</div>
                <h3 className="font-display font-bold text-lg mb-1">{c.name}</h3>
                <div className="text-white/40 text-sm mb-4">{c.class} • {c.duration}</div>
                <div className="font-display font-black text-xl gradient-text mb-4">{c.price}</div>
                <a href="#enquire" className="btn-ghost w-full text-center text-sm py-2 block">Enquire Now</a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Us - System Features */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <h2 className="font-display text-4xl font-black mb-4">Not a Coaching. <span className="gradient-text">A System.</span></h2>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: '🧠', title: 'Diagnostic Engine', desc: 'Before joining, take a 40-min test. We identify exact weak topics. No guessing.' },
              { icon: '📊', title: 'Live Performance Tracking', desc: 'Your dashboard shows attendance %, test scores, topic mastery, streak — daily.' },
              { icon: '📱', title: 'WhatsApp-First System', desc: 'Test reminders, results, attendance alerts — all on WhatsApp. Zero app download.' },
              { icon: '🎯', title: 'Hyper-Targeted Batches', desc: 'Batches by exam + class + performance level. No mixed batches that slow you down.' },
              { icon: '🔁', title: 'Referral Engine', desc: 'Refer a friend, get ₹2000 off. Your network becomes your discount.' },
              { icon: '👨‍👩‍👧', title: 'Parent Dashboard', desc: 'Parents see weekly reports, attendance, test scores — without calling the institute.' },
            ].map((f, i) => (
              <motion.div key={f.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="glass rounded-2xl p-6 stat-card">
                <div className="text-3xl mb-4">{f.icon}</div>
                <h3 className="font-display font-bold text-lg mb-2">{f.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="contact" className="py-24 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <div className="glass-orange rounded-3xl p-12">
              <h2 className="font-display text-4xl font-black mb-4">Start with a <span className="gradient-text">Free Test</span></h2>
              <p className="text-white/60 mb-8">40 minutes. Know exactly where you stand. Get a personalised study plan.</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/diagnostic" className="btn-primary text-lg py-4 px-10">Take Diagnostic Test →</Link>
                <a href="https://wa.me/919876543210" className="btn-ghost text-lg py-4 px-10">💬 WhatsApp Us</a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 py-8 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-brand-500 rounded flex items-center justify-center font-display font-black text-white text-xs">E</div>
            <span className="font-display font-bold">EduPulse</span>
            <span className="text-white/30 text-sm ml-2">© 2025</span>
          </div>
          <div className="flex gap-6 text-white/40 text-sm">
            <Link to="/login" className="hover:text-white transition-colors">Student Login</Link>
            <Link to="/login" className="hover:text-white transition-colors">Admin Login</Link>
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

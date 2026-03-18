import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { startTest, submitTest } from '../../services/api';

const SAMPLE_QUESTIONS = [
  { _id: 'q1', question: 'A ball is thrown vertically upward with velocity 20 m/s. What is the maximum height reached? (g = 10 m/s²)', options: ['10 m', '20 m', '40 m', '80 m'], subject: 'Physics', topic: 'Kinematics', difficulty: 'medium' },
  { _id: 'q2', question: 'What is the molecular formula of glucose?', options: ['C₆H₁₂O₆', 'C₅H₁₀O₅', 'C₁₂H₂₂O₁₁', 'C₆H₁₀O₅'], subject: 'Chemistry', topic: 'Biomolecules', difficulty: 'easy' },
  { _id: 'q3', question: 'If sin θ = 3/5, what is cos θ?', options: ['4/5', '3/4', '5/4', '1/5'], subject: 'Maths', topic: 'Trigonometry', difficulty: 'easy' },
  { _id: 'q4', question: 'Which organelle is called the "powerhouse of the cell"?', options: ['Nucleus', 'Ribosome', 'Mitochondria', 'Golgi Apparatus'], subject: 'Biology', topic: 'Cell Biology', difficulty: 'easy' },
  { _id: 'q5', question: 'A train 200m long passes a pole in 10 seconds. What is the speed?', options: ['20 m/s', '15 m/s', '25 m/s', '10 m/s'], subject: 'Maths', topic: 'Time & Distance', difficulty: 'medium' },
  { _id: 'q6', question: 'pH of pure water at 25°C is:', options: ['0', '7', '14', '6'], subject: 'Chemistry', topic: 'Acids & Bases', difficulty: 'easy' },
  { _id: 'q7', question: 'Which law states that F = ma?', options: ['Newton\'s 1st Law', 'Newton\'s 2nd Law', 'Newton\'s 3rd Law', 'Law of Gravitation'], subject: 'Physics', topic: 'Laws of Motion', difficulty: 'easy' },
  { _id: 'q8', question: 'The derivative of x³ + 2x is:', options: ['3x² + 2', '3x + 2', 'x² + 2', '3x²'], subject: 'Maths', topic: 'Calculus', difficulty: 'medium' },
];

const CORRECT_ANSWERS = [1, 0, 0, 2, 0, 1, 1, 0]; // indices

export default function DiagnosticTest() {
  const [phase, setPhase] = useState('intro'); // intro | test | result
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(20 * 60); // 20 min
  const [form, setForm] = useState({ name: '', phone: '', class: '', targetExam: '' });
  const [result, setResult] = useState(null);

  useEffect(() => {
    if (phase !== 'test') return;
    const timer = setInterval(() => {
      setTimeLeft(t => { if (t <= 1) { clearInterval(timer); submitAll(); return 0; } return t - 1; });
    }, 1000);
    return () => clearInterval(timer);
  }, [phase]);

  const submitAll = () => {
    const subjectWise = {};
    SAMPLE_QUESTIONS.forEach((q, i) => {
      if (!subjectWise[q.subject]) subjectWise[q.subject] = { correct: 0, total: 0 };
      subjectWise[q.subject].total++;
      if (answers[i] === CORRECT_ANSWERS[i]) subjectWise[q.subject].correct++;
    });

    const correct = SAMPLE_QUESTIONS.filter((_, i) => answers[i] === CORRECT_ANSWERS[i]).length;
    const percentage = Math.round((correct / SAMPLE_QUESTIONS.length) * 100);

    const subjectResults = Object.entries(subjectWise).map(([subject, d]) => ({
      subject, correct: d.correct, total: d.total, pct: Math.round((d.correct / d.total) * 100),
      mastery: d.correct / d.total >= 0.7 ? 'strong' : d.correct / d.total >= 0.4 ? 'average' : 'weak'
    }));

    setResult({ correct, total: SAMPLE_QUESTIONS.length, percentage, subjectResults });
    setPhase('result');
  };

  const fmtTime = (s) => `${String(Math.floor(s/60)).padStart(2,'0')}:${String(s%60).padStart(2,'0')}`;
  const q = SAMPLE_QUESTIONS[current];
  const progress = ((current + 1) / SAMPLE_QUESTIONS.length) * 100;

  const masteryColor = (m) => m === 'strong' ? 'badge-green' : m === 'average' ? 'badge-yellow' : 'badge-red';

  return (
    <div className="min-h-screen bg-dark-900 flex items-center justify-center p-4">
      <AnimatePresence mode="wait">
        {/* INTRO */}
        {phase === 'intro' && (
          <motion.div key="intro" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -30 }} className="max-w-md w-full">
            <div className="glass rounded-2xl p-8 text-center">
              <div className="text-6xl mb-6">🧠</div>
              <h1 className="font-display text-3xl font-black mb-2">Free Diagnostic Test</h1>
              <p className="text-white/60 mb-8">8 questions • 20 minutes • Instant result + study plan</p>
              <div className="space-y-4 text-left mb-8">
                <input className="input-dark" placeholder="Your name" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} />
                <input className="input-dark" placeholder="WhatsApp number" type="tel" value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} />
                <select className="input-dark" value={form.class} onChange={e => setForm(f => ({ ...f, class: e.target.value }))}>
                  <option value="">Select class</option>
                  {['9','10','11','12','Dropper'].map(c => <option key={c} value={c}>Class {c}</option>)}
                </select>
                <select className="input-dark" value={form.targetExam} onChange={e => setForm(f => ({ ...f, targetExam: e.target.value }))}>
                  <option value="">Target exam</option>
                  {['JEE_MAIN','JEE_ADVANCED','NEET','BOARDS'].map(e => <option key={e} value={e}>{e}</option>)}
                </select>
              </div>
              <button className="btn-primary w-full py-4 text-base"
                onClick={() => form.name && form.phone && form.class && setPhase('test')}>
                Start Test →
              </button>
            </div>
          </motion.div>
        )}

        {/* TEST */}
        {phase === 'test' && (
          <motion.div key="test" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-2xl w-full">
            {/* Timer bar */}
            <div className="flex items-center justify-between mb-4">
              <span className="font-display font-bold">{current + 1} / {SAMPLE_QUESTIONS.length}</span>
              <div className={`font-mono font-bold text-lg px-4 py-2 rounded-xl ${timeLeft < 300 ? 'bg-red-500/20 text-red-400' : 'glass text-brand-500'}`}>
                ⏱ {fmtTime(timeLeft)}
              </div>
            </div>
            <div className="progress-bar mb-6">
              <div className="progress-fill" style={{ width: `${progress}%` }} />
            </div>

            <div className="glass rounded-2xl p-8">
              <div className="flex gap-3 mb-6">
                <span className="badge badge-orange">{q.subject}</span>
                <span className="badge badge-blue">{q.topic}</span>
                <span className={`badge ${q.difficulty === 'easy' ? 'badge-green' : q.difficulty === 'medium' ? 'badge-yellow' : 'badge-red'}`}>{q.difficulty}</span>
              </div>
              <h2 className="font-body text-xl font-medium mb-8 leading-relaxed">{q.question}</h2>
              <div className="space-y-3">
                {q.options.map((opt, i) => (
                  <button key={i} onClick={() => setAnswers(a => ({ ...a, [current]: i }))}
                    className={`w-full text-left p-4 rounded-xl font-medium transition-all ${
                      answers[current] === i
                        ? 'bg-brand-500 text-white border border-brand-500'
                        : 'glass text-white/70 hover:border-brand-500/50 hover:text-white'
                    }`}>
                    <span className="font-mono text-xs mr-3 opacity-50">{String.fromCharCode(65+i)}.</span>
                    {opt}
                  </button>
                ))}
              </div>
              <div className="flex justify-between mt-8">
                <button className="btn-ghost" onClick={() => setCurrent(c => Math.max(0, c - 1))} disabled={current === 0}>← Prev</button>
                {current < SAMPLE_QUESTIONS.length - 1
                  ? <button className="btn-primary" onClick={() => setCurrent(c => c + 1)}>Next →</button>
                  : <button className="btn-primary" onClick={submitAll}>Submit Test 🎯</button>}
              </div>
            </div>
          </motion.div>
        )}

        {/* RESULT */}
        {phase === 'result' && result && (
          <motion.div key="result" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="max-w-lg w-full">
            <div className="glass rounded-2xl p-8">
              <div className="text-center mb-8">
                <div className="text-6xl mb-4">{result.percentage >= 70 ? '🏆' : result.percentage >= 40 ? '📈' : '🎯'}</div>
                <h2 className="font-display text-3xl font-black mb-2">Your Score</h2>
                <div className={`font-display text-6xl font-black gradient-text`}>{result.percentage}%</div>
                <p className="text-white/50 mt-2">{result.correct}/{result.total} correct</p>
              </div>

              <h3 className="font-display font-bold mb-4">Subject-wise Analysis</h3>
              <div className="space-y-3 mb-8">
                {result.subjectResults.map(s => (
                  <div key={s.subject} className="glass rounded-xl p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium">{s.subject}</span>
                      <span className={`badge ${masteryColor(s.mastery)}`}>{s.mastery}</span>
                    </div>
                    <div className="progress-bar">
                      <div className="progress-fill" style={{ width: `${s.pct}%`, background: s.mastery === 'strong' ? 'linear-gradient(90deg,#10b981,#34d399)' : s.mastery === 'average' ? 'linear-gradient(90deg,#f59e0b,#fbbf24)' : 'linear-gradient(90deg,#ef4444,#f87171)' }} />
                    </div>
                    <div className="text-right text-xs text-white/40 mt-1">{s.pct}%</div>
                  </div>
                ))}
              </div>

              <div className="glass-orange rounded-xl p-4 text-center mb-6">
                <p className="text-sm font-medium">🎯 Based on your test, we recommend a <strong>personalised batch</strong></p>
                <p className="text-xs text-white/50 mt-1">A counselor will call {form.phone} within 2 hours</p>
              </div>

              <a href="/" className="btn-primary w-full text-center block">View All Courses →</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

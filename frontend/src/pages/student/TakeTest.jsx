import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { submitTest } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import toast from 'react-hot-toast';

const SAMPLE_QUESTIONS = [
  { question: 'A ball is thrown vertically upward with velocity 20 m/s. Max height? (g=10)', options: ['10 m', '20 m', '40 m', '80 m'], correctOption: 1, subject: 'Physics', topic: 'Kinematics', difficulty: 'medium', marks: 4, negativeMarks: 1 },
  { question: 'pH of pure water at 25°C is:', options: ['0', '7', '14', '6'], correctOption: 1, subject: 'Chemistry', topic: 'Acids & Bases', difficulty: 'easy', marks: 4, negativeMarks: 1 },
  { question: 'If sin θ = 3/5, what is cos θ?', options: ['4/5', '3/4', '5/4', '1/5'], correctOption: 0, subject: 'Maths', topic: 'Trigonometry', difficulty: 'easy', marks: 4, negativeMarks: 1 },
  { question: 'Newton\'s 2nd Law states F =', options: ['ma', 'mv', 'mv²', 'ma²'], correctOption: 0, subject: 'Physics', topic: 'Laws of Motion', difficulty: 'easy', marks: 4, negativeMarks: 1 },
  { question: 'Derivative of x³ + 2x is:', options: ['3x² + 2', '3x + 2', 'x² + 2', '3x²'], correctOption: 0, subject: 'Maths', topic: 'Calculus', difficulty: 'medium', marks: 4, negativeMarks: 1 },
];

export default function TakeTest() {
  const { testId } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(60 * 60);
  const [phase, setPhase] = useState('test'); // test | review | submitted
  const [result, setResult] = useState(null);
  const [flagged, setFlagged] = useState({});
  const [startTime] = useState(Date.now());

  const q = SAMPLE_QUESTIONS[current];
  const total = SAMPLE_QUESTIONS.length;

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(t => { if (t <= 1) { clearInterval(timer); handleSubmit(); return 0; } return t - 1; });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleSubmit = async () => {
    const timeTaken = Math.round((Date.now() - startTime) / 60000);
    const answerArr = Object.entries(answers).map(([idx, opt]) => ({ questionIndex: Number(idx), selectedOption: opt }));

    // Calculate locally
    let correct = 0, obtained = 0;
    SAMPLE_QUESTIONS.forEach((q, i) => {
      if (answers[i] === q.correctOption) { correct++; obtained += q.marks; }
      else if (answers[i] !== undefined) obtained -= q.negativeMarks;
    });

    const total = SAMPLE_QUESTIONS.reduce((a, q) => a + q.marks, 0);
    const pct = Math.max(0, Math.round((obtained / total) * 100));

    setResult({ correct, total: SAMPLE_QUESTIONS.length, obtainedMarks: Math.max(0, obtained), totalMarks: total, percentage: pct, timeTaken });
    setPhase('submitted');
    toast.success('Test submitted!');
  };

  const fmt = (s) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;

  if (phase === 'submitted' && result) {
    return (
      <div className="max-w-2xl mx-auto">
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="glass rounded-2xl p-8 text-center">
          <div className="text-6xl mb-4">{result.percentage >= 70 ? '🏆' : result.percentage >= 50 ? '📈' : '💪'}</div>
          <h2 className="font-display text-3xl font-black mb-2">Test Complete!</h2>
          <div className={`font-display text-7xl font-black my-6 ${result.percentage >= 70 ? 'text-green-400' : result.percentage >= 50 ? 'text-yellow-400' : 'text-red-400'}`}>{result.percentage}%</div>
          <div className="grid grid-cols-3 gap-4 mb-8">
            <div className="glass rounded-xl p-4">
              <div className="font-display font-black text-2xl text-green-400">{result.correct}</div>
              <div className="text-white/40 text-xs">Correct</div>
            </div>
            <div className="glass rounded-xl p-4">
              <div className="font-display font-black text-2xl gradient-text">{result.obtainedMarks}/{result.totalMarks}</div>
              <div className="text-white/40 text-xs">Marks</div>
            </div>
            <div className="glass rounded-xl p-4">
              <div className="font-display font-black text-2xl text-blue-400">{result.timeTaken} min</div>
              <div className="text-white/40 text-xs">Time Taken</div>
            </div>
          </div>
          <div className="flex gap-4 justify-center">
            <button onClick={() => navigate('/student/results')} className="btn-primary py-3 px-8">View Detailed Results</button>
            <button onClick={() => navigate('/student/tests')} className="btn-ghost py-3 px-8">Back to Tests</button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <div className="font-display font-bold">Question {current + 1}/{total}</div>
          <div className="text-white/40 text-xs">{Object.keys(answers).length} answered</div>
        </div>
        <div className="flex items-center gap-3">
          <div className={`font-mono font-bold text-lg px-4 py-2 rounded-xl ${timeLeft < 600 ? 'bg-red-500/20 text-red-400' : 'glass text-brand-500'}`}>⏱ {fmt(timeLeft)}</div>
          <button onClick={handleSubmit} className="btn-primary text-sm py-2 px-4">Submit Test</button>
        </div>
      </div>

      {/* Progress bar */}
      <div className="progress-bar mb-6">
        <div className="progress-fill" style={{ width: `${((current + 1) / total) * 100}%` }} />
      </div>

      <div className="grid grid-cols-4 gap-3 mb-6">
        {/* Question Nav */}
        <div className="glass rounded-2xl p-4">
          <div className="text-xs text-white/40 mb-3">QUESTIONS</div>
          <div className="grid grid-cols-3 gap-1.5">
            {SAMPLE_QUESTIONS.map((_, i) => (
              <button key={i} onClick={() => setCurrent(i)}
                className={`aspect-square rounded-lg text-xs font-mono font-bold transition-all ${
                  i === current ? 'bg-brand-500 text-white' :
                  answers[i] !== undefined ? 'bg-green-500/20 text-green-400' :
                  flagged[i] ? 'bg-yellow-500/20 text-yellow-400' :
                  'glass text-white/40'
                }`}>{i + 1}</button>
            ))}
          </div>
          <div className="mt-3 space-y-1 text-xs">
            <div className="flex items-center gap-2"><div className="w-3 h-3 bg-green-500/30 rounded" /><span className="text-white/40">Answered</span></div>
            <div className="flex items-center gap-2"><div className="w-3 h-3 bg-yellow-500/30 rounded" /><span className="text-white/40">Flagged</span></div>
          </div>
        </div>

        {/* Question */}
        <div className="col-span-3 glass rounded-2xl p-6">
          <div className="flex gap-2 mb-4">
            <span className="badge badge-orange">{q.subject}</span>
            <span className="badge badge-blue">{q.topic}</span>
            <span className={`badge ${q.difficulty === 'easy' ? 'badge-green' : 'badge-yellow'}`}>{q.difficulty}</span>
            <button onClick={() => setFlagged(f => ({ ...f, [current]: !f[current] }))}
              className={`ml-auto text-sm ${flagged[current] ? 'text-yellow-400' : 'text-white/30'}`}>⚑ Flag</button>
          </div>
          <h2 className="text-lg font-medium mb-6 leading-relaxed">{q.question}</h2>
          <div className="space-y-3 mb-6">
            {q.options.map((opt, i) => (
              <button key={i} onClick={() => setAnswers(a => ({ ...a, [current]: i }))}
                className={`w-full text-left p-4 rounded-xl font-medium transition-all ${
                  answers[current] === i ? 'bg-brand-500 text-white' : 'glass text-white/70 hover:text-white'
                }`}>
                <span className="font-mono text-xs opacity-50 mr-3">{String.fromCharCode(65+i)}.</span>
                {opt}
              </button>
            ))}
          </div>
          <div className="flex justify-between">
            <button className="btn-ghost text-sm py-2 px-4" onClick={() => setCurrent(c => Math.max(0, c - 1))} disabled={current === 0}>← Prev</button>
            <button className="btn-ghost text-sm py-2 px-4 text-red-400 border-red-400/30" onClick={() => setAnswers(a => { const n = {...a}; delete n[current]; return n; })}>Clear</button>
            {current < total - 1
              ? <button className="btn-primary text-sm py-2 px-4" onClick={() => setCurrent(c => c + 1)}>Next →</button>
              : <button className="btn-primary text-sm py-2 px-6" onClick={handleSubmit}>🎯 Submit</button>}
          </div>
        </div>
      </div>
    </div>
  );
}

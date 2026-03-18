import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Line, Radar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, RadialLinearScale, Filler, Tooltip, Legend } from 'chart.js';
import { getStudentDashboard } from '../../services/api';
import { useAuth } from '../../context/AuthContext';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, RadialLinearScale, Filler, Tooltip, Legend);

const MOCK_DASHBOARD = {
  student: { name: 'Aryan Sharma', class: '11', targetExam: 'JEE_MAIN', points: 450, streak: 12, referralCode: 'EPAR7K' },
  attendance: { total: 42, attended: 38, percentage: 90 },
  scoreTrend: [
    { date: '2024-10-01', percentage: 45, title: 'Unit Test 1' },
    { date: '2024-10-15', percentage: 58, title: 'Weekly Test 5' },
    { date: '2024-11-01', percentage: 62, title: 'Mock Test 1' },
    { date: '2024-11-15', percentage: 71, title: 'Unit Test 2' },
    { date: '2024-12-01', percentage: 78, title: 'Mock Test 2' },
    { date: '2024-12-15', percentage: 82, title: 'Weekly Test 8' },
  ],
  subjectPerformance: [
    { subject: 'Physics', avgPercentage: 78 },
    { subject: 'Chemistry', avgPercentage: 65 },
    { subject: 'Maths', avgPercentage: 88 },
  ],
  weakSubjects: ['Chemistry'],
  strongSubjects: ['Maths', 'Physics'],
  testResults: [
    { test: { title: 'Weekly Test #8', type: 'weekly' }, percentage: 82, obtainedMarks: 66, totalMarks: 80, completedAt: new Date() },
    { test: { title: 'Mock Test #2', type: 'mock' }, percentage: 78, obtainedMarks: 234, totalMarks: 300, completedAt: new Date(Date.now() - 86400000 * 3) },
  ]
};

export default function StudentDashboard() {
  const { user } = useAuth();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user?.id) {
      getStudentDashboard(user.id)
        .then(r => { setData(r.data.dashboard); setLoading(false); })
        .catch(() => { setData(MOCK_DASHBOARD); setLoading(false); });
    } else {
      setData(MOCK_DASHBOARD); setLoading(false);
    }
  }, [user]);

  if (loading) return <div className="flex items-center justify-center h-64"><div className="w-8 h-8 border-2 border-brand-500 border-t-transparent rounded-full animate-spin" /></div>;

  const d = data || MOCK_DASHBOARD;

  const lineData = {
    labels: d.scoreTrend.map(t => t.title),
    datasets: [{
      data: d.scoreTrend.map(t => t.percentage),
      borderColor: '#f97316', backgroundColor: 'rgba(249,115,22,0.08)',
      tension: 0.4, fill: true, pointBackgroundColor: '#f97316', pointRadius: 5
    }]
  };

  const radarData = {
    labels: d.subjectPerformance.map(s => s.subject),
    datasets: [{
      data: d.subjectPerformance.map(s => s.avgPercentage),
      backgroundColor: 'rgba(249,115,22,0.15)', borderColor: '#f97316',
      pointBackgroundColor: '#f97316', pointRadius: 5
    }]
  };

  const lineOptions = {
    plugins: { legend: { display: false } },
    scales: {
      x: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: 'rgba(255,255,255,0.4)', font: { size: 11 } } },
      y: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: 'rgba(255,255,255,0.4)' }, min: 0, max: 100 }
    }
  };

  return (
    <div>
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="font-display text-3xl font-black">Hey, {d.student.name.split(' ')[0]} 👋</h1>
            <p className="text-white/40 mt-1">Class {d.student.class} • {d.student.targetExam} • Keep pushing!</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="glass-orange rounded-xl px-4 py-2 text-center">
              <div className="font-display font-black text-brand-500 text-xl">🔥 {d.student.streak}</div>
              <div className="text-xs text-white/40">Day streak</div>
            </div>
            <div className="glass-orange rounded-xl px-4 py-2 text-center">
              <div className="font-display font-black text-yellow-400 text-xl">⭐ {d.student.points}</div>
              <div className="text-xs text-white/40">Points</div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {[
          { icon: '✅', label: 'Attendance', value: `${d.attendance.percentage}%`, sub: `${d.attendance.attended}/${d.attendance.total} classes`, color: d.attendance.percentage >= 75 ? 'text-green-400' : 'text-red-400' },
          { icon: '📝', label: 'Tests Taken', value: d.testResults.length, sub: 'this month', color: 'text-blue-400' },
          { icon: '📈', label: 'Avg Score', value: `${d.scoreTrend.length ? Math.round(d.scoreTrend.reduce((a, b) => a + b.percentage, 0) / d.scoreTrend.length) : 0}%`, sub: 'across all tests', color: 'text-brand-500' },
          { icon: '💪', label: 'Strong At', value: d.strongSubjects.length, sub: d.strongSubjects.join(', ') || 'Keep practicing', color: 'text-yellow-400' },
        ].map((s, i) => (
          <motion.div key={s.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
            className="glass rounded-2xl p-5 stat-card">
            <div className="text-2xl mb-3">{s.icon}</div>
            <div className={`font-display text-2xl font-black ${s.color}`}>{s.value}</div>
            <div className="text-white/40 text-xs mt-1">{s.label}</div>
            <div className="text-white/30 text-xs">{s.sub}</div>
          </motion.div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid md:grid-cols-3 gap-6 mb-6">
        {/* Score Trend */}
        <div className="md:col-span-2 glass rounded-2xl p-6">
          <h3 className="font-display font-bold text-lg mb-1">Your Score Trend</h3>
          <p className="text-white/40 text-sm mb-4">Keep going — you're improving!</p>
          <Line data={lineData} options={{ ...lineOptions, maintainAspectRatio: true, aspectRatio: 2 }} />
        </div>

        {/* Radar */}
        <div className="glass rounded-2xl p-6">
          <h3 className="font-display font-bold text-lg mb-1">Subject Mastery</h3>
          <p className="text-white/40 text-sm mb-4">How you're performing</p>
          <Radar data={radarData} options={{
            plugins: { legend: { display: false } },
            scales: { r: { grid: { color: 'rgba(255,255,255,0.08)' }, ticks: { display: false }, pointLabels: { color: 'rgba(255,255,255,0.6)', font: { size: 11 } }, min: 0, max: 100 } }
          }} />
        </div>
      </div>

      {/* Bottom Row */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Recent Results */}
        <div className="glass rounded-2xl p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-display font-bold text-lg">Recent Tests</h3>
            <Link to="/student/results" className="text-brand-500 text-sm hover:text-brand-400">View all →</Link>
          </div>
          <div className="space-y-3">
            {d.testResults.map((r, i) => (
              <div key={i} className="glass rounded-xl p-4 flex items-center justify-between">
                <div>
                  <div className="font-medium text-sm">{r.test?.title}</div>
                  <div className="text-white/40 text-xs capitalize">{r.test?.type}</div>
                </div>
                <div className="text-right">
                  <div className={`font-display font-black text-lg ${r.percentage >= 70 ? 'text-green-400' : r.percentage >= 50 ? 'text-yellow-400' : 'text-red-400'}`}>{r.percentage}%</div>
                  <div className="text-white/40 text-xs">{r.obtainedMarks}/{r.totalMarks}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Weak topics + CTA */}
        <div className="glass rounded-2xl p-6">
          <h3 className="font-display font-bold text-lg mb-4">Focus Areas</h3>
          {d.weakSubjects.length > 0 ? (
            <>
              <p className="text-white/40 text-sm mb-3">These need more attention:</p>
              <div className="flex flex-wrap gap-2 mb-6">
                {d.weakSubjects.map(s => <span key={s} className="badge badge-red">{s}</span>)}
              </div>
            </>
          ) : <p className="text-white/40 text-sm mb-6">Great! No major weak subjects. Keep maintaining.</p>}

          <div className="glass-orange rounded-xl p-4 mb-4">
            <div className="flex items-center gap-3 mb-2">
              <span className="text-2xl">🎁</span>
              <div>
                <div className="font-bold text-sm">Refer a Friend, Earn ₹2000!</div>
                <div className="text-xs text-white/50">Your code: <span className="font-mono text-brand-400">{d.student.referralCode}</span></div>
              </div>
            </div>
            <Link to="/student/referral" className="btn-primary w-full text-center block text-sm py-2">Share Referral →</Link>
          </div>

          <Link to="/student/tests" className="btn-ghost w-full text-center block text-sm py-3">📝 Take a Practice Test</Link>
        </div>
      </div>
    </div>
  );
}

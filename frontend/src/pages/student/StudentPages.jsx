import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const MOCK_TESTS = [
  { _id: 'T1', title: 'Weekly Physics Test #9', type: 'weekly', subjects: ['Physics'], totalMarks: 80, duration: 60, scheduledAt: new Date(Date.now() + 86400000), isPublished: true },
  { _id: 'T2', title: 'JEE Mock #3 - Full Syllabus', type: 'mock', subjects: ['Physics','Chemistry','Maths'], totalMarks: 300, duration: 180, scheduledAt: new Date(Date.now() + 172800000), isPublished: true },
  { _id: 'T3', title: 'Organic Chemistry Practice', type: 'unit', subjects: ['Chemistry'], totalMarks: 60, duration: 45, scheduledAt: new Date(), isPublished: true },
];

const TYPE_BADGE = { weekly: 'badge-blue', mock: 'badge-orange', unit: 'badge-yellow', diagnostic: 'badge-green' };

export function StudentTests() {
  return (
    <div>
      <h1 className="font-display text-3xl font-black mb-2">Tests</h1>
      <p className="text-white/40 text-sm mb-6">Upcoming and available tests</p>
      <div className="space-y-4">
        {MOCK_TESTS.map((t, i) => (
          <motion.div key={t._id} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
            className="glass rounded-2xl p-6 stat-card">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="font-display font-bold text-lg mb-1">{t.title}</h3>
                <div className="flex flex-wrap gap-2 mb-3">
                  <span className={`badge ${TYPE_BADGE[t.type]}`}>{t.type}</span>
                  {t.subjects.map(s => <span key={s} className="badge badge-blue text-xs">{s}</span>)}
                </div>
                <div className="flex gap-4 text-sm text-white/50">
                  <span>📊 {t.totalMarks} marks</span>
                  <span>⏱ {t.duration} min</span>
                  <span>📅 {new Date(t.scheduledAt).toLocaleDateString()}</span>
                </div>
              </div>
              <Link to={`/student/tests/${t._id}`} className="btn-primary text-sm py-2 px-5 flex-shrink-0">Start Test →</Link>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export function StudentResults() {
  const results = [
    { title: 'Weekly Test #8', type: 'weekly', percentage: 82, obtainedMarks: 66, totalMarks: 80, date: new Date(), subjectWise: [{subject:'Physics', percentage:85},{subject:'Maths', percentage:79}] },
    { title: 'Mock Test #2', type: 'mock', percentage: 78, obtainedMarks: 234, totalMarks: 300, date: new Date(Date.now()-86400000*3), subjectWise: [{subject:'Physics', percentage:80},{subject:'Chemistry', percentage:65},{subject:'Maths', percentage:89}] },
    { title: 'Unit Test - Optics', type: 'unit', percentage: 55, obtainedMarks: 44, totalMarks: 80, date: new Date(Date.now()-86400000*7), subjectWise: [{subject:'Physics', percentage:55}] },
  ];

  return (
    <div>
      <h1 className="font-display text-3xl font-black mb-2">Results</h1>
      <p className="text-white/40 text-sm mb-6">Your test performance history</p>
      <div className="space-y-4">
        {results.map((r, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
            className="glass rounded-2xl p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="font-display font-bold">{r.title}</h3>
                <span className={`badge ${TYPE_BADGE[r.type]}`}>{r.type}</span>
              </div>
              <div className="text-right">
                <div className={`font-display font-black text-3xl ${r.percentage >= 70 ? 'text-green-400' : r.percentage >= 50 ? 'text-yellow-400' : 'text-red-400'}`}>{r.percentage}%</div>
                <div className="text-white/40 text-sm">{r.obtainedMarks}/{r.totalMarks}</div>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {r.subjectWise.map(s => (
                <div key={s.subject} className="glass rounded-xl p-3">
                  <div className="text-xs text-white/40 mb-1">{s.subject}</div>
                  <div className="progress-bar mb-1"><div className="progress-fill" style={{ width: `${s.percentage}%` }} /></div>
                  <div className="text-xs font-mono text-brand-500">{s.percentage}%</div>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export function StudentAttendance() {
  const total = 42, attended = 38;
  const pct = Math.round((attended / total) * 100);
  const CALENDAR = Array.from({ length: 30 }, (_, i) => ({ day: i + 1, status: Math.random() > 0.1 ? (Math.random() > 0.05 ? 'present' : 'late') : 'absent' }));

  return (
    <div>
      <h1 className="font-display text-3xl font-black mb-2">Attendance</h1>
      <p className="text-white/40 text-sm mb-6">Track your class presence</p>
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="glass rounded-2xl p-5 text-center">
          <div className={`font-display text-4xl font-black ${pct >= 75 ? 'text-green-400' : 'text-red-400'}`}>{pct}%</div>
          <div className="text-white/40 text-sm">Attendance Rate</div>
          {pct < 75 && <div className="text-red-400 text-xs mt-1">⚠ Below 75%</div>}
        </div>
        <div className="glass rounded-2xl p-5 text-center">
          <div className="font-display text-4xl font-black text-green-400">{attended}</div>
          <div className="text-white/40 text-sm">Classes Attended</div>
        </div>
        <div className="glass rounded-2xl p-5 text-center">
          <div className="font-display text-4xl font-black text-red-400">{total - attended}</div>
          <div className="text-white/40 text-sm">Classes Missed</div>
        </div>
      </div>
      <div className="glass rounded-2xl p-6">
        <h3 className="font-display font-bold mb-4">This Month</h3>
        <div className="grid grid-cols-7 gap-2">
          {['M','T','W','T','F','S','S'].map((d, i) => <div key={i} className="text-center text-xs text-white/30">{d}</div>)}
          {CALENDAR.map(c => (
            <div key={c.day} className={`aspect-square rounded-lg flex items-center justify-center text-xs font-medium ${c.status === 'present' ? 'bg-green-500/20 text-green-400' : c.status === 'late' ? 'bg-yellow-500/20 text-yellow-400' : 'bg-red-500/20 text-red-400'}`}>
              {c.day}
            </div>
          ))}
        </div>
        <div className="flex gap-4 mt-4 text-xs text-white/40">
          <span><span className="inline-block w-3 h-3 rounded bg-green-500/30 mr-1" />Present</span>
          <span><span className="inline-block w-3 h-3 rounded bg-yellow-500/30 mr-1" />Late</span>
          <span><span className="inline-block w-3 h-3 rounded bg-red-500/30 mr-1" />Absent</span>
        </div>
      </div>
    </div>
  );
}

export function StudentReferral() {
  const code = 'EPAR7K';
  const link = `https://edupulse.in/register?ref=${code}`;
  const [copied, setCopied] = useState(false);
  const copy = () => { navigator.clipboard.writeText(link); setCopied(true); setTimeout(() => setCopied(false), 2000); };

  return (
    <div>
      <h1 className="font-display text-3xl font-black mb-2">Referral Program</h1>
      <p className="text-white/40 text-sm mb-6">Earn rewards by referring friends</p>

      <div className="glass-orange rounded-2xl p-8 text-center mb-6">
        <div className="text-5xl mb-4">🎁</div>
        <h2 className="font-display text-2xl font-black mb-2">Refer & Earn ₹2,000</h2>
        <p className="text-white/60 mb-6">For every friend who joins, you get ₹2,000 fee discount</p>
        <div className="glass rounded-2xl p-4 mb-4">
          <div className="text-xs text-white/40 mb-2">YOUR REFERRAL CODE</div>
          <div className="font-mono text-3xl font-black gradient-text tracking-widest">{code}</div>
        </div>
        <div className="glass rounded-xl p-3 mb-4 text-left">
          <div className="text-xs text-white/40 mb-1">REFERRAL LINK</div>
          <div className="font-mono text-xs text-white/60 truncate">{link}</div>
        </div>
        <button onClick={copy} className="btn-primary py-3 px-8">
          {copied ? '✓ Copied!' : '📋 Copy Link'}
        </button>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-6">
        {[['0','Friends Referred'],['₹0','Total Earned'],['₹2000','Per Referral']].map(([v, l]) => (
          <div key={l} className="glass rounded-2xl p-4 text-center">
            <div className="font-display font-black text-2xl gradient-text">{v}</div>
            <div className="text-white/40 text-xs">{l}</div>
          </div>
        ))}
      </div>

      <div className="glass rounded-2xl p-6">
        <h3 className="font-display font-bold mb-4">How it works</h3>
        {[
          ['1', 'Share your code with a friend who wants to join EduPulse'],
          ['2', 'They register using your referral code'],
          ['3', 'Once they pay fees, you get ₹2,000 discount on your next fee'],
        ].map(([step, text]) => (
          <div key={step} className="flex gap-4 mb-4">
            <div className="w-8 h-8 bg-brand-500 rounded-full flex items-center justify-center font-display font-bold text-white flex-shrink-0">{step}</div>
            <p className="text-white/70 text-sm">{text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

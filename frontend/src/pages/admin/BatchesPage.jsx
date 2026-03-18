// BatchesPage.jsx
import { useState } from 'react';
import { motion } from 'framer-motion';

const MOCK_BATCHES = [
  { _id: '1', name: 'JEE 2026 Morning', course: { name: 'JEE Main + Advanced' }, teacher: { name: 'Dr. R. Sharma' }, timing: '8:00–10:00 AM', days: ['Mon','Wed','Fri'], enrolled: 28, capacity: 30, isActive: true },
  { _id: '2', name: 'NEET 2026 Batch A', course: { name: 'NEET Preparation' }, teacher: { name: 'Dr. S. Patel' }, timing: '10:30–12:30 PM', days: ['Mon','Tue','Thu','Sat'], enrolled: 22, capacity: 30, isActive: true },
  { _id: '3', name: 'Class 10 Foundation', course: { name: 'Board Excellence' }, teacher: { name: 'Mr. A. Verma' }, timing: '4:00–6:00 PM', days: ['Mon','Tue','Wed','Thu','Fri'], enrolled: 18, capacity: 25, isActive: true },
  { _id: '4', name: 'JEE Dropper 2026', course: { name: 'JEE Main + Advanced' }, teacher: { name: 'Dr. R. Sharma' }, timing: '6:00–8:00 PM', days: ['Mon','Tue','Wed','Thu','Fri','Sat'], enrolled: 15, capacity: 20, isActive: true },
];

export function BatchesPage() {
  const [batches] = useState(MOCK_BATCHES);
  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div><h1 className="font-display text-3xl font-black">Batches</h1><p className="text-white/40 text-sm mt-1">{batches.length} active batches</p></div>
        <button className="btn-primary text-sm py-2 px-4">+ Create Batch</button>
      </div>
      <div className="grid md:grid-cols-2 gap-6">
        {batches.map((b, i) => {
          const pct = Math.round((b.enrolled / b.capacity) * 100);
          return (
            <motion.div key={b._id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
              className="glass rounded-2xl p-6 stat-card">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="font-display font-bold text-lg">{b.name}</h3>
                  <p className="text-white/40 text-sm">{b.course?.name}</p>
                </div>
                <span className={`badge ${b.isActive ? 'badge-green' : 'badge-red'}`}>{b.isActive ? 'Active' : 'Inactive'}</span>
              </div>
              <div className="grid grid-cols-2 gap-3 mb-4 text-sm">
                <div className="glass rounded-xl p-3">
                  <div className="text-white/40 text-xs mb-1">Teacher</div>
                  <div className="font-medium">{b.teacher?.name}</div>
                </div>
                <div className="glass rounded-xl p-3">
                  <div className="text-white/40 text-xs mb-1">Timing</div>
                  <div className="font-medium">{b.timing}</div>
                </div>
              </div>
              <div className="flex flex-wrap gap-1 mb-4">
                {b.days.map(d => <span key={d} className="badge badge-blue text-xs">{d}</span>)}
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-white/50">Capacity</span>
                  <span className={`font-mono ${pct > 90 ? 'text-red-400' : pct > 70 ? 'text-yellow-400' : 'text-green-400'}`}>{b.enrolled}/{b.capacity}</span>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: `${pct}%`, background: pct > 90 ? 'linear-gradient(90deg,#ef4444,#f87171)' : pct > 70 ? 'linear-gradient(90deg,#f59e0b,#fbbf24)' : undefined }} />
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

export default BatchesPage;

import { useState } from 'react';
import { motion } from 'framer-motion';

const MOCK_STUDENTS = [
  { _id: '1', name: 'Aryan Sharma', email: 'aryan@test.com', phone: '9876543210', class: '11', targetExam: 'JEE_MAIN', status: 'active', batch: { name: 'JEE 2026 Morning' }, points: 450, streak: 12 },
  { _id: '2', name: 'Priya Patel', email: 'priya@test.com', phone: '9876543211', class: '12', targetExam: 'NEET', status: 'active', batch: { name: 'NEET 2026 Batch A' }, points: 820, streak: 25 },
  { _id: '3', name: 'Rohit Verma', email: 'rohit@test.com', phone: '9876543212', class: 'Dropper', targetExam: 'JEE_ADVANCED', status: 'active', batch: { name: 'JEE Dropper 2026' }, points: 310, streak: 7 },
  { _id: '4', name: 'Sneha Gupta', email: 'sneha@test.com', phone: '9876543213', class: '10', targetExam: 'BOARDS', status: 'active', batch: { name: 'Class 10 Foundation' }, points: 190, streak: 3 },
  { _id: '5', name: 'Karan Singh', email: 'karan@test.com', phone: '9876543214', class: '11', targetExam: 'JEE_MAIN', status: 'inactive', batch: null, points: 55, streak: 0 },
];

export default function StudentsPage() {
  const [students] = useState(MOCK_STUDENTS);
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState(null);

  const filtered = students.filter(s =>
    !search || s.name.toLowerCase().includes(search.toLowerCase()) || s.phone.includes(search)
  );

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-display text-3xl font-black">Students</h1>
          <p className="text-white/40 text-sm mt-1">{students.length} enrolled students</p>
        </div>
        <div className="flex gap-3">
          <input className="input-dark w-52 text-sm py-2" placeholder="Search students..."
            value={search} onChange={e => setSearch(e.target.value)} />
          <button className="btn-primary text-sm py-2 px-4">+ Add Student</button>
        </div>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        {[
          ['🎓', 'Total Active', students.filter(s => s.status === 'active').length, 'bg-brand-500/15'],
          ['🔥', 'High Streak', students.filter(s => s.streak > 10).length, 'bg-red-500/15'],
          ['⭐', 'Top Performers', students.filter(s => s.points > 500).length, 'bg-yellow-500/15'],
          ['😴', 'Inactive', students.filter(s => s.status === 'inactive').length, 'bg-gray-500/15'],
        ].map(([icon, label, val, color]) => (
          <div key={label} className={`glass rounded-2xl p-4 stat-card ${color}`}>
            <div className="text-2xl mb-2">{icon}</div>
            <div className="font-display text-2xl font-black">{val}</div>
            <div className="text-white/40 text-xs">{label}</div>
          </div>
        ))}
      </div>

      <div className={`grid ${selected ? 'lg:grid-cols-3' : ''} gap-6`}>
        <div className={selected ? 'lg:col-span-2' : ''}>
          <div className="glass rounded-2xl overflow-hidden">
            <table className="data-table">
              <thead>
                <tr><th>Student</th><th>Class & Exam</th><th>Batch</th><th>Points</th><th>Streak</th><th>Status</th></tr>
              </thead>
              <tbody>
                {filtered.map(s => (
                  <tr key={s._id} className="cursor-pointer" onClick={() => setSelected(s)}>
                    <td>
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-brand-500/20 rounded-lg flex items-center justify-center text-brand-400 font-bold text-sm flex-shrink-0">
                          {s.name[0]}
                        </div>
                        <div>
                          <div className="font-medium text-sm">{s.name}</div>
                          <div className="text-white/40 text-xs">{s.phone}</div>
                        </div>
                      </div>
                    </td>
                    <td><span className="text-sm">Class {s.class} • {s.targetExam}</span></td>
                    <td><span className="text-white/60 text-sm">{s.batch?.name || '—'}</span></td>
                    <td><span className="font-mono text-brand-500 font-medium">{s.points}</span></td>
                    <td>
                      <span className={`badge ${s.streak > 10 ? 'badge-orange' : s.streak > 0 ? 'badge-yellow' : 'badge-red'}`}>
                        🔥 {s.streak}d
                      </span>
                    </td>
                    <td><span className={`badge ${s.status === 'active' ? 'badge-green' : 'badge-red'}`}>{s.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {selected && (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="glass rounded-2xl p-6">
            <div className="flex justify-between mb-6">
              <h3 className="font-display font-bold text-xl">{selected.name}</h3>
              <button onClick={() => setSelected(null)} className="text-white/40 hover:text-white text-xl">×</button>
            </div>
            <div className="space-y-3 mb-6">
              {[
                ['Email', selected.email],
                ['Phone', selected.phone],
                ['Class', `Class ${selected.class}`],
                ['Target', selected.targetExam],
                ['Batch', selected.batch?.name || 'Not assigned'],
                ['Status', selected.status],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between py-2 border-b border-white/5">
                  <span className="text-white/40 text-sm">{k}</span>
                  <span className="text-sm font-medium">{v}</span>
                </div>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-3 mb-6">
              <div className="glass-orange rounded-xl p-3 text-center">
                <div className="font-display font-black text-2xl gradient-text">{selected.points}</div>
                <div className="text-xs text-white/40">Total Points</div>
              </div>
              <div className="glass-orange rounded-xl p-3 text-center">
                <div className="font-display font-black text-2xl text-orange-400">🔥 {selected.streak}</div>
                <div className="text-xs text-white/40">Day Streak</div>
              </div>
            </div>
            <div className="flex gap-3">
              <a href={`https://wa.me/91${selected.phone}`} target="_blank" rel="noreferrer" className="btn-primary flex-1 text-center text-sm py-3">💬 WhatsApp</a>
              <a href={`tel:${selected.phone}`} className="btn-ghost flex-1 text-center text-sm py-3">📞 Call</a>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}

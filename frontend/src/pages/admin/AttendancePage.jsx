import { useState } from 'react';
import { motion } from 'framer-motion';

const STUDENTS = ['Aryan Sharma','Priya Patel','Rohit Verma','Sneha Gupta','Karan Singh','Anjali Mishra','Dev Shah','Riya Joshi'];

export default function AttendancePage() {
  const [records, setRecords] = useState(STUDENTS.map((n, i) => ({ id: i, name: n, status: 'present' })));
  const [date] = useState(new Date().toISOString().split('T')[0]);

  const toggle = (id) => setRecords(rs => rs.map(r => r.id === id ? { ...r, status: r.status === 'present' ? 'absent' : r.status === 'absent' ? 'late' : 'present' } : r));
  const present = records.filter(r => r.status === 'present').length;
  const absent = records.filter(r => r.status === 'absent').length;
  const late = records.filter(r => r.status === 'late').length;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div><h1 className="font-display text-3xl font-black">Attendance</h1><p className="text-white/40 text-sm mt-1">{date}</p></div>
        <button className="btn-primary text-sm py-2 px-4">💾 Save Attendance</button>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="glass rounded-2xl p-4 text-center">
          <div className="font-display text-3xl font-black text-green-400">{present}</div>
          <div className="text-white/40 text-sm">Present</div>
        </div>
        <div className="glass rounded-2xl p-4 text-center">
          <div className="font-display text-3xl font-black text-red-400">{absent}</div>
          <div className="text-white/40 text-sm">Absent</div>
        </div>
        <div className="glass rounded-2xl p-4 text-center">
          <div className="font-display text-3xl font-black text-yellow-400">{late}</div>
          <div className="text-white/40 text-sm">Late</div>
        </div>
      </div>

      <div className="glass rounded-2xl p-6">
        <div className="grid gap-3">
          {records.map(r => (
            <div key={r.id} className="flex items-center justify-between py-3 border-b border-white/5">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-brand-500/20 rounded-lg flex items-center justify-center text-brand-400 font-bold text-sm">{r.name[0]}</div>
                <span className="font-medium text-sm">{r.name}</span>
              </div>
              <button onClick={() => toggle(r.id)}
                className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${
                  r.status === 'present' ? 'bg-green-500/20 text-green-400 hover:bg-green-500/30' :
                  r.status === 'absent' ? 'bg-red-500/20 text-red-400 hover:bg-red-500/30' :
                  'bg-yellow-500/20 text-yellow-400 hover:bg-yellow-500/30'
                }`}>
                {r.status === 'present' ? '✓ Present' : r.status === 'absent' ? '✗ Absent' : '⚠ Late'}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

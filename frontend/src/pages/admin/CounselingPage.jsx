import { useState } from 'react';
import { motion } from 'framer-motion';

const MOCK_SESSIONS = [
  { _id: '1', lead: { name: 'Rahul Sharma', phone: '9876543210', class: '11', targetExam: 'JEE_MAIN' }, scheduledAt: new Date(), mode: 'in_person', status: 'scheduled', counselor: { name: 'Ms. Priya' } },
  { _id: '2', lead: { name: 'Anita Verma', phone: '9876543211', class: '12', targetExam: 'NEET' }, scheduledAt: new Date(Date.now() - 3600000), mode: 'phone', status: 'completed', counselor: { name: 'Mr. Raj' } },
  { _id: '3', lead: { name: 'Suresh Kumar', phone: '9876543212', class: 'Dropper', targetExam: 'JEE_ADVANCED' }, scheduledAt: new Date(Date.now() + 7200000), mode: 'video', status: 'scheduled', counselor: { name: 'Ms. Priya' } },
];

const STATUS_BADGE = { scheduled: 'badge-blue', completed: 'badge-green', cancelled: 'badge-red', no_show: 'badge-yellow' };
const MODE_ICON = { in_person: '🏫', phone: '📞', video: '💻' };

export default function CounselingPage() {
  const [sessions] = useState(MOCK_SESSIONS);
  const [showBook, setShowBook] = useState(false);

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div><h1 className="font-display text-3xl font-black">Counseling</h1><p className="text-white/40 text-sm mt-1">{sessions.length} sessions today</p></div>
        <button className="btn-primary text-sm py-2 px-4" onClick={() => setShowBook(true)}>+ Book Session</button>
      </div>

      {/* Today's schedule */}
      <div className="space-y-4">
        {sessions.map((s, i) => (
          <motion.div key={s._id} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
            className="glass rounded-2xl p-6 stat-card">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-4">
                <div className="text-3xl">{MODE_ICON[s.mode]}</div>
                <div>
                  <h3 className="font-display font-bold">{s.lead?.name}</h3>
                  <p className="text-white/40 text-sm">📱 {s.lead?.phone} • Class {s.lead?.class} • {s.lead?.targetExam}</p>
                  <p className="text-white/40 text-xs mt-1">👤 {s.counselor?.name} • {s.mode}</p>
                </div>
              </div>
              <div className="text-right">
                <span className={`badge ${STATUS_BADGE[s.status]}`}>{s.status}</span>
                <div className="text-white/40 text-xs mt-2">{new Date(s.scheduledAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</div>
              </div>
            </div>
            {s.status === 'scheduled' && (
              <div className="flex gap-3 mt-4 pt-4 border-t border-white/5">
                <a href={`https://wa.me/91${s.lead?.phone}`} target="_blank" rel="noreferrer" className="btn-primary text-sm py-2 px-4">💬 WhatsApp Reminder</a>
                <button className="btn-ghost text-sm py-2 px-4">✓ Mark Complete</button>
                <button className="text-red-400 hover:text-red-300 text-sm px-4">Cancel</button>
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
}

import { useState } from 'react';
import { motion } from 'framer-motion';

const MOCK_TEACHERS = [
  { _id: '1', name: 'Dr. Rajesh Sharma', subjects: ['Physics','Maths'], qualification: 'PhD IIT Delhi', experience: 12, bio: 'Former IIT Delhi faculty with 200+ JEE top rankers.', teachingClips: [{title:'Newton\'s Laws',subject:'Physics'},{title:'Integration Tricks',subject:'Maths'}] },
  { _id: '2', name: 'Dr. Sunita Patel', subjects: ['Chemistry','Biology'], qualification: 'MD AIIMS', experience: 9, bio: 'AIIMS graduate. NEET expert with 94% success rate.', teachingClips: [{title:'Organic Reactions',subject:'Chemistry'}] },
  { _id: '3', name: 'Mr. Amit Verma', subjects: ['Maths'], qualification: 'M.Sc IIT Bombay', experience: 7, bio: '100+ students in JEE top 1000 under his mentorship.', teachingClips: [] },
];

export default function TeachersPage() {
  const [teachers] = useState(MOCK_TEACHERS);
  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div><h1 className="font-display text-3xl font-black">Teachers</h1><p className="text-white/40 text-sm mt-1">{teachers.length} faculty members</p></div>
        <button className="btn-primary text-sm py-2 px-4">+ Add Teacher</button>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {teachers.map((t, i) => (
          <motion.div key={t._id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
            className="glass rounded-2xl p-6 stat-card">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-14 h-14 bg-gradient-to-br from-brand-500 to-orange-700 rounded-2xl flex items-center justify-center font-display font-black text-2xl text-white">
                {t.name[0]}
              </div>
              <div>
                <h3 className="font-display font-bold">{t.name}</h3>
                <p className="text-white/40 text-xs">{t.qualification}</p>
                <p className="text-brand-500 text-xs font-medium">{t.experience} years exp.</p>
              </div>
            </div>
            <p className="text-white/60 text-sm mb-4 leading-relaxed">{t.bio}</p>
            <div className="flex flex-wrap gap-2 mb-4">
              {t.subjects.map(s => <span key={s} className="badge badge-orange">{s}</span>)}
            </div>
            {t.teachingClips.length > 0 && (
              <div>
                <div className="text-xs text-white/40 mb-2">TEACHING CLIPS ({t.teachingClips.length})</div>
                <div className="space-y-2">
                  {t.teachingClips.map((c, ci) => (
                    <div key={ci} className="glass rounded-xl p-2 flex items-center gap-2 text-sm">
                      <span className="text-brand-500">▶</span>
                      <span className="text-white/70">{c.title}</span>
                      <span className="badge badge-blue ml-auto text-xs">{c.subject}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
}

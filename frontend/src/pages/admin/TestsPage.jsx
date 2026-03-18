import { useState } from 'react';
import { motion } from 'framer-motion';

const MOCK_TESTS = [
  { _id: '1', title: 'Weekly Physics Test #8', type: 'weekly', subjects: ['Physics'], totalMarks: 80, duration: 60, scheduledAt: new Date(), isPublished: true },
  { _id: '2', title: 'JEE Mock Test - Full Syllabus', type: 'mock', subjects: ['Physics','Chemistry','Maths'], totalMarks: 300, duration: 180, scheduledAt: new Date(), isPublished: true },
  { _id: '3', title: 'NEET Unit Test - Organic Chemistry', type: 'unit', subjects: ['Chemistry'], totalMarks: 120, duration: 90, scheduledAt: new Date(), isPublished: false },
  { _id: '4', title: 'Pre-Admission Diagnostic', type: 'diagnostic', subjects: ['Physics','Chemistry','Maths','Biology'], totalMarks: 80, duration: 40, isDiagnostic: true, isPublished: true },
];

const TYPE_BADGE = { weekly: 'badge-blue', mock: 'badge-orange', unit: 'badge-yellow', diagnostic: 'badge-green', final: 'badge-red' };

export default function TestsPage() {
  const [tests] = useState(MOCK_TESTS);
  const [showCreate, setShowCreate] = useState(false);

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div><h1 className="font-display text-3xl font-black">Tests</h1><p className="text-white/40 text-sm mt-1">{tests.length} tests created</p></div>
        <button className="btn-primary text-sm py-2 px-4" onClick={() => setShowCreate(true)}>+ Create Test</button>
      </div>

      {/* Filters */}
      <div className="flex gap-2 mb-6">
        {['all','weekly','mock','unit','diagnostic'].map(t => (
          <button key={t} className="glass px-3 py-1.5 rounded-full text-xs font-medium text-white/50 hover:text-white capitalize">{t}</button>
        ))}
      </div>

      <div className="glass rounded-2xl overflow-hidden">
        <table className="data-table">
          <thead>
            <tr><th>Test Title</th><th>Type</th><th>Subjects</th><th>Marks</th><th>Duration</th><th>Scheduled</th><th>Status</th><th>Action</th></tr>
          </thead>
          <tbody>
            {tests.map(t => (
              <tr key={t._id}>
                <td>
                  <div className="font-medium text-sm">{t.title}</div>
                  {t.isDiagnostic && <span className="text-xs text-brand-500">Pre-admission test</span>}
                </td>
                <td><span className={`badge ${TYPE_BADGE[t.type]}`}>{t.type}</span></td>
                <td>
                  <div className="flex flex-wrap gap-1">
                    {t.subjects.map(s => <span key={s} className="badge badge-blue text-xs">{s}</span>)}
                  </div>
                </td>
                <td><span className="font-mono">{t.totalMarks}</span></td>
                <td>{t.duration} min</td>
                <td><span className="text-white/50 text-xs">{new Date(t.scheduledAt).toLocaleDateString()}</span></td>
                <td><span className={`badge ${t.isPublished ? 'badge-green' : 'badge-yellow'}`}>{t.isPublished ? 'Published' : 'Draft'}</span></td>
                <td>
                  <div className="flex gap-2">
                    <button className="text-brand-500 hover:text-brand-400 text-sm">Edit</button>
                    <button className="text-white/40 hover:text-white text-sm">Results</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

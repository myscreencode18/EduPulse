import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { getLeads, updateLead, addLeadNote, convertLead, getLeadFunnel } from '../../services/api';
import toast from 'react-hot-toast';

const STAGES = ['new','contacted','diagnostic_scheduled','diagnostic_done','counseling_done','converted','lost'];
const STAGE_LABELS = { new: 'New', contacted: 'Contacted', diagnostic_scheduled: 'Diag. Sched.', diagnostic_done: 'Diag. Done', counseling_done: 'Counseled', converted: 'Converted', lost: 'Lost' };
const STAGE_BADGE = { new: 'badge-blue', contacted: 'badge-blue', diagnostic_scheduled: 'badge-yellow', diagnostic_done: 'badge-yellow', counseling_done: 'badge-green', converted: 'badge-orange', lost: 'badge-red' };

const MOCK_LEADS = [
  { _id: '1', name: 'Rahul Sharma', phone: '9876543210', class: '11', targetExam: 'JEE_MAIN', stage: 'new', source: 'landing_page', createdAt: new Date(), weakSubjects: ['Physics','Maths'] },
  { _id: '2', name: 'Priya Singh', phone: '9876543211', class: '12', targetExam: 'NEET', stage: 'contacted', source: 'referral', createdAt: new Date(), weakSubjects: ['Chemistry'] },
  { _id: '3', name: 'Amit Kumar', phone: '9876543212', class: '10', targetExam: 'BOARDS', stage: 'diagnostic_scheduled', source: 'qr_code', createdAt: new Date(), weakSubjects: ['Maths'] },
  { _id: '4', name: 'Sneha Patel', phone: '9876543213', class: '11', targetExam: 'JEE_MAIN', stage: 'counseling_done', source: 'social', createdAt: new Date(), weakSubjects: ['Physics'] },
  { _id: '5', name: 'Rohan Gupta', phone: '9876543214', class: 'Dropper', targetExam: 'JEE_ADVANCED', stage: 'converted', source: 'landing_page', createdAt: new Date(), weakSubjects: [] },
];

export default function LeadsPage() {
  const [leads, setLeads] = useState(MOCK_LEADS);
  const [selected, setSelected] = useState(null);
  const [note, setNote] = useState('');
  const [filter, setFilter] = useState('');
  const [view, setView] = useState('list'); // list | kanban

  const filtered = filter ? leads.filter(l => l.stage === filter) : leads;

  const updateStage = async (id, stage) => {
    try {
      setLeads(ls => ls.map(l => l._id === id ? { ...l, stage } : l));
      toast.success('Stage updated');
    } catch { toast.error('Failed'); }
  };

  const addNote = async (id) => {
    if (!note.trim()) return;
    toast.success('Note added');
    setNote('');
  };

  const LeadDetail = ({ lead }) => (
    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
      className="glass rounded-2xl p-6">
      <div className="flex items-start justify-between mb-6">
        <div>
          <h3 className="font-display font-bold text-xl">{lead.name}</h3>
          <p className="text-white/50 text-sm">📱 {lead.phone}</p>
        </div>
        <button onClick={() => setSelected(null)} className="text-white/40 hover:text-white text-xl">×</button>
      </div>

      <div className="grid grid-cols-2 gap-3 mb-6">
        {[
          ['Class', lead.class], ['Target', lead.targetExam], ['Source', lead.source], ['Stage', STAGE_LABELS[lead.stage]]
        ].map(([k, v]) => (
          <div key={k} className="glass rounded-xl p-3">
            <div className="text-xs text-white/40 mb-1">{k}</div>
            <div className="text-sm font-medium">{v}</div>
          </div>
        ))}
      </div>

      {lead.weakSubjects?.length > 0 && (
        <div className="mb-6">
          <div className="text-xs text-white/40 mb-2">WEAK SUBJECTS</div>
          <div className="flex flex-wrap gap-2">
            {lead.weakSubjects.map(s => <span key={s} className="badge badge-red">{s}</span>)}
          </div>
        </div>
      )}

      {/* Stage update */}
      <div className="mb-6">
        <div className="text-xs text-white/40 mb-2">UPDATE STAGE</div>
        <div className="flex flex-wrap gap-2">
          {STAGES.map(s => (
            <button key={s} onClick={() => updateStage(lead._id, s)}
              className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${lead.stage === s ? 'bg-brand-500 text-white' : 'glass text-white/50 hover:text-white'}`}>
              {STAGE_LABELS[s]}
            </button>
          ))}
        </div>
      </div>

      {/* Actions */}
      <div className="grid grid-cols-2 gap-3 mb-6">
        <a href={`https://wa.me/91${lead.phone}`} target="_blank" rel="noreferrer"
          className="btn-primary text-center text-sm py-3">💬 WhatsApp</a>
        <a href={`tel:${lead.phone}`} className="btn-ghost text-center text-sm py-3">📞 Call Now</a>
      </div>

      {/* Note */}
      <div>
        <div className="text-xs text-white/40 mb-2">ADD NOTE</div>
        <textarea className="input-dark mb-2 resize-none h-20" placeholder="Add a note..." value={note} onChange={e => setNote(e.target.value)} />
        <button className="btn-primary w-full text-sm py-2" onClick={() => addNote(lead._id)}>Save Note</button>
      </div>
    </motion.div>
  );

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-display text-3xl font-black">Lead CRM</h1>
          <p className="text-white/40 text-sm mt-1">{leads.length} total leads</p>
        </div>
        <div className="flex items-center gap-3">
          <button onClick={() => setView(v => v === 'list' ? 'kanban' : 'list')} className="btn-ghost text-sm py-2 px-4">
            {view === 'list' ? '🗂 Kanban' : '📋 List'}
          </button>
          <button className="btn-primary text-sm py-2 px-4">+ Add Lead</button>
        </div>
      </div>

      {/* Stage filter */}
      <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
        <button onClick={() => setFilter('')} className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all ${!filter ? 'bg-brand-500 text-white' : 'glass text-white/50'}`}>All ({leads.length})</button>
        {STAGES.map(s => {
          const count = leads.filter(l => l.stage === s).length;
          return count > 0 ? (
            <button key={s} onClick={() => setFilter(s === filter ? '' : s)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all ${filter === s ? 'bg-brand-500 text-white' : 'glass text-white/50'}`}>
              {STAGE_LABELS[s]} ({count})
            </button>
          ) : null;
        })}
      </div>

      <div className={`grid ${selected ? 'lg:grid-cols-3' : ''} gap-6`}>
        <div className={selected ? 'lg:col-span-2' : ''}>
          {/* Kanban */}
          {view === 'kanban' ? (
            <div className="flex gap-4 overflow-x-auto pb-4">
              {STAGES.slice(0, 5).map(stage => (
                <div key={stage} className="flex-shrink-0 w-64">
                  <div className="flex items-center gap-2 mb-3">
                    <span className={`badge ${STAGE_BADGE[stage]}`}>{STAGE_LABELS[stage]}</span>
                    <span className="text-white/30 text-xs">{leads.filter(l => l.stage === stage).length}</span>
                  </div>
                  <div className="space-y-2">
                    {leads.filter(l => l.stage === stage).map(lead => (
                      <div key={lead._id} onClick={() => setSelected(lead)}
                        className="glass rounded-xl p-4 cursor-pointer hover:border-brand-500/30 transition-all">
                        <div className="font-medium text-sm">{lead.name}</div>
                        <div className="text-white/40 text-xs mt-1">📱 {lead.phone}</div>
                        <div className="text-white/40 text-xs">Class {lead.class} • {lead.targetExam}</div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            /* List */
            <div className="glass rounded-2xl overflow-hidden">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Name</th><th>Phone</th><th>Class</th><th>Target</th><th>Source</th><th>Stage</th><th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map(lead => (
                    <tr key={lead._id} className="cursor-pointer" onClick={() => setSelected(lead)}>
                      <td><div className="font-medium">{lead.name}</div></td>
                      <td><span className="font-mono text-sm">{lead.phone}</span></td>
                      <td>Class {lead.class}</td>
                      <td><span className="badge badge-blue text-xs">{lead.targetExam}</span></td>
                      <td><span className="text-white/40 text-xs">{lead.source}</span></td>
                      <td><span className={`badge ${STAGE_BADGE[lead.stage]}`}>{STAGE_LABELS[lead.stage]}</span></td>
                      <td>
                        <div className="flex gap-2" onClick={e => e.stopPropagation()}>
                          <a href={`https://wa.me/91${lead.phone}`} target="_blank" rel="noreferrer"
                            className="text-green-400 hover:text-green-300 text-sm">💬</a>
                          <a href={`tel:${lead.phone}`} className="text-blue-400 hover:text-blue-300 text-sm">📞</a>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Detail panel */}
        <AnimatePresence>
          {selected && <LeadDetail key={selected._id} lead={selected} />}
        </AnimatePresence>
      </div>
    </div>
  );
}

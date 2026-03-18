import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Line, Bar, Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, BarElement, ArcElement, Title, Tooltip, Legend, Filler } from 'chart.js';
import { getAdminDashboard } from '../../services/api';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, ArcElement, Title, Tooltip, Legend, Filler);

const CHART_DEFAULTS = {
  plugins: { legend: { display: false } },
  scales: {
    x: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: 'rgba(255,255,255,0.4)', font: { family: 'DM Sans' } } },
    y: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: 'rgba(255,255,255,0.4)', font: { family: 'DM Sans' } } }
  }
};

const StatCard = ({ icon, label, value, sub, color, delay }) => (
  <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay }}
    className="glass rounded-2xl p-6 stat-card">
    <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-xl mb-4 ${color}`}>{icon}</div>
    <div className="font-display text-3xl font-black mb-1">{value}</div>
    <div className="text-white/40 text-sm">{label}</div>
    {sub && <div className="text-xs text-brand-500 mt-1">{sub}</div>}
  </motion.div>
);

const STAGE_LABELS = { new: 'New', contacted: 'Contacted', diagnostic_scheduled: 'Diag. Sched.', diagnostic_done: 'Diag. Done', counseling_done: 'Counseled', converted: 'Converted', lost: 'Lost' };
const STAGE_COLORS = { new: '#3b82f6', contacted: '#8b5cf6', diagnostic_scheduled: '#f59e0b', diagnostic_done: '#06b6d4', counseling_done: '#10b981', converted: '#f97316', lost: '#ef4444' };

export default function AdminDashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getAdminDashboard().then(r => { setData(r.data); setLoading(false); }).catch(() => setLoading(false));
  }, []);

  if (loading) return (
    <div className="flex items-center justify-center h-64">
      <div className="w-8 h-8 border-2 border-brand-500 border-t-transparent rounded-full animate-spin" />
    </div>
  );

  // Mock data for demo if API not connected
  const stats = data?.stats || { totalStudents: 247, totalLeads: 89, totalBatches: 12, newLeadsToday: 8, conversionRate: 34 };
  const stageData = data?.stageData || [
    { _id: 'new', count: 23 }, { _id: 'contacted', count: 18 }, { _id: 'diagnostic_scheduled', count: 12 },
    { _id: 'converted', count: 30 }, { _id: 'lost', count: 6 }
  ];
  const sourceData = data?.sourceData || [
    { _id: 'landing_page', count: 45 }, { _id: 'referral', count: 22 }, { _id: 'qr_code', count: 15 }, { _id: 'social', count: 17 }
  ];
  const monthlyLeads = data?.monthlyLeads || [
    { _id: { month: 7 }, count: 34 }, { _id: { month: 8 }, count: 52 }, { _id: { month: 9 }, count: 41 },
    { _id: { month: 10 }, count: 67 }, { _id: { month: 11 }, count: 58 }, { _id: { month: 12 }, count: 89 }
  ];
  const batchFill = data?.batchFill || [
    { name: 'JEE 2026 Morning', enrolled: 28, capacity: 30 },
    { name: 'NEET 2026 Batch A', enrolled: 22, capacity: 30 },
    { name: 'Class 10 Foundation', enrolled: 18, capacity: 25 },
    { name: 'JEE Dropper 2026', enrolled: 15, capacity: 20 },
  ];

  const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

  const funnelChart = {
    labels: stageData.map(s => STAGE_LABELS[s._id] || s._id),
    datasets: [{ data: stageData.map(s => s.count), backgroundColor: stageData.map(s => STAGE_COLORS[s._id] || '#999'), borderWidth: 0, borderRadius: 8 }]
  };

  const lineChart = {
    labels: monthlyLeads.map(m => MONTHS[(m._id.month || 1) - 1]),
    datasets: [{
      data: monthlyLeads.map(m => m.count),
      borderColor: '#f97316', backgroundColor: 'rgba(249,115,22,0.08)',
      tension: 0.4, fill: true, pointBackgroundColor: '#f97316', pointRadius: 4
    }]
  };

  const sourceChart = {
    labels: sourceData.map(s => s._id),
    datasets: [{ data: sourceData.map(s => s.count), backgroundColor: ['#f97316','#3b82f6','#10b981','#8b5cf6'], borderWidth: 0 }]
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-display text-3xl font-black">Dashboard</h1>
        <p className="text-white/40 text-sm mt-1">Welcome back — here's what's happening today</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
        <StatCard icon="🎓" label="Active Students" value={stats.totalStudents} sub="+12 this month" color="bg-brand-500/15" delay={0} />
        <StatCard icon="🎯" label="Total Leads" value={stats.totalLeads} sub={`${stats.newLeadsToday} today`} color="bg-blue-500/15" delay={0.05} />
        <StatCard icon="🏫" label="Active Batches" value={stats.totalBatches} color="bg-green-500/15" delay={0.1} />
        <StatCard icon="📈" label="Conversion Rate" value={`${stats.conversionRate}%`} sub="leads → students" color="bg-purple-500/15" delay={0.15} />
        <StatCard icon="🔔" label="New Today" value={stats.newLeadsToday} sub="inquiries" color="bg-yellow-500/15" delay={0.2} />
      </div>

      {/* Charts Row 1 */}
      <div className="grid lg:grid-cols-3 gap-6 mb-6">
        {/* Lead Trend */}
        <div className="lg:col-span-2 glass rounded-2xl p-6">
          <h3 className="font-display font-bold text-lg mb-1">Lead Trend</h3>
          <p className="text-white/40 text-sm mb-6">Monthly lead generation</p>
          <Line data={lineChart} options={{ ...CHART_DEFAULTS, maintainAspectRatio: true, aspectRatio: 2.5 }} />
        </div>

        {/* Source Breakdown */}
        <div className="glass rounded-2xl p-6">
          <h3 className="font-display font-bold text-lg mb-1">Lead Sources</h3>
          <p className="text-white/40 text-sm mb-6">Where leads come from</p>
          <Doughnut data={sourceChart} options={{ plugins: { legend: { display: true, position: 'bottom', labels: { color: 'rgba(255,255,255,0.5)', font: { family: 'DM Sans', size: 11 }, boxWidth: 12 } } }, maintainAspectRatio: true }} />
        </div>
      </div>

      {/* Charts Row 2 */}
      <div className="grid lg:grid-cols-2 gap-6 mb-6">
        {/* Pipeline Funnel */}
        <div className="glass rounded-2xl p-6">
          <h3 className="font-display font-bold text-lg mb-1">Lead Pipeline</h3>
          <p className="text-white/40 text-sm mb-6">Funnel stage breakdown</p>
          <Bar data={funnelChart} options={{ ...CHART_DEFAULTS, maintainAspectRatio: true, aspectRatio: 1.8 }} />
        </div>

        {/* Batch Fill Rate */}
        <div className="glass rounded-2xl p-6">
          <h3 className="font-display font-bold text-lg mb-6">Batch Fill Rate</h3>
          <div className="space-y-4">
            {batchFill.map(b => {
              const pct = Math.round((b.enrolled / b.capacity) * 100);
              return (
                <div key={b.name}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-white/70">{b.name}</span>
                    <span className={`font-mono ${pct > 90 ? 'text-red-400' : pct > 70 ? 'text-yellow-400' : 'text-green-400'}`}>{b.enrolled}/{b.capacity}</span>
                  </div>
                  <div className="progress-bar">
                    <div className="progress-fill" style={{ width: `${pct}%`, background: pct > 90 ? 'linear-gradient(90deg,#ef4444,#f87171)' : pct > 70 ? 'linear-gradient(90deg,#f59e0b,#fbbf24)' : 'linear-gradient(90deg,#10b981,#34d399)' }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="glass rounded-2xl p-6">
        <h3 className="font-display font-bold text-lg mb-4">Quick Actions</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { icon: '➕', label: 'Add Lead', action: () => {} },
            { icon: '📝', label: 'Create Test', action: () => {} },
            { icon: '✅', label: 'Mark Attendance', action: () => {} },
            { icon: '📱', label: 'Send WhatsApp', action: () => {} },
          ].map(a => (
            <button key={a.label} onClick={a.action}
              className="glass-orange rounded-xl p-4 text-center hover:bg-brand-500/15 transition-all group">
              <div className="text-2xl mb-2">{a.icon}</div>
              <div className="text-sm font-medium text-white/70 group-hover:text-white">{a.label}</div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

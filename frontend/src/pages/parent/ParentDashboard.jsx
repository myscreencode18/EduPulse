import { useState } from 'react';
import { motion } from 'framer-motion';
import { Line } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Filler, Tooltip } from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Filler, Tooltip);

const MOCK_CHILD = {
  name: 'Aryan Sharma', class: '11', targetExam: 'JEE_MAIN', batch: { name: 'JEE 2026 Morning', timing: '8:00–10:00 AM' }, status: 'active'
};

export default function ParentDashboard() {
  const child = MOCK_CHILD;
  const attendance = { total: 42, attended: 38, percentage: 90 };
  const recentResults = [
    { test: { title: 'Weekly Test #8', type: 'weekly' }, percentage: 82, completedAt: new Date() },
    { test: { title: 'Mock Test #2', type: 'mock' }, percentage: 78, completedAt: new Date(Date.now() - 86400000 * 3) },
  ];
  const scoreTrend = { labels: ['Test 1','Test 2','Test 3','Test 4','Test 5','Test 6'], datasets: [{ data: [45,58,62,71,78,82], borderColor:'#f97316', backgroundColor:'rgba(249,115,22,0.08)', tension:0.4, fill:true }] };

  return (
    <div>
      <h1 className="font-display text-3xl font-black mb-2">Parent Dashboard</h1>
      <p className="text-white/40 text-sm mb-8">Tracking {child.name}'s progress</p>

      {/* Child info */}
      <div className="glass rounded-2xl p-6 mb-6 flex items-center gap-6">
        <div className="w-16 h-16 bg-brand-500/20 rounded-2xl flex items-center justify-center font-display font-black text-3xl text-brand-400">{child.name[0]}</div>
        <div>
          <h2 className="font-display font-bold text-xl">{child.name}</h2>
          <p className="text-white/50">Class {child.class} • {child.targetExam}</p>
          <p className="text-white/40 text-sm">{child.batch?.name} • {child.batch?.timing}</p>
        </div>
        <div className="ml-auto"><span className="badge badge-green">{child.status}</span></div>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className={`glass rounded-2xl p-5 text-center ${attendance.percentage < 75 ? 'border border-red-500/30' : ''}`}>
          <div className={`font-display text-4xl font-black ${attendance.percentage >= 75 ? 'text-green-400' : 'text-red-400'}`}>{attendance.percentage}%</div>
          <div className="text-white/40 text-sm">Attendance</div>
          {attendance.percentage < 75 && <div className="text-red-400 text-xs mt-1">⚠ Alert: Below 75%</div>}
        </div>
        <div className="glass rounded-2xl p-5 text-center">
          <div className="font-display text-4xl font-black gradient-text">82%</div>
          <div className="text-white/40 text-sm">Latest Test</div>
        </div>
        <div className="glass rounded-2xl p-5 text-center">
          <div className="font-display text-4xl font-black text-blue-400">{recentResults.length}</div>
          <div className="text-white/40 text-sm">Tests This Month</div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="glass rounded-2xl p-6">
          <h3 className="font-display font-bold mb-4">Score Trend</h3>
          <Line data={scoreTrend} options={{ plugins: { legend: { display: false } }, scales: { x: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: 'rgba(255,255,255,0.4)', font: { size: 10 } } }, y: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: 'rgba(255,255,255,0.4)' }, min: 0, max: 100 } }, maintainAspectRatio: true, aspectRatio: 1.8 }} />
        </div>
        <div className="glass rounded-2xl p-6">
          <h3 className="font-display font-bold mb-4">Recent Tests</h3>
          <div className="space-y-3">
            {recentResults.map((r, i) => (
              <div key={i} className="glass rounded-xl p-4 flex justify-between items-center">
                <div>
                  <div className="font-medium text-sm">{r.test.title}</div>
                  <div className="text-white/40 text-xs">{new Date(r.completedAt).toLocaleDateString()}</div>
                </div>
                <div className={`font-display font-black text-xl ${r.percentage >= 70 ? 'text-green-400' : r.percentage >= 50 ? 'text-yellow-400' : 'text-red-400'}`}>{r.percentage}%</div>
              </div>
            ))}
          </div>
          <div className="mt-4 glass-orange rounded-xl p-4 text-center">
            <p className="text-sm text-white/60">📱 Get WhatsApp alerts for attendance & results</p>
            <button className="btn-primary text-sm py-2 px-6 mt-2">Enable Alerts</button>
          </div>
        </div>
      </div>
    </div>
  );
}

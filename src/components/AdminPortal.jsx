import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { detectRecurringHotspots } from '../utils/aiEngine';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  PointElement,
  LineElement,
} from 'chart.js';
import { Doughnut, Bar, Pie, Line } from 'react-chartjs-2';
import { 
  ShieldCheck, 
  Layers, 
  Clock, 
  CheckCircle2, 
  AlertTriangle, 
  TrendingUp, 
  Download, 
  Users, 
  Building2, 
  Sparkles,
  ArrowRight,
  RefreshCw,
  Search,
  Filter
} from 'lucide-react';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  PointElement,
  LineElement
);

export default function AdminPortal() {
  const { 
    complaints, 
    departments, 
    reassignDepartment, 
    setSelectedComplaint 
  } = useApp();

  const [searchTerm, setSearchTerm] = useState('');
  const [reassignModalComplaint, setReassignModalComplaint] = useState(null);
  const [targetDept, setTargetDept] = useState(departments[0]);

  // Overall Statistics
  const total = complaints.length;
  const pending = complaints.filter(c => c.status === 'Pending').length;
  const inProgress = complaints.filter(c => c.status === 'In Progress').length;
  const resolved = complaints.filter(c => c.status === 'Resolved').length;
  const critical = complaints.filter(c => c.priority === 'Critical').length;
  const resolutionRate = total > 0 ? Math.round((resolved / total) * 100) : 0;

  // Recurring Hotspots
  const hotspots = detectRecurringHotspots(complaints);

  // --- CHART DATA PREPARATION ---
  
  // 1. Complaints by Category (Doughnut)
  const categoryCounts = {};
  complaints.forEach(c => {
    categoryCounts[c.category] = (categoryCounts[c.category] || 0) + 1;
  });

  const doughnutData = {
    labels: Object.keys(categoryCounts),
    datasets: [
      {
        data: Object.values(categoryCounts),
        backgroundColor: [
          '#6366f1', '#a855f7', '#ec4899', '#3b82f6', 
          '#10b981', '#f59e0b', '#ef4444', '#14b8a6', 
          '#8b5cf6', '#06b6d4', '#64748b'
        ],
        borderWidth: 2,
        borderColor: '#0f172a'
      }
    ]
  };

  // 2. Complaints by Department (Bar Chart)
  const deptCounts = {};
  departments.forEach(d => { deptCounts[d] = 0; });
  complaints.forEach(c => {
    if (c.assignedDepartment) {
      deptCounts[c.assignedDepartment] = (deptCounts[c.assignedDepartment] || 0) + 1;
    }
  });

  const barData = {
    labels: Object.keys(deptCounts).map(d => d.replace(' & Labs', '').replace(' Dept', '')),
    datasets: [
      {
        label: 'Active Workload',
        data: Object.values(deptCounts),
        backgroundColor: 'rgba(99, 102, 241, 0.7)',
        borderColor: '#6366f1',
        borderRadius: 8
      }
    ]
  };

  // 3. Priority Distribution (Pie Chart)
  const priorityCounts = { Critical: 0, High: 0, Medium: 0, Low: 0 };
  complaints.forEach(c => {
    if (priorityCounts[c.priority] !== undefined) {
      priorityCounts[c.priority]++;
    }
  });

  const pieData = {
    labels: ['Critical', 'High', 'Medium', 'Low'],
    datasets: [
      {
        data: [priorityCounts.Critical, priorityCounts.High, priorityCounts.Medium, priorityCounts.Low],
        backgroundColor: ['#ef4444', '#f59e0b', '#6366f1', '#10b981'],
        borderWidth: 2,
        borderColor: '#0f172a'
      }
    ]
  };

  // 4. Monthly Trend (Line Chart Simulation)
  const lineData = {
    labels: ['May', 'Jun', 'Jul', 'Aug'],
    datasets: [
      {
        label: 'Complaints Logged',
        data: [12, 19, 15, total],
        borderColor: '#a855f7',
        backgroundColor: 'rgba(168, 85, 247, 0.2)',
        tension: 0.4,
        fill: true
      },
      {
        label: 'Resolved Issues',
        data: [10, 16, 14, resolved],
        borderColor: '#10b981',
        backgroundColor: 'rgba(16, 185, 129, 0.1)',
        tension: 0.4,
        fill: true
      }
    ]
  };

  // Export CSV Function
  const handleExportCSV = () => {
    const headers = ['ID', 'Title', 'Category', 'Priority', 'Status', 'Location', 'Department', 'Student', 'Created At'];
    const rows = complaints.map(c => [
      c.id,
      `"${c.title.replace(/"/g, '""')}"`,
      c.category,
      c.priority,
      c.status,
      `"${c.location.replace(/"/g, '""')}"`,
      c.assignedDepartment,
      c.studentName,
      c.createdAt
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `smart_campus_care_report_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleSaveReassign = (e) => {
    e.preventDefault();
    if (!reassignModalComplaint) return;
    reassignDepartment(reassignModalComplaint.id, targetDept);
    setReassignModalComplaint(null);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Admin Executive Header */}
      <div className="glass-panel p-6 sm:p-8 rounded-3xl border-emerald-500/20 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
              Executive Administration Dashboard
            </span>
          </div>
          <h1 className="text-3xl font-extrabold text-white font-outfit">
            Campus Operations & AI Analytics
          </h1>
          <p className="text-sm text-slate-300">
            Real-time complaint monitoring, department SLA tracking, recurring problem detection, and report generation.
          </p>
        </div>

        <button
          onClick={handleExportCSV}
          className="flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-bold text-sm shadow-xl shadow-emerald-600/30 hover:scale-105 transition-all shrink-0"
        >
          <Download className="w-4 h-4" /> Download CSV Report
        </button>
      </div>

      {/* KPI Metrics Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="glass-card p-5 rounded-2xl border-white/10">
          <p className="text-xs text-slate-400 font-semibold">Total Complaints Logged</p>
          <p className="text-3xl font-extrabold text-white font-outfit mt-1">{total}</p>
          <p className="text-[11px] text-slate-400 mt-1">Across 11 Categories</p>
        </div>

        <div className="glass-card p-5 rounded-2xl border-amber-500/20">
          <p className="text-xs text-slate-400 font-semibold">Pending Action</p>
          <p className="text-3xl font-extrabold text-amber-400 font-outfit mt-1">{pending}</p>
          <p className="text-[11px] text-amber-300 mt-1">Requires Dept Assignment</p>
        </div>

        <div className="glass-card p-5 rounded-2xl border-emerald-500/20">
          <p className="text-xs text-slate-400 font-semibold">Resolution Rate</p>
          <p className="text-3xl font-extrabold text-emerald-400 font-outfit mt-1">{resolutionRate}%</p>
          <p className="text-[11px] text-emerald-300 mt-1">{resolved} Complaints Fixed</p>
        </div>

        <div className="glass-card p-5 rounded-2xl border-rose-500/20">
          <p className="text-xs text-slate-400 font-semibold">Critical Emergencies</p>
          <p className="text-3xl font-extrabold text-rose-400 font-outfit mt-1">{critical}</p>
          <p className="text-[11px] text-rose-300 mt-1">Immediate Safety Risks</p>
        </div>
      </div>

      {/* RECURRING HOTSPOT ALERTS BANNER */}
      {hotspots.length > 0 && (
        <div className="glass-panel p-5 rounded-3xl border-amber-500/40 bg-amber-950/40 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-amber-500/20 text-amber-400 flex items-center justify-center shrink-0">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-amber-200">AI Hotspot Alert: Recurring Facility Problems</h4>
              <p className="text-xs text-amber-300/90 mt-0.5">
                The AI engine detected multiple complaints at: <strong>{hotspots.map(h => `${h.location} (${h.count} reports)`).join(', ')}</strong>.
              </p>
            </div>
          </div>
          <span className="px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xs font-bold shrink-0">
            Inspection Recommended
          </span>
        </div>
      )}

      {/* ANALYTICS CHARTS GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Chart 1: Category Breakdown (Doughnut) */}
        <div className="glass-card p-6 rounded-3xl border-white/10 space-y-4">
          <h3 className="text-lg font-bold text-white font-outfit flex items-center gap-2">
            <Layers className="w-4 h-4 text-indigo-400" /> Complaints by Category
          </h3>
          <div className="h-64 flex items-center justify-center">
            <Doughnut 
              data={doughnutData} 
              options={{ maintainAspectRatio: false, plugins: { legend: { position: 'right', labels: { color: '#94a3b8', font: { size: 11 } } } } }} 
            />
          </div>
        </div>

        {/* Chart 2: Department Workload (Bar Chart) */}
        <div className="glass-card p-6 rounded-3xl border-white/10 space-y-4">
          <h3 className="text-lg font-bold text-white font-outfit flex items-center gap-2">
            <Building2 className="w-4 h-4 text-purple-400" /> Department Workload Distribution
          </h3>
          <div className="h-64">
            <Bar 
              data={barData} 
              options={{ 
                maintainAspectRatio: false, 
                scales: { 
                  x: { ticks: { color: '#94a3b8', font: { size: 10 } } },
                  y: { ticks: { color: '#94a3b8' } }
                },
                plugins: { legend: { display: false } }
              }} 
            />
          </div>
        </div>

        {/* Chart 3: Priority Breakdown (Pie Chart) */}
        <div className="glass-card p-6 rounded-3xl border-white/10 space-y-4">
          <h3 className="text-lg font-bold text-white font-outfit flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-amber-400" /> Priority Triage Breakdown
          </h3>
          <div className="h-64 flex items-center justify-center">
            <Pie 
              data={pieData} 
              options={{ maintainAspectRatio: false, plugins: { legend: { position: 'right', labels: { color: '#94a3b8', font: { size: 11 } } } } }} 
            />
          </div>
        </div>

        {/* Chart 4: Monthly Trend (Line Chart) */}
        <div className="glass-card p-6 rounded-3xl border-white/10 space-y-4">
          <h3 className="text-lg font-bold text-white font-outfit flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-emerald-400" /> Monthly Resolution Performance
          </h3>
          <div className="h-64">
            <Line 
              data={lineData} 
              options={{ 
                maintainAspectRatio: false, 
                scales: { 
                  x: { ticks: { color: '#94a3b8' } },
                  y: { ticks: { color: '#94a3b8' } }
                },
                plugins: { legend: { labels: { color: '#94a3b8' } } }
              }} 
            />
          </div>
        </div>

      </div>

      {/* COMPLAINTS MANAGEMENT TABLE */}
      <div className="glass-card p-6 rounded-3xl border-white/10 space-y-4">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <h3 className="text-xl font-bold text-white font-outfit">Campus Complaint Registry & Re-assignment</h3>
            <p className="text-xs text-slate-400">View all complaints and re-assign departments if necessary.</p>
          </div>

          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search complaint table..."
              className="w-full pl-10 pr-4 py-2 rounded-xl glass-input text-xs"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-white/10 text-slate-400 font-semibold bg-slate-900/60">
                <th className="p-3">ID</th>
                <th className="p-3">Title & Location</th>
                <th className="p-3">Category</th>
                <th className="p-3">Priority</th>
                <th className="p-3">Assigned Dept</th>
                <th className="p-3">Status</th>
                <th className="p-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {complaints
                .filter(c => c.title.toLowerCase().includes(searchTerm.toLowerCase()) || c.id.toLowerCase().includes(searchTerm.toLowerCase()))
                .map((item) => (
                  <tr key={item.id} className="hover:bg-slate-800/40 transition-colors">
                    <td className="p-3 font-mono font-bold text-indigo-400">{item.id}</td>
                    <td className="p-3">
                      <p className="font-semibold text-slate-100 hover:text-indigo-300 cursor-pointer" onClick={() => setSelectedComplaint(item)}>
                        {item.title}
                      </p>
                      <p className="text-[11px] text-slate-400">{item.location}</p>
                    </td>
                    <td className="p-3 text-slate-300">{item.category}</td>
                    <td className="p-3">
                      <span className={`font-bold ${
                        item.priority === 'Critical' ? 'text-rose-400' :
                        item.priority === 'High' ? 'text-amber-400' : 'text-indigo-400'
                      }`}>
                        {item.priority}
                      </span>
                    </td>
                    <td className="p-3 text-indigo-300 font-medium">{item.assignedDepartment}</td>
                    <td className="p-3">
                      <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                        item.status === 'Resolved' ? 'bg-emerald-500/20 text-emerald-300' :
                        item.status === 'In Progress' ? 'bg-purple-500/20 text-purple-300' : 'bg-amber-500/20 text-amber-300'
                      }`}>
                        {item.status}
                      </span>
                    </td>
                    <td className="p-3 text-right space-x-2">
                      <button
                        onClick={() => {
                          setReassignModalComplaint(item);
                          setTargetDept(item.assignedDepartment);
                        }}
                        className="px-2.5 py-1 rounded-lg bg-indigo-600/30 hover:bg-indigo-600/50 text-indigo-300 border border-indigo-500/40 font-semibold"
                      >
                        Reassign
                      </button>
                      <button
                        onClick={() => setSelectedComplaint(item)}
                        className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold"
                      >
                        View
                      </button>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* REASSIGN DEPARTMENT MODAL */}
      {reassignModalComplaint && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
          <div className="w-full max-w-md glass-panel p-6 rounded-3xl border border-white/10 shadow-2xl space-y-5">
            <h3 className="text-xl font-bold text-white font-outfit">Reassign Department</h3>
            <p className="text-xs text-slate-300">
              Reassigning <strong>{reassignModalComplaint.id}</strong>: "{reassignModalComplaint.title}"
            </p>

            <form onSubmit={handleSaveReassign} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Target Department</label>
                <select
                  value={targetDept}
                  onChange={(e) => setTargetDept(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl glass-input text-xs bg-slate-900 text-white font-bold"
                >
                  {departments.map((d, i) => (
                    <option key={i} value={d}>{d}</option>
                  ))}
                </select>
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setReassignModalComplaint(null)}
                  className="px-4 py-2 rounded-xl text-slate-400 hover:bg-slate-800 text-xs font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-lg shadow-indigo-600/30"
                >
                  Confirm Reassignment
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}

import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Wrench, 
  CheckCircle2, 
  Clock, 
  AlertTriangle, 
  MapPin, 
  Sparkles, 
  UserCheck, 
  FileText, 
  Upload, 
  Search, 
  CheckSquare, 
  ArrowRight,
  Star,
  Bot
} from 'lucide-react';

export default function StaffPortal() {
  const { 
    currentUser, 
    complaints, 
    updateComplaintStatus, 
    setSelectedComplaint, 
    departments 
  } = useApp();

  const [activeDeptFilter, setActiveDeptFilter] = useState('ECE Maintenance & Labs');
  const [activePriority, setActivePriority] = useState('All');
  const [activeStatus, setActiveStatus] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');

  // Status Updater Modal State
  const [updatingComplaint, setUpdatingComplaint] = useState(null);
  const [targetStatus, setTargetStatus] = useState('In Progress');
  const [resolutionNotes, setResolutionNotes] = useState('');
  const [proofUrl, setProofUrl] = useState('https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&q=80&w=800');

  // Filter complaints for department staff
  const deptComplaints = complaints.filter(c => {
    const matchesDept = activeDeptFilter === 'All' || c.assignedDepartment === activeDeptFilter;
    const matchesPriority = activePriority === 'All' || c.priority === activePriority;
    const matchesStatus = activeStatus === 'All' || c.status === activeStatus;
    const matchesSearch = 
      c.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.location.toLowerCase().includes(searchTerm.toLowerCase());

    return matchesDept && matchesPriority && matchesStatus && matchesSearch;
  });

  const handleOpenStatusModal = (complaint, defaultNextStatus) => {
    setUpdatingComplaint(complaint);
    setTargetStatus(defaultNextStatus);
    setResolutionNotes(complaint.resolutionNotes || '');
    setProofUrl(complaint.resolutionProofUrl || 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&q=80&w=800');
  };

  const handleSaveStatusUpdate = (e) => {
    e.preventDefault();
    if (!updatingComplaint) return;
    updateComplaintStatus(updatingComplaint.id, targetStatus, resolutionNotes, proofUrl);
    setUpdatingComplaint(null);
    setResolutionNotes('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Staff Header */}
      <div className="glass-panel p-6 sm:p-8 rounded-3xl border-purple-500/20 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-purple-500/20 text-purple-300 border border-purple-500/30">
              Department Operations & Maintenance Board
            </span>
          </div>
          <h1 className="text-3xl font-extrabold text-white font-outfit">
            Department Staff Portal
          </h1>
          <p className="text-sm text-slate-300">
            Accept assigned complaints, inspect AI action recommendations, update resolution status, and submit proof.
          </p>
        </div>

        {/* Department Switcher Dropdown for Evaluator */}
        <div className="glass-card p-3 rounded-2xl border-white/10 space-y-1 w-full md:w-auto">
          <label className="block text-[11px] font-semibold text-slate-400">Filtering Operational Department</label>
          <select
            value={activeDeptFilter}
            onChange={(e) => setActiveDeptFilter(e.target.value)}
            className="w-full md:w-64 px-3 py-2 rounded-xl glass-input text-xs bg-slate-900 text-purple-300 font-bold"
          >
            <option value="All">All Campus Departments</option>
            {departments.map((d, i) => (
              <option key={i} value={d}>{d}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Department KPI Bar */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="glass-card p-5 rounded-2xl border-white/10">
          <p className="text-xs text-slate-400 font-semibold">Total Assigned</p>
          <p className="text-3xl font-extrabold text-white font-outfit mt-1">{deptComplaints.length}</p>
        </div>
        <div className="glass-card p-5 rounded-2xl border-amber-500/20">
          <p className="text-xs text-slate-400 font-semibold">Pending Action</p>
          <p className="text-3xl font-extrabold text-amber-400 font-outfit mt-1">
            {deptComplaints.filter(c => c.status === 'Pending').length}
          </p>
        </div>
        <div className="glass-card p-5 rounded-2xl border-purple-500/20">
          <p className="text-xs text-slate-400 font-semibold">In Progress</p>
          <p className="text-3xl font-extrabold text-purple-400 font-outfit mt-1">
            {deptComplaints.filter(c => c.status === 'In Progress').length}
          </p>
        </div>
        <div className="glass-card p-5 rounded-2xl border-emerald-500/20">
          <p className="text-xs text-slate-400 font-semibold">Resolved</p>
          <p className="text-3xl font-extrabold text-emerald-400 font-outfit mt-1">
            {deptComplaints.filter(c => c.status === 'Resolved').length}
          </p>
        </div>
      </div>

      {/* Filters Toolbar */}
      <div className="glass-panel p-4 rounded-2xl border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Filter complaints by title or location..."
            className="w-full pl-10 pr-4 py-2 rounded-xl glass-input text-xs"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
          {/* Priority filter */}
          <div className="flex items-center gap-1 bg-slate-900/80 p-1 rounded-xl border border-white/10 text-xs">
            <span className="text-[11px] text-slate-400 px-2 font-semibold">Priority:</span>
            {['All', 'Critical', 'High', 'Medium', 'Low'].map((p) => (
              <button
                key={p}
                onClick={() => setActivePriority(p)}
                className={`px-2.5 py-1 rounded-lg font-semibold transition-all ${
                  activePriority === p ? 'bg-purple-600 text-white' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {p}
              </button>
            ))}
          </div>

          {/* Status filter */}
          <select
            value={activeStatus}
            onChange={(e) => setActiveStatus(e.target.value)}
            className="px-3 py-2 rounded-xl glass-input text-xs bg-slate-900 text-slate-200"
          >
            <option value="All">All Statuses</option>
            <option value="Pending">Pending</option>
            <option value="In Progress">In Progress</option>
            <option value="Resolved">Resolved</option>
          </select>
        </div>
      </div>

      {/* Staff Operational Queue */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-white font-outfit flex items-center justify-between">
          <span>Assigned Department Queue ({activeDeptFilter})</span>
          <span className="text-xs font-normal text-slate-400">{deptComplaints.length} tasks</span>
        </h2>

        {deptComplaints.length === 0 ? (
          <div className="glass-card p-12 text-center rounded-3xl border-dashed border-white/10 space-y-2">
            <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto" />
            <p className="text-base font-semibold text-slate-300">All clear in this department!</p>
            <p className="text-xs text-slate-500">No active complaints pending in {activeDeptFilter}.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {deptComplaints.map((item) => (
              <div 
                key={item.id} 
                className="glass-card p-6 rounded-3xl border-white/10 space-y-5 flex flex-col justify-between hover:border-purple-500/40 transition-all"
              >
                <div className="space-y-4">
                  
                  {/* Top Bar */}
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono font-bold text-purple-300 bg-purple-500/10 px-2.5 py-1 rounded-lg border border-purple-500/20">
                        {item.id}
                      </span>
                      <span className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-slate-800 text-slate-300">
                        {item.category}
                      </span>
                    </div>

                    <span className={`text-xs font-bold px-3 py-1 rounded-full border ${
                      item.priority === 'Critical' ? 'bg-rose-950/80 border-rose-500/40 text-rose-300 animate-pulse' :
                      item.priority === 'High' ? 'bg-amber-950/80 border-amber-500/40 text-amber-300' :
                      'bg-indigo-950/80 border-indigo-500/40 text-indigo-300'
                    }`}>
                      {item.priority} Priority
                    </span>
                  </div>

                  {/* Title & Student info */}
                  <div>
                    <h3 className="text-lg font-bold text-white leading-snug hover:text-purple-300 cursor-pointer" onClick={() => setSelectedComplaint(item)}>
                      {item.title}
                    </h3>
                    <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-slate-400">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-purple-400" /> {item.location}
                      </span>
                      <span>•</span>
                      <span>Student: {item.studentName} ({item.studentRoll})</span>
                    </div>
                  </div>

                  <p className="text-xs text-slate-300 leading-relaxed">
                    {item.description}
                  </p>

                  {/* AI Suggested Action Card for Staff */}
                  {item.aiAnalysis && (
                    <div className="p-4 rounded-2xl bg-purple-950/40 border border-purple-500/30 space-y-2 text-xs">
                      <div className="flex items-center justify-between text-purple-300 font-bold">
                        <span className="flex items-center gap-1.5">
                          <Bot className="w-4 h-4 text-purple-400" /> AI Action Plan & Summary
                        </span>
                        <span className="text-[11px] text-purple-300 bg-purple-500/20 px-2 py-0.5 rounded-full">
                          {item.aiAnalysis.sentiment}
                        </span>
                      </div>
                      <p className="text-slate-200 text-xs font-medium">{item.aiAnalysis.summary}</p>
                      <p className="text-[11px] text-slate-300 leading-relaxed border-t border-purple-500/20 pt-1.5">
                        <strong>Suggested Steps:</strong> {item.aiAnalysis.suggestedAction}
                      </p>
                    </div>
                  )}

                  {/* Resolution Notes & Proof if available */}
                  {item.resolutionNotes && (
                    <div className="p-3 rounded-xl bg-emerald-950/30 border border-emerald-500/30 space-y-1 text-xs">
                      <p className="font-bold text-emerald-300">Staff Resolution Notes:</p>
                      <p className="text-slate-300 text-[11px]">{item.resolutionNotes}</p>
                    </div>
                  )}

                </div>

                {/* Staff Actions Footer */}
                <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                  
                  <button
                    onClick={() => setSelectedComplaint(item)}
                    className="text-xs text-slate-400 hover:text-white font-semibold flex items-center gap-1"
                  >
                    View Details
                  </button>

                  <div className="flex items-center gap-2">
                    {item.status === 'Pending' && (
                      <button
                        onClick={() => handleOpenStatusModal(item, 'In Progress')}
                        className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs shadow-lg shadow-purple-600/30 flex items-center gap-1.5"
                      >
                        <UserCheck className="w-3.5 h-3.5" /> Accept & Start Fix
                      </button>
                    )}

                    {item.status === 'In Progress' && (
                      <button
                        onClick={() => handleOpenStatusModal(item, 'Resolved')}
                        className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-lg shadow-emerald-600/30 flex items-center gap-1.5"
                      >
                        <CheckSquare className="w-3.5 h-3.5" /> Mark Resolved & Upload Proof
                      </button>
                    )}

                    {item.status === 'Resolved' && (
                      <span className="px-3 py-1 rounded-xl bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-xs font-bold flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Resolved
                      </span>
                    )}
                  </div>

                </div>

              </div>
            ))}
          </div>
        )}
      </div>

      {/* STATUS UPDATE & PROOF MODAL */}
      {updatingComplaint && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
          <div className="w-full max-w-lg glass-panel p-6 rounded-3xl border border-white/10 shadow-2xl space-y-5">
            <div>
              <h3 className="text-xl font-bold text-white font-outfit">Update Complaint Status</h3>
              <p className="text-xs text-slate-300 mt-1">
                Updating task status for <strong>{updatingComplaint.id}</strong>: "{updatingComplaint.title}"
              </p>
            </div>

            <form onSubmit={handleSaveStatusUpdate} className="space-y-4">
              
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">New Target Status</label>
                <select
                  value={targetStatus}
                  onChange={(e) => setTargetStatus(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl glass-input text-xs bg-slate-900 text-white font-bold"
                >
                  <option value="In Progress">In Progress (Work Underway)</option>
                  <option value="Resolved">Resolved (Completed & Verified)</option>
                  <option value="Pending">Pending (On Hold / Re-queue)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Technician Resolution Notes / Action Taken
                </label>
                <textarea
                  required
                  rows={3}
                  value={resolutionNotes}
                  onChange={(e) => setResolutionNotes(e.target.value)}
                  placeholder="e.g. Inspected projector power line, replaced faulty 5A fuse, tested display signal at 1080p."
                  className="w-full px-4 py-2.5 rounded-xl glass-input text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1 flex items-center gap-1">
                  <Upload className="w-3.5 h-3.5 text-emerald-400" /> Resolution Proof Image URL
                </label>
                <input
                  type="text"
                  value={proofUrl}
                  onChange={(e) => setProofUrl(e.target.value)}
                  placeholder="Paste URL or use sample preview photo..."
                  className="w-full px-4 py-2.5 rounded-xl glass-input text-xs"
                />
                {proofUrl && (
                  <div className="mt-2">
                    <img src={proofUrl} alt="Proof preview" className="w-full h-28 object-cover rounded-xl border border-white/10" />
                  </div>
                )}
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setUpdatingComplaint(null)}
                  className="px-4 py-2 rounded-xl text-slate-400 hover:bg-slate-800 text-xs font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs shadow-lg shadow-purple-600/30"
                >
                  Save Status & Log Timeline
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
}

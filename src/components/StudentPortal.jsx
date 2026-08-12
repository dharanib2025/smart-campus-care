import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  PlusCircle, 
  Search, 
  Filter, 
  Clock, 
  CheckCircle2, 
  AlertCircle, 
  ArrowUpRight, 
  Star, 
  MapPin, 
  Sparkles, 
  Layers, 
  Image as ImageIcon,
  UserCheck,
  MessageSquare
} from 'lucide-react';

export default function StudentPortal() {
  const { 
    currentUser, 
    complaints, 
    setIsSubmitModalOpen, 
    setSelectedComplaint, 
    submitFeedback 
  } = useApp();

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Rating Modal state
  const [ratingModalComplaint, setRatingModalComplaint] = useState(null);
  const [starValue, setStarValue] = useState(5);
  const [commentValue, setCommentValue] = useState('');

  // Filter complaints
  const filteredComplaints = complaints.filter(c => {
    const matchesSearch = 
      c.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.location.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = selectedStatus === 'All' || c.status === selectedStatus;
    const matchesCat = selectedCategory === 'All' || c.category === selectedCategory;

    return matchesSearch && matchesStatus && matchesCat;
  });

  // Calculate Metrics
  const totalCount = complaints.length;
  const pendingCount = complaints.filter(c => c.status === 'Pending').length;
  const inProgressCount = complaints.filter(c => c.status === 'In Progress').length;
  const resolvedCount = complaints.filter(c => c.status === 'Resolved').length;

  const handleFeedbackSubmit = (e) => {
    e.preventDefault();
    if (!ratingModalComplaint) return;
    submitFeedback(ratingModalComplaint.id, starValue, commentValue);
    setRatingModalComplaint(null);
    setCommentValue('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Student Welcome Header Banner */}
      <div className="glass-panel p-6 sm:p-8 rounded-3xl border-indigo-500/20 relative overflow-hidden flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
              Student Resolution Desk
            </span>
            <span className="text-xs text-slate-400">Roll No: {currentUser.rollNo || '21ECE042'}</span>
          </div>
          <h1 className="text-3xl font-extrabold text-white font-outfit">
            Welcome back, {currentUser.name}!
          </h1>
          <p className="text-sm text-slate-300">
            Submit facilities complaints, monitor resolution status in real-time, and provide feedback.
          </p>
        </div>

        <button
          onClick={() => setIsSubmitModalOpen(true)}
          className="flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-700 text-white font-bold text-sm shadow-xl shadow-indigo-600/30 hover:scale-105 transition-all shrink-0"
        >
          <PlusCircle className="w-5 h-5" /> Submit New Complaint
        </button>
      </div>

      {/* Metrics Counter Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="glass-card p-5 rounded-2xl border-white/10">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-xs font-semibold">Total Reported</span>
            <Layers className="w-4 h-4 text-indigo-400" />
          </div>
          <p className="text-3xl font-extrabold text-white font-outfit">{totalCount}</p>
        </div>

        <div className="glass-card p-5 rounded-2xl border-amber-500/20">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-xs font-semibold">Pending Triage</span>
            <Clock className="w-4 h-4 text-amber-400" />
          </div>
          <p className="text-3xl font-extrabold text-amber-400 font-outfit">{pendingCount}</p>
        </div>

        <div className="glass-card p-5 rounded-2xl border-purple-500/20">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-xs font-semibold">In Progress</span>
            <UserCheck className="w-4 h-4 text-purple-400" />
          </div>
          <p className="text-3xl font-extrabold text-purple-400 font-outfit">{inProgressCount}</p>
        </div>

        <div className="glass-card p-5 rounded-2xl border-emerald-500/20">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-xs font-semibold">Resolved</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          </div>
          <p className="text-3xl font-extrabold text-emerald-400 font-outfit">{resolvedCount}</p>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="glass-panel p-4 rounded-2xl border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="relative w-full md:w-96">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by Title, ID, or Location (e.g. ECE Lab 2)..."
            className="w-full pl-10 pr-4 py-2 rounded-xl glass-input text-xs"
          />
        </div>

        <div className="flex items-center gap-3 w-full md:w-auto">
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="px-3 py-2 rounded-xl glass-input text-xs bg-slate-900 text-slate-200"
          >
            <option value="All">All Statuses</option>
            <option value="Pending">Pending</option>
            <option value="In Progress">In Progress</option>
            <option value="Resolved">Resolved</option>
          </select>

          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="px-3 py-2 rounded-xl glass-input text-xs bg-slate-900 text-slate-200"
          >
            <option value="All">All Categories</option>
            <option value="Laboratory Equipment">Laboratory Equipment</option>
            <option value="Classroom">Classroom</option>
            <option value="Internet/Wi-Fi">Internet/Wi-Fi</option>
            <option value="Electrical">Electrical</option>
            <option value="Hostel">Hostel</option>
            <option value="Cleanliness">Cleanliness</option>
            <option value="Water/Sanitation">Water/Sanitation</option>
          </select>
        </div>
      </div>

      {/* Complaints List Grid */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-white font-outfit flex items-center justify-between">
          <span>My Complaints & Trackers</span>
          <span className="text-xs font-normal text-slate-400">Showing {filteredComplaints.length} reports</span>
        </h2>

        {filteredComplaints.length === 0 ? (
          <div className="glass-card p-12 text-center rounded-3xl border-dashed border-white/10 space-y-3">
            <AlertCircle className="w-10 h-10 text-slate-500 mx-auto" />
            <p className="text-base font-semibold text-slate-300">No complaints matching filter</p>
            <p className="text-xs text-slate-500">Try adjusting search term or submit a new report.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredComplaints.map((item) => (
              <div 
                key={item.id} 
                className="glass-card p-6 rounded-3xl border-white/10 space-y-5 flex flex-col justify-between hover:border-indigo-500/40 transition-all"
              >
                <div className="space-y-3">
                  
                  {/* Top Badges */}
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono font-bold text-indigo-400 bg-indigo-500/10 px-2.5 py-1 rounded-lg border border-indigo-500/20">
                        {item.id}
                      </span>
                      <span className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-slate-800 text-slate-300 border border-white/5">
                        {item.category}
                      </span>
                    </div>

                    <span className={`text-xs font-bold px-3 py-1 rounded-full border ${
                      item.priority === 'Critical' ? 'bg-rose-950/80 border-rose-500/40 text-rose-300' :
                      item.priority === 'High' ? 'bg-amber-950/80 border-amber-500/40 text-amber-300' :
                      'bg-indigo-950/80 border-indigo-500/40 text-indigo-300'
                    }`}>
                      {item.priority} Priority
                    </span>
                  </div>

                  {/* Title & Location */}
                  <div>
                    <h3 className="text-lg font-bold text-white leading-snug hover:text-indigo-300 cursor-pointer" onClick={() => setSelectedComplaint(item)}>
                      {item.title}
                    </h3>
                    <p className="text-xs text-slate-400 mt-1 flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-indigo-400 shrink-0" /> {item.location}
                    </p>
                  </div>

                  {/* Description preview */}
                  <p className="text-xs text-slate-300 line-clamp-2 leading-relaxed">
                    {item.description}
                  </p>

                  {/* AI Triage Summary Box */}
                  {item.aiAnalysis && (
                    <div className="p-3 rounded-xl bg-slate-900/80 border border-white/5 space-y-1 text-xs">
                      <div className="flex items-center justify-between text-[11px] font-semibold text-slate-400">
                        <span className="flex items-center gap-1 text-indigo-300">
                          <Sparkles className="w-3 h-3" /> AI Summary & ETA
                        </span>
                        <span className="text-slate-400">Est: {item.aiAnalysis.estimatedHours || 12} hrs</span>
                      </div>
                      <p className="text-slate-300 text-[11px] font-medium">{item.aiAnalysis.summary}</p>
                    </div>
                  )}

                  {/* Status Progress Step Indicator */}
                  <div className="pt-2 border-t border-white/5">
                    <div className="flex items-center justify-between text-[11px] font-semibold mb-2">
                      <span className="text-slate-400">Status Tracker</span>
                      <span className={`capitalize ${
                        item.status === 'Resolved' ? 'text-emerald-400' :
                        item.status === 'In Progress' ? 'text-purple-400' : 'text-amber-400'
                      }`}>
                        {item.status}
                      </span>
                    </div>

                    <div className="grid grid-cols-3 gap-1 text-center">
                      <div className={`p-1.5 rounded-lg text-[10px] font-bold ${
                        ['Pending', 'In Progress', 'Resolved'].includes(item.status) ? 'bg-indigo-600/30 text-indigo-300 border border-indigo-500/40' : 'bg-slate-800 text-slate-500'
                      }`}>
                        1. Submitted
                      </div>
                      <div className={`p-1.5 rounded-lg text-[10px] font-bold ${
                        ['In Progress', 'Resolved'].includes(item.status) ? 'bg-purple-600/30 text-purple-300 border border-purple-500/40' : 'bg-slate-800 text-slate-500'
                      }`}>
                        2. In Progress
                      </div>
                      <div className={`p-1.5 rounded-lg text-[10px] font-bold ${
                        item.status === 'Resolved' ? 'bg-emerald-600/30 text-emerald-300 border border-emerald-500/40' : 'bg-slate-800 text-slate-500'
                      }`}>
                        3. Fixed
                      </div>
                    </div>
                  </div>

                  {/* Feedback Display if already submitted */}
                  {item.feedback && (
                    <div className="p-3 rounded-xl bg-emerald-950/30 border border-emerald-500/30 space-y-1">
                      <div className="flex items-center gap-1 text-amber-400 text-xs font-bold">
                        {Array.from({ length: item.feedback.rating }).map((_, i) => (
                          <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                        ))}
                        <span className="text-slate-300 ml-1 text-[11px]">({item.feedback.rating}/5 Rated)</span>
                      </div>
                      <p className="text-[11px] text-slate-300 italic">"{item.feedback.comment}"</p>
                    </div>
                  )}

                </div>

                {/* Card Action Footer */}
                <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-2">
                  <button
                    onClick={() => setSelectedComplaint(item)}
                    className="flex items-center gap-1 text-xs font-semibold text-indigo-400 hover:text-indigo-300"
                  >
                    View Timeline & Details <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>

                  {item.status === 'Resolved' && !item.feedback && (
                    <button
                      onClick={() => setRatingModalComplaint(item)}
                      className="px-3 py-1.5 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/40 text-xs font-bold transition-all flex items-center gap-1"
                    >
                      <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" /> Rate Fix
                    </button>
                  )}
                </div>

              </div>
            ))}
          </div>
        )}
      </div>

      {/* RATING & REVIEW MODAL */}
      {ratingModalComplaint && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
          <div className="w-full max-w-md glass-panel p-6 rounded-3xl border border-white/10 shadow-2xl space-y-5">
            <h3 className="text-xl font-bold text-white font-outfit">Rate Resolution Quality</h3>
            <p className="text-xs text-slate-300">
              How satisfied are you with the resolution of: <strong>{ratingModalComplaint.title}</strong>?
            </p>

            <form onSubmit={handleFeedbackSubmit} className="space-y-4">
              
              {/* Star selector */}
              <div className="flex items-center justify-center gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    type="button"
                    key={star}
                    onClick={() => setStarValue(star)}
                    className="p-1 hover:scale-110 transition-transform"
                  >
                    <Star className={`w-8 h-8 ${star <= starValue ? 'text-amber-400 fill-amber-400' : 'text-slate-600'}`} />
                  </button>
                ))}
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Feedback Comment</label>
                <textarea
                  rows={3}
                  value={commentValue}
                  onChange={(e) => setCommentValue(e.target.value)}
                  placeholder="Share feedback on resolution speed, technician behavior, or fix quality..."
                  className="w-full px-4 py-2.5 rounded-xl glass-input text-xs"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setRatingModalComplaint(null)}
                  className="px-4 py-2 rounded-xl text-slate-400 hover:bg-slate-800 text-xs font-semibold"
                >
                  Skip
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs shadow-lg shadow-amber-500/20"
                >
                  Submit Rating
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
}

import React from 'react';
import { useApp } from '../context/AppContext';
import { 
  X, 
  MapPin, 
  Clock, 
  User, 
  Sparkles, 
  Bot, 
  FileText, 
  CheckCircle2, 
  AlertTriangle, 
  Star, 
  ShieldCheck,
  Building2,
  Calendar
} from 'lucide-react';

export default function ComplaintDetailModal() {
  const { selectedComplaint, setSelectedComplaint } = useApp();

  if (!selectedComplaint) return null;

  const item = selectedComplaint;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in">
      <div className="w-full max-w-3xl glass-panel rounded-3xl border border-white/10 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
        
        {/* Header */}
        <div className="p-6 border-b border-white/10 flex items-center justify-between bg-slate-900/80">
          <div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-sm font-bold text-indigo-400 bg-indigo-500/10 px-2.5 py-0.5 rounded-md border border-indigo-500/20">
                {item.id}
              </span>
              <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full border ${
                item.priority === 'Critical' ? 'bg-rose-950/80 border-rose-500/40 text-rose-300' :
                item.priority === 'High' ? 'bg-amber-950/80 border-amber-500/40 text-amber-300' :
                'bg-indigo-950/80 border-indigo-500/40 text-indigo-300'
              }`}>
                {item.priority} Priority
              </span>
              <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${
                item.status === 'Resolved' ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' :
                item.status === 'In Progress' ? 'bg-purple-500/20 text-purple-300 border border-purple-500/30' :
                'bg-amber-500/20 text-amber-300 border border-amber-500/30'
              }`}>
                {item.status}
              </span>
            </div>
            <h2 className="text-xl font-bold text-white font-outfit mt-2">{item.title}</h2>
          </div>

          <button
            onClick={() => setSelectedComplaint(null)}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1 text-xs">
          
          {/* Metadata Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-3 rounded-2xl bg-slate-900/60 border border-white/5 space-y-0.5">
              <p className="text-[11px] text-slate-400 font-semibold flex items-center gap-1">
                <User className="w-3 h-3 text-indigo-400" /> Student
              </p>
              <p className="font-bold text-slate-200">{item.studentName}</p>
              <p className="text-[10px] text-slate-400">Roll: {item.studentRoll}</p>
            </div>

            <div className="p-3 rounded-2xl bg-slate-900/60 border border-white/5 space-y-0.5">
              <p className="text-[11px] text-slate-400 font-semibold flex items-center gap-1">
                <Building2 className="w-3 h-3 text-purple-400" /> Department
              </p>
              <p className="font-bold text-purple-300 truncate">{item.assignedDepartment}</p>
              <p className="text-[10px] text-slate-400">Staff: {item.assignedStaff || 'Unassigned'}</p>
            </div>

            <div className="p-3 rounded-2xl bg-slate-900/60 border border-white/5 space-y-0.5">
              <p className="text-[11px] text-slate-400 font-semibold flex items-center gap-1">
                <MapPin className="w-3 h-3 text-emerald-400" /> Location
              </p>
              <p className="font-bold text-slate-200 truncate">{item.location}</p>
              <p className="text-[10px] text-slate-400">Category: {item.category}</p>
            </div>

            <div className="p-3 rounded-2xl bg-slate-900/60 border border-white/5 space-y-0.5">
              <p className="text-[11px] text-slate-400 font-semibold flex items-center gap-1">
                <Calendar className="w-3 h-3 text-amber-400" /> Logged Date
              </p>
              <p className="font-bold text-slate-200">
                {new Date(item.createdAt).toLocaleDateString()}
              </p>
              <p className="text-[10px] text-slate-400">
                {new Date(item.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </p>
            </div>
          </div>

          {/* Description */}
          <div className="space-y-1">
            <h4 className="font-bold text-slate-200">Detailed Complaint Description</h4>
            <p className="text-slate-300 text-xs leading-relaxed bg-slate-900/40 p-3.5 rounded-xl border border-white/5">
              {item.description}
            </p>
          </div>

          {/* Evidence Preview */}
          {item.evidenceUrl && (
            <div className="space-y-1.5">
              <h4 className="font-bold text-slate-200">Uploaded Evidence Photo</h4>
              <img 
                src={item.evidenceUrl} 
                alt="Evidence" 
                className="w-full h-48 object-cover rounded-2xl border border-white/10 shadow-lg"
              />
            </div>
          )}

          {/* AI Intelligence Breakdown */}
          {item.aiAnalysis && (
            <div className="p-4 rounded-2xl bg-slate-900/90 border border-indigo-500/30 space-y-3">
              <div className="flex items-center justify-between text-indigo-300 font-bold border-b border-white/10 pb-2">
                <span className="flex items-center gap-1.5">
                  <Bot className="w-4 h-4 text-indigo-400" /> AI Classification & Diagnostic Engine
                </span>
                <span className="text-[11px] text-indigo-300 bg-indigo-500/20 px-2.5 py-0.5 rounded-full">
                  Urgency: {item.aiAnalysis.sentiment} ({item.aiAnalysis.urgencyScore}/100)
                </span>
              </div>

              <div className="space-y-2">
                <div>
                  <p className="text-[11px] font-bold text-slate-400">Executive Staff Summary:</p>
                  <p className="text-slate-200 font-medium">{item.aiAnalysis.summary}</p>
                </div>
                <div className="border-t border-white/5 pt-2">
                  <p className="text-[11px] font-bold text-purple-300">Suggested Action Plan:</p>
                  <p className="text-slate-300 leading-relaxed">{item.aiAnalysis.suggestedAction}</p>
                </div>
              </div>
            </div>
          )}

          {/* Status Timeline History */}
          <div className="space-y-2">
            <h4 className="font-bold text-slate-200 flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-indigo-400" /> Resolution Timeline & Audit Log
            </h4>
            <div className="space-y-2 pl-2 border-l-2 border-indigo-500/30">
              {item.timeline && item.timeline.map((t, idx) => (
                <div key={idx} className="relative pl-4 space-y-0.5">
                  <div className="absolute -left-[21px] top-1 w-2.5 h-2.5 rounded-full bg-indigo-500 border-2 border-slate-900" />
                  <div className="flex items-center justify-between">
                    <p className="font-bold text-slate-100">{t.title}</p>
                    <span className="text-[10px] text-slate-500">
                      {new Date(t.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                  {t.description && <p className="text-[11px] text-slate-400">{t.description}</p>}
                  <p className="text-[10px] text-indigo-400 font-medium">By: {t.actor}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Resolution Proof Photo if available */}
          {item.resolutionProofUrl && (
            <div className="p-4 rounded-2xl bg-emerald-950/30 border border-emerald-500/30 space-y-2">
              <h4 className="font-bold text-emerald-300 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Resolution Proof & Fix Verification
              </h4>
              <p className="text-slate-300 text-xs">{item.resolutionNotes}</p>
              <img 
                src={item.resolutionProofUrl} 
                alt="Proof of resolution" 
                className="w-full h-44 object-cover rounded-xl border border-emerald-500/30"
              />
            </div>
          )}

          {/* Student Feedback if available */}
          {item.feedback && (
            <div className="p-4 rounded-2xl bg-amber-950/30 border border-amber-500/30 space-y-1">
              <div className="flex items-center gap-1 text-amber-400 font-bold">
                {Array.from({ length: item.feedback.rating }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400" />
                ))}
                <span className="text-slate-200 text-xs ml-1 font-semibold">({item.feedback.rating}/5 Student Rating)</span>
              </div>
              <p className="text-xs text-slate-300 italic">"{item.feedback.comment}"</p>
            </div>
          )}

        </div>

        {/* Footer */}
        <div className="p-4 border-t border-white/10 bg-slate-900/60 flex items-center justify-end">
          <button
            onClick={() => setSelectedComplaint(null)}
            className="px-5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs"
          >
            Close
          </button>
        </div>

      </div>
    </div>
  );
}

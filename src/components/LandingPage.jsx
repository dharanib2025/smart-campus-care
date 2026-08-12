import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { analyzeComplaintFull } from '../utils/aiEngine';
import { 
  Sparkles, 
  Bot, 
  Zap, 
  ShieldAlert, 
  ArrowRight, 
  CheckCircle2, 
  Building, 
  Clock, 
  Users, 
  TrendingUp, 
  Play, 
  Layers,
  HelpCircle,
  FileCheck,
  AlertTriangle
} from 'lucide-react';

export default function LandingPage() {
  const { switchRole, setIsSubmitModalOpen, complaints } = useApp();

  // Sandbox State
  const [sandboxTitle, setSandboxTitle] = useState("The projector in ECE Lab 2 is not working.");
  const [sandboxDesc, setSandboxDesc] = useState("The ceiling mounted projector in ECE Lab 2 fails to turn on during practical sessions. The power LED remains unlit even after checking wall switches.");
  const [sandboxLocation, setSandboxLocation] = useState("ECE Lab 2, Main Engineering Block");
  const [sandboxResult, setSandboxResult] = useState(() => {
    return analyzeComplaintFull(
      "The projector in ECE Lab 2 is not working.",
      "The ceiling mounted projector in ECE Lab 2 fails to turn on during practical sessions. The power LED remains unlit.",
      "ECE Lab 2, Main Engineering Block",
      complaints
    );
  });

  const handleRunSandboxAI = () => {
    const res = analyzeComplaintFull(sandboxTitle, sandboxDesc, sandboxLocation, complaints);
    setSandboxResult(res);
  };

  const loadPresetSandbox = (title, desc, loc) => {
    setSandboxTitle(title);
    setSandboxDesc(desc);
    setSandboxLocation(loc);
    const res = analyzeComplaintFull(title, desc, loc, complaints);
    setSandboxResult(res);
  };

  return (
    <div className="min-h-screen space-y-20 pb-20">
      
      {/* 1. HERO SECTION */}
      <section className="relative pt-12 pb-16 overflow-hidden">
        {/* Glow Effects */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-glow-indigo pointer-events-none opacity-60" />
        <div className="absolute top-1/4 right-10 w-96 h-96 bg-glow-purple pointer-events-none opacity-40" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-8">
          
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel border-indigo-500/30 text-indigo-300 text-xs sm:text-sm font-semibold tracking-wide shadow-xl animate-float">
            <Sparkles className="w-4 h-4 text-indigo-400" />
            <span>Smart Campus Care 2.0 • AI-Driven Resolution Management</span>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white font-outfit max-w-4xl mx-auto leading-[1.15]">
            Transform Campus Issue Reporting with{' '}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400">
              AI Intelligence
            </span>
          </h1>

          <p className="max-w-2xl mx-auto text-slate-300 text-base sm:text-lg leading-relaxed">
            A centralized platform for students to report issues, track resolutions in real-time, 
            and enable department staff & campus administrators to prioritize and resolve problems efficiently.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <button
              onClick={() => {
                switchRole('student');
                setIsSubmitModalOpen(true);
              }}
              className="flex items-center gap-2 px-7 py-3.5 rounded-xl bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-700 text-white font-bold text-sm shadow-xl shadow-indigo-600/30 hover:scale-105 transition-all duration-200"
            >
              <Zap className="w-4 h-4" /> Report an Issue Now
            </button>

            <button
              onClick={() => switchRole('admin')}
              className="flex items-center gap-2 px-7 py-3.5 rounded-xl glass-card hover:bg-slate-800/80 text-slate-200 font-semibold text-sm border border-white/10 hover:border-white/20 transition-all"
            >
              Explore Admin Portal <ArrowRight className="w-4 h-4 text-slate-400" />
            </button>
          </div>

          {/* Stat Pills */}
          <div className="pt-10 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
            <div className="glass-card p-4 rounded-2xl text-center border-indigo-500/20">
              <p className="text-2xl sm:text-3xl font-extrabold text-indigo-400 font-outfit">100%</p>
              <p className="text-xs text-slate-400 font-medium">Automated Triage</p>
            </div>
            <div className="glass-card p-4 rounded-2xl text-center border-purple-500/20">
              <p className="text-2xl sm:text-3xl font-extrabold text-purple-400 font-outfit">&lt; 12 hrs</p>
              <p className="text-xs text-slate-400 font-medium">Avg Resolution Time</p>
            </div>
            <div className="glass-card p-4 rounded-2xl text-center border-emerald-500/20">
              <p className="text-2xl sm:text-3xl font-extrabold text-emerald-400 font-outfit">11</p>
              <p className="text-xs text-slate-400 font-medium">Campus Categories</p>
            </div>
            <div className="glass-card p-4 rounded-2xl text-center border-amber-500/20">
              <p className="text-2xl sm:text-3xl font-extrabold text-amber-400 font-outfit">98.4%</p>
              <p className="text-xs text-slate-400 font-medium">Student Satisfaction</p>
            </div>
          </div>

        </div>
      </section>

      {/* 2. INTERACTIVE LIVE AI SANDBOX DEMO */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-panel p-6 sm:p-8 rounded-3xl border-indigo-500/30 relative overflow-hidden shadow-2xl">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-6 pb-6 border-b border-white/10">
            <div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 text-xs font-semibold mb-2">
                <Bot className="w-3.5 h-3.5 text-indigo-400" /> Interactive AI Simulator
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-outfit">
                Test the AI Complaint Classifier
              </h2>
              <p className="text-sm text-slate-400 mt-1">
                Type any campus issue below or choose a sample test scenario to see real-time classification, priority prediction, and staff action steps.
              </p>
            </div>

            {/* Presets */}
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => loadPresetSandbox(
                  "The projector in ECE Lab 2 is not working.",
                  "The ceiling mounted projector in ECE Lab 2 fails to turn on during practical sessions. The power LED remains unlit even after checking wall switches.",
                  "ECE Lab 2, Main Engineering Block"
                )}
                className="px-3 py-1.5 rounded-lg bg-indigo-600/30 hover:bg-indigo-600/50 text-indigo-200 border border-indigo-500/40 text-xs font-semibold transition-all flex items-center gap-1.5"
              >
                <Play className="w-3 h-3 text-indigo-400" /> ECE Lab 2 Projector (Required Demo)
              </button>
              <button
                onClick={() => loadPresetSandbox(
                  "Wi-Fi connection down in Central Library",
                  "Access points dropping signal every 5 minutes in reading room.",
                  "Central Library 2nd Floor"
                )}
                className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 border border-white/10 text-xs font-semibold transition-all"
              >
                Wi-Fi Drop
              </button>
              <button
                onClick={() => loadPresetSandbox(
                  "Water pipe burst in Hostel Block C",
                  "Flooding corridor near room 304 near switchboard.",
                  "Hostel Block C"
                )}
                className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 border border-white/10 text-xs font-semibold transition-all"
              >
                Water Leak
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Input Form Column */}
            <div className="lg:col-span-6 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Complaint Title</label>
                <input
                  type="text"
                  value={sandboxTitle}
                  onChange={(e) => setSandboxTitle(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl glass-input text-sm"
                  placeholder="e.g. The projector in ECE Lab 2 is not working."
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Location / Classroom / Lab</label>
                <input
                  type="text"
                  value={sandboxLocation}
                  onChange={(e) => setSandboxLocation(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl glass-input text-sm"
                  placeholder="e.g. ECE Lab 2, Main Engineering Block"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Detailed Description</label>
                <textarea
                  rows={3}
                  value={sandboxDesc}
                  onChange={(e) => setSandboxDesc(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl glass-input text-sm"
                  placeholder="Explain what happened..."
                />
              </div>

              <button
                onClick={handleRunSandboxAI}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold text-sm shadow-lg shadow-indigo-600/30 hover:opacity-95 transition-all flex items-center justify-center gap-2"
              >
                <Bot className="w-4 h-4" /> Run AI Triage Engine
              </button>
            </div>

            {/* AI Output Card Column */}
            <div className="lg:col-span-6">
              {sandboxResult && (
                <div className="p-5 rounded-2xl glass-card border-indigo-500/30 space-y-4 bg-slate-900/80 shadow-2xl">
                  <div className="flex items-center justify-between border-b border-white/10 pb-3">
                    <span className="text-xs font-bold uppercase tracking-wider text-indigo-400 flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5" /> AI Analysis Results
                    </span>
                    <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                      Status: Pending
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-3 rounded-xl bg-slate-800/60 border border-white/5">
                      <p className="text-[11px] text-slate-400 font-medium">Category</p>
                      <p className="text-sm font-bold text-white mt-0.5">{sandboxResult.category}</p>
                    </div>

                    <div className="p-3 rounded-xl bg-slate-800/60 border border-white/5">
                      <p className="text-[11px] text-slate-400 font-medium">Predicted Priority</p>
                      <p className={`text-sm font-bold mt-0.5 ${
                        sandboxResult.priority === 'Critical' ? 'text-rose-400' :
                        sandboxResult.priority === 'High' ? 'text-amber-400' :
                        sandboxResult.priority === 'Medium' ? 'text-indigo-400' : 'text-emerald-400'
                      }`}>
                        {sandboxResult.priority}
                      </p>
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-800/60 border border-white/5">
                    <p className="text-[11px] text-slate-400 font-medium">Recommended Department</p>
                    <p className="text-sm font-bold text-indigo-300 mt-0.5">{sandboxResult.department}</p>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-800/60 border border-white/5">
                    <p className="text-[11px] text-slate-400 font-medium">Urgency & Sentiment</p>
                    <p className="text-xs font-semibold text-slate-200 mt-0.5">{sandboxResult.sentiment}</p>
                  </div>

                  <div className="p-3.5 rounded-xl bg-indigo-950/40 border border-indigo-500/30 space-y-1.5">
                    <p className="text-xs font-bold text-indigo-300 flex items-center gap-1.5">
                      <FileCheck className="w-3.5 h-3.5" /> AI Executive Staff Summary
                    </p>
                    <p className="text-xs text-slate-300 leading-relaxed">{sandboxResult.summary}</p>
                  </div>

                  <div className="p-3.5 rounded-xl bg-purple-950/40 border border-purple-500/30 space-y-1.5">
                    <p className="text-xs font-bold text-purple-300 flex items-center gap-1.5">
                      <Zap className="w-3.5 h-3.5" /> Suggested Action Plan
                    </p>
                    <p className="text-xs text-slate-300 leading-relaxed">{sandboxResult.suggestedAction}</p>
                  </div>
                </div>
              )}
            </div>

          </div>
        </div>
      </section>

      {/* 3. HOW IT WORKS WORKFLOW */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center space-y-3">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-outfit">How Smart Campus Care Works</h2>
          <p className="text-slate-400 max-w-xl mx-auto text-sm">
            End-to-end automated workflow connecting students, staff technicians, and campus leaders.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="glass-card p-6 rounded-2xl border-white/10 space-y-3 relative">
            <div className="w-10 h-10 rounded-xl bg-indigo-600/30 text-indigo-400 flex items-center justify-center font-bold text-lg">1</div>
            <h3 className="font-bold text-slate-100 text-base">Student Reports Issue</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Student enters complaint description, selects campus location, and uploads photo/video evidence.
            </p>
          </div>

          <div className="glass-card p-6 rounded-2xl border-white/10 space-y-3 relative">
            <div className="w-10 h-10 rounded-xl bg-purple-600/30 text-purple-400 flex items-center justify-center font-bold text-lg">2</div>
            <h3 className="font-bold text-slate-100 text-base">AI Classification & Triage</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              AI auto-detects category, assigns priority (Low to Critical), checks duplicates, and routes to responsible department.
            </p>
          </div>

          <div className="glass-card p-6 rounded-2xl border-white/10 space-y-3 relative">
            <div className="w-10 h-10 rounded-xl bg-amber-600/30 text-amber-400 flex items-center justify-center font-bold text-lg">3</div>
            <h3 className="font-bold text-slate-100 text-base">Staff Resolves & Proofs</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Department staff accept complaint, update status (In Progress → Resolved), and upload photo proof of resolution.
            </p>
          </div>

          <div className="glass-card p-6 rounded-2xl border-white/10 space-y-3 relative">
            <div className="w-10 h-10 rounded-xl bg-emerald-600/30 text-emerald-400 flex items-center justify-center font-bold text-lg">4</div>
            <h3 className="font-bold text-slate-100 text-base">Feedback & Analytics</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Student rates the service while admin dashboard analyzes resolution rates, recurring hotspots, and department SLAs.
            </p>
          </div>
        </div>
      </section>

      {/* 4. PLATFORM FEATURES & BENEFIT ROLES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Student Benefits */}
          <div className="glass-card p-6 rounded-3xl border-indigo-500/20 space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-indigo-600/20 text-indigo-400 flex items-center justify-center">
              <Users className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white font-outfit">For Students</h3>
            <ul className="space-y-2.5 text-xs text-slate-300">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-indigo-400 shrink-0" /> Fast 1-click issue reporting with photo upload
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-indigo-400 shrink-0" /> Real-time resolution ETA & status timeline tracker
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-indigo-400 shrink-0" /> Automated duplicate warning notification
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-indigo-400 shrink-0" /> Post-resolution rating & feedback submission
              </li>
            </ul>
          </div>

          {/* Staff Benefits */}
          <div className="glass-card p-6 rounded-3xl border-purple-500/20 space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-purple-600/20 text-purple-400 flex items-center justify-center">
              <Layers className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white font-outfit">For Department Staff</h3>
            <ul className="space-y-2.5 text-xs text-slate-300">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-purple-400 shrink-0" /> Clean operational queue filtered by department
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-purple-400 shrink-0" /> AI-generated troubleshooting action recommendations
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-purple-400 shrink-0" /> Upload photo proof of completed fix
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-purple-400 shrink-0" /> Status stage management (Pending → In Progress → Resolved)
              </li>
            </ul>
          </div>

          {/* Admin Benefits */}
          <div className="glass-card p-6 rounded-3xl border-emerald-500/20 space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-600/20 text-emerald-400 flex items-center justify-center">
              <TrendingUp className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white font-outfit">For Campus Admins</h3>
            <ul className="space-y-2.5 text-xs text-slate-300">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" /> Chart.js interactive visual analytics
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" /> Recurring hotspot detection (e.g. ECE Lab 2)
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" /> Department workload & SLA monitoring
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" /> Exportable CSV & PDF campus performance reports
              </li>
            </ul>
          </div>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="pt-12 border-t border-white/10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-xs text-slate-500 space-y-2">
        <p className="font-semibold text-slate-400">Smart Campus Care • College Complaint & Resolution System</p>
        <p>© 2026 Smart Campus Care. All rights reserved. Designed for excellence in academic campus administration.</p>
      </footer>

    </div>
  );
}

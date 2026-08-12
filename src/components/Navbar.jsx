import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Building2, 
  Sparkles, 
  GraduationCap, 
  Wrench, 
  ShieldCheck, 
  Globe, 
  Bell, 
  Sun, 
  Moon, 
  Check, 
  PlayCircle,
  RotateCcw
} from 'lucide-react';

export default function Navbar() {
  const { 
    currentRole, 
    switchRole, 
    currentUser, 
    theme, 
    toggleTheme, 
    notifications, 
    markNotificationsRead,
    setIsSubmitModalOpen,
    setSelectedComplaint,
    complaints,
    resetData
  } = useApp();

  const [isNotifOpen, setIsNotifOpen] = useState(false);

  const unreadCount = notifications.filter(n => !n.read).length;

  const handleRunDemoCase = () => {
    // Find or open the demo ECE Lab 2 projector complaint
    const demo = complaints.find(c => c.id === 'SCC-2026-1001') || complaints[0];
    if (demo) {
      setSelectedComplaint(demo);
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full glass-panel border-b border-white/10 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        
        {/* Brand Logo */}
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => switchRole('landing')}>
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-purple-600 to-pink-500 flex items-center justify-center shadow-lg shadow-indigo-500/25">
            <Building2 className="w-5 h-5 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-lg tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-100 to-indigo-200 font-outfit">
                Smart Campus Care
              </span>
              <span className="inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                <Sparkles className="w-2.5 h-2.5" /> AI Powered
              </span>
            </div>
            <p className="text-[11px] text-slate-400 hidden sm:block">College Complaint & Resolution Platform</p>
          </div>
        </div>

        {/* Role Switcher Toolbar */}
        <div className="hidden md:flex items-center p-1 rounded-xl bg-slate-900/80 border border-white/10 shadow-inner">
          <button
            onClick={() => switchRole('landing')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              currentRole === 'landing' 
                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/30' 
                : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
            }`}
          >
            <Globe className="w-3.5 h-3.5" /> Home
          </button>
          
          <button
            onClick={() => switchRole('student')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              currentRole === 'student' 
                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/30' 
                : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
            }`}
          >
            <GraduationCap className="w-3.5 h-3.5" /> Student
          </button>

          <button
            onClick={() => switchRole('staff')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              currentRole === 'staff' 
                ? 'bg-purple-600 text-white shadow-md shadow-purple-500/30' 
                : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
            }`}
          >
            <Wrench className="w-3.5 h-3.5" /> Staff
          </button>

          <button
            onClick={() => switchRole('admin')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              currentRole === 'admin' 
                ? 'bg-emerald-600 text-white shadow-md shadow-emerald-500/30' 
                : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5" /> Admin
          </button>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-3">
          
          {/* Quick Demo Test Case launcher */}
          <button
            onClick={handleRunDemoCase}
            title="Inspect Demo Complaint: ECE Lab 2 Projector"
            className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500/15 text-amber-300 border border-amber-500/30 hover:bg-amber-500/25 transition-all text-xs font-semibold"
          >
            <PlayCircle className="w-3.5 h-3.5 text-amber-400" />
            <span>Demo Test Case</span>
          </button>

          {/* Reset seed data */}
          <button
            onClick={resetData}
            title="Reset dataset to initial state"
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800/60 border border-white/5 transition-all"
          >
            <RotateCcw className="w-4 h-4" />
          </button>

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800/60 border border-white/5 transition-all"
            title="Toggle Dark / Light Theme"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-indigo-400" />}
          </button>

          {/* Notifications Dropdown */}
          <div className="relative">
            <button
              onClick={() => {
                setIsNotifOpen(!isNotifOpen);
                if (!isNotifOpen) markNotificationsRead();
              }}
              className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800/60 border border-white/5 relative transition-all"
            >
              <Bell className="w-4 h-4" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-rose-500 text-[10px] font-bold text-white flex items-center justify-center animate-pulse">
                  {unreadCount}
                </span>
              )}
            </button>

            {isNotifOpen && (
              <div className="absolute right-0 mt-2 w-80 sm:w-96 rounded-2xl glass-panel border border-white/10 shadow-2xl p-4 z-50 animate-in fade-in slide-in-from-top-2">
                <div className="flex items-center justify-between mb-3 pb-2 border-b border-white/10">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-2">
                    <Bell className="w-3.5 h-3.5 text-indigo-400" /> Activity Notifications
                  </h4>
                  <button 
                    onClick={markNotificationsRead}
                    className="text-[11px] text-indigo-400 hover:text-indigo-300 flex items-center gap-1 font-medium"
                  >
                    <Check className="w-3 h-3" /> Mark all read
                  </button>
                </div>
                
                <div className="space-y-2.5 max-h-72 overflow-y-auto pr-1">
                  {notifications.map(n => (
                    <div 
                      key={n.id} 
                      className={`p-2.5 rounded-xl border text-xs transition-all ${
                        n.read ? 'bg-slate-900/40 border-white/5 text-slate-400' : 'bg-indigo-950/40 border-indigo-500/30 text-slate-200'
                      }`}
                    >
                      <div className="font-semibold text-slate-200 mb-0.5">{n.title}</div>
                      <div className="text-[11px] leading-relaxed text-slate-300">{n.message}</div>
                      <div className="mt-1 text-[10px] text-slate-500">
                        {new Date(n.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* User Profile Pill */}
          <div className="hidden sm:flex items-center gap-2 pl-2 border-l border-white/10">
            <img 
              src={currentUser.avatar} 
              alt={currentUser.name} 
              className="w-8 h-8 rounded-full object-cover border border-indigo-500/40"
            />
            <div className="text-left leading-tight">
              <p className="text-xs font-semibold text-slate-200">{currentUser.name}</p>
              <p className="text-[10px] text-indigo-400 font-medium capitalize">{currentRole} Portal</p>
            </div>
          </div>

        </div>

      </div>

      {/* Mobile Role Bar */}
      <div className="md:hidden flex items-center justify-around py-2 px-4 bg-slate-900/95 border-t border-white/5 text-xs">
        <button 
          onClick={() => switchRole('landing')} 
          className={`px-3 py-1 rounded-lg font-semibold ${currentRole === 'landing' ? 'bg-indigo-600 text-white' : 'text-slate-400'}`}
        >
          Landing
        </button>
        <button 
          onClick={() => switchRole('student')} 
          className={`px-3 py-1 rounded-lg font-semibold ${currentRole === 'student' ? 'bg-indigo-600 text-white' : 'text-slate-400'}`}
        >
          Student
        </button>
        <button 
          onClick={() => switchRole('staff')} 
          className={`px-3 py-1 rounded-lg font-semibold ${currentRole === 'staff' ? 'bg-purple-600 text-white' : 'text-slate-400'}`}
        >
          Staff
        </button>
        <button 
          onClick={() => switchRole('admin')} 
          className={`px-3 py-1 rounded-lg font-semibold ${currentRole === 'admin' ? 'bg-emerald-600 text-white' : 'text-slate-400'}`}
        >
          Admin
        </button>
      </div>

    </header>
  );
}

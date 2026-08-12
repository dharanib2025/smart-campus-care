import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import Navbar from './components/Navbar';
import LandingPage from './components/LandingPage';
import StudentPortal from './components/StudentPortal';
import StaffPortal from './components/StaffPortal';
import AdminPortal from './components/AdminPortal';
import NewComplaintModal from './components/NewComplaintModal';
import ComplaintDetailModal from './components/ComplaintDetailModal';
import Toast from './components/Toast';

function AppContent() {
  const { currentRole } = useApp();

  return (
    <div className="min-h-screen bg-[#090d16] text-slate-100 flex flex-col font-sans selection:bg-indigo-500 selection:text-white">
      <Navbar />

      <main className="flex-1">
        {currentRole === 'landing' && <LandingPage />}
        {currentRole === 'student' && <StudentPortal />}
        {currentRole === 'staff' && <StaffPortal />}
        {currentRole === 'admin' && <AdminPortal />}
      </main>

      <NewComplaintModal />
      <ComplaintDetailModal />
      <Toast />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

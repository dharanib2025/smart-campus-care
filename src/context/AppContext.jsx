import React, { createContext, useContext, useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { INITIAL_COMPLAINTS, INITIAL_USERS, DEPARTMENTS } from '../utils/seedData';
import { analyzeComplaintFull } from '../utils/aiEngine';

const AppContext = createContext();

const STORAGE_KEY_COMPLAINTS = 'scc_complaints_v1';
const STORAGE_KEY_NOTIFS = 'scc_notifications_v1';
const STORAGE_KEY_ROLE = 'scc_current_role_v1';
const STORAGE_KEY_THEME = 'scc_theme_v1';

export function AppProvider({ children }) {
  // 1. Role & User State ('landing', 'student', 'staff', 'admin')
  const [currentRole, setCurrentRole] = useState(() => {
    return localStorage.getItem(STORAGE_KEY_ROLE) || 'student';
  });

  const [theme, setTheme] = useState(() => {
    return localStorage.getItem(STORAGE_KEY_THEME) || 'dark';
  });

  // Current logged in user profile mapping based on role
  const currentUser = React.useMemo(() => {
    if (currentRole === 'staff') return INITIAL_USERS.find(u => u.role === 'staff') || INITIAL_USERS[2];
    if (currentRole === 'admin') return INITIAL_USERS.find(u => u.role === 'admin') || INITIAL_USERS[4];
    return INITIAL_USERS.find(u => u.role === 'student') || INITIAL_USERS[0];
  }, [currentRole]);

  // 2. Complaints Data State
  const [complaints, setComplaints] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_COMPLAINTS);
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error('Failed to parse saved complaints', e);
    }
    return INITIAL_COMPLAINTS;
  });

  // 3. Notifications State
  const [notifications, setNotifications] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_NOTIFS);
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error('Failed to parse notifications', e);
    }
    return [
      {
        id: 'n_1',
        title: 'Welcome to Smart Campus Care!',
        message: 'AI Complaint Triage & Tracking System is active.',
        timestamp: new Date().toISOString(),
        read: false,
        type: 'info'
      },
      {
        id: 'n_2',
        title: 'Status Update: SCC-2026-1002',
        message: 'Your Wi-Fi complaint is now In Progress with Network Team.',
        timestamp: new Date(Date.now() - 3600000 * 2).toISOString(),
        read: false,
        type: 'status'
      }
    ];
  });

  // 4. Modal / Detail Selected Complaint
  const [selectedComplaint, setSelectedComplaint] = useState(null);
  const [isSubmitModalOpen, setIsSubmitModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);

  // Sync to LocalStorage & HTML Theme Class
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_COMPLAINTS, JSON.stringify(complaints));
  }, [complaints]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_NOTIFS, JSON.stringify(notifications));
  }, [notifications]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_ROLE, currentRole);
  }, [currentRole]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_THEME, theme);
    if (theme === 'light') {
      document.body.classList.add('light-mode');
    } else {
      document.body.classList.remove('light-mode');
    }
  }, [theme]);

  // Toast Helper
  const showToast = (message, type = 'success') => {
    setToastMessage({ message, type, id: Date.now() });
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  // Toggle Theme
  const toggleTheme = () => {
    setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));
  };

  // Switch Active User Role
  const switchRole = (newRole) => {
    setCurrentRole(newRole);
    showToast(`Switched role view to ${newRole.toUpperCase()}`, 'info');
  };

  // Submit New Complaint with full AI Pipeline
  const createComplaint = (formData) => {
    const aiResults = analyzeComplaintFull(
      formData.title,
      formData.description,
      formData.location,
      complaints
    );

    const newId = `SCC-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const nowIso = new Date().toISOString();

    const newComplaint = {
      id: newId,
      title: formData.title,
      description: formData.description,
      location: formData.location || 'ECE Lab 2, Main Engineering Block',
      category: formData.category || aiResults.category,
      priority: formData.priority || aiResults.priority,
      status: 'Pending',
      assignedDepartment: aiResults.department,
      assignedStaff: null,
      studentName: currentUser.name || 'Rahul Sharma',
      studentRoll: currentUser.rollNo || '21ECE042',
      studentEmail: currentUser.email || 'rahul.sharma@campus.edu',
      createdAt: nowIso,
      updatedAt: nowIso,
      evidenceUrl: formData.evidenceUrl || 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=800',
      evidenceType: formData.evidenceType || 'image',
      aiAnalysis: aiResults,
      timeline: [
        {
          id: `tl_${Date.now()}`,
          title: 'Complaint Logged & AI Triaged',
          description: `Automatically assigned to ${aiResults.department} with ${aiResults.priority} priority. Suggested ETA: ${aiResults.estimatedHours}h.`,
          timestamp: nowIso,
          actor: `${currentUser.name} (Student)`
        }
      ],
      resolutionNotes: null,
      resolutionProofUrl: null,
      feedback: null
    };

    setComplaints(prev => [newComplaint, ...prev]);

    // Push notification
    setNotifications(prev => [
      {
        id: `notif_${Date.now()}`,
        title: `Complaint Submitted (${newId})`,
        message: `AI categorized your report under "${newComplaint.category}" with ${newComplaint.priority} priority.`,
        timestamp: nowIso,
        read: false,
        type: 'success'
      },
      ...prev
    ]);

    showToast(`Complaint ${newId} submitted & AI triaged!`, 'success');
    return newComplaint;
  };

  // Update Status by Staff or Admin
  const updateComplaintStatus = (id, newStatus, staffNotes = '', proofUrl = '') => {
    const nowIso = new Date().toISOString();

    setComplaints(prev =>
      prev.map(c => {
        if (c.id === id) {
          const updatedTimeline = [
            ...c.timeline,
            {
              id: `tl_${Date.now()}`,
              title: `Status updated to ${newStatus}`,
              description: staffNotes || `Status changed from ${c.status} to ${newStatus}.`,
              timestamp: nowIso,
              actor: `${currentUser.name} (${currentUser.role.toUpperCase()})`
            }
          ];

          return {
            ...c,
            status: newStatus,
            updatedAt: nowIso,
            assignedStaff: c.assignedStaff || currentUser.name,
            resolutionNotes: staffNotes || c.resolutionNotes,
            resolutionProofUrl: proofUrl || c.resolutionProofUrl,
            timeline: updatedTimeline
          };
        }
        return c;
      })
    );

    // If Resolved, trigger celebration confetti
    if (newStatus === 'Resolved') {
      try {
        confetti({
          particleCount: 70,
          spread: 60,
          origin: { y: 0.6 }
        });
      } catch (e) {
        console.log('Confetti error', e);
      }

      setNotifications(prev => [
        {
          id: `notif_res_${Date.now()}`,
          title: `Resolution Complete (${id})`,
          message: `Your complaint ${id} has been marked RESOLVED by staff. Please leave your rating & feedback!`,
          timestamp: nowIso,
          read: false,
          type: 'success'
        },
        ...prev
      ]);
      showToast(`Complaint ${id} resolved successfully! 🎉`, 'success');
    } else {
      showToast(`Complaint ${id} updated to ${newStatus}`, 'info');
    }
  };

  // Re-assign Department (Admin)
  const reassignDepartment = (id, newDepartment) => {
    const nowIso = new Date().toISOString();

    setComplaints(prev =>
      prev.map(c => {
        if (c.id === id) {
          return {
            ...c,
            assignedDepartment: newDepartment,
            updatedAt: nowIso,
            timeline: [
              ...c.timeline,
              {
                id: `tl_reassign_${Date.now()}`,
                title: `Department Reassigned`,
                description: `Reassigned to ${newDepartment} by Admin ${currentUser.name}.`,
                timestamp: nowIso,
                actor: `${currentUser.name} (Admin)`
              }
            ]
          };
        }
        return c;
      })
    );
    showToast(`Reassigned ${id} to ${newDepartment}`, 'info');
  };

  // Submit Feedback (Student)
  const submitFeedback = (id, rating, comment) => {
    const nowIso = new Date().toISOString();

    setComplaints(prev =>
      prev.map(c => {
        if (c.id === id) {
          return {
            ...c,
            feedback: {
              rating,
              comment,
              submittedAt: nowIso
            }
          };
        }
        return c;
      })
    );
    showToast(`Thank you for your feedback! ⭐ (${rating}/5)`, 'success');
  };

  // Mark all notifications read
  const markNotificationsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  // Reset to initial seed data
  const resetData = () => {
    setComplaints(INITIAL_COMPLAINTS);
    localStorage.removeItem(STORAGE_KEY_COMPLAINTS);
    showToast('Reset data to initial campus state', 'info');
  };

  const value = {
    currentRole,
    currentUser,
    switchRole,
    theme,
    toggleTheme,
    complaints,
    departments: DEPARTMENTS,
    notifications,
    markNotificationsRead,
    createComplaint,
    updateComplaintStatus,
    reassignDepartment,
    submitFeedback,
    selectedComplaint,
    setSelectedComplaint,
    isSubmitModalOpen,
    setIsSubmitModalOpen,
    toastMessage,
    showToast,
    resetData
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export const useApp = () => useContext(AppContext);

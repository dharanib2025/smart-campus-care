/**
 * Smart Campus Care - Initial Seed Dataset
 * Pre-populated users, departments, and realistic campus complaints.
 */

export const INITIAL_USERS = [
  {
    id: 'usr_student_1',
    name: 'Rahul Sharma',
    email: 'rahul.sharma@campus.edu',
    role: 'student',
    rollNo: '21ECE042',
    department: 'Electronics & Communication Engg',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250'
  },
  {
    id: 'usr_student_2',
    name: 'Priya Patel',
    email: 'priya.patel@campus.edu',
    role: 'student',
    rollNo: '22CSE108',
    department: 'Computer Science Engg',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=250'
  },
  {
    id: 'usr_staff_1',
    name: 'Prof. Vikram Seth',
    email: 'vikram.seth@campus.edu',
    role: 'staff',
    department: 'ECE Maintenance & Labs',
    designation: 'Lab Systems Supervisor',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=250'
  },
  {
    id: 'usr_staff_2',
    name: 'Er. Rajesh Kumar',
    email: 'rajesh.kumar@campus.edu',
    role: 'staff',
    department: 'Electrical Works Dept',
    designation: 'Chief Campus Engineer',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=250'
  },
  {
    id: 'usr_admin_1',
    name: 'Dr. Ananya Sen',
    email: 'ananya.sen@campus.edu',
    role: 'admin',
    designation: 'Dean of Campus Operations',
    department: 'General Administration',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=250'
  }
];

export const DEPARTMENTS = [
  'ECE Maintenance & Labs',
  'IT & Computer Labs Dept',
  'Network & IT Helpdesk',
  'Electrical Works Dept',
  'Hostel Administration & Warden',
  'Estate & Infrastructure Care',
  'Facilities & Sanitation Dept',
  'Campus Transport Cell',
  'Library Services',
  'Campus Security & Safety',
  'General Campus Maintenance'
];

export const CAMPUS_LOCATIONS = [
  'ECE Lab 2, Main Engineering Block',
  'ECE Lab 1, Microprocessor Division',
  'CSE Computer Center - Lab 3',
  'Central Library, 2nd Floor',
  'Hostel Block C, 3rd Floor Corridor',
  'Hostel Block A, Dining Hall',
  'Seminar Hall 1, Admin Complex',
  'Mechanical Block, Ground Floor',
  'Campus Main Gate & Security Post',
  'Campus Bus Stop #2'
];

export const INITIAL_COMPLAINTS = [
  {
    id: 'SCC-2026-1001',
    title: 'The projector in ECE Lab 2 is not working.',
    description: 'The ceiling mounted projector in ECE Lab 2 fails to turn on during practical sessions. The power LED remains unlit even after checking wall switches. Needs urgent repair before tomorrow\'s lab exam.',
    category: 'Laboratory Equipment',
    priority: 'High',
    status: 'Pending',
    assignedDepartment: 'ECE Maintenance & Labs',
    assignedStaff: null,
    location: 'ECE Lab 2, Main Engineering Block',
    studentName: 'Rahul Sharma',
    studentRoll: '21ECE042',
    studentEmail: 'rahul.sharma@campus.edu',
    createdAt: new Date(Date.now() - 3600000 * 3).toISOString(), // 3 hours ago
    updatedAt: new Date(Date.now() - 3600000 * 3).toISOString(),
    evidenceUrl: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=800',
    evidenceType: 'image',
    aiAnalysis: {
      category: 'Laboratory Equipment',
      priority: 'High',
      department: 'ECE Maintenance & Labs',
      sentiment: 'High Urgency ⚠️',
      urgencyScore: 82,
      badgeColor: 'amber',
      summary: 'Projector display failure reported in ECE Lab 2 affecting ongoing practical lab sessions.',
      suggestedAction: 'Inspect projector power supply and connection cables. Check HDMI/VGA port, verify lamp unit lifespan, and replace input cord if power LED is unlit.',
      estimatedHours: 12
    },
    timeline: [
      {
        id: 'tl_1',
        title: 'Complaint Submitted',
        description: 'Submitted by student Rahul Sharma (21ECE042). AI Triage automatically auto-classified category as Laboratory Equipment with High priority.',
        timestamp: new Date(Date.now() - 3600000 * 3).toISOString(),
        actor: 'Rahul Sharma (Student)'
      }
    ],
    resolutionNotes: null,
    resolutionProofUrl: null,
    feedback: null
  },
  {
    id: 'SCC-2026-1002',
    title: 'Severe Wi-Fi connectivity drop in Central Library 2nd floor',
    description: 'Wi-Fi access point #4 on 2nd floor silent reading zone drops connection every 5 minutes. High latency and DNS lookup failures for online journal access.',
    category: 'Internet/Wi-Fi',
    priority: 'High',
    status: 'In Progress',
    assignedDepartment: 'Network & IT Helpdesk',
    assignedStaff: 'Arun V (IT Helpdesk)',
    location: 'Central Library, 2nd Floor',
    studentName: 'Priya Patel',
    studentRoll: '22CSE108',
    studentEmail: 'priya.patel@campus.edu',
    createdAt: new Date(Date.now() - 3600000 * 24).toISOString(), // 1 day ago
    updatedAt: new Date(Date.now() - 3600000 * 4).toISOString(),
    evidenceUrl: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&q=80&w=800',
    evidenceType: 'image',
    aiAnalysis: {
      category: 'Internet/Wi-Fi',
      priority: 'High',
      department: 'Network & IT Helpdesk',
      sentiment: 'Concerned 🟠',
      urgencyScore: 74,
      badgeColor: 'amber',
      summary: 'Network connectivity outage or low bandwidth reported at Central Library.',
      suggestedAction: 'Check Access Point (AP) power status, verify gateway ping, and restart local network switch.',
      estimatedHours: 12
    },
    timeline: [
      {
        id: 'tl_2_1',
        title: 'Complaint Submitted',
        description: 'Submitted by Priya Patel (22CSE108).',
        timestamp: new Date(Date.now() - 3600000 * 24).toISOString(),
        actor: 'Priya Patel'
      },
      {
        id: 'tl_2_2',
        title: 'Assigned to IT Network Team',
        description: 'Assigned to Arun V for onsite AP inspection.',
        timestamp: new Date(Date.now() - 3600000 * 18).toISOString(),
        actor: 'Admin System'
      },
      {
        id: 'tl_2_3',
        title: 'Work In Progress',
        description: 'Status changed to In Progress. Technician is updating router firmware and adjusting channel width.',
        timestamp: new Date(Date.now() - 3600000 * 4).toISOString(),
        actor: 'Arun V (Staff)'
      }
    ],
    resolutionNotes: null,
    resolutionProofUrl: null,
    feedback: null
  },
  {
    id: 'SCC-2026-1003',
    title: 'Water leakage near Electrical Switchboard in Hostel Block C',
    description: 'Heavy water pipe drip leaking directly above main floor switchboard near Room 304. Electrical spark hazard!',
    category: 'Electrical',
    priority: 'Critical',
    status: 'In Progress',
    assignedDepartment: 'Electrical Works Dept',
    assignedStaff: 'Er. Rajesh Kumar',
    location: 'Hostel Block C, 3rd Floor Corridor',
    studentName: 'Amit Verma',
    studentRoll: '20MECH019',
    studentEmail: 'amit.v@campus.edu',
    createdAt: new Date(Date.now() - 3600000 * 8).toISOString(),
    updatedAt: new Date(Date.now() - 3600000 * 2).toISOString(),
    evidenceUrl: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=800',
    evidenceType: 'image',
    aiAnalysis: {
      category: 'Electrical',
      priority: 'Critical',
      department: 'Electrical Works Dept',
      sentiment: 'High Urgency ⚠️',
      urgencyScore: 96,
      badgeColor: 'rose',
      summary: 'Water leakage over electrical equipment creating immediate short circuit risk.',
      suggestedAction: 'Isolate main circuit breaker immediately, deploy plumbing team to patch pipe leak, and dry switchboard contacts.',
      estimatedHours: 4
    },
    timeline: [
      {
        id: 'tl_3_1',
        title: 'Critical Emergency Submitted',
        description: 'Automatic Critical Priority assigned by AI Safety Classifier.',
        timestamp: new Date(Date.now() - 3600000 * 8).toISOString(),
        actor: 'Amit Verma'
      },
      {
        id: 'tl_3_2',
        title: 'Emergency Dispatch',
        description: 'Accepted by Er. Rajesh Kumar. Substation MCB isolated.',
        timestamp: new Date(Date.now() - 3600000 * 2).toISOString(),
        actor: 'Er. Rajesh Kumar'
      }
    ],
    resolutionNotes: null,
    resolutionProofUrl: null,
    feedback: null
  },
  {
    id: 'SCC-2026-1004',
    title: 'Air conditioner cooling fan broken in Seminar Hall 1',
    description: 'AC unit #2 is emitting loud rattling sounds and failing to maintain temperature during departmental seminars.',
    category: 'Classroom',
    priority: 'Medium',
    status: 'Resolved',
    assignedDepartment: 'Estate & Infrastructure Care',
    assignedStaff: 'Suresh Raina (Estate Mgmt)',
    location: 'Seminar Hall 1, Admin Complex',
    studentName: 'Sneha Reddy',
    studentRoll: '21EEE054',
    studentEmail: 'sneha.r@campus.edu',
    createdAt: new Date(Date.now() - 3600000 * 72).toISOString(), // 3 days ago
    updatedAt: new Date(Date.now() - 3600000 * 12).toISOString(),
    evidenceUrl: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&q=80&w=800',
    evidenceType: 'image',
    aiAnalysis: {
      category: 'Classroom',
      priority: 'Medium',
      department: 'Estate & Infrastructure Care',
      sentiment: 'Calm / Informative 🔵',
      urgencyScore: 48,
      badgeColor: 'emerald',
      summary: 'AC unit mechanical noise and cooling drop in Seminar Hall 1.',
      suggestedAction: 'Inspect AC blower fan motor belt and clear filter dust accumulated.',
      estimatedHours: 24
    },
    timeline: [
      {
        id: 'tl_4_1',
        title: 'Complaint Logged',
        timestamp: new Date(Date.now() - 3600000 * 72).toISOString(),
        actor: 'Sneha Reddy'
      },
      {
        id: 'tl_4_2',
        title: 'Resolved',
        description: 'Replaced fan drive belt and refilled refrigerant gas. Tested at 21°C.',
        timestamp: new Date(Date.now() - 3600000 * 12).toISOString(),
        actor: 'Suresh Raina'
      }
    ],
    resolutionNotes: 'Replaced AC compressor fan belt and cleaned dual air filters. Cooling performance verified.',
    resolutionProofUrl: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&q=80&w=800',
    feedback: {
      rating: 5,
      comment: 'Very fast resolution! The seminar hall was cool and quiet for our guest lecture today.',
      submittedAt: new Date(Date.now() - 3600000 * 6).toISOString()
    }
  },
  {
    id: 'SCC-2026-1005',
    title: 'Unsanitary conditions & clogged sink in Mech Dept Washroom',
    description: 'Flush valve leaking continuously and trash bin uncleaned for 2 days on 1st floor washroom.',
    category: 'Cleanliness',
    priority: 'Medium',
    status: 'Resolved',
    assignedDepartment: 'Facilities & Sanitation Dept',
    assignedStaff: 'Mahesh B (Facilities)',
    location: 'Mechanical Engineering Block, Ground Floor',
    studentName: 'Karan Singh',
    studentRoll: '23MECH005',
    studentEmail: 'karan.s@campus.edu',
    createdAt: new Date(Date.now() - 3600000 * 48).toISOString(),
    updatedAt: new Date(Date.now() - 3600000 * 16).toISOString(),
    evidenceUrl: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=800',
    evidenceType: 'image',
    aiAnalysis: {
      category: 'Cleanliness',
      priority: 'Medium',
      department: 'Facilities & Sanitation Dept',
      sentiment: 'Concerned 🟠',
      urgencyScore: 52,
      badgeColor: 'amber',
      summary: 'Sanitation maintenance request logged for Mech Block washroom.',
      suggestedAction: 'Assign janitorial team for deep sanitation and replace rubber gasket in flush valve.',
      estimatedHours: 24
    },
    timeline: [
      {
        id: 'tl_5_1',
        title: 'Logged',
        timestamp: new Date(Date.now() - 3600000 * 48).toISOString(),
        actor: 'Karan Singh'
      },
      {
        id: 'tl_5_2',
        title: 'Cleaned & Resolved',
        description: 'Sanitized facility, unblocked drain, replaced flush washer.',
        timestamp: new Date(Date.now() - 3600000 * 16).toISOString(),
        actor: 'Mahesh B'
      }
    ],
    resolutionNotes: 'Complete washroom deep sanitation done, flush valve washer replaced, waste disinfected.',
    resolutionProofUrl: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=800',
    feedback: {
      rating: 4,
      comment: 'Cleaned up nicely. Thanks for addressing.',
      submittedAt: new Date(Date.now() - 3600000 * 10).toISOString()
    }
  }
];

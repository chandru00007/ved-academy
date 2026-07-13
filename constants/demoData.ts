// =====================================================
// VED ACADEMY ERP — DEMO DATA
// All mock data for demo presentation to principal
// =====================================================

export const SCHOOL_INFO = {
  name: 'Ved Academy',
  fullName: 'Ved Academy English Medium Primary & High School',
  address: 'Ittangihal Road, Vijaypur',
  board: 'Karnataka State Board',
  dise: '29030504821',
  contact: '+91 98765 43210',
  timing: '10:00 AM – 4:25 PM',
  saturdayTiming: '10:00 AM – 2:10 PM',
  totalBuses: 14,
};

export const DEMO_USERS = {
  student: { username: 'demo_student', password: '1234', route: '/(student)/dashboard' },
  teacher: { username: 'demo_teacher', password: '1234', route: '/(teacher)/dashboard' },
  admin: { username: 'demo_admin', password: '1234', route: '/(admin)/dashboard' },
  principal: { username: 'demo_principal', password: '1234', route: '/(principal)/dashboard' },
};

export const STUDENT = {
  id: 'STU001',
  name: 'Aryan Patil',
  rollNo: 12,
  class: '8',
  section: 'A',
  parentName: 'Ramesh Patil',
  parentPhone: '+91 99887 76655',
  busRoute: 'Route 3 – Ittangihal',
  busNo: 'KA-28-A-1003',
  attendance: 94,
  hostel: true,
  hostelRoom: '14',
  photo: null,
  admissionNo: 'VA2024-012',
};

export const TEACHER = {
  id: 'TCH001',
  name: 'Priya Sharma',
  subject: 'Mathematics',
  phone: '+91 98765 11223',
  classes: ['8A', '8B', '8C', '9A'],
  employeeId: 'EMP-042',
};

export const CLASSES_INFO = [
  { std: '10', sections: ['A', 'B', 'C'], students: 87 },
  { std: '9', sections: ['A', 'B', 'C', 'D'], students: 112 },
  { std: '8', sections: ['A', 'B', 'C'], students: 84 },
  { std: '7', sections: ['A', 'B', 'C'], students: 79 },
  { std: '6', sections: ['A', 'B', 'C'], students: 76 },
];

export const RESULTS = [
  { subject: 'Mathematics',   fa1: 18, fa2: 16, sa1: 44, fa3: 17, fa4: 19, sa2: 46 },
  { subject: 'Science',       fa1: 15, fa2: 17, sa1: 41, fa3: 16, fa4: 18, sa2: 43 },
  { subject: 'English',       fa1: 19, fa2: 18, sa1: 47, fa3: 19, fa4: 20, sa2: 48 },
  { subject: 'Kannada',       fa1: 14, fa2: 15, sa1: 38, fa3: 15, fa4: 16, sa2: 40 },
  { subject: 'Social Science',fa1: 16, fa2: 17, sa1: 42, fa3: 17, fa4: 18, sa2: 44 },
  { subject: 'Hindi',         fa1: 13, fa2: 14, sa1: 36, fa3: 14, fa4: 15, sa2: 39 },
];

export const EXAM_INFO = [
  { key: 'fa1', label: 'FA 1', maxMarks: 20, month: 'July' },
  { key: 'fa2', label: 'FA 2', maxMarks: 20, month: 'September' },
  { key: 'sa1', label: 'SA 1', maxMarks: 50, month: 'October' },
  { key: 'fa3', label: 'FA 3', maxMarks: 20, month: 'January' },
  { key: 'fa4', label: 'FA 4', maxMarks: 20, month: 'February' },
  { key: 'sa2', label: 'SA 2', maxMarks: 50, month: 'March' },
];

// Attendance for July 2025 (1=present, 0=absent, -1=holiday, -2=weekend)
export const ATTENDANCE_JULY = [
  { date: 1, day: 'Tue', status: 1 },
  { date: 2, day: 'Wed', status: 1 },
  { date: 3, day: 'Thu', status: 1 },
  { date: 4, day: 'Fri', status: 1 },
  { date: 5, day: 'Sat', status: 1 },
  { date: 6, day: 'Sun', status: -2 },
  { date: 7, day: 'Mon', status: 1 },
  { date: 8, day: 'Tue', status: 0 },
  { date: 9, day: 'Wed', status: 1 },
  { date: 10, day: 'Thu', status: 1 },
  { date: 11, day: 'Fri', status: 1 },
  { date: 12, day: 'Sat', status: 1 },
  { date: 13, day: 'Sun', status: -2 },
  { date: 14, day: 'Mon', status: 1 },
  { date: 15, day: 'Tue', status: -1 },
  { date: 16, day: 'Wed', status: 1 },
  { date: 17, day: 'Thu', status: 0 },
  { date: 18, day: 'Fri', status: 1 },
  { date: 19, day: 'Sat', status: 1 },
  { date: 20, day: 'Sun', status: -2 },
  { date: 21, day: 'Mon', status: 1 },
  { date: 22, day: 'Tue', status: 1 },
  { date: 23, day: 'Wed', status: 1 },
  { date: 24, day: 'Thu', status: 1 },
  { date: 25, day: 'Fri', status: 1 },
  { date: 26, day: 'Sat', status: 1 },
  { date: 27, day: 'Sun', status: -2 },
  { date: 28, day: 'Mon', status: 1 },
  { date: 29, day: 'Tue', status: 1 },
  { date: 30, day: 'Wed', status: 1 },
  { date: 31, day: 'Thu', status: 1 },
];

export const TIMETABLE: Record<string, { time: string; subject: string; teacher: string; room: string }[]> = {
  Mon: [
    { time: '10:00–10:45', subject: 'Mathematics', teacher: 'Priya Sharma', room: 'Room 8A' },
    { time: '10:45–11:30', subject: 'Science', teacher: 'Amit Kumar', room: 'Lab 2' },
    { time: '11:30–11:45', subject: '🕐 Short Break', teacher: '', room: '' },
    { time: '11:45–12:30', subject: 'English', teacher: 'Rekha Nair', room: 'Room 8A' },
    { time: '12:30–1:15', subject: 'Kannada', teacher: 'Suresh Patil', room: 'Room 8A' },
    { time: '1:15–2:00', subject: '🍽 Lunch Break', teacher: '', room: '' },
    { time: '2:00–2:45', subject: 'Social Science', teacher: 'Meena R.', room: 'Room 8A' },
    { time: '2:45–3:30', subject: 'Hindi', teacher: 'Deepa Joshi', room: 'Room 8A' },
    { time: '3:30–4:25', subject: 'Drawing / Activity', teacher: 'Art Teacher', room: 'Art Room' },
  ],
  Tue: [
    { time: '10:00–10:45', subject: 'English', teacher: 'Rekha Nair', room: 'Room 8A' },
    { time: '10:45–11:30', subject: 'Mathematics', teacher: 'Priya Sharma', room: 'Room 8A' },
    { time: '11:30–11:45', subject: '🕐 Short Break', teacher: '', room: '' },
    { time: '11:45–12:30', subject: 'Social Science', teacher: 'Meena R.', room: 'Room 8A' },
    { time: '12:30–1:15', subject: 'Science', teacher: 'Amit Kumar', room: 'Lab 2' },
    { time: '1:15–2:00', subject: '🍽 Lunch Break', teacher: '', room: '' },
    { time: '2:00–2:45', subject: 'Hindi', teacher: 'Deepa Joshi', room: 'Room 8A' },
    { time: '2:45–3:30', subject: 'Kannada', teacher: 'Suresh Patil', room: 'Room 8A' },
    { time: '3:30–4:25', subject: 'PT / Games', teacher: 'Coach Ravi', room: 'Ground' },
  ],
  Wed: [
    { time: '10:00–10:45', subject: 'Science', teacher: 'Amit Kumar', room: 'Lab 2' },
    { time: '10:45–11:30', subject: 'Kannada', teacher: 'Suresh Patil', room: 'Room 8A' },
    { time: '11:30–11:45', subject: '🕐 Short Break', teacher: '', room: '' },
    { time: '11:45–12:30', subject: 'Mathematics', teacher: 'Priya Sharma', room: 'Room 8A' },
    { time: '12:30–1:15', subject: 'English', teacher: 'Rekha Nair', room: 'Room 8A' },
    { time: '1:15–2:00', subject: '🍽 Lunch Break', teacher: '', room: '' },
    { time: '2:00–2:45', subject: 'Computer Science', teacher: 'Neha K.', room: 'Lab 1' },
    { time: '2:45–3:30', subject: 'Social Science', teacher: 'Meena R.', room: 'Room 8A' },
    { time: '3:30–4:25', subject: 'Library / Reading', teacher: 'Librarian', room: 'Library' },
  ],
  Thu: [
    { time: '10:00–10:45', subject: 'Hindi', teacher: 'Deepa Joshi', room: 'Room 8A' },
    { time: '10:45–11:30', subject: 'English', teacher: 'Rekha Nair', room: 'Room 8A' },
    { time: '11:30–11:45', subject: '🕐 Short Break', teacher: '', room: '' },
    { time: '11:45–12:30', subject: 'Kannada', teacher: 'Suresh Patil', room: 'Room 8A' },
    { time: '12:30–1:15', subject: 'Mathematics', teacher: 'Priya Sharma', room: 'Room 8A' },
    { time: '1:15–2:00', subject: '🍽 Lunch Break', teacher: '', room: '' },
    { time: '2:00–2:45', subject: 'Science', teacher: 'Amit Kumar', room: 'Lab 2' },
    { time: '2:45–3:30', subject: 'Social Science', teacher: 'Meena R.', room: 'Room 8A' },
    { time: '3:30–4:25', subject: 'PT / Games', teacher: 'Coach Ravi', room: 'Ground' },
  ],
  Fri: [
    { time: '10:00–10:45', subject: 'Social Science', teacher: 'Meena R.', room: 'Room 8A' },
    { time: '10:45–11:30', subject: 'Hindi', teacher: 'Deepa Joshi', room: 'Room 8A' },
    { time: '11:30–11:45', subject: '🕐 Short Break', teacher: '', room: '' },
    { time: '11:45–12:30', subject: 'Science', teacher: 'Amit Kumar', room: 'Lab 2' },
    { time: '12:30–1:15', subject: 'Computer Science', teacher: 'Neha K.', room: 'Lab 1' },
    { time: '1:15–2:00', subject: '🍽 Lunch Break', teacher: '', room: '' },
    { time: '2:00–2:45', subject: 'Mathematics', teacher: 'Priya Sharma', room: 'Room 8A' },
    { time: '2:45–3:30', subject: 'English', teacher: 'Rekha Nair', room: 'Room 8A' },
    { time: '3:30–4:25', subject: 'Drawing / Activity', teacher: 'Art Teacher', room: 'Art Room' },
  ],
  Sat: [
    { time: '10:00–10:45', subject: 'Mathematics', teacher: 'Priya Sharma', room: 'Room 8A' },
    { time: '10:45–11:30', subject: 'English', teacher: 'Rekha Nair', room: 'Room 8A' },
    { time: '11:30–11:45', subject: '🕐 Short Break', teacher: '', room: '' },
    { time: '11:45–12:30', subject: 'Science', teacher: 'Amit Kumar', room: 'Lab 2' },
    { time: '12:30–1:15', subject: 'Kannada', teacher: 'Suresh Patil', room: 'Room 8A' },
    { time: '1:15–2:10', subject: 'Assembly / Social', teacher: 'Class Teacher', room: 'Ground' },
  ],
};

export const HOMEWORK = [
  {
    id: '1', subject: 'Mathematics', color: '#4F74FF', icon: '📐',
    teacher: 'Priya Sharma', dueDate: 'Today', dueDateRaw: 'Due today',
    title: 'Exercise 5.3 — Algebraic Expressions',
    description: 'Complete Q1–Q10 from NCERT page 98. Show all steps.',
    hasAttachment: false, urgent: true,
  },
  {
    id: '2', subject: 'Science', color: '#22C55E', icon: '🔬',
    teacher: 'Amit Kumar', dueDate: 'Tomorrow', dueDateRaw: 'Due tomorrow',
    title: 'Chapter 3 — Cell Structure Notes',
    description: 'Draw a labeled diagram of plant and animal cell. Write 5 differences.',
    hasAttachment: true, urgent: false,
  },
  {
    id: '3', subject: 'English', color: '#F97316', icon: '📖',
    teacher: 'Rekha Nair', dueDate: 'Thu', dueDateRaw: 'Due in 2 days',
    title: 'Essay Writing — My School',
    description: 'Write a 200-word essay on "My School". Use introduction, body and conclusion.',
    hasAttachment: false, urgent: false,
  },
  {
    id: '4', subject: 'Social Science', color: '#A855F7', icon: '🌍',
    teacher: 'Meena R.', dueDate: 'Fri', dueDateRaw: 'Due in 3 days',
    title: 'Map Work — Rivers of India',
    description: 'Mark the 10 major rivers of India on the outline map provided.',
    hasAttachment: true, urgent: false,
  },
  {
    id: '5', subject: 'Kannada', color: '#F59E0B', icon: '✍️',
    teacher: 'Suresh Patil', dueDate: 'Fri', dueDateRaw: 'Due in 3 days',
    title: 'ಪ್ರಬಂಧ ಬರೆಯಿರಿ — ಕನ್ನಡ ರಾಜ್ಯೋತ್ಸವ',
    description: 'ಕನ್ನಡ ರಾಜ್ಯೋತ್ಸವದ ಬಗ್ಗೆ 150 ಪದಗಳ ಪ್ರಬಂಧ ಬರೆಯಿರಿ.',
    hasAttachment: false, urgent: false,
  },
];

export const FEES = {
  annual: 18000,
  halfYearly: 9000,
  paid: 9000,
  due: 9000,
  dueDate: 'Jan 10, 2026',
  transactions: [
    { id: 'TXN001', date: 'Jun 5, 2025', amount: 9000, mode: 'Online (UPI)', receipt: 'RCP-2025-001', type: 'Tuition Fee — 1st Half', status: 'Paid' },
    { id: 'TXN002', date: 'Jun 5, 2025', amount: 500, mode: 'Online (UPI)', receipt: 'RCP-2025-002', type: 'Transport Fee — Annual', status: 'Paid' },
  ],
  feeBreakup: [
    { label: 'Tuition Fee', amount: 15000 },
    { label: 'Exam Fee', amount: 1500 },
    { label: 'Activity Fee', amount: 1000 },
    { label: 'ID Card & Diary', amount: 200 },
    { label: 'Lab Fee', amount: 300 },
  ],
};

export const TRANSPORT = {
  route: 'Route 3',
  area: 'Ittangihal',
  busNo: 'KA-28-A-1003',
  passNo: 'BP-2025-0042',
  pickupPoint: 'Ittangihal Cross, Near Petrol Pump',
  pickupTime: '9:25 AM',
  dropTime: '4:55 PM',
  driver: { name: 'Mahesh Kumar', phone: '+91 97654 32109' },
  conductor: { name: 'Raju B.', phone: '+91 96543 21098' },
  status: 'Active',
  routes: [
    { no: 1, area: 'Vijaypur City Center', busNo: 'KA-28-A-1001', students: 42 },
    { no: 2, area: 'Torvi / Muddebihal Road', busNo: 'KA-28-A-1002', students: 38 },
    { no: 3, area: 'Ittangihal', busNo: 'KA-28-A-1003', students: 35 },
    { no: 4, area: 'Kolhar Road', busNo: 'KA-28-A-1004', students: 29 },
    { no: 5, area: 'Sindagi Road', busNo: 'KA-28-A-1005', students: 31 },
  ],
};

export const NOTICES = [
  {
    id: '1', type: 'Circular', tag: 'Circular', tagColor: '#4F74FF',
    title: 'Annual Sports Day — July 20, 2025',
    date: 'Jul 10, 2025',
    body: 'All students must report in PT uniform by 9:30 AM. Parents are cordially invited. Events include relay race, long jump, and cultural programs.',
    hasAttachment: true,
  },
  {
    id: '2', type: 'Holiday', tag: 'Holiday', tagColor: '#22C55E',
    title: 'Public Holiday — Bakrid (Jul 7)',
    date: 'Jul 5, 2025',
    body: 'School will remain closed on Monday, July 7, 2025 on account of Bakrid. Classes resume Tuesday July 8.',
    hasAttachment: false,
  },
  {
    id: '3', type: 'Exam', tag: 'Exam', tagColor: '#F59E0B',
    title: 'FA 1 Examination Schedule Released',
    date: 'Jul 3, 2025',
    body: 'FA 1 examinations for classes 6–10 will be held from July 21–25, 2025. Admit cards will be distributed on July 18. Students must carry ID card.',
    hasAttachment: true,
  },
  {
    id: '4', type: 'Circular', tag: 'Circular', tagColor: '#4F74FF',
    title: 'Fee Payment Reminder — 2nd Half',
    date: 'Dec 1, 2025',
    body: 'Parents are reminded to pay the 2nd half yearly fees before January 10, 2026. Kindly use online UPI / NEFT for payment and share receipt to office.',
    hasAttachment: false,
  },
  {
    id: '5', type: 'Event', tag: 'Event', tagColor: '#EC4899',
    title: 'Parent–Teacher Meeting — July 26',
    date: 'Jul 8, 2025',
    body: 'PTM will be held on Saturday July 26, 2025 from 10 AM to 1 PM. Parents of classes 6–10 are requested to attend and collect the progress report.',
    hasAttachment: false,
  },
];

// Teacher: students in class 8A
export const STUDENTS_8A = Array.from({ length: 30 }, (_, i) => ({
  rollNo: i + 1,
  name: [
    'Aryan Patil','Sneha Kulkarni','Ravi Kumar','Priya Desai','Akash Joshi',
    'Anjali More','Suresh Nair','Kavya Reddy','Rahul Sharma','Nisha Patil',
    'Vinay Kumar','Pooja Hegde','Arun Rao','Divya Singh','Kiran Patil',
    'Meghna Shetty','Sanjay Kulkarni','Rekha Nayak','Deepak Jain','Swathi Gowda',
    'Nikhil Patil','Shreya Naik','Vikram Singh','Ananya Rao','Rohan Kulkarni',
    'Pallavi Desai','Siddharth Patil','Keerthana M','Naveen Kumar','Lakshmi Naik',
  ][i],
  present: true,
  gender: i % 2 === 0 ? 'M' : 'F',
}));

// Admin dashboard stats
export const ADMIN_STATS = {
  totalStudents: 438,
  totalTeachers: 28,
  presentToday: 389,
  absentToday: 49,
  feeCollectedThisMonth: 245000,
  feePending: 180000,
  classPerformance: [
    { class: '6th', avg: 72, color: '#4F74FF' },
    { class: '7th', avg: 68, color: '#A855F7' },
    { class: '8th', avg: 75, color: '#22C55E' },
    { class: '9th', avg: 69, color: '#F59E0B' },
    { class: '10th', avg: 78, color: '#EC4899' },
  ],
  attendanceTrend: [82, 88, 91, 85, 94, 88, 90],
};

export const AI_SUGGESTIONS = [
  'Explain algebraic expressions',
  'Summarize Chapter 3 Science',
  'Help with essay writing tips',
  'What is photosynthesis?',
  'Solve: 3x + 5 = 20',
];

export const AI_RESPONSES: Record<string, string> = {
  'Explain algebraic expressions': '📐 An algebraic expression is a combination of variables, numbers, and operations.\n\nExample: 3x + 5y - 2\n\n• Variables: x, y (unknown values)\n• Coefficients: 3, 5 (numbers before variables)\n• Constant: -2 (fixed number)\n\nTip: Always combine like terms first when simplifying!',
  'Summarize Chapter 3 Science': '🔬 Chapter 3 — Cell Structure & Function\n\n• Cell is the basic unit of life\n• Plant cells have cell wall, chloroplasts, large vacuole\n• Animal cells have centrioles, smaller vacuoles\n• Nucleus is the control center containing DNA\n• Mitochondria is the "powerhouse of the cell"\n\nRemember: All living organisms are made of cells!',
  'Help with essay writing tips': '✍️ Essay Writing — 5 Golden Tips:\n\n1. Introduction: Start with a hook sentence\n2. Body: 2-3 paragraphs with main ideas\n3. Examples: Use real-life examples\n4. Transitions: Use words like "Furthermore", "However"\n5. Conclusion: Summarize your key points\n\nLength: 200-250 words for 8th standard. Always proofread!',
  'What is photosynthesis?': '🌱 Photosynthesis is how plants make their own food!\n\nFormula:\nCO₂ + H₂O + Sunlight → Glucose + O₂\n\n• Takes place in the CHLOROPLAST\n• Chlorophyll (green pigment) absorbs sunlight\n• Produces oxygen — which we breathe!\n\nRemember: Photosynthesis happens during DAY only.',
  'Solve: 3x + 5 = 20': '📐 Solving: 3x + 5 = 20\n\nStep 1: Move constant to right side\n3x = 20 - 5\n3x = 15\n\nStep 2: Divide both sides by 3\nx = 15 ÷ 3\n\n✅ x = 5\n\nVerify: 3(5) + 5 = 15 + 5 = 20 ✓',
};

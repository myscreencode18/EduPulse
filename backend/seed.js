const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/edupulse';

async function seed() {
  await mongoose.connect(MONGO_URI);
  console.log('Connected to MongoDB for seeding...');

  // Clear existing
  const collections = ['users', 'students', 'courses', 'batches', 'leads'];
  for (const col of collections) {
    try { await mongoose.connection.db.collection(col).deleteMany({}); } catch (e) {}
  }

  const User = require('./models/User');
  const Student = require('./models/Student');
  const { Course, Batch } = require('./models/Course');
  const Lead = require('./models/Lead');

  // Admin
  const admin = await User.create({
    name: 'Admin User', email: 'admin@edupulse.in', phone: '9876500000',
    password: 'admin123', role: 'admin'
  });
  console.log('✅ Admin created: admin@edupulse.in / admin123');

  // Teachers
  const teacher1 = await User.create({
    name: 'Dr. Rajesh Sharma', email: 'rajesh@edupulse.in', phone: '9876500001',
    password: 'teacher123', role: 'teacher',
    subjects: ['Physics', 'Maths'], qualification: 'PhD IIT Delhi', experience: 12,
    bio: 'Former IIT Delhi faculty with 200+ JEE top rankers.',
    teachingClips: [
      { url: '', title: "Newton's Laws Explained", subject: 'Physics', chapter: 'Laws of Motion', uploadedAt: new Date() },
      { url: '', title: 'Integration Tricks for JEE', subject: 'Maths', chapter: 'Calculus', uploadedAt: new Date() }
    ]
  });

  const teacher2 = await User.create({
    name: 'Dr. Sunita Patel', email: 'sunita@edupulse.in', phone: '9876500002',
    password: 'teacher123', role: 'teacher',
    subjects: ['Chemistry', 'Biology'], qualification: 'MD AIIMS', experience: 9,
    bio: 'AIIMS graduate. NEET expert with 94% student selection rate.'
  });

  // Counselor
  await User.create({
    name: 'Priya Counselor', email: 'counselor@edupulse.in', phone: '9876500003',
    password: 'counselor123', role: 'counselor'
  });
  console.log('✅ Staff created');

  // Courses
  const jeeMain = await Course.create({
    name: 'JEE Main + Advanced', description: 'Complete JEE preparation for Class 11 & 12',
    targetExam: 'JEE_ADVANCED', targetClass: ['11', '12'],
    subjects: ['Physics', 'Chemistry', 'Maths'], duration: '2 Years', fee: 72000,
    features: ['Daily classes', 'Weekly tests', 'Doubt clearing', 'Study material'],
    successRate: 94, avgImprovement: 65
  });

  const neet = await Course.create({
    name: 'NEET Preparation', description: 'Complete NEET preparation program',
    targetExam: 'NEET', targetClass: ['11', '12'],
    subjects: ['Physics', 'Chemistry', 'Biology'], duration: '2 Years', fee: 68000,
    features: ['NCERT focus', 'Mock tests', 'Biology deep dive', 'Medical guidance'],
    successRate: 91, avgImprovement: 58
  });

  const boards = await Course.create({
    name: 'Board Excellence', description: 'Score 95%+ in boards',
    targetExam: 'BOARDS', targetClass: ['10', '12'],
    subjects: ['Physics', 'Chemistry', 'Maths', 'Biology', 'English'], duration: '1 Year', fee: 24000,
    features: ['Board pattern tests', 'Previous year papers', 'Revision sessions'],
    successRate: 98, avgImprovement: 25
  });
  console.log('✅ Courses created');

  // Batches
  const batch1 = await Batch.create({
    name: 'JEE 2026 Morning Batch',
    course: jeeMain._id, teacher: teacher1._id,
    startDate: new Date('2025-04-01'), endDate: new Date('2027-03-31'),
    timing: '8:00 AM - 10:00 AM', days: ['Mon', 'Wed', 'Fri'],
    capacity: 30, enrolled: 0, room: 'Room 101'
  });

  const batch2 = await Batch.create({
    name: 'NEET 2026 Batch A',
    course: neet._id, teacher: teacher2._id,
    startDate: new Date('2025-04-01'), endDate: new Date('2027-03-31'),
    timing: '10:30 AM - 12:30 PM', days: ['Mon', 'Tue', 'Thu', 'Sat'],
    capacity: 30, enrolled: 0, room: 'Room 102'
  });

  const batch3 = await Batch.create({
    name: 'Class 10 Foundation',
    course: boards._id, teacher: teacher1._id,
    startDate: new Date('2025-04-01'), endDate: new Date('2026-03-31'),
    timing: '4:00 PM - 6:00 PM', days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
    capacity: 25, enrolled: 0, room: 'Room 103'
  });
  console.log('✅ Batches created');

  // Students
  const studentData = [
    { name: 'Aryan Sharma', email: 'aryan@test.com', phone: '9876501001', password: 'student123', class: '11', targetExam: 'JEE_ADVANCED', batch: batch1._id, course: jeeMain._id, weakSubjects: ['Chemistry'], strongSubjects: ['Maths', 'Physics'], points: 450, streak: 12 },
    { name: 'Priya Patel', email: 'priya@test.com', phone: '9876501002', password: 'student123', class: '12', targetExam: 'NEET', batch: batch2._id, course: neet._id, weakSubjects: [], strongSubjects: ['Biology', 'Chemistry'], points: 820, streak: 25 },
    { name: 'Rohit Verma', email: 'rohit@test.com', phone: '9876501003', password: 'student123', class: 'Dropper', targetExam: 'JEE_ADVANCED', batch: batch1._id, course: jeeMain._id, weakSubjects: ['Chemistry'], strongSubjects: ['Physics'], points: 310, streak: 7 },
    { name: 'Sneha Gupta', email: 'sneha@test.com', phone: '9876501004', password: 'student123', class: '10', targetExam: 'BOARDS', batch: batch3._id, course: boards._id, weakSubjects: ['Maths'], strongSubjects: [], points: 190, streak: 3 },
  ];

  for (const s of studentData) {
    await Student.create({ ...s, status: 'active', enrollmentDate: new Date(), joinedVia: 'website' });
  }
  console.log('✅ Students created: student@test.com (use any student email) / student123');

  // Leads
  const leadData = [
    { name: 'Vikram Mehta', phone: '9876502001', email: 'vikram@example.com', class: '11', targetExam: 'JEE_MAIN', stage: 'new', source: 'landing_page', weakSubjects: ['Physics', 'Maths'] },
    { name: 'Ananya Joshi', phone: '9876502002', class: '12', targetExam: 'NEET', stage: 'contacted', source: 'referral', weakSubjects: ['Chemistry'] },
    { name: 'Siddharth Rao', phone: '9876502003', class: 'Dropper', targetExam: 'JEE_ADVANCED', stage: 'diagnostic_scheduled', source: 'qr_code', weakSubjects: [] },
    { name: 'Kavya Singh', phone: '9876502004', class: '10', targetExam: 'BOARDS', stage: 'counseling_done', source: 'social', weakSubjects: ['Maths'] },
    { name: 'Arjun Tiwari', phone: '9876502005', class: '11', targetExam: 'JEE_MAIN', stage: 'diagnostic_done', source: 'google', weakSubjects: ['Chemistry'] },
  ];

  for (const l of leadData) await Lead.create(l);
  console.log('✅ Sample leads created');

  console.log('\n🎉 Database seeded successfully!');
  console.log('\n📋 Login Credentials:');
  console.log('   Admin:     admin@edupulse.in / admin123');
  console.log('   Teacher:   rajesh@edupulse.in / teacher123');
  console.log('   Counselor: counselor@edupulse.in / counselor123');
  console.log('   Student:   aryan@test.com / student123');
  console.log('\n🚀 Start the app: npm run dev (in /backend) and npm start (in /frontend)');

  await mongoose.disconnect();
}

seed().catch(console.error);

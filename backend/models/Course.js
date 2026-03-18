const mongoose = require('mongoose');

const courseSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String },
  targetExam: { type: String, enum: ['JEE_MAIN', 'JEE_ADVANCED', 'NEET', 'BOARDS', 'FOUNDATION', 'OTHER'] },
  targetClass: [{ type: String }],
  subjects: [{ type: String }],
  duration: { type: String }, // "1 Year", "2 Years"
  fee: { type: Number, required: true },
  features: [{ type: String }],
  isActive: { type: Boolean, default: true },
  image: { type: String },
  successRate: { type: Number, default: 0 }, // % of students who cleared exam
  avgImprovement: { type: Number, default: 0 }, // avg marks improvement
}, { timestamps: true });

const batchSchema = new mongoose.Schema({
  name: { type: String, required: true }, // "JEE 2026 Morning Batch"
  course: { type: mongoose.Schema.Types.ObjectId, ref: 'Course', required: true },
  teacher: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  
  startDate: { type: Date, required: true },
  endDate: { type: Date },
  
  timing: { type: String }, // "8:00 AM - 10:00 AM"
  days: [{ type: String, enum: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] }],
  
  capacity: { type: Number, default: 30 },
  enrolled: { type: Number, default: 0 },
  
  room: { type: String },
  isActive: { type: Boolean, default: true },
  
  students: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Student' }],
  
  subjects: [{ type: String }],
  
}, { timestamps: true });

module.exports = {
  Course: mongoose.model('Course', courseSchema),
  Batch: mongoose.model('Batch', batchSchema)
};

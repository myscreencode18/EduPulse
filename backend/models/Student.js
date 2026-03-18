const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const studentSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  phone: { type: String, required: true },
  password: { type: String, required: true, select: false },
  profileImage: { type: String, default: '' },
  
  // Academic Info
  class: { type: String, required: true, enum: ['8', '9', '10', '11', '12', 'Dropper'] },
  targetExam: { type: String, enum: ['JEE_MAIN', 'JEE_ADVANCED', 'NEET', 'BOARDS', 'FOUNDATION', 'OTHER'] },
  currentSchool: { type: String },
  currentScore: { type: Number, default: 0 },
  
  // Weak subjects from diagnostic
  weakSubjects: [{ type: String }],
  strongSubjects: [{ type: String }],
  
  // Enrollment
  batch: { type: mongoose.Schema.Types.ObjectId, ref: 'Batch' },
  course: { type: mongoose.Schema.Types.ObjectId, ref: 'Course' },
  enrollmentDate: { type: Date, default: Date.now },
  admissionFee: { type: Number, default: 0 },
  feesPaid: { type: Boolean, default: false },
  
  // Parent Info
  parentName: { type: String },
  parentPhone: { type: String },
  parentEmail: { type: String },
  
  // Referral
  referralCode: { type: String, unique: true },
  referredBy: { type: mongoose.Schema.Types.ObjectId, ref: 'Student' },
  referralRewards: { type: Number, default: 0 },
  
  // Status
  status: { type: String, enum: ['active', 'inactive', 'suspended', 'graduated'], default: 'active' },
  joinedVia: { type: String, enum: ['website', 'referral', 'offline', 'qr', 'social'], default: 'website' },
  
  // Gamification
  points: { type: Number, default: 0 },
  streak: { type: Number, default: 0 },
  lastActive: { type: Date, default: Date.now },

}, { timestamps: true });

studentSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 12);
  next();
});

studentSchema.methods.matchPassword = async function(enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

// Auto-generate referral code
studentSchema.pre('save', function(next) {
  if (!this.referralCode) {
    this.referralCode = 'EP' + Math.random().toString(36).substring(2, 8).toUpperCase();
  }
  next();
});

module.exports = mongoose.model('Student', studentSchema);

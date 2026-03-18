const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  phone: { type: String },
  password: { type: String, required: true, select: false },
  role: { type: String, enum: ['admin', 'teacher', 'counselor', 'parent'], required: true },
  profileImage: { type: String, default: '' },
  
  // Teacher specific
  subjects: [{ type: String }],
  qualification: { type: String },
  experience: { type: Number },
  bio: { type: String },
  teachingClips: [{ url: String, title: String, subject: String, chapter: String, uploadedAt: Date }],
  
  // Parent specific
  studentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Student' },
  
  isActive: { type: Boolean, default: true },
  lastLogin: { type: Date },
}, { timestamps: true });

userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 12);
  next();
});

userSchema.methods.matchPassword = async function(enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model('User', userSchema);

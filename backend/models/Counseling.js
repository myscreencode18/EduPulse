const mongoose = require('mongoose');

const counselingSchema = new mongoose.Schema({
  lead: { type: mongoose.Schema.Types.ObjectId, ref: 'Lead' },
  student: { type: mongoose.Schema.Types.ObjectId, ref: 'Student' },
  
  type: { type: String, enum: ['initial', 'followup', 'diagnostic_review', 'progress'], default: 'initial' },
  
  scheduledAt: { type: Date, required: true },
  duration: { type: Number, default: 30 }, // minutes
  
  counselor: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  
  mode: { type: String, enum: ['in_person', 'phone', 'video'], default: 'in_person' },
  
  status: { type: String, enum: ['scheduled', 'completed', 'cancelled', 'no_show'], default: 'scheduled' },
  
  notes: { type: String },
  outcome: { type: String },
  nextAction: { type: String },
  
  // Recommendation after counseling
  recommendedCourse: { type: mongoose.Schema.Types.ObjectId, ref: 'Course' },
  recommendedBatch: { type: mongoose.Schema.Types.ObjectId, ref: 'Batch' },
  
}, { timestamps: true });

module.exports = mongoose.model('Counseling', counselingSchema);

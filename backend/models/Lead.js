const mongoose = require('mongoose');

const leadSchema = new mongoose.Schema({
  name: { type: String, required: true },
  phone: { type: String, required: true },
  email: { type: String },
  
  // Captured data
  class: { type: String },
  targetExam: { type: String },
  weakSubjects: [{ type: String }],
  currentScore: { type: Number },
  city: { type: String },
  
  // Lead metadata
  source: { type: String, enum: ['landing_page', 'qr_code', 'referral', 'social', 'google', 'walk_in', 'other'], default: 'landing_page' },
  landingPage: { type: String }, // which hyper-local page they came from
  utmSource: { type: String },
  utmMedium: { type: String },
  utmCampaign: { type: String },
  
  // Pipeline stage
  stage: {
    type: String,
    enum: ['new', 'contacted', 'diagnostic_scheduled', 'diagnostic_done', 'counseling_done', 'converted', 'lost'],
    default: 'new'
  },
  
  // Assignment
  assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }, // counselor
  
  // Notes
  notes: [{ text: String, addedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }, addedAt: { type: Date, default: Date.now } }],
  
  // Follow up
  nextFollowUp: { type: Date },
  followUpCount: { type: Number, default: 0 },
  
  // Conversion
  convertedAt: { type: Date },
  convertedStudent: { type: mongoose.Schema.Types.ObjectId, ref: 'Student' },
  
  // WhatsApp
  whatsappSent: { type: Boolean, default: false },
  lastWhatsappAt: { type: Date },

}, { timestamps: true });

module.exports = mongoose.model('Lead', leadSchema);

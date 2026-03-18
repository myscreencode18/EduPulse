const mongoose = require('mongoose');

const questionSchema = new mongoose.Schema({
  question: { type: String, required: true },
  options: [{ type: String }],
  correctOption: { type: Number }, // index 0-3
  subject: { type: String },
  topic: { type: String },
  difficulty: { type: String, enum: ['easy', 'medium', 'hard'], default: 'medium' },
  marks: { type: Number, default: 4 },
  negativeMarks: { type: Number, default: 1 },
  explanation: { type: String },
});

const testSchema = new mongoose.Schema({
  title: { type: String, required: true },
  type: { type: String, enum: ['diagnostic', 'unit', 'weekly', 'mock', 'final'], required: true },
  
  batch: { type: mongoose.Schema.Types.ObjectId, ref: 'Batch' },
  course: { type: mongoose.Schema.Types.ObjectId, ref: 'Course' },
  
  subjects: [{ type: String }],
  questions: [questionSchema],
  
  totalMarks: { type: Number },
  duration: { type: Number }, // in minutes
  
  scheduledAt: { type: Date },
  deadline: { type: Date },
  
  isPublished: { type: Boolean, default: false },
  isDiagnostic: { type: Boolean, default: false }, // for pre-admission test
  
  instructions: { type: String },
  
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
}, { timestamps: true });

const testResultSchema = new mongoose.Schema({
  test: { type: mongoose.Schema.Types.ObjectId, ref: 'Test', required: true },
  student: { type: mongoose.Schema.Types.ObjectId, ref: 'Student' },
  lead: { type: mongoose.Schema.Types.ObjectId, ref: 'Lead' }, // for diagnostic before admission
  
  answers: [{ questionIndex: Number, selectedOption: Number, isCorrect: Boolean }],
  
  totalMarks: { type: Number },
  obtainedMarks: { type: Number },
  percentage: { type: Number },
  
  subjectWise: [{
    subject: String,
    totalQuestions: Number,
    attempted: Number,
    correct: Number,
    marks: Number,
    percentage: Number,
  }],
  
  topicWise: [{
    topic: String,
    subject: String,
    correct: Number,
    total: Number,
    mastery: String, // 'strong', 'average', 'weak'
  }],
  
  rank: { type: Number }, // rank in batch
  timeTaken: { type: Number }, // in minutes
  
  completedAt: { type: Date, default: Date.now },
  
  // AI-generated feedback
  strengths: [{ type: String }],
  improvements: [{ type: String }],
  recommendedTopics: [{ type: String }],
  
}, { timestamps: true });

module.exports = {
  Test: mongoose.model('Test', testSchema),
  TestResult: mongoose.model('TestResult', testResultSchema)
};

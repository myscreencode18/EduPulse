const express = require('express');
const router = express.Router();
const { Test, TestResult } = require('../models/Test');
const { protect, authorize } = require('../middleware/auth');

// Create test
router.post('/', protect, authorize('admin', 'teacher'), async (req, res) => {
  try {
    const test = await Test.create({ ...req.body, createdBy: req.user._id });
    res.status(201).json({ success: true, test });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// Get tests (for student's batch)
router.get('/', protect, async (req, res) => {
  try {
    const { batch, type, isDiagnostic } = req.query;
    let query = { isPublished: true };
    if (batch) query.batch = batch;
    if (type) query.type = type;
    if (isDiagnostic) query.isDiagnostic = isDiagnostic === 'true';
    
    const tests = await Test.find(query).select('-questions').sort({ scheduledAt: -1 });
    res.json({ success: true, tests });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// Get test with questions (when student starts test)
router.get('/:id/start', protect, async (req, res) => {
  try {
    const test = await Test.findById(req.params.id);
    if (!test) return res.status(404).json({ success: false, message: 'Test not found' });
    
    // Remove correct answers from response
    const testData = test.toObject();
    testData.questions = testData.questions.map(q => {
      const { correctOption, explanation, ...questionData } = q;
      return questionData;
    });
    
    res.json({ success: true, test: testData });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// Submit test
router.post('/:id/submit', protect, async (req, res) => {
  try {
    const test = await Test.findById(req.params.id);
    if (!test) return res.status(404).json({ success: false, message: 'Test not found' });
    
    const { answers, timeTaken, studentId, leadId } = req.body;
    
    // Calculate results
    let totalMarks = 0, obtainedMarks = 0;
    const subjectWise = {}, topicWise = {};
    
    const processedAnswers = test.questions.map((q, index) => {
      const answer = answers.find(a => a.questionIndex === index);
      const selectedOption = answer?.selectedOption;
      const isCorrect = selectedOption === q.correctOption;
      
      totalMarks += q.marks;
      if (isCorrect) obtainedMarks += q.marks;
      else if (selectedOption !== undefined && selectedOption !== null) obtainedMarks -= (q.negativeMarks || 0);
      
      // Subject wise
      if (!subjectWise[q.subject]) subjectWise[q.subject] = { totalQuestions: 0, attempted: 0, correct: 0, marks: 0 };
      subjectWise[q.subject].totalQuestions++;
      if (selectedOption !== undefined && selectedOption !== null) subjectWise[q.subject].attempted++;
      if (isCorrect) { subjectWise[q.subject].correct++; subjectWise[q.subject].marks += q.marks; }
      
      // Topic wise
      if (q.topic) {
        const key = `${q.subject}::${q.topic}`;
        if (!topicWise[key]) topicWise[key] = { topic: q.topic, subject: q.subject, correct: 0, total: 0 };
        topicWise[key].total++;
        if (isCorrect) topicWise[key].correct++;
      }
      
      return { questionIndex: index, selectedOption, isCorrect };
    });
    
    // Convert to arrays
    const subjectWiseArr = Object.entries(subjectWise).map(([subject, data]) => ({
      subject, ...data,
      percentage: Math.round((data.correct / data.totalQuestions) * 100)
    }));
    
    const topicWiseArr = Object.values(topicWise).map(t => ({
      ...t,
      mastery: t.correct / t.total >= 0.7 ? 'strong' : t.correct / t.total >= 0.4 ? 'average' : 'weak'
    }));
    
    const percentage = Math.max(0, Math.round((obtainedMarks / totalMarks) * 100));
    
    const result = await TestResult.create({
      test: test._id,
      student: studentId || (req.userRole === 'student' ? req.user._id : undefined),
      lead: leadId,
      answers: processedAnswers,
      totalMarks,
      obtainedMarks: Math.max(0, obtainedMarks),
      percentage,
      subjectWise: subjectWiseArr,
      topicWise: topicWiseArr,
      timeTaken,
      strengths: subjectWiseArr.filter(s => s.percentage >= 70).map(s => s.subject),
      improvements: topicWiseArr.filter(t => t.mastery === 'weak').map(t => t.topic),
    });
    
    // Update student weak/strong subjects
    if (result.student) {
      const Student = require('../models/Student');
      await Student.findByIdAndUpdate(result.student, {
        weakSubjects: subjectWiseArr.filter(s => s.percentage < 50).map(s => s.subject),
        strongSubjects: subjectWiseArr.filter(s => s.percentage >= 70).map(s => s.subject),
      });
    }
    
    res.json({ success: true, result });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// Get results
router.get('/results/:studentId', protect, async (req, res) => {
  try {
    const results = await TestResult.find({ student: req.params.studentId })
      .populate('test', 'title type scheduledAt')
      .sort({ completedAt: -1 });
    res.json({ success: true, results });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;

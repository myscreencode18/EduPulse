const express = require('express');
const router = express.Router();
const Student = require('../models/Student');
const { Batch } = require('../models/Course');
const Attendance = require('../models/Attendance');
const { TestResult } = require('../models/Test');
const { protect, authorize } = require('../middleware/auth');

// Get all students (admin/teacher)
router.get('/', protect, authorize('admin', 'teacher', 'counselor'), async (req, res) => {
  try {
    const { batch, status, search, page = 1, limit = 20 } = req.query;
    let query = {};
    if (batch) query.batch = batch;
    if (status) query.status = status;
    if (search) query.$or = [{ name: { $regex: search, $options: 'i' } }, { email: { $regex: search, $options: 'i' } }, { phone: { $regex: search, $options: 'i' } }];
    
    const students = await Student.find(query)
      .populate('batch', 'name timing')
      .populate('course', 'name')
      .select('-password')
      .skip((page - 1) * limit)
      .limit(Number(limit))
      .sort({ createdAt: -1 });
    
    const total = await Student.countDocuments(query);
    res.json({ success: true, students, total, page: Number(page), pages: Math.ceil(total / limit) });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// Get single student
router.get('/:id', protect, async (req, res) => {
  try {
    const student = await Student.findById(req.params.id)
      .populate('batch', 'name timing days subjects teacher')
      .populate('course', 'name subjects')
      .select('-password');
    if (!student) return res.status(404).json({ success: false, message: 'Student not found' });
    res.json({ success: true, student });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// Get student dashboard data
router.get('/:id/dashboard', protect, async (req, res) => {
  try {
    const student = await Student.findById(req.params.id).populate('batch course');
    if (!student) return res.status(404).json({ success: false, message: 'Student not found' });
    
    // Attendance
    const attendanceRecords = await Attendance.find({ batch: student.batch?._id });
    const totalClasses = attendanceRecords.length;
    const attended = attendanceRecords.filter(a => 
      a.records.some(r => r.student.toString() === req.params.id && r.status === 'present')
    ).length;
    
    // Test results
    const results = await TestResult.find({ student: req.params.id })
      .populate('test', 'title type scheduledAt')
      .sort({ completedAt: -1 })
      .limit(10);
    
    // Score trend
    const scoreTrend = results.slice().reverse().map(r => ({
      date: r.completedAt,
      percentage: r.percentage,
      title: r.test?.title
    }));
    
    // Subject performance
    const subjectPerformance = {};
    results.forEach(r => {
      r.subjectWise?.forEach(s => {
        if (!subjectPerformance[s.subject]) subjectPerformance[s.subject] = { total: 0, count: 0 };
        subjectPerformance[s.subject].total += s.percentage;
        subjectPerformance[s.subject].count += 1;
      });
    });
    
    const subjectAvg = Object.entries(subjectPerformance).map(([subject, data]) => ({
      subject,
      avgPercentage: Math.round(data.total / data.count)
    }));
    
    res.json({
      success: true,
      dashboard: {
        student: { name: student.name, class: student.class, targetExam: student.targetExam, points: student.points, streak: student.streak, referralCode: student.referralCode },
        attendance: { total: totalClasses, attended, percentage: totalClasses ? Math.round((attended / totalClasses) * 100) : 0 },
        testResults: results,
        scoreTrend,
        subjectPerformance: subjectAvg,
        weakSubjects: student.weakSubjects,
        strongSubjects: student.strongSubjects,
      }
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// Update student
router.put('/:id', protect, async (req, res) => {
  try {
    const student = await Student.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true }).select('-password');
    res.json({ success: true, student });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// Weak students alert (for admin)
router.get('/analytics/weak', protect, authorize('admin', 'teacher'), async (req, res) => {
  try {
    const results = await TestResult.aggregate([
      { $group: { _id: '$student', avgPercentage: { $avg: '$percentage' }, count: { $sum: 1 } } },
      { $match: { avgPercentage: { $lt: 50 } } },
      { $lookup: { from: 'students', localField: '_id', foreignField: '_id', as: 'student' } },
      { $unwind: '$student' },
      { $project: { studentName: '$student.name', studentPhone: '$student.phone', avgPercentage: 1, count: 1 } }
    ]);
    res.json({ success: true, weakStudents: results });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;

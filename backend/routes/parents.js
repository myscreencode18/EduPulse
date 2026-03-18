const express = require('express');
const router = express.Router();
const Student = require('../models/Student');
const Attendance = require('../models/Attendance');
const { TestResult } = require('../models/Test');
const { protect, authorize } = require('../middleware/auth');

// Parent dashboard - view child's data
router.get('/child/:studentId', protect, async (req, res) => {
  try {
    const student = await Student.findById(req.params.studentId)
      .populate('batch', 'name timing days')
      .populate('course', 'name')
      .select('-password');

    const attendanceRecords = await Attendance.find({ batch: student.batch?._id });
    const totalClasses = attendanceRecords.length;
    const attended = attendanceRecords.filter(a =>
      a.records.some(r => r.student.toString() === req.params.studentId && r.status === 'present')
    ).length;

    const recentResults = await TestResult.find({ student: req.params.studentId })
      .populate('test', 'title type')
      .sort({ completedAt: -1 })
      .limit(5);

    const scoreTrend = await TestResult.find({ student: req.params.studentId })
      .sort({ completedAt: 1 })
      .select('percentage completedAt')
      .limit(10);

    res.json({
      success: true,
      child: student,
      attendance: { total: totalClasses, attended, percentage: totalClasses ? Math.round((attended / totalClasses) * 100) : 0 },
      recentResults,
      scoreTrend
    });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
});

module.exports = router;

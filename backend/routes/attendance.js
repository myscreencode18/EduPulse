const express = require('express');
const router = express.Router();
const Attendance = require('../models/Attendance');
const { protect, authorize } = require('../middleware/auth');

router.post('/', protect, authorize('admin', 'teacher'), async (req, res) => {
  try {
    let attendance = await Attendance.findOne({ batch: req.body.batch, date: req.body.date });
    if (attendance) {
      attendance = await Attendance.findByIdAndUpdate(attendance._id, { ...req.body, markedBy: req.user._id }, { new: true });
    } else {
      attendance = await Attendance.create({ ...req.body, markedBy: req.user._id });
    }
    res.json({ success: true, attendance });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
});

router.get('/batch/:batchId', protect, async (req, res) => {
  try {
    const { from, to } = req.query;
    let query = { batch: req.params.batchId };
    if (from && to) query.date = { $gte: new Date(from), $lte: new Date(to) };
    const records = await Attendance.find(query).sort({ date: -1 });
    res.json({ success: true, records });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
});

router.get('/student/:studentId', protect, async (req, res) => {
  try {
    const Student = require('../models/Student');
    const student = await Student.findById(req.params.studentId);
    if (!student?.batch) return res.json({ success: true, percentage: 0, records: [] });
    
    const records = await Attendance.find({ batch: student.batch });
    const total = records.length;
    const present = records.filter(r => r.records.some(rec => rec.student.toString() === req.params.studentId && rec.status === 'present')).length;
    
    res.json({ success: true, total, present, percentage: total ? Math.round((present / total) * 100) : 0, records });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
});

module.exports = router;

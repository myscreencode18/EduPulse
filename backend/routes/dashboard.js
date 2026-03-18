// routes/dashboard.js
const express = require('express');
const router = express.Router();
const Student = require('../models/Student');
const Lead = require('../models/Lead');
const { Course, Batch } = require('../models/Course');
const Attendance = require('../models/Attendance');
const { TestResult } = require('../models/Test');
const { protect, authorize } = require('../middleware/auth');

router.get('/admin', protect, authorize('admin'), async (req, res) => {
  try {
    const [totalStudents, totalLeads, totalBatches, newLeadsToday, conversions, recentLeads, batchFill] = await Promise.all([
      Student.countDocuments({ status: 'active' }),
      Lead.countDocuments(),
      Batch.countDocuments({ isActive: true }),
      Lead.countDocuments({ createdAt: { $gte: new Date(new Date().setHours(0,0,0,0)) } }),
      Lead.countDocuments({ stage: 'converted' }),
      Lead.find().sort({ createdAt: -1 }).limit(5),
      Batch.find({ isActive: true }).select('name enrolled capacity'),
    ]);
    
    const stageData = await Lead.aggregate([{ $group: { _id: '$stage', count: { $sum: 1 } } }]);
    const sourceData = await Lead.aggregate([{ $group: { _id: '$source', count: { $sum: 1 } } }]);
    const monthlyLeads = await Lead.aggregate([
      { $group: { _id: { month: { $month: '$createdAt' }, year: { $year: '$createdAt' } }, count: { $sum: 1 } } },
      { $sort: { '_id.year': 1, '_id.month': 1 } },
      { $limit: 6 }
    ]);
    
    res.json({
      success: true,
      stats: { totalStudents, totalLeads, totalBatches, newLeadsToday, conversionRate: totalLeads ? Math.round((conversions / totalLeads) * 100) : 0 },
      stageData, sourceData, monthlyLeads, recentLeads, batchFill
    });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
});

module.exports = router;

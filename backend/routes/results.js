const express = require('express');
const router = express.Router();
const { TestResult } = require('../models/Test');
const { protect, authorize } = require('../middleware/auth');

router.get('/leaderboard/:batchId', protect, async (req, res) => {
  try {
    const results = await TestResult.aggregate([
      { $match: {} },
      { $group: { _id: '$student', avgPercentage: { $avg: '$percentage' }, tests: { $sum: 1 } } },
      { $sort: { avgPercentage: -1 } },
      { $limit: 20 },
      { $lookup: { from: 'students', localField: '_id', foreignField: '_id', as: 'student' } },
      { $unwind: '$student' },
      { $project: { name: '$student.name', avgPercentage: 1, tests: 1 } }
    ]);
    res.json({ success: true, leaderboard: results });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
});

module.exports = router;

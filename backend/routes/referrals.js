const express = require('express');
const router = express.Router();
const Student = require('../models/Student');
const { protect, authorize } = require('../middleware/auth');

// Get referral stats for a student
router.get('/:studentId', protect, async (req, res) => {
  try {
    const student = await Student.findById(req.params.studentId);
    if (!student) return res.status(404).json({ success: false, message: 'Student not found' });
    const referrals = await Student.find({ referredBy: req.params.studentId }).select('name createdAt status');
    res.json({ success: true, referralCode: student.referralCode, referrals, totalRewards: student.referralRewards });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
});

// Validate referral code
router.post('/validate', async (req, res) => {
  try {
    const student = await Student.findOne({ referralCode: req.body.code }).select('name referralCode');
    if (!student) return res.status(404).json({ success: false, message: 'Invalid referral code' });
    res.json({ success: true, referrer: student });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
});

module.exports = router;

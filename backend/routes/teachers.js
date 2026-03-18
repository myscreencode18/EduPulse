const express = require('express');
const router = express.Router();
const User = require('../models/User');
const { protect, authorize } = require('../middleware/auth');

router.get('/', async (req, res) => {
  try {
    const teachers = await User.find({ role: 'teacher', isActive: true }).select('-password');
    res.json({ success: true, teachers });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
});

router.get('/:id', async (req, res) => {
  try {
    const teacher = await User.findById(req.params.id).select('-password');
    res.json({ success: true, teacher });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
});

// Add teaching clip
router.post('/:id/clips', protect, authorize('admin', 'teacher'), async (req, res) => {
  try {
    const teacher = await User.findByIdAndUpdate(
      req.params.id,
      { $push: { teachingClips: { ...req.body, uploadedAt: new Date() } } },
      { new: true }
    ).select('-password');
    res.json({ success: true, teacher });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
});

module.exports = router;

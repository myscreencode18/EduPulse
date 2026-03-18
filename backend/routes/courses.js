// routes/courses.js
const express = require('express');
const router = express.Router();
const { Course, Batch } = require('../models/Course');
const { protect, authorize } = require('../middleware/auth');

router.get('/', async (req, res) => {
  try {
    const courses = await Course.find({ isActive: true });
    res.json({ success: true, courses });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
});

router.post('/', protect, authorize('admin'), async (req, res) => {
  try {
    const course = await Course.create(req.body);
    res.status(201).json({ success: true, course });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
});

router.get('/batches', protect, async (req, res) => {
  try {
    const batches = await Batch.find({ isActive: true })
      .populate('course', 'name fee')
      .populate('teacher', 'name subjects');
    res.json({ success: true, batches });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
});

router.post('/batches', protect, authorize('admin'), async (req, res) => {
  try {
    const batch = await Batch.create(req.body);
    res.status(201).json({ success: true, batch });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
});

module.exports = router;

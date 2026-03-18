const express = require('express');
const router = express.Router();
const { Batch } = require('../models/Course');
const { protect, authorize } = require('../middleware/auth');

router.get('/', protect, async (req, res) => {
  try {
    const batches = await Batch.find({ isActive: true })
      .populate('course', 'name fee targetExam')
      .populate('teacher', 'name subjects');
    res.json({ success: true, batches });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
});

router.post('/', protect, authorize('admin'), async (req, res) => {
  try {
    const batch = await Batch.create(req.body);
    res.status(201).json({ success: true, batch });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
});

router.put('/:id', protect, authorize('admin'), async (req, res) => {
  try {
    const batch = await Batch.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json({ success: true, batch });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
});

module.exports = router;

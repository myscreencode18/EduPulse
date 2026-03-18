const express = require('express');
const router = express.Router();
const Counseling = require('../models/Counseling');
const { protect, authorize } = require('../middleware/auth');

router.post('/', async (req, res) => {
  try {
    const session = await Counseling.create(req.body);
    res.status(201).json({ success: true, session, message: 'Counseling session booked!' });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
});

router.get('/', protect, authorize('admin', 'counselor'), async (req, res) => {
  try {
    const { status, counselor, date } = req.query;
    let query = {};
    if (status) query.status = status;
    if (counselor) query.counselor = counselor;
    if (date) {
      const d = new Date(date);
      query.scheduledAt = { $gte: d, $lt: new Date(d.getTime() + 86400000) };
    }
    const sessions = await Counseling.find(query)
      .populate('lead', 'name phone class targetExam')
      .populate('counselor', 'name')
      .sort({ scheduledAt: 1 });
    res.json({ success: true, sessions });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
});

router.put('/:id', protect, authorize('admin', 'counselor'), async (req, res) => {
  try {
    const session = await Counseling.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json({ success: true, session });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
});

module.exports = router;

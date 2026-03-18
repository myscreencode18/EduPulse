const express = require('express');
const router = express.Router();
const Lead = require('../models/Lead');
const { protect, authorize } = require('../middleware/auth');

// Create lead (public - from landing page)
router.post('/', async (req, res) => {
  try {
    const lead = await Lead.create(req.body);
    
    // Trigger WhatsApp (in real implementation)
    const io = req.app.get('io');
    io.emit('new_lead', { leadId: lead._id, name: lead.name, phone: lead.phone, source: lead.source });
    
    res.status(201).json({ success: true, message: 'Inquiry received! We will contact you shortly.', leadId: lead._id });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// Get all leads
router.get('/', protect, authorize('admin', 'counselor'), async (req, res) => {
  try {
    const { stage, source, search, page = 1, limit = 20, assignedTo } = req.query;
    let query = {};
    if (stage) query.stage = stage;
    if (source) query.source = source;
    if (assignedTo) query.assignedTo = assignedTo;
    if (search) query.$or = [{ name: { $regex: search, $options: 'i' } }, { phone: { $regex: search, $options: 'i' } }];
    
    const leads = await Lead.find(query)
      .populate('assignedTo', 'name')
      .populate('convertedStudent', 'name')
      .skip((page - 1) * limit)
      .limit(Number(limit))
      .sort({ createdAt: -1 });
    
    const total = await Lead.countDocuments(query);
    
    // Stage counts
    const stageCounts = await Lead.aggregate([{ $group: { _id: '$stage', count: { $sum: 1 } } }]);
    
    res.json({ success: true, leads, total, stageCounts });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// Update lead stage
router.put('/:id', protect, authorize('admin', 'counselor'), async (req, res) => {
  try {
    const lead = await Lead.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json({ success: true, lead });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// Add note to lead
router.post('/:id/notes', protect, authorize('admin', 'counselor'), async (req, res) => {
  try {
    const lead = await Lead.findByIdAndUpdate(
      req.params.id,
      { $push: { notes: { text: req.body.text, addedBy: req.user._id } } },
      { new: true }
    );
    res.json({ success: true, lead });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// Convert lead to student
router.post('/:id/convert', protect, authorize('admin', 'counselor'), async (req, res) => {
  try {
    const Student = require('../models/Student');
    const lead = await Lead.findById(req.params.id);
    if (!lead) return res.status(404).json({ success: false, message: 'Lead not found' });
    
    const student = await Student.create({
      name: lead.name,
      email: req.body.email || `${lead.phone}@edupulse.in`,
      phone: lead.phone,
      password: req.body.password || lead.phone,
      class: lead.class,
      targetExam: lead.targetExam,
      weakSubjects: lead.weakSubjects,
      currentScore: lead.currentScore,
      batch: req.body.batch,
      course: req.body.course,
      joinedVia: lead.source,
    });
    
    await Lead.findByIdAndUpdate(lead._id, {
      stage: 'converted',
      convertedAt: new Date(),
      convertedStudent: student._id
    });
    
    res.json({ success: true, student, message: 'Lead converted to student!' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// Lead analytics
router.get('/analytics/funnel', protect, authorize('admin'), async (req, res) => {
  try {
    const funnel = await Lead.aggregate([
      { $group: { _id: '$stage', count: { $sum: 1 } } }
    ]);
    const sourceBreakdown = await Lead.aggregate([
      { $group: { _id: '$source', count: { $sum: 1 } } }
    ]);
    const conversionRate = await Lead.aggregate([
      { $group: { _id: null, total: { $sum: 1 }, converted: { $sum: { $cond: [{ $eq: ['$stage', 'converted'] }, 1, 0] } } } }
    ]);
    res.json({ success: true, funnel, sourceBreakdown, conversionRate: conversionRate[0] });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;

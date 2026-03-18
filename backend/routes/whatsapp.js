// whatsapp.js - WhatsApp automation simulation
const express = require('express');
const router = express.Router();
const Lead = require('../models/Lead');
const { protect, authorize } = require('../middleware/auth');

// Simulate sending WhatsApp message
router.post('/send', protect, authorize('admin', 'counselor'), async (req, res) => {
  try {
    const { phone, message, leadId } = req.body;
    // In production: integrate with WhatsApp Business API or Twilio
    console.log(`WhatsApp to ${phone}: ${message}`);
    if (leadId) {
      await Lead.findByIdAndUpdate(leadId, { whatsappSent: true, lastWhatsappAt: new Date() });
    }
    res.json({ success: true, message: 'WhatsApp message queued', to: phone });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
});

// Auto-trigger templates
router.post('/trigger', async (req, res) => {
  try {
    const { event, leadId, studentId } = req.body;
    const templates = {
      new_inquiry: 'Hi {name}! Thanks for your interest in EduPulse. We will call you within 2 hours. Meanwhile, book your free diagnostic test: {link}',
      test_reminder: 'Hi {name}! Your {testName} is scheduled tomorrow at {time}. Be prepared!',
      result_ready: 'Hi {name}! Your test result is ready. You scored {score}%. Check detailed analysis: {link}',
      attendance_alert: 'Dear Parent, {name} was absent today ({date}). Please ensure regular attendance.',
    };
    res.json({ success: true, template: templates[event] || 'Custom message', event });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
});

module.exports = router;

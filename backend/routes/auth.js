const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const User = require('../models/User');
const Student = require('../models/Student');
const { generateToken, protect } = require('../middleware/auth');

// Register Student
router.post('/register/student', [
  body('name').notEmpty(),
  body('email').isEmail(),
  body('phone').notEmpty(),
  body('password').isLength({ min: 6 }),
  body('class').notEmpty(),
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ success: false, errors: errors.array() });
  
  try {
    const existing = await Student.findOne({ email: req.body.email });
    if (existing) return res.status(400).json({ success: false, message: 'Email already registered' });
    
    const student = await Student.create(req.body);
    const token = generateToken(student._id, 'student');
    res.status(201).json({ success: true, token, user: { id: student._id, name: student.name, email: student.email, role: 'student' } });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// Register Staff
router.post('/register/staff', async (req, res) => {
  try {
    const existing = await User.findOne({ email: req.body.email });
    if (existing) return res.status(400).json({ success: false, message: 'Email already registered' });
    
    const user = await User.create(req.body);
    const token = generateToken(user._id, user.role);
    res.status(201).json({ success: true, token, user: { id: user._id, name: user.name, email: user.email, role: user.role } });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// Login
router.post('/login', [
  body('email').isEmail(),
  body('password').notEmpty(),
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ success: false, errors: errors.array() });
  
  const { email, password, role } = req.body;
  
  try {
    let user, userRole;
    
    if (role === 'student') {
      user = await Student.findOne({ email }).select('+password');
      userRole = 'student';
    } else {
      user = await User.findOne({ email }).select('+password');
      userRole = user?.role;
    }
    
    if (!user || !(await user.matchPassword(password))) {
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }
    
    if (role !== 'student') await User.findByIdAndUpdate(user._id, { lastLogin: new Date() });
    
    const token = generateToken(user._id, userRole);
    res.json({ success: true, token, user: { id: user._id, name: user.name, email: user.email, role: userRole } });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// Get current user
router.get('/me', protect, async (req, res) => {
  res.json({ success: true, user: req.user, role: req.userRole });
});

module.exports = router;

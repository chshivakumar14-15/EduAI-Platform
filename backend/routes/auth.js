const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const { body, validationResult } = require('express-validator');
const { protect } = require('../middleware/auth');

// Try to use DB, fallback to in-memory for demo
let User;
try { User = require('../models/User'); } catch(e) {}

const generateToken = (id) => jwt.sign({ id }, process.env.JWT_SECRET || 'demo_secret', { expiresIn: '7d' });

// In-memory store for demo (when MongoDB not available)
const demoUsers = [];

// @route POST /api/auth/register
router.post('/register', [
  body('name').trim().notEmpty().withMessage('Name is required'),
  body('email').isEmail().withMessage('Valid email required'),
  body('password').isLength({ min: 6 }).withMessage('Password min 6 characters')
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ success: false, errors: errors.array() });

  const { name, email, password } = req.body;
  try {
    if (User) {
      const exists = await User.findOne({ email });
      if (exists) return res.status(400).json({ success: false, message: 'Email already registered' });
      const user = await User.create({ name, email, password });
      const token = generateToken(user._id);
      return res.status(201).json({ success: true, message: 'Registration successful!', token, user: { id: user._id, name: user.name, email: user.email, role: user.role } });
    } else {
      // Demo fallback
      if (demoUsers.find(u => u.email === email)) return res.status(400).json({ success: false, message: 'Email already registered' });
      const user = { id: Date.now().toString(), name, email, role: 'student' };
      demoUsers.push({ ...user, password });
      return res.status(201).json({ success: true, message: 'Registration successful! (Demo Mode)', token: generateToken(user.id), user });
    }
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @route POST /api/auth/login
router.post('/login', [
  body('email').isEmail().withMessage('Valid email required'),
  body('password').notEmpty().withMessage('Password required')
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ success: false, errors: errors.array() });

  const { email, password } = req.body;
  try {
    if (User) {
      const user = await User.findOne({ email }).select('+password');
      if (!user || !(await user.matchPassword(password))) return res.status(401).json({ success: false, message: 'Invalid credentials' });
      const token = generateToken(user._id);
      return res.json({ success: true, message: 'Login successful!', token, user: { id: user._id, name: user.name, email: user.email, role: user.role } });
    } else {
      // Demo login
      const demoUser = demoUsers.find(u => u.email === email && u.password === password);
      // Also allow a hardcoded demo account
      if (email === 'demo@eduai.com' && password === 'demo123') {
        const user = { id: 'demo-001', name: 'Demo Student', email, role: 'student' };
        return res.json({ success: true, message: 'Login successful! (Demo Mode)', token: generateToken(user.id), user });
      }
      if (!demoUser) return res.status(401).json({ success: false, message: 'Invalid credentials' });
      const { password: _, ...safeUser } = demoUser;
      return res.json({ success: true, message: 'Login successful!', token: generateToken(safeUser.id), user: safeUser });
    }
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @route GET /api/auth/me
router.get('/me', protect, async (req, res) => {
  res.json({ success: true, user: req.user });
});

module.exports = router;

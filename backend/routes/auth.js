const router = require('express').Router();
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const Customer = require('../models/Customer');
const wrap = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

router.post('/register', wrap(async (req, res) => {
  const { name, email, password, phone } = req.body;
  if (!password || password.length < 6) return res.status(400).json({ success: false, message: 'Password must be at least 6 characters' });
  const c = await Customer.create({ name, email, phone, password: await bcrypt.hash(password, 10), role: 'customer' });
  res.status(201).json({ success: true, customer: { id: c._id, name: c.name, email: c.email, role: c.role } });
}));

router.post('/login', wrap(async (req, res) => {
  const { email, password } = req.body;
  const c = await Customer.findOne({ email: String(email || '').toLowerCase() }).select('+password');
  if (!c || !(await bcrypt.compare(password || '', c.password))) return res.status(401).json({ success: false, message: 'Incorrect email or password' });
  const token = jwt.sign({ id: c._id, role: c.role }, process.env.JWT_SECRET, { expiresIn: '1h' });
  res.json({ success: true, token, customer: { id: c._id, name: c.name, email: c.email, role: c.role } });
}));
module.exports = router;

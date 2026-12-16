const router = require('express').Router();
const bcrypt = require('bcryptjs');
const { User } = require('../models');
const { sign, auth } = require('../middleware');

router.post('/register', async (req, res, next) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) return res.status(400).json({ message: 'All fields are required' });
    if (password.length < 6) return res.status(400).json({ message: 'Password must be at least 6 characters' });
    if (await User.findOne({ email: email.toLowerCase() }))
      return res.status(409).json({ message: 'This email is already registered' });
    const user = await User.create({ name, email, password: await bcrypt.hash(password, 10) });
    const token = sign({ id: user._id, role: 'user', name: user.name });
    res.status(201).json({ token, user: { id: user._id, name: user.name, email: user.email, role: 'user' } });
  } catch (e) { next(e); }
});

router.post('/login', async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email: (email || '').trim().toLowerCase() });
    if (!user || !(await bcrypt.compare(password || '', user.password)))
      return res.status(401).json({ message: 'Incorrect email or password' });
    if (user.blocked) return res.status(403).json({ message: 'Your account has been blocked' });
    const token = sign({ id: user._id, role: 'user', name: user.name });
    res.json({ token, user: { id: user._id, name: user.name, email: user.email, role: 'user' } });
  } catch (e) { next(e); }
});

// Admin credentials come from .env (ADMIN_EMAIL / ADMIN_PASSWORD)
router.post('/admin-login', (req, res) => {
  const { email, password } = req.body;
  const aEmail = process.env.ADMIN_EMAIL;
  const aPass = process.env.ADMIN_PASSWORD;
  if (!aEmail || !aPass) return res.status(500).json({ message: 'Admin credentials are not set on the server' });
  if ((email || '').trim().toLowerCase() !== aEmail.trim().toLowerCase() || password !== aPass)
    return res.status(401).json({ message: 'Incorrect admin credentials' });
  const token = sign({ id: 'admin', role: 'admin', name: 'Admin' });
  res.json({ token, user: { id: 'admin', name: 'Admin', email: aEmail, role: 'admin' } });
});

router.get('/me', auth, async (req, res, next) => {
  try {
    if (req.user.role === 'admin')
      return res.json({ user: { id: 'admin', name: 'Admin', role: 'admin' } });
    const u = await User.findById(req.user.id).select('-password');
    res.json({ user: { id: u._id, name: u.name, email: u.email, role: 'user' } });
  } catch (e) { next(e); }
});

module.exports = router;

const jwt = require('jsonwebtoken');
const { User } = require('./models');

const secret = () => process.env.JWT_SECRET || 'dev-secret-change-me';

const sign = (payload) => jwt.sign(payload, secret(), { expiresIn: '7d' });

// Login required
async function auth(req, res, next) {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;
  if (!token) return res.status(401).json({ message: 'Please log in first' });
  try {
    const data = jwt.verify(token, secret());
    if (data.role === 'user') {
      const u = await User.findById(data.id).select('blocked');
      if (!u) return res.status(401).json({ message: 'User not found' });
      if (u.blocked) return res.status(403).json({ message: 'Your account has been blocked' });
    }
    req.user = data; // { id, role, name }
    next();
  } catch {
    res.status(401).json({ message: 'Invalid or expired token' });
  }
}

// Admin token only
function adminOnly(req, res, next) {
  if (req.user?.role !== 'admin') return res.status(403).json({ message: 'Admins only' });
  next();
}

// Regular users only (admins don't post/comment/borrow)
function userOnly(req, res, next) {
  if (req.user?.role !== 'user') return res.status(403).json({ message: 'Users only' });
  next();
}

module.exports = { sign, auth, adminOnly, userOnly };

const jwt = require('jsonwebtoken');
const { User } = require('./models');

const secret = () => process.env.JWT_SECRET || 'dev-secret-change-me';

const sign = (payload) => jwt.sign(payload, secret(), { expiresIn: '7d' });

// Login hona zaroori hai
async function auth(req, res, next) {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;
  if (!token) return res.status(401).json({ message: 'Pehle login karo' });
  try {
    const data = jwt.verify(token, secret());
    if (data.role === 'user') {
      const u = await User.findById(data.id).select('blocked');
      if (!u) return res.status(401).json({ message: 'User nahi mila' });
      if (u.blocked) return res.status(403).json({ message: 'Aapka account block hai' });
    }
    req.user = data; // { id, role, name }
    next();
  } catch {
    res.status(401).json({ message: 'Token invalid ya expire' });
  }
}

// Sirf admin credentials wala token
function adminOnly(req, res, next) {
  if (req.user?.role !== 'admin') return res.status(403).json({ message: 'Sirf admin ke liye' });
  next();
}

// Sirf normal user (admin posts/comments/borrow nahi karta)
function userOnly(req, res, next) {
  if (req.user?.role !== 'user') return res.status(403).json({ message: 'Sirf user ke liye' });
  next();
}

module.exports = { sign, auth, adminOnly, userOnly };

const router = require('express').Router();
const { Notification } = require('../models');
const { auth } = require('../middleware');

// Admin ki notifications sab users ke dashboard par
router.get('/', auth, async (req, res, next) => {
  try {
    res.json(await Notification.find().sort('-createdAt').limit(20));
  } catch (e) { next(e); }
});

module.exports = router;

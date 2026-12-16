const router = require('express').Router();
const { Notification } = require('../models');
const { auth } = require('../middleware');

// Admin notifications are shown on every user's dashboard
router.get('/', auth, async (req, res, next) => {
  try {
    res.json(await Notification.find().sort('-createdAt').limit(20));
  } catch (e) { next(e); }
});

module.exports = router;

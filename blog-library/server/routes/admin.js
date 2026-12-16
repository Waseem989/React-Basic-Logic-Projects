const router = require('express').Router();
const { User, Post, Comment, Book, Borrow, Notification } = require('../models');
const { auth, adminOnly } = require('../middleware');
const { deleteTree } = require('./comments');

router.use(auth, adminOnly);

router.get('/stats', async (req, res, next) => {
  try {
    const [users, posts, comments, books, activeLoans] = await Promise.all([
      User.countDocuments(), Post.countDocuments(), Comment.countDocuments(),
      Book.countDocuments(), Borrow.countDocuments({ returnedAt: null }),
    ]);
    res.json({ users, posts, comments, books, activeLoans });
  } catch (e) { next(e); }
});

/* ---------- Users ---------- */
router.get('/users', async (req, res, next) => {
  try { res.json(await User.find().select('-password').sort('-createdAt')); } catch (e) { next(e); }
});
router.patch('/users/:id/block', async (req, res, next) => {
  try {
    const u = await User.findById(req.params.id);
    if (!u) return res.status(404).json({ message: 'User not found' });
    u.blocked = !u.blocked;
    await u.save();
    res.json({ blocked: u.blocked });
  } catch (e) { next(e); }
});
router.delete('/users/:id', async (req, res, next) => {
  try {
    const id = req.params.id;
    const owned = await Post.find({ author: id }).select('_id');
    await Comment.deleteMany({ $or: [{ user: id }, { post: { $in: owned.map((p) => p._id) } }] });
    await Post.deleteMany({ author: id });
    // jo books user ke paas thi unki copies wapas
    const active = await Borrow.find({ user: id, returnedAt: null });
    for (const b of active) await Book.findByIdAndUpdate(b.book, { $inc: { available: 1 } });
    await Borrow.deleteMany({ user: id });
    await User.findByIdAndDelete(id);
    res.json({ ok: true });
  } catch (e) { next(e); }
});

/* ---------- Books ---------- */
router.get('/books', async (req, res, next) => {
  try { res.json(await Book.find().sort('-createdAt')); } catch (e) { next(e); }
});
router.post('/books', async (req, res, next) => {
  try {
    const { title, author, description, copies, image, content } = req.body;
    if (!title || !author) return res.status(400).json({ message: 'Title and author are required' });
    const n = Math.max(1, Number(copies) || 1);
    res.status(201).json(await Book.create({ title, author, description, image: image || '', content: content || '', copies: n, available: n }));
  } catch (e) { next(e); }
});
router.put('/books/:id', async (req, res, next) => {
  try {
    const b = await Book.findById(req.params.id);
    if (!b) return res.status(404).json({ message: 'Book not found' });
    const { title, author, description, copies, image, content } = req.body;
    if (title) b.title = title;
    if (author) b.author = author;
    if (description !== undefined) b.description = description;
    if (image !== undefined) b.image = image;
    if (content !== undefined) b.content = content;
    if (copies !== undefined) {
      const out = b.copies - b.available; // copies currently on loan
      const n = Math.max(out, Number(copies) || 0);
      b.copies = n;
      b.available = n - out;
    }
    await b.save();
    res.json(b);
  } catch (e) { next(e); }
});
router.delete('/books/:id', async (req, res, next) => {
  try {
    if (await Borrow.exists({ book: req.params.id, returnedAt: null }))
      return res.status(400).json({ message: 'This book is currently on loan; wait until it is returned' });
    await Book.findByIdAndDelete(req.params.id);
    await Borrow.deleteMany({ book: req.params.id });
    res.json({ ok: true });
  } catch (e) { next(e); }
});
router.get('/borrows', async (req, res, next) => {
  try {
    res.json(await Borrow.find().sort('-borrowedAt').limit(100)
      .populate('user', 'name email').populate('book', 'title'));
  } catch (e) { next(e); }
});

/* ---------- Posts ---------- */
router.get('/posts', async (req, res, next) => {
  try { res.json(await Post.find().sort('-createdAt').populate('author', 'name')); } catch (e) { next(e); }
});
router.delete('/posts/:id', async (req, res, next) => {
  try {
    await Comment.deleteMany({ post: req.params.id });
    await Post.findByIdAndDelete(req.params.id);
    res.json({ ok: true });
  } catch (e) { next(e); }
});

/* ---------- Comments ---------- */
router.get('/comments', async (req, res, next) => {
  try {
    res.json(await Comment.find().sort('-createdAt').limit(200)
      .populate('user', 'name').populate('post', 'title'));
  } catch (e) { next(e); }
});
router.delete('/comments/:id', async (req, res, next) => {
  try { await deleteTree(req.params.id); res.json({ ok: true }); } catch (e) { next(e); }
});

/* ---------- Notifications ---------- */
router.get('/notifications', async (req, res, next) => {
  try { res.json(await Notification.find().sort('-createdAt')); } catch (e) { next(e); }
});
router.post('/notifications', async (req, res, next) => {
  try {
    if (!req.body.message?.trim()) return res.status(400).json({ message: 'Please write a message' });
    res.status(201).json(await Notification.create({ message: req.body.message }));
  } catch (e) { next(e); }
});
router.delete('/notifications/:id', async (req, res, next) => {
  try { await Notification.findByIdAndDelete(req.params.id); res.json({ ok: true }); } catch (e) { next(e); }
});

module.exports = router;

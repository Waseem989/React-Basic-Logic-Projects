const router = require('express').Router();
const { Post, Comment } = require('../models');
const { auth, userOnly } = require('../middleware');

const shape = (p, uid, commentCount) => ({
  _id: p._id,
  title: p.title,
  content: p.content,
  image: p.image,
  author: p.author,
  createdAt: p.createdAt,
  likeCount: p.likes.length,
  liked: p.likes.some((l) => String(l) === String(uid)),
  commentCount,
});

router.get('/', auth, async (req, res, next) => {
  try {
    const posts = await Post.find().sort('-createdAt').populate('author', 'name');
    const counts = await Comment.aggregate([{ $group: { _id: '$post', n: { $sum: 1 } } }]);
    const map = Object.fromEntries(counts.map((c) => [String(c._id), c.n]));
    res.json(posts.map((p) => shape(p, req.user.id, map[String(p._id)] || 0)));
  } catch (e) { next(e); }
});

router.post('/', auth, userOnly, async (req, res, next) => {
  try {
    const { title, content, image } = req.body;
    if (!title || !content) return res.status(400).json({ message: 'Title and content are required' });
    const p = await Post.create({ title, content, image: image || '', author: req.user.id });
    await p.populate('author', 'name');
    res.status(201).json(shape(p, req.user.id, 0));
  } catch (e) { next(e); }
});

router.post('/:id/like', auth, userOnly, async (req, res, next) => {
  try {
    const p = await Post.findById(req.params.id);
    if (!p) return res.status(404).json({ message: 'Post not found' });
    const has = p.likes.some((l) => String(l) === req.user.id);
    if (has) p.likes.pull(req.user.id); else p.likes.push(req.user.id);
    await p.save();
    res.json({ liked: !has, likeCount: p.likes.length });
  } catch (e) { next(e); }
});

router.delete('/:id', auth, userOnly, async (req, res, next) => {
  try {
    const p = await Post.findById(req.params.id);
    if (!p) return res.status(404).json({ message: 'Post not found' });
    if (String(p.author) !== req.user.id) return res.status(403).json({ message: 'You can only delete your own posts' });
    await Comment.deleteMany({ post: p._id });
    await p.deleteOne();
    res.json({ ok: true });
  } catch (e) { next(e); }
});

// Comments of a post (flat list; the frontend builds the tree)
router.get('/:id/comments', auth, async (req, res, next) => {
  try {
    const list = await Comment.find({ post: req.params.id }).sort('createdAt').populate('user', 'name');
    res.json(list.map((c) => ({
      _id: c._id, text: c.text, parent: c.parent, user: c.user, createdAt: c.createdAt,
      likeCount: c.likes.length,
      liked: c.likes.some((l) => String(l) === String(req.user.id)),
    })));
  } catch (e) { next(e); }
});

router.post('/:id/comments', auth, userOnly, async (req, res, next) => {
  try {
    const { text, parent } = req.body;
    if (!text?.trim()) return res.status(400).json({ message: 'Comment cannot be empty' });
    if (!(await Post.exists({ _id: req.params.id }))) return res.status(404).json({ message: 'Post not found' });
    if (parent) {
      const pc = await Comment.findOne({ _id: parent, post: req.params.id });
      if (!pc) return res.status(404).json({ message: 'Parent comment not found' });
    }
    const c = await Comment.create({ post: req.params.id, user: req.user.id, text, parent: parent || null });
    await c.populate('user', 'name');
    res.status(201).json({ _id: c._id, text: c.text, parent: c.parent, user: c.user, createdAt: c.createdAt, likeCount: 0, liked: false });
  } catch (e) { next(e); }
});

module.exports = router;

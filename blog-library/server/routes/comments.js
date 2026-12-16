const router = require('express').Router();
const { Comment } = require('../models');
const { auth, userOnly } = require('../middleware');

// Comment/reply par like toggle
router.post('/:id/like', auth, userOnly, async (req, res, next) => {
  try {
    const c = await Comment.findById(req.params.id);
    if (!c) return res.status(404).json({ message: 'Comment nahi mila' });
    const has = c.likes.some((l) => String(l) === req.user.id);
    if (has) c.likes.pull(req.user.id); else c.likes.push(req.user.id);
    await c.save();
    res.json({ liked: !has, likeCount: c.likes.length });
  } catch (e) { next(e); }
});

// Apna comment delete (replies bhi hat jayenge)
router.delete('/:id', auth, userOnly, async (req, res, next) => {
  try {
    const c = await Comment.findById(req.params.id);
    if (!c) return res.status(404).json({ message: 'Comment nahi mila' });
    if (String(c.user) !== req.user.id) return res.status(403).json({ message: 'Sirf apna comment delete kar sakte ho' });
    await deleteTree(c._id);
    res.json({ ok: true });
  } catch (e) { next(e); }
});

async function deleteTree(id) {
  let ids = [id];
  let frontier = [id];
  while (frontier.length) {
    const kids = await Comment.find({ parent: { $in: frontier } }).select('_id');
    frontier = kids.map((k) => k._id);
    ids = ids.concat(frontier);
  }
  await Comment.deleteMany({ _id: { $in: ids } });
}

module.exports = router;
module.exports.deleteTree = deleteTree;

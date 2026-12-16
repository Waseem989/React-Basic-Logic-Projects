const router = require('express').Router();
const { Book, Borrow } = require('../models');
const { auth, userOnly } = require('../middleware');

const LOAN_DAYS = 14;

// All books + this user's status
router.get('/', auth, async (req, res, next) => {
  try {
    const books = await Book.find().select('-content').sort('title');
    let mine = new Set();
    if (req.user.role === 'user') {
      const active = await Borrow.find({ user: req.user.id, returnedAt: null }).select('book');
      mine = new Set(active.map((b) => String(b.book)));
    }
    res.json(books.map((b) => ({ ...b.toObject(), borrowedByMe: mine.has(String(b._id)) })));
  } catch (e) { next(e); }
});

// My borrowed books (current + history)
router.get('/my', auth, userOnly, async (req, res, next) => {
  try {
    const list = await Borrow.find({ user: req.user.id }).sort('-borrowedAt').populate('book', 'title author');
    res.json(list);
  } catch (e) { next(e); }
});

router.get('/:id', auth, async (req, res, next) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).json({ message: 'Book not found' });
    res.json(book);
  } catch (e) { next(e); }
});

router.post('/:id/borrow', auth, userOnly, async (req, res, next) => {
  try {
    if (await Borrow.exists({ user: req.user.id, book: req.params.id, returnedAt: null }))
      return res.status(400).json({ message: 'You already have this book' });
    // atomic: decrement only if a copy is available
    const book = await Book.findOneAndUpdate(
      { _id: req.params.id, available: { $gt: 0 } },
      { $inc: { available: -1 } },
      { new: true }
    );
    if (!book) return res.status(400).json({ message: 'This book is not available right now' });
    const dueDate = new Date(Date.now() + LOAN_DAYS * 24 * 60 * 60 * 1000);
    const borrow = await Borrow.create({ user: req.user.id, book: book._id, dueDate });
    res.status(201).json(borrow);
  } catch (e) { next(e); }
});

router.post('/:id/return', auth, userOnly, async (req, res, next) => {
  try {
    const borrow = await Borrow.findOneAndUpdate(
      { user: req.user.id, book: req.params.id, returnedAt: null },
      { returnedAt: new Date() },
      { new: true }
    );
    if (!borrow) return res.status(400).json({ message: 'You have not borrowed this book' });
    await Book.findByIdAndUpdate(req.params.id, { $inc: { available: 1 } });
    res.json(borrow);
  } catch (e) { next(e); }
});

module.exports = router;

const router = require('express').Router();
const { Book, Borrow } = require('../models');
const { auth, userOnly } = require('../middleware');

const LOAN_DAYS = 14;

// Saari books + is user ka status
router.get('/', auth, async (req, res, next) => {
  try {
    const books = await Book.find().sort('title');
    let mine = new Set();
    if (req.user.role === 'user') {
      const active = await Borrow.find({ user: req.user.id, returnedAt: null }).select('book');
      mine = new Set(active.map((b) => String(b.book)));
    }
    res.json(books.map((b) => ({ ...b.toObject(), borrowedByMe: mine.has(String(b._id)) })));
  } catch (e) { next(e); }
});

// Meri borrowed books (current + history)
router.get('/my', auth, userOnly, async (req, res, next) => {
  try {
    const list = await Borrow.find({ user: req.user.id }).sort('-borrowedAt').populate('book', 'title author');
    res.json(list);
  } catch (e) { next(e); }
});

router.post('/:id/borrow', auth, userOnly, async (req, res, next) => {
  try {
    if (await Borrow.exists({ user: req.user.id, book: req.params.id, returnedAt: null }))
      return res.status(400).json({ message: 'Ye book aap ke paas pehle se hai' });
    // atomic: copy available ho tabhi ghatao
    const book = await Book.findOneAndUpdate(
      { _id: req.params.id, available: { $gt: 0 } },
      { $inc: { available: -1 } },
      { new: true }
    );
    if (!book) return res.status(400).json({ message: 'Book abhi available nahi hai' });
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
    if (!borrow) return res.status(400).json({ message: 'Ye book aap ne borrow nahi ki' });
    await Book.findByIdAndUpdate(req.params.id, { $inc: { available: 1 } });
    res.json(borrow);
  } catch (e) { next(e); }
});

module.exports = router;

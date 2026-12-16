const mongoose = require('mongoose');
const { Schema, model, models } = mongoose;

const User = models.User || model('User', new Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, required: true },
  blocked: { type: Boolean, default: false },
}, { timestamps: true }));

const Post = models.Post || model('Post', new Schema({
  title: { type: String, required: true, trim: true },
  content: { type: String, required: true },
  image: { type: String, default: '' },
  author: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  likes: [{ type: Schema.Types.ObjectId, ref: 'User' }],
}, { timestamps: true }));

const Comment = models.Comment || model('Comment', new Schema({
  post: { type: Schema.Types.ObjectId, ref: 'Post', required: true, index: true },
  user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  text: { type: String, required: true, trim: true },
  parent: { type: Schema.Types.ObjectId, ref: 'Comment', default: null }, // reply ke liye
  likes: [{ type: Schema.Types.ObjectId, ref: 'User' }],
}, { timestamps: true }));

const Book = models.Book || model('Book', new Schema({
  title: { type: String, required: true, trim: true },
  author: { type: String, required: true, trim: true },
  description: { type: String, default: '' },
  image: { type: String, default: '' },
  content: { type: String, default: '' },
  copies: { type: Number, required: true, min: 0, default: 1 },
  available: { type: Number, required: true, min: 0, default: 1 },
}, { timestamps: true }));

const Borrow = models.Borrow || model('Borrow', new Schema({
  user: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  book: { type: Schema.Types.ObjectId, ref: 'Book', required: true },
  borrowedAt: { type: Date, default: Date.now },
  dueDate: { type: Date, required: true },
  returnedAt: { type: Date, default: null },
}));

const Notification = models.Notification || model('Notification', new Schema({
  message: { type: String, required: true, trim: true },
}, { timestamps: true }));

module.exports = { User, Post, Comment, Book, Borrow, Notification };

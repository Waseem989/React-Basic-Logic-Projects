// Fake backend: behaves like the real API, but data lives in memory (starts from the seed).
// On page reload the db is re-seeded.
import { seed } from './data.js';

const db = seed();
let counter = 100;
const newId = (p) => `${p}${++counter}`;
const delay = (ms = 120) => new Promise((r) => setTimeout(r, ms));
const now = () => new Date().toISOString();

class ApiError extends Error {
  constructor(message, status = 400) { super(message); this.status = status; }
}
const fail = (msg, status) => { throw new ApiError(msg, status); };

/* ---------- helpers ---------- */
const userById = (id) => db.users.find((u) => u._id === id);
const pubUser = (id) => { const u = userById(id); return u ? { _id: u._id, name: u.name } : null; };
const has = (arr, id) => arr.includes(id);
const toggle = (arr, id) => { const i = arr.indexOf(id); if (i >= 0) arr.splice(i, 1); else arr.push(id); return i < 0; };
const bySortDesc = (k) => (a, b) => new Date(b[k]) - new Date(a[k]);

function currentUser() {
  const token = localStorage.getItem('token');
  if (!token) fail('Please log in first', 401);
  const [role, id] = token.split(':');
  if (role === 'admin') {
    const a = db.admins.find((x) => x._id === id);
    if (!a) fail('Invalid or expired token', 401);
    return { id: a._id, role: 'admin', name: a.name };
  }
  const u = userById(id);
  if (!u) fail('Invalid or expired token', 401);
  if (u.blocked) fail('Your account has been blocked', 403);
  return { id: u._id, role: 'user', name: u.name };
}
const needAuth = (ctx) => { ctx.user = currentUser(); };
const needUser = (ctx) => { needAuth(ctx); if (ctx.user.role !== 'user') fail('Users only', 403); };
const needAdmin = (ctx) => { needAuth(ctx); if (ctx.user.role !== 'admin') fail('Admins only', 403); };

const commentShape = (c, uid) => ({
  _id: c._id, text: c.text, parent: c.parent, user: pubUser(c.user), createdAt: c.createdAt,
  likeCount: c.likes.length, liked: has(c.likes, uid),
});
const postShape = (p, uid) => ({
  _id: p._id, title: p.title, content: p.content, image: p.image || '', author: pubUser(p.author), createdAt: p.createdAt,
  likeCount: p.likes.length, liked: has(p.likes, uid),
  commentCount: db.comments.filter((c) => c.post === p._id).length,
});

function deleteCommentTree(id) {
  let ids = [id];
  let frontier = [id];
  while (frontier.length) {
    frontier = db.comments.filter((c) => frontier.includes(c.parent)).map((c) => c._id);
    ids = ids.concat(frontier);
  }
  db.comments = db.comments.filter((c) => !ids.includes(c._id));
}
function deletePost(id) {
  db.comments = db.comments.filter((c) => c.post !== id);
  db.posts = db.posts.filter((p) => p._id !== id);
}
const activeLoan = (userId, bookId) => db.borrows.find((b) => b.user === userId && b.book === bookId && !b.returnedAt);

/* ---------- routes ---------- */
const routes = [];
const route = (method, pattern, handler) =>
  routes.push({ method, re: new RegExp('^' + pattern.replace(/:\w+/g, '([^/]+)') + '$'), handler });

// Auth
route('POST', '/auth/register', ({ body }) => {
  const { name, email, password } = body || {};
  if (!name || !email || !password) fail('All fields are required');
  if (password.length < 6) fail('Password must be at least 6 characters');
  if (db.users.some((u) => u.email === email.trim().toLowerCase())) fail('This email is already registered', 409);
  const u = { _id: newId('u'), name: name.trim(), email: email.trim().toLowerCase(), password, blocked: false, createdAt: now() };
  db.users.push(u);
  return { token: `user:${u._id}`, user: { id: u._id, name: u.name, email: u.email, role: 'user' } };
});
route('POST', '/auth/login', ({ body }) => {
  const u = db.users.find((x) => x.email === (body?.email || '').trim().toLowerCase());
  if (!u || u.password !== body?.password) fail('Incorrect email or password', 401);
  if (u.blocked) fail('Your account has been blocked', 403);
  return { token: `user:${u._id}`, user: { id: u._id, name: u.name, email: u.email, role: 'user' } };
});
route('POST', '/auth/admin-login', ({ body }) => {
  const email = (body?.email || '').trim().toLowerCase();
  const a = db.admins.find((x) => x.email === email && x.password === body?.password);
  if (!a) fail('Incorrect admin credentials', 401);
  return { token: `admin:${a._id}`, user: { id: a._id, name: a.name, email: a.email, role: 'admin' } };
});
route('GET', '/auth/me', (ctx) => {
  needAuth(ctx);
  if (ctx.user.role === 'admin') {
    const a = db.admins.find((x) => x._id === ctx.user.id);
    return { user: { id: a._id, name: a.name, email: a.email, role: 'admin' } };
  }
  const u = userById(ctx.user.id);
  return { user: { id: u._id, name: u.name, email: u.email, role: 'user' } };
});

// Posts
route('GET', '/posts', (ctx) => { needAuth(ctx); return [...db.posts].sort(bySortDesc('createdAt')).map((p) => postShape(p, ctx.user.id)); });
route('POST', '/posts', (ctx) => {
  needUser(ctx);
  const { title, content, image } = ctx.body || {};
  if (!title || !content) fail('Title and content are required');
  const p = { _id: newId('p'), author: ctx.user.id, title, content, image: image || '', likes: [], createdAt: now() };
  db.posts.push(p);
  return postShape(p, ctx.user.id);
});
route('POST', '/posts/:id/like', (ctx) => {
  needUser(ctx);
  const p = db.posts.find((x) => x._id === ctx.params[0]) || fail('Post not found', 404);
  const liked = toggle(p.likes, ctx.user.id);
  return { liked, likeCount: p.likes.length };
});
route('DELETE', '/posts/:id', (ctx) => {
  needUser(ctx);
  const p = db.posts.find((x) => x._id === ctx.params[0]) || fail('Post not found', 404);
  if (p.author !== ctx.user.id) fail('You can only delete your own posts', 403);
  deletePost(p._id);
  return { ok: true };
});
route('GET', '/posts/:id/comments', (ctx) => {
  needAuth(ctx);
  return db.comments.filter((c) => c.post === ctx.params[0])
    .sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt)).map((c) => commentShape(c, ctx.user.id));
});
route('POST', '/posts/:id/comments', (ctx) => {
  needUser(ctx);
  const postId = ctx.params[0];
  const { text, parent } = ctx.body || {};
  if (!text?.trim()) fail('Comment cannot be empty');
  if (!db.posts.some((p) => p._id === postId)) fail('Post not found', 404);
  if (parent && !db.comments.some((c) => c._id === parent && c.post === postId)) fail('Parent comment not found', 404);
  const c = { _id: newId('c'), post: postId, user: ctx.user.id, parent: parent || null, text: text.trim(), likes: [], createdAt: now() };
  db.comments.push(c);
  return commentShape(c, ctx.user.id);
});

// Comments
route('POST', '/comments/:id/like', (ctx) => {
  needUser(ctx);
  const c = db.comments.find((x) => x._id === ctx.params[0]) || fail('Comment not found', 404);
  const liked = toggle(c.likes, ctx.user.id);
  return { liked, likeCount: c.likes.length };
});
route('DELETE', '/comments/:id', (ctx) => {
  needUser(ctx);
  const c = db.comments.find((x) => x._id === ctx.params[0]) || fail('Comment not found', 404);
  if (c.user !== ctx.user.id) fail('You can only delete your own comments', 403);
  deleteCommentTree(c._id);
  return { ok: true };
});

// Books (user)
route('GET', '/books', (ctx) => {
  needAuth(ctx);
  return [...db.books].sort((a, b) => a.title.localeCompare(b.title)).map(({ content, ...b }) => ({
    ...b, borrowedByMe: ctx.user.role === 'user' && !!activeLoan(ctx.user.id, b._id),
  }));
});
route('GET', '/books/my', (ctx) => {
  needUser(ctx);
  return db.borrows.filter((b) => b.user === ctx.user.id).sort(bySortDesc('borrowedAt')).map((b) => {
    const bk = db.books.find((x) => x._id === b.book);
    return { ...b, book: bk ? { _id: bk._id, title: bk.title, author: bk.author } : null };
  });
});
route('GET', '/books/:id', (ctx) => {
  needAuth(ctx);
  return db.books.find((x) => x._id === ctx.params[0]) || fail('Book not found', 404);
});
route('POST', '/books/:id/borrow', (ctx) => {
  needUser(ctx);
  const bk = db.books.find((x) => x._id === ctx.params[0]) || fail('Book not found', 404);
  if (activeLoan(ctx.user.id, bk._id)) fail('You already have this book');
  if (bk.available <= 0) fail('This book is not available right now');
  bk.available -= 1;
  const b = { _id: newId('br'), user: ctx.user.id, book: bk._id, borrowedAt: now(), dueDate: new Date(Date.now() + 14 * 864e5).toISOString(), returnedAt: null };
  db.borrows.push(b);
  return b;
});
route('POST', '/books/:id/return', (ctx) => {
  needUser(ctx);
  const loan = activeLoan(ctx.user.id, ctx.params[0]) || fail('You have not borrowed this book');
  loan.returnedAt = now();
  const bk = db.books.find((x) => x._id === ctx.params[0]);
  if (bk) bk.available += 1;
  return loan;
});

// Notifications
route('GET', '/notifications', (ctx) => { needAuth(ctx); return [...db.notifications].sort(bySortDesc('createdAt')).slice(0, 20); });

// Admin
route('GET', '/admin/stats', (ctx) => {
  needAdmin(ctx);
  return { users: db.users.length, posts: db.posts.length, comments: db.comments.length, books: db.books.length, activeLoans: db.borrows.filter((b) => !b.returnedAt).length };
});
route('GET', '/admin/users', (ctx) => {
  needAdmin(ctx);
  return [...db.users].sort(bySortDesc('createdAt')).map(({ password, ...u }) => u);
});
route('PATCH', '/admin/users/:id/block', (ctx) => {
  needAdmin(ctx);
  const u = userById(ctx.params[0]) || fail('User not found', 404);
  u.blocked = !u.blocked;
  return { blocked: u.blocked };
});
route('DELETE', '/admin/users/:id', (ctx) => {
  needAdmin(ctx);
  const id = ctx.params[0];
  const ownedPosts = db.posts.filter((p) => p.author === id).map((p) => p._id);
  ownedPosts.forEach(deletePost);
  db.comments.filter((c) => c.user === id).forEach((c) => deleteCommentTree(c._id));
  db.borrows.filter((b) => b.user === id && !b.returnedAt).forEach((b) => {
    const bk = db.books.find((x) => x._id === b.book);
    if (bk) bk.available += 1;
  });
  db.borrows = db.borrows.filter((b) => b.user !== id);
  db.posts.forEach((p) => { p.likes = p.likes.filter((l) => l !== id); });
  db.comments.forEach((c) => { c.likes = c.likes.filter((l) => l !== id); });
  db.users = db.users.filter((u) => u._id !== id);
  return { ok: true };
});

route('GET', '/admin/books', (ctx) => { needAdmin(ctx); return [...db.books].sort(bySortDesc('createdAt')); });
route('POST', '/admin/books', (ctx) => {
  needAdmin(ctx);
  const { title, author, description, copies, image, content } = ctx.body || {};
  if (!title || !author) fail('Title and author are required');
  const n = Math.max(1, Number(copies) || 1);
  const b = { _id: newId('b'), title, author, description: description || '', image: image || '', content: content || '', copies: n, available: n, createdAt: now() };
  db.books.push(b);
  return b;
});
route('PUT', '/admin/books/:id', (ctx) => {
  needAdmin(ctx);
  const b = db.books.find((x) => x._id === ctx.params[0]) || fail('Book not found', 404);
  const { title, author, description, copies, image, content } = ctx.body || {};
  if (title) b.title = title;
  if (author) b.author = author;
  if (description !== undefined) b.description = description;
  if (image !== undefined) b.image = image;
  if (content !== undefined) b.content = content;
  if (copies !== undefined) {
    const out = b.copies - b.available;
    const n = Math.max(out, Number(copies) || 0);
    b.copies = n;
    b.available = n - out;
  }
  return b;
});
route('DELETE', '/admin/books/:id', (ctx) => {
  needAdmin(ctx);
  const id = ctx.params[0];
  if (db.borrows.some((b) => b.book === id && !b.returnedAt)) fail('This book is currently on loan; wait until it is returned');
  db.books = db.books.filter((b) => b._id !== id);
  db.borrows = db.borrows.filter((b) => b.book !== id);
  return { ok: true };
});
route('GET', '/admin/borrows', (ctx) => {
  needAdmin(ctx);
  return [...db.borrows].sort(bySortDesc('borrowedAt')).slice(0, 100).map((b) => {
    const u = userById(b.user);
    const bk = db.books.find((x) => x._id === b.book);
    return { ...b, user: u ? { _id: u._id, name: u.name, email: u.email } : null, book: bk ? { _id: bk._id, title: bk.title } : null };
  });
});

route('GET', '/admin/posts', (ctx) => {
  needAdmin(ctx);
  return [...db.posts].sort(bySortDesc('createdAt')).map((p) => ({ ...p, author: pubUser(p.author) }));
});
route('DELETE', '/admin/posts/:id', (ctx) => { needAdmin(ctx); deletePost(ctx.params[0]); return { ok: true }; });

route('GET', '/admin/comments', (ctx) => {
  needAdmin(ctx);
  return [...db.comments].sort(bySortDesc('createdAt')).slice(0, 200).map((c) => {
    const p = db.posts.find((x) => x._id === c.post);
    return { ...c, user: pubUser(c.user), post: p ? { _id: p._id, title: p.title } : null };
  });
});
route('DELETE', '/admin/comments/:id', (ctx) => { needAdmin(ctx); deleteCommentTree(ctx.params[0]); return { ok: true }; });

route('GET', '/admin/notifications', (ctx) => { needAdmin(ctx); return [...db.notifications].sort(bySortDesc('createdAt')); });
route('POST', '/admin/notifications', (ctx) => {
  needAdmin(ctx);
  if (!ctx.body?.message?.trim()) fail('Please write a message');
  const n = { _id: newId('n'), message: ctx.body.message.trim(), createdAt: now() };
  db.notifications.push(n);
  return n;
});
route('DELETE', '/admin/notifications/:id', (ctx) => {
  needAdmin(ctx);
  db.notifications = db.notifications.filter((n) => n._id !== ctx.params[0]);
  return { ok: true };
});

/* ---------- entry ---------- */
export async function mockRequest(path, { method = 'GET', body } = {}) {
  await delay();
  for (const r of routes) {
    if (r.method !== method) continue;
    const m = path.match(r.re);
    if (!m) continue;
    const out = r.handler({ params: m.slice(1), body, user: null });
    return JSON.parse(JSON.stringify(out)); // return a copy, like a real API
  }
  fail('Route not found', 404);
}

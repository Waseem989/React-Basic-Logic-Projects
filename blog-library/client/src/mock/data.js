// Static MOCK seed data. On every page reload everything goes back to this data.
// Login credentials:
//   Users  -> password: User@123   (ali@blog.com, sara@blog.com, hamza@blog.com, ayesha@blog.com, bilal@blog.com)
//   Admins -> password: Admin@123  (admin1@blog.com, admin2@blog.com)

const ago = (hours) => new Date(Date.now() - hours * 3600 * 1000).toISOString();
const ahead = (days) => new Date(Date.now() + days * 24 * 3600 * 1000).toISOString();


// ---- generated artwork (inline SVG, works offline) ----
const svgUri = (svg) => 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
const esc = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const wrap = (text, max) => {
  const lines = []; let cur = '';
  text.split(' ').forEach((w) => {
    if ((cur + ' ' + w).trim().length > max) { lines.push(cur); cur = w; } else cur = (cur + ' ' + w).trim();
  });
  if (cur) lines.push(cur);
  return lines;
};
const bookCover = (title, author, c1, c2) => {
  const lines = wrap(title, 13);
  const tspans = lines.map((l, i) => `<text x="150" y="${150 + i * 38}" text-anchor="middle" font-family="Georgia,serif" font-size="30" font-weight="700" fill="#fff">${esc(l)}</text>`).join('');
  return svgUri(`<svg xmlns="http://www.w3.org/2000/svg" width="300" height="420" viewBox="0 0 300 420"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs><rect width="300" height="420" fill="url(#g)"/><rect x="16" y="16" width="268" height="388" fill="none" stroke="rgba(255,255,255,.5)" stroke-width="2"/>${tspans}<line x1="90" y1="${170 + lines.length * 38}" x2="210" y2="${170 + lines.length * 38}" stroke="rgba(255,255,255,.7)" stroke-width="2"/><text x="150" y="${205 + lines.length * 38}" text-anchor="middle" font-family="Georgia,serif" font-size="17" fill="rgba(255,255,255,.9)">${esc(author)}</text></svg>`);
};
const blogImage = (c1, c2, c3, variant = 0) => {
  const shapes = [
    `<circle cx="620" cy="120" r="70" fill="${c3}" opacity=".9"/><path d="M0 330 L170 190 L300 300 L460 150 L640 320 L800 220 V450 H0Z" fill="rgba(0,0,0,.25)"/><path d="M0 380 L200 270 L380 360 L560 250 L800 370 V450 H0Z" fill="rgba(0,0,0,.35)"/>`,
    `<rect x="120" y="120" width="170" height="250" rx="10" fill="${c3}" opacity=".9"/><rect x="310" y="90" width="170" height="280" rx="10" fill="rgba(255,255,255,.85)"/><rect x="500" y="140" width="170" height="230" rx="10" fill="rgba(0,0,0,.3)"/><rect x="60" y="370" width="680" height="12" rx="6" fill="rgba(0,0,0,.35)"/>`,
    `<g fill="none" stroke="${c3}" stroke-width="6" opacity=".9"><circle cx="400" cy="225" r="60"/><circle cx="400" cy="225" r="110" opacity=".7"/><circle cx="400" cy="225" r="160" opacity=".45"/></g><circle cx="400" cy="225" r="22" fill="#fff"/>`,
    `<path d="M0 300 C150 200 250 400 400 300 S650 200 800 300 V450 H0Z" fill="rgba(255,255,255,.35)"/><path d="M0 360 C150 270 250 450 400 360 S650 270 800 360 V450 H0Z" fill="rgba(0,0,0,.28)"/><circle cx="170" cy="110" r="50" fill="${c3}"/>`,
  ];
  return svgUri(`<svg xmlns="http://www.w3.org/2000/svg" width="800" height="450" viewBox="0 0 800 450"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs><rect width="800" height="450" fill="url(#g)"/>${shapes[variant % shapes.length]}</svg>`);
};

export function seed() {
  return {
    admins: [
      { _id: 'a1', name: 'Admin One', email: 'admin1@blog.com', password: 'Admin@123' },
      { _id: 'a2', name: 'Admin Two', email: 'admin2@blog.com', password: 'Admin@123' },
    ],

    users: [
      { _id: 'u1', name: 'Ali Raza', email: 'ali@blog.com', password: 'User@123', blocked: false, createdAt: ago(24 * 30) },
      { _id: 'u2', name: 'Sara Khan', email: 'sara@blog.com', password: 'User@123', blocked: false, createdAt: ago(24 * 25) },
      { _id: 'u3', name: 'Hamza Ahmed', email: 'hamza@blog.com', password: 'User@123', blocked: false, createdAt: ago(24 * 18) },
      { _id: 'u4', name: 'Ayesha Noor', email: 'ayesha@blog.com', password: 'User@123', blocked: false, createdAt: ago(24 * 10) },
      { _id: 'u5', name: 'Bilal Sheikh', email: 'bilal@blog.com', password: 'User@123', blocked: true, createdAt: ago(24 * 4) },
    ],

    posts: [
      { _id: 'p1', image: blogImage('#1f6f5c', '#0f3d52', '#ffd166', 1), author: 'u1', title: 'The right way to learn React', content: 'First get your JavaScript basics solid, then move on to components, props and state. Build small projects like a todo app and then a blog app. Writing code yourself helps far more than just watching tutorials.', likes: ['u2', 'u3', 'u4'], createdAt: ago(72) },
      { _id: 'p2', image: blogImage('#7b2d5f', '#2c1a4d', '#f4a261', 0), author: 'u2', title: 'Reading books through the winter', content: 'Tea, a blanket and a good book: no better winter plan. This week I borrowed two novels from the library.', likes: ['u1'], createdAt: ago(48) },
      { _id: 'p3', image: blogImage('#14532d', '#0b3b66', '#7dd3fc', 2), author: 'u3', title: 'MongoDB vs SQL: when to use which?', content: 'If your data is flexible and the schema keeps changing, MongoDB is a good fit. If you need strong relations and transactions, go with SQL. For a final year project, MongoDB with Node was the easiest for me.', likes: ['u1', 'u2'], createdAt: ago(30) },
      { _id: 'p4', image: blogImage('#b45309', '#7c2d12', '#fde68a', 3), author: 'u4', title: '5 tips for exam preparation', content: '1) Solve past papers. 2) Practice MCQs. 3) Set a small daily target. 4) Get enough sleep. 5) Study in a group only when you can stay focused.', likes: [], createdAt: ago(12) },
      { _id: 'p5', image: blogImage('#312e81', '#0e7490', '#a5f3fc', 0), author: 'u1', title: 'Deploying on Vercel is so easy', content: 'Connect your GitHub repo, add environment variables and hit deploy. The frontend and the serverless API both run in the same project.', likes: ['u3'], createdAt: ago(5) },
    ],

    comments: [
      { _id: 'c1', post: 'p1', user: 'u2', parent: null, text: 'Very useful tips! I am learning hooks right now.', likes: ['u1'], createdAt: ago(70) },
      { _id: 'c2', post: 'p1', user: 'u1', parent: 'c1', text: 'Thanks Sara! Start with useState, then useEffect.', likes: ['u2'], createdAt: ago(69) },
      { _id: 'c3', post: 'p1', user: 'u3', parent: 'c2', text: 'Watch the dependency array in useEffect, that is where most mistakes happen.', likes: [], createdAt: ago(66) },
      { _id: 'c4', post: 'p1', user: 'u4', parent: null, text: 'When should I learn Next.js after React?', likes: [], createdAt: ago(60) },
      { _id: 'c5', post: 'p2', user: 'u4', parent: null, text: 'Which novels did you pick? Please recommend some.', likes: ['u2'], createdAt: ago(46) },
      { _id: 'c6', post: 'p2', user: 'u2', parent: 'c5', text: 'I got "River of Fire" and "Sad Generations" from the library.', likes: [], createdAt: ago(45) },
      { _id: 'c7', post: 'p3', user: 'u2', parent: null, text: 'You can define a schema with Mongoose too, which is really helpful.', likes: ['u3'], createdAt: ago(28) },
      { _id: 'c8', post: 'p5', user: 'u2', parent: null, text: 'Do not forget to allow the IP in MongoDB Atlas (0.0.0.0/0).', likes: ['u1', 'u3'], createdAt: ago(4) },
    ],

    books: [
      { _id: 'b1', title: 'River of Fire', author: 'Qurratulain Hyder', description: 'A celebrated Urdu novel spanning thousands of years of history.', image: bookCover('River of Fire', 'Qurratulain Hyder', '#7c2d12', '#b45309'), content: 'This is a short preview written for the demo library.\n\nThe story follows souls that return again and again across centuries, meeting in new names and new cities while the world around them keeps changing. Kingdoms rise and fade, rivers change their course, yet the same questions of love, loyalty and belonging keep coming back.\n\nReaders often describe the book as a long walk through history in which every era leaves a small mark on the characters who pass through it.', copies: 3, available: 2, createdAt: ago(500) },
      { _id: 'b2', title: 'Clean Code', author: 'Robert C. Martin', description: 'Principles for writing clean and maintainable code.', image: bookCover('Clean Code', 'Robert C. Martin', '#0f766e', '#134e4a'), content: 'This is a short preview written for the demo library.\n\nCode is read far more often than it is written, so the best programmers write for the next reader. Choose names that explain intent, keep functions small, and let each function do one thing well.\n\nComments cannot rescue confusing code. When you feel the urge to write a comment, first try to rename or reshape the code until the comment is no longer needed. Small, steady clean-ups after every change keep a project healthy over the years.', copies: 2, available: 1, createdAt: ago(480) },
      { _id: 'b3', title: "You Don't Know JS", author: 'Kyle Simpson', description: 'A book series for understanding JavaScript in depth.', image: bookCover("You Don't Know JS", 'Kyle Simpson', '#a16207', '#422006'), content: 'This is a short preview written for the demo library.\n\nMost people use JavaScript for years without looking under the hood. Scope, closures, the this keyword and prototypes are not scary topics; they are simply the rules of the language.\n\nOnce you understand how a function remembers the variables around it, a large part of everyday bugs start to make sense, and frameworks like React feel much less magical.', copies: 2, available: 2, createdAt: ago(460) },
      { _id: 'b4', title: 'Atomic Habits', author: 'James Clear', description: 'Big changes through small habits.', image: bookCover('Atomic Habits', 'James Clear', '#1d4ed8', '#312e81'), content: 'This is a short preview written for the demo library.\n\nImproving by one percent each day looks tiny in the moment, but it compounds into remarkable results over months and years. Goals set the direction, while systems and habits decide whether you actually arrive.\n\nMake the good habit obvious, attractive, easy and satisfying. Make the bad habit invisible, unattractive, difficult and unsatisfying. Small changes in your environment often beat large amounts of willpower.', copies: 4, available: 3, createdAt: ago(440) },
      { _id: 'b5', title: 'Sad Generations', author: 'Abdullah Hussain', description: 'A novel set against the backdrop of the Partition.', image: bookCover('Sad Generations', 'Abdullah Hussain', '#475569', '#1e293b'), content: 'This is a short preview written for the demo library.\n\nThe story follows a young man who returns from war to a home that has quietly changed, and who tries to understand where he belongs when the old certainties are gone.\n\nThrough friendships, memories and long train journeys, the book explores restlessness, identity and the cost of leaving a place you once called home.', copies: 1, available: 0, createdAt: ago(420) },
      { _id: 'b6', title: 'Introduction to Algorithms', author: 'Cormen et al.', description: 'The classic book on algorithms and data structures.', image: bookCover('Introduction to Algorithms', 'Cormen et al.', '#6d28d9', '#1e1b4b'), content: 'This is a short preview written for the demo library.\n\nAn algorithm is a clear recipe for solving a problem. Sorting a list, finding the shortest route or searching a huge dataset all become manageable once you pick the right approach.\n\nThe key habit this subject teaches is to ask how the work grows as the input grows. A method that feels fast on ten items can become unusable on ten million.', copies: 2, available: 2, createdAt: ago(400) },
    ],

    // the "available" counts above match these active borrows
    borrows: [
      { _id: 'br1', user: 'u1', book: 'b2', borrowedAt: ago(24 * 3), dueDate: ahead(11), returnedAt: null },
      { _id: 'br2', user: 'u2', book: 'b1', borrowedAt: ago(24 * 6), dueDate: ahead(8), returnedAt: null },
      { _id: 'br3', user: 'u3', book: 'b5', borrowedAt: ago(24 * 20), dueDate: ago(24 * 6), returnedAt: null }, // overdue
      { _id: 'br4', user: 'u4', book: 'b4', borrowedAt: ago(24 * 5), dueDate: ahead(9), returnedAt: null },
      { _id: 'br5', user: 'u1', book: 'b3', borrowedAt: ago(24 * 25), dueDate: ago(24 * 11), returnedAt: ago(24 * 12) },
    ],

    notifications: [
      { _id: 'n1', message: 'The library will stay open until 2 PM on Friday.', createdAt: ago(40) },
      { _id: 'n2', message: 'New books have been added. Check out the Library section!', createdAt: ago(10) },
    ],
  };
}

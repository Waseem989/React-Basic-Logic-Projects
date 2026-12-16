// Static MOCK seed data. Page reload par sab kuch isi data par wapas aa jata hai.
// Login credentials:
//   Users  -> password: User@123   (ali@blog.com, sara@blog.com, hamza@blog.com, ayesha@blog.com, bilal@blog.com)
//   Admins -> password: Admin@123  (admin1@blog.com, admin2@blog.com)

const ago = (hours) => new Date(Date.now() - hours * 3600 * 1000).toISOString();
const ahead = (days) => new Date(Date.now() + days * 24 * 3600 * 1000).toISOString();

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
      { _id: 'p1', author: 'u1', title: 'React seekhne ka sahi tareeka', content: 'Pehle JavaScript ke basics pakke karo, phir components, props aur state. Chhote projects banao — todo app, phir blog app. Tutorials dekhne se zyada khud code likhna kaam aata hai.', likes: ['u2', 'u3', 'u4'], createdAt: ago(72) },
      { _id: 'p2', author: 'u2', title: 'Lahore ki sardiyon mein kitabon ka maza', content: 'Chai, kambal aur ek achi kitab — is se behtar sardi ka plan koi nahi. Is hafte maine library se 2 novels borrow kiye hain.', likes: ['u1'], createdAt: ago(48) },
      { _id: 'p3', author: 'u3', title: 'MongoDB vs SQL: kab kya use karein?', content: 'Agar data flexible hai aur schema baar baar badalta hai to MongoDB acha hai. Strong relations aur transactions chahiye to SQL. Final year project ke liye MongoDB + Node sabse aasan raha.', likes: ['u1', 'u2'], createdAt: ago(30) },
      { _id: 'p4', author: 'u4', title: 'Exam preparation ke 5 tips', content: '1) Past papers hal karo. 2) MCQs practice karo. 3) Roz ka chhota target rakho. 4) Neend poori lo. 5) Group study sirf tab jab focus ho.', likes: [], createdAt: ago(12) },
      { _id: 'p5', author: 'u1', title: 'Vercel par deploy karna kitna aasan hai', content: 'GitHub repo connect karo, environment variables daalo aur deploy dabao. Frontend aur serverless API dono ek hi project mein chal jate hain.', likes: ['u3'], createdAt: ago(5) },
    ],

    comments: [
      { _id: 'c1', post: 'p1', user: 'u2', parent: null, text: 'Bohat useful tips! Main abhi hooks seekh rahi hoon.', likes: ['u1'], createdAt: ago(70) },
      { _id: 'c2', post: 'p1', user: 'u1', parent: 'c1', text: 'Shukriya Sara! useState se shuru karo, phir useEffect.', likes: ['u2'], createdAt: ago(69) },
      { _id: 'c3', post: 'p1', user: 'u3', parent: 'c2', text: 'useEffect ke dependencies array par dhyan dena, wahan sab se zyada ghalti hoti hai.', likes: [], createdAt: ago(66) },
      { _id: 'c4', post: 'p1', user: 'u4', parent: null, text: 'Next.js kab seekhna chahiye React ke baad?', likes: [], createdAt: ago(60) },
      { _id: 'c5', post: 'p2', user: 'u4', parent: null, text: 'Kaunse novels liye? Recommend karo please.', likes: ['u2'], createdAt: ago(46) },
      { _id: 'c6', post: 'p2', user: 'u2', parent: 'c5', text: 'Library mein "Aag ka Darya" aur "Udas Naslain" mil gayi thi.', likes: [], createdAt: ago(45) },
      { _id: 'c7', post: 'p3', user: 'u2', parent: null, text: 'Mongoose ke saath schema bhi define kar sakte hain, wo bhi helpful hai.', likes: ['u3'], createdAt: ago(28) },
      { _id: 'c8', post: 'p5', user: 'u2', parent: null, text: 'MongoDB Atlas ka IP allow karna na bhoolna (0.0.0.0/0).', likes: ['u1', 'u3'], createdAt: ago(4) },
    ],

    books: [
      { _id: 'b1', title: 'Aag ka Darya', author: 'Qurratulain Hyder', description: 'Urdu adab ka mashhoor novel jo tareekh ke hazaron saal par phaila hai.', copies: 3, available: 2, createdAt: ago(500) },
      { _id: 'b2', title: 'Clean Code', author: 'Robert C. Martin', description: 'Saaf aur maintainable code likhne ke usool.', copies: 2, available: 1, createdAt: ago(480) },
      { _id: 'b3', title: 'You Don\'t Know JS', author: 'Kyle Simpson', description: 'JavaScript ko gehrai se samajhne ke liye series.', copies: 2, available: 2, createdAt: ago(460) },
      { _id: 'b4', title: 'Atomic Habits', author: 'James Clear', description: 'Chhoti aadaton se bari tabdeeli.', copies: 4, available: 3, createdAt: ago(440) },
      { _id: 'b5', title: 'Udas Naslain', author: 'Abdullah Hussain', description: 'Barr-e-Saghir ki taqseem ke pas manzar mein likha gaya novel.', copies: 1, available: 0, createdAt: ago(420) },
      { _id: 'b6', title: 'Introduction to Algorithms', author: 'Cormen et al.', description: 'Algorithms aur data structures ki classic kitab.', copies: 2, available: 2, createdAt: ago(400) },
    ],

    // available counts upar in borrows ke mutabiq set hain
    borrows: [
      { _id: 'br1', user: 'u1', book: 'b2', borrowedAt: ago(24 * 3), dueDate: ahead(11), returnedAt: null },
      { _id: 'br2', user: 'u2', book: 'b1', borrowedAt: ago(24 * 6), dueDate: ahead(8), returnedAt: null },
      { _id: 'br3', user: 'u3', book: 'b5', borrowedAt: ago(24 * 20), dueDate: ago(24 * 6), returnedAt: null }, // late
      { _id: 'br4', user: 'u4', book: 'b4', borrowedAt: ago(24 * 5), dueDate: ahead(9), returnedAt: null },
      { _id: 'br5', user: 'u1', book: 'b3', borrowedAt: ago(24 * 25), dueDate: ago(24 * 11), returnedAt: ago(24 * 12) },
    ],

    notifications: [
      { _id: 'n1', message: 'Library Jumma ko 2 baje tak khuli rahegi.', createdAt: ago(40) },
      { _id: 'n2', message: 'Naye books add hui hain — Library section check karo!', createdAt: ago(10) },
    ],
  };
}

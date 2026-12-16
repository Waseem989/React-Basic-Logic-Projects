import { useEffect, useState } from 'react';
import { api } from '../api.js';
import BookReader from '../components/BookReader.jsx';

export default function Books() {
  const [books, setBooks] = useState([]);
  const [msg, setMsg] = useState('');
  const [q, setQ] = useState('');
  const [reading, setReading] = useState(null);

  const load = () => api('/books').then(setBooks).catch((e) => setMsg(e.message));
  useEffect(() => { load(); }, []);

  const act = async (id, kind) => {
    setMsg('');
    try { await api(`/books/${id}/${kind}`, { method: 'POST' }); await load(); }
    catch (e) { setMsg(e.message); }
  };

  const shown = books.filter((b) => (b.title + b.author).toLowerCase().includes(q.toLowerCase()));

  return (
    <>
      <h1>📚 Library</h1>
      <input className="search" placeholder="Search by title or author…" value={q} onChange={(e) => setQ(e.target.value)} />
      {msg && <p className="error">{msg}</p>}
      {shown.length === 0 && <p className="muted">No books found.</p>}
      <div className="grid books">
        {shown.map((b) => (
          <div key={b._id} className="card book">
            {b.image ? <img className="cover" src={b.image} alt={b.title} /> : <div className="cover placeholder">📘</div>}
            <h3>{b.title}</h3>
            <p className="muted">by {b.author}</p>
            <p className="desc">{b.description}</p>
            <p><span className={b.available ? 'tag ok' : 'tag no'}>{b.available}/{b.copies} available</span></p>
            <div className="row">
              <button className="btn ghost" onClick={() => setReading(b._id)}>Read</button>
              {b.borrowedByMe
                ? <button className="btn ghost" onClick={() => act(b._id, 'return')}>Return</button>
                : <button className="btn" disabled={!b.available} onClick={() => act(b._id, 'borrow')}>Borrow (14 days)</button>}
            </div>
          </div>
        ))}
      </div>
      {reading && <BookReader id={reading} onClose={() => setReading(null)} />}
    </>
  );
}

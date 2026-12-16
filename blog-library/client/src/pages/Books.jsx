import { useEffect, useState } from 'react';
import { api } from '../api.js';

export default function Books() {
  const [books, setBooks] = useState([]);
  const [msg, setMsg] = useState('');
  const [q, setQ] = useState('');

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
      <input className="search" placeholder="Title ya author search karo…" value={q} onChange={(e) => setQ(e.target.value)} />
      {msg && <p className="error">{msg}</p>}
      {shown.length === 0 && <p className="muted">Koi book nahi mili.</p>}
      <div className="grid">
        {shown.map((b) => (
          <div key={b._id} className="card">
            <h3>{b.title}</h3>
            <p className="muted">{b.author}</p>
            <p>{b.description}</p>
            <p><span className={b.available ? 'tag ok' : 'tag no'}>{b.available}/{b.copies} available</span></p>
            {b.borrowedByMe
              ? <button className="btn ghost" onClick={() => act(b._id, 'return')}>Book wapas karo</button>
              : <button className="btn" disabled={!b.available} onClick={() => act(b._id, 'borrow')}>Borrow (14 din)</button>}
          </div>
        ))}
      </div>
    </>
  );
}

import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api.js';
import { useAuth } from '../auth.jsx';
import BookReader from '../components/BookReader.jsx';

const fmt = (d) => new Date(d).toLocaleDateString();

export default function Dashboard() {
  const { user } = useAuth();
  const [notes, setNotes] = useState([]);
  const [loans, setLoans] = useState([]);
  const [err, setErr] = useState('');
  const [reading, setReading] = useState(null);

  const load = () =>
    Promise.all([api('/notifications'), api('/books/my')])
      .then(([n, l]) => { setNotes(n); setLoans(l); })
      .catch((e) => setErr(e.message));
  useEffect(() => { load(); }, []);

  const giveBack = async (bookId) => {
    try { await api(`/books/${bookId}/return`, { method: 'POST' }); load(); } catch (e) { setErr(e.message); }
  };

  const active = loans.filter((l) => !l.returnedAt);
  const history = loans.filter((l) => l.returnedAt);

  return (
    <>
      <h1>Welcome, {user.name} 👋</h1>
      {err && <p className="error">{err}</p>}

      <section className="card">
        <h2>🔔 Notifications</h2>
        {notes.length === 0 && <p className="muted">No notifications.</p>}
        {notes.map((n) => (
          <div key={n._id} className="note">
            <span>{n.message}</span>
            <small className="muted">{fmt(n.createdAt)}</small>
          </div>
        ))}
      </section>

      <section className="card">
        <h2>📖 My borrowed books</h2>
        {active.length === 0 && <p className="muted">No books borrowed right now. <Link to="/books">Browse books</Link></p>}
        {active.map((l) => {
          const late = new Date(l.dueDate) < new Date();
          return (
            <div key={l._id} className="row between item">
              <div>
                <strong>{l.book?.title}</strong> <span className="muted">— {l.book?.author}</span>
                <div className={late ? 'error' : 'muted'}>Due: {fmt(l.dueDate)} {late && '(overdue!)'}</div>
              </div>
              <div className="row">
                <button className="btn small ghost" onClick={() => setReading(l.book._id)}>Read</button>
                <button className="btn small" onClick={() => giveBack(l.book._id)}>Return</button>
              </div>
            </div>
          );
        })}
      </section>

      {history.length > 0 && (
        <section className="card">
          <h2>🕘 History</h2>
          {history.map((l) => (
            <div key={l._id} className="item muted">
              {l.book?.title} — returned: {fmt(l.returnedAt)}
            </div>
          ))}
        </section>
      )}

      <div className="row">
        <Link className="btn" to="/blog">Read / write blog</Link>
        <Link className="btn ghost" to="/books">Library</Link>
      </div>
      {reading && <BookReader id={reading} onClose={() => setReading(null)} />}
    </>
  );
}

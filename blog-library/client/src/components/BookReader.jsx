import { useEffect, useState } from 'react';
import { api } from '../api.js';

export default function BookReader({ id, onClose }) {
  const [book, setBook] = useState(null);
  const [err, setErr] = useState('');

  useEffect(() => {
    api(`/books/${id}`).then(setBook).catch((e) => setErr(e.message));
    const esc = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', esc);
    return () => window.removeEventListener('keydown', esc);
  }, [id]);

  return (
    <div className="modal-back" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="row between">
          <strong>📖 Reading</strong>
          <button className="btn small ghost" onClick={onClose}>Close</button>
        </div>
        {err && <p className="error">{err}</p>}
        {!book && !err && <p className="muted">Loading…</p>}
        {book && (
          <>
            <h2>{book.title}</h2>
            <p className="muted">by {book.author}</p>
            <div className="reader">
              {(book.content || 'No text has been added for this book yet.').split('\n\n').map((p, i) => <p key={i}>{p}</p>)}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

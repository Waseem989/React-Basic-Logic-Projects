import { useEffect, useState } from 'react';
import { api } from '../api.js';

const fmt = (d) => new Date(d).toLocaleString();
const TABS = ['Overview', 'Users', 'Books', 'Comments', 'Posts', 'Notifications'];

function useList(path) {
  const [data, setData] = useState([]);
  const [err, setErr] = useState('');
  const load = () => api(path).then(setData).catch((e) => setErr(e.message));
  useEffect(() => { load(); }, [path]);
  return { data, err, load };
}

async function run(fn, reload) {
  try { await fn(); await reload(); } catch (e) { alert(e.message); }
}

function Overview() {
  const [s, setS] = useState(null);
  const { data: loans } = useList('/admin/borrows');
  useEffect(() => { api('/admin/stats').then(setS); }, []);
  if (!s) return <p>Loading…</p>;
  return (
    <>
      <div className="grid stats">
        {Object.entries(s).map(([k, v]) => (
          <div key={k} className="card stat"><h2>{v}</h2><span className="muted">{k}</span></div>
        ))}
      </div>
      <h3>Recent borrow/return</h3>
      <table>
        <thead><tr><th>User</th><th>Book</th><th>Liya</th><th>Wapas</th></tr></thead>
        <tbody>
          {loans.map((l) => (
            <tr key={l._id}>
              <td>{l.user?.name}</td><td>{l.book?.title}</td><td>{fmt(l.borrowedAt)}</td>
              <td>{l.returnedAt ? fmt(l.returnedAt) : <span className="tag no">issued</span>}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}

function Users() {
  const { data, load } = useList('/admin/users');
  return (
    <table>
      <thead><tr><th>Naam</th><th>Email</th><th>Joined</th><th>Status</th><th></th></tr></thead>
      <tbody>
        {data.map((u) => (
          <tr key={u._id}>
            <td>{u.name}</td><td>{u.email}</td><td>{fmt(u.createdAt)}</td>
            <td>{u.blocked ? <span className="tag no">blocked</span> : <span className="tag ok">active</span>}</td>
            <td className="row">
              <button className="btn small ghost" onClick={() => run(() => api(`/admin/users/${u._id}/block`, { method: 'PATCH' }), load)}>
                {u.blocked ? 'Unblock' : 'Block'}
              </button>
              <button className="btn small danger" onClick={() => confirm('User aur uska saara data delete?') && run(() => api(`/admin/users/${u._id}`, { method: 'DELETE' }), load)}>Delete</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function Books() {
  const { data, load } = useList('/admin/books');
  const empty = { title: '', author: '', description: '', copies: 1 };
  const [form, setForm] = useState(empty);
  const [editId, setEditId] = useState(null);

  const save = (e) => {
    e.preventDefault();
    run(async () => {
      if (editId) await api(`/admin/books/${editId}`, { method: 'PUT', body: form });
      else await api('/admin/books', { method: 'POST', body: form });
      setForm(empty); setEditId(null);
    }, load);
  };
  const edit = (b) => { setEditId(b._id); setForm({ title: b.title, author: b.author, description: b.description, copies: b.copies }); };

  return (
    <>
      <form className="card" onSubmit={save}>
        <h3>{editId ? 'Book edit karo' : 'Nayi book add karo'}</h3>
        <input required placeholder="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
        <input required placeholder="Author" value={form.author} onChange={(e) => setForm({ ...form, author: e.target.value })} />
        <input placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
        <input type="number" min="1" placeholder="Copies" value={form.copies} onChange={(e) => setForm({ ...form, copies: e.target.value })} />
        <div className="row">
          <button className="btn">{editId ? 'Update' : 'Add'}</button>
          {editId && <button type="button" className="btn ghost" onClick={() => { setEditId(null); setForm(empty); }}>Cancel</button>}
        </div>
      </form>
      <table>
        <thead><tr><th>Title</th><th>Author</th><th>Available</th><th></th></tr></thead>
        <tbody>
          {data.map((b) => (
            <tr key={b._id}>
              <td>{b.title}</td><td>{b.author}</td><td>{b.available}/{b.copies}</td>
              <td className="row">
                <button className="btn small ghost" onClick={() => edit(b)}>Edit</button>
                <button className="btn small danger" onClick={() => confirm('Book delete?') && run(() => api(`/admin/books/${b._id}`, { method: 'DELETE' }), load)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}

function Comments() {
  const { data, load } = useList('/admin/comments');
  return (
    <table>
      <thead><tr><th>User</th><th>Comment</th><th>Post</th><th>Date</th><th></th></tr></thead>
      <tbody>
        {data.map((c) => (
          <tr key={c._id}>
            <td>{c.user?.name}</td><td>{c.parent && '↳ '}{c.text}</td><td>{c.post?.title}</td><td>{fmt(c.createdAt)}</td>
            <td><button className="btn small danger" onClick={() => confirm('Delete (replies samet)?') && run(() => api(`/admin/comments/${c._id}`, { method: 'DELETE' }), load)}>Delete</button></td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function Posts() {
  const { data, load } = useList('/admin/posts');
  return (
    <table>
      <thead><tr><th>Title</th><th>Author</th><th>Date</th><th></th></tr></thead>
      <tbody>
        {data.map((p) => (
          <tr key={p._id}>
            <td>{p.title}</td><td>{p.author?.name}</td><td>{fmt(p.createdAt)}</td>
            <td><button className="btn small danger" onClick={() => confirm('Post delete?') && run(() => api(`/admin/posts/${p._id}`, { method: 'DELETE' }), load)}>Delete</button></td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function Notifications() {
  const { data, load } = useList('/admin/notifications');
  const [message, setMessage] = useState('');
  const send = (e) => {
    e.preventDefault();
    run(async () => { await api('/admin/notifications', { method: 'POST', body: { message } }); setMessage(''); }, load);
  };
  return (
    <>
      <form className="card" onSubmit={send}>
        <h3>Sab users ko notification bhejo</h3>
        <textarea required rows="3" value={message} placeholder="Message…" onChange={(e) => setMessage(e.target.value)} />
        <button className="btn">Send</button>
      </form>
      {data.map((n) => (
        <div key={n._id} className="note row between">
          <span>{n.message} <small className="muted">{fmt(n.createdAt)}</small></span>
          <button className="btn small danger" onClick={() => run(() => api(`/admin/notifications/${n._id}`, { method: 'DELETE' }), load)}>Delete</button>
        </div>
      ))}
    </>
  );
}

const VIEWS = { Overview, Users, Books, Comments, Posts, Notifications };

export default function Admin() {
  const [tab, setTab] = useState('Overview');
  const View = VIEWS[tab];
  return (
    <>
      <h1>🛠 Admin Panel</h1>
      <div className="tabs">
        {TABS.map((t) => (
          <button key={t} className={t === tab ? 'tab active' : 'tab'} onClick={() => setTab(t)}>{t}</button>
        ))}
      </div>
      <View key={tab} />
    </>
  );
}

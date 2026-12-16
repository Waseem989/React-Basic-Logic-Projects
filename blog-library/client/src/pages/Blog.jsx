import { useEffect, useMemo, useState } from 'react';
import { api } from '../api.js';
import { useAuth } from '../auth.jsx';
import ImagePicker from '../components/ImagePicker.jsx';

const when = (d) => new Date(d).toLocaleString();

function CommentForm({ onSubmit, placeholder, autoFocus, onCancel }) {
  const [text, setText] = useState('');
  const submit = async (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    await onSubmit(text);
    setText('');
  };
  return (
    <form className="row" onSubmit={submit}>
      <input autoFocus={autoFocus} value={text} placeholder={placeholder} onChange={(e) => setText(e.target.value)} />
      <button className="btn small">Post</button>
      {onCancel && <button type="button" className="btn small ghost" onClick={onCancel}>Cancel</button>}
    </form>
  );
}

function CommentNode({ c, children, me, onReply, onLike, onDelete }) {
  const [replying, setReplying] = useState(false);
  return (
    <div className="comment">
      <div>
        <strong>{c.user?.name || 'Deleted'}</strong> <small className="muted">{when(c.createdAt)}</small>
      </div>
      <p>{c.text}</p>
      <div className="row actions">
        <button className="link" onClick={() => onLike(c)}>{c.liked ? '❤️' : '🤍'} {c.likeCount}</button>
        <button className="link" onClick={() => setReplying(!replying)}>Reply</button>
        {c.user?._id === me && <button className="link danger" onClick={() => onDelete(c)}>Delete</button>}
      </div>
      {replying && (
        <CommentForm autoFocus placeholder={`Reply to ${c.user?.name}…`} onCancel={() => setReplying(false)}
          onSubmit={async (t) => { await onReply(t, c._id); setReplying(false); }} />
      )}
      {children.length > 0 && <div className="replies">{children}</div>}
    </div>
  );
}

function Comments({ postId, onCount }) {
  const { user } = useAuth();
  const [list, setList] = useState([]);
  const [err, setErr] = useState('');

  const load = () => api(`/posts/${postId}/comments`).then((d) => { setList(d); onCount(d.length); }).catch((e) => setErr(e.message));
  useEffect(() => { load(); }, [postId]);

  const add = async (text, parent = null) => {
    try { await api(`/posts/${postId}/comments`, { method: 'POST', body: { text, parent } }); await load(); }
    catch (e) { setErr(e.message); }
  };
  const like = async (c) => {
    try { await api(`/comments/${c._id}/like`, { method: 'POST' }); await load(); } catch (e) { setErr(e.message); }
  };
  const del = async (c) => {
    if (!confirm('Delete this comment (and its replies)?')) return;
    try { await api(`/comments/${c._id}`, { method: 'DELETE' }); await load(); } catch (e) { setErr(e.message); }
  };

  // flat list -> tree
  const byParent = useMemo(() => {
    const m = {};
    list.forEach((c) => { (m[c.parent || 'root'] ||= []).push(c); });
    return m;
  }, [list]);

  const render = (parentKey) =>
    (byParent[parentKey] || []).map((c) => (
      <CommentNode key={c._id} c={c} me={user.id} onReply={add} onLike={like} onDelete={del}>
        {render(c._id)}
      </CommentNode>
    ));

  return (
    <div className="comments">
      {err && <p className="error">{err}</p>}
      <CommentForm placeholder="Write a comment…" onSubmit={(t) => add(t)} />
      {render('root')}
    </div>
  );
}

// Blog card: image -> title -> paragraph
function PostCard({ post, me, onDelete }) {
  const [p, setP] = useState(post);
  const [open, setOpen] = useState(false);

  const like = async () => {
    const r = await api(`/posts/${p._id}/like`, { method: 'POST' });
    setP({ ...p, liked: r.liked, likeCount: r.likeCount });
  };

  return (
    <article className="card">
      {p.image && <img className="post-image" src={p.image} alt={p.title} />}
      <h3>{p.title}</h3>
      <small className="muted">{p.author?.name} • {when(p.createdAt)}</small>
      <p className="content">{p.content}</p>
      <div className="row actions">
        <button className="btn small ghost" onClick={like}>{p.liked ? '❤️' : '🤍'} {p.likeCount}</button>
        <button className="btn small ghost" onClick={() => setOpen(!open)}>💬 {p.commentCount}</button>
        {p.author?._id === me && <button className="btn small danger" onClick={() => onDelete(p)}>Delete</button>}
      </div>
      {open && <Comments postId={p._id} onCount={(n) => setP((x) => ({ ...x, commentCount: n }))} />}
    </article>
  );
}

export default function Blog() {
  const { user } = useAuth();
  const [posts, setPosts] = useState([]);
  const [form, setForm] = useState({ title: '', content: '', image: '' });
  const [mine, setMine] = useState(false);
  const [err, setErr] = useState('');

  const load = () => api('/posts').then(setPosts).catch((e) => setErr(e.message));
  useEffect(() => { load(); }, []);

  const create = async (e) => {
    e.preventDefault(); setErr('');
    try {
      const p = await api('/posts', { method: 'POST', body: form });
      setPosts([p, ...posts]);
      setForm({ title: '', content: '', image: '' });
    } catch (x) { setErr(x.message); }
  };
  const del = async (p) => {
    if (!confirm('Delete this post?')) return;
    try { await api(`/posts/${p._id}`, { method: 'DELETE' }); setPosts(posts.filter((x) => x._id !== p._id)); }
    catch (x) { setErr(x.message); }
  };

  const myCount = posts.filter((p) => p.author?._id === user.id).length;
  const shown = mine ? posts.filter((p) => p.author?._id === user.id) : posts;

  return (
    <>
      <h1>✍️ Blog</h1>
      <form className="card" onSubmit={create}>
        <h3>New post</h3>
        <input required placeholder="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
        <textarea required rows="4" placeholder="What's on your mind?" value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })} />
        <ImagePicker value={form.image} onChange={(image) => setForm({ ...form, image })} />
        {err && <p className="error">{err}</p>}
        <button className="btn">Publish</button>
      </form>

      <div className="filters">
        <button className={!mine ? 'chip active' : 'chip'} onClick={() => setMine(false)}>All blogs ({posts.length})</button>
        <button className={mine ? 'chip active' : 'chip'} onClick={() => setMine(true)}>My blogs ({myCount})</button>
      </div>

      {shown.length === 0 && (
        <p className="muted">{mine ? "You haven't written any posts yet." : 'No posts yet. Be the first to write one!'}</p>
      )}
      {shown.map((p) => <PostCard key={p._id} post={p} me={user.id} onDelete={del} />)}
    </>
  );
}

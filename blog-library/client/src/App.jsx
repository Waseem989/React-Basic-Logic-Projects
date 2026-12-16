import { Link, NavLink, Navigate, Route, Routes, useNavigate } from 'react-router-dom';
import { useAuth } from './auth.jsx';
import { Login, Register, AdminLogin } from './pages/AuthPages.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Blog from './pages/Blog.jsx';
import Books from './pages/Books.jsx';
import Admin from './pages/Admin.jsx';

function Navbar() {
  const { user, logout } = useAuth();
  const nav = useNavigate();
  const out = () => { logout(); nav('/login'); };
  return (
    <header className="nav">
      <Link to="/" className="brand">📚 BlogShelf</Link>
      <nav>
        {user?.role === 'user' && (
          <>
            <NavLink to="/dashboard">Dashboard</NavLink>
            <NavLink to="/blog">Blog</NavLink>
            <NavLink to="/books">Books</NavLink>
          </>
        )}
        {user?.role === 'admin' && <NavLink to="/admin">Admin Panel</NavLink>}
        {!user && (
          <>
            <NavLink to="/login">Login</NavLink>
            <NavLink to="/register">Register</NavLink>
            <NavLink to="/admin-login" className="admin-btn">Admin Login</NavLink>
          </>
        )}
        {user && (
          <button className="btn small ghost" onClick={out}>
            Logout ({user.name})
          </button>
        )}
      </nav>
    </header>
  );
}

function Guard({ role, children }) {
  const { user, loading } = useAuth();
  if (loading) return <p className="center">Loading…</p>;
  if (!user) return <Navigate to={role === 'admin' ? '/admin-login' : '/login'} replace />;
  if (user.role !== role) return <Navigate to={user.role === 'admin' ? '/admin' : '/dashboard'} replace />;
  return children;
}

function Home() {
  const { user, loading } = useAuth();
  if (loading) return null;
  if (user) return <Navigate to={user.role === 'admin' ? '/admin' : '/dashboard'} replace />;
  return (
    <div className="hero">
      <h1>Likho. Padho. Share karo.</h1>
      <p>Blog posts likho, comments aur replies karo, aur library se books borrow karo.</p>
      <div className="row center">
        <Link className="btn" to="/register">Account banao</Link>
        <Link className="btn ghost" to="/login">Login</Link>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <>
      <Navbar />
      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/admin-login" element={<AdminLogin />} />
          <Route path="/dashboard" element={<Guard role="user"><Dashboard /></Guard>} />
          <Route path="/blog" element={<Guard role="user"><Blog /></Guard>} />
          <Route path="/books" element={<Guard role="user"><Books /></Guard>} />
          <Route path="/admin" element={<Guard role="admin"><Admin /></Guard>} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </>
  );
}

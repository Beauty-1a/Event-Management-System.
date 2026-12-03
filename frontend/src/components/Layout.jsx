import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
export default function Layout({ children }) {
  const { user, logout } = useAuth(); const navigate = useNavigate();
  return <div className="min-h-screen"><header className="bg-white border-b"><div className="max-w-6xl mx-auto px-5 py-4 flex flex-wrap items-center justify-between gap-3">
    <Link to="/" className="text-xl font-black text-indigo-700">EventHub</Link>
    <nav className="flex items-center gap-4 text-sm font-semibold">
      <NavLink to="/" className="hover:text-indigo-700">Events</NavLink>
      <NavLink to="/dashboard" className="hover:text-indigo-700">Dashboard</NavLink>
      {user?.role === 'PARTICIPANT' && <NavLink to="/bookings">My bookings</NavLink>}
      {(user?.role === 'ORGANISER' || user?.role === 'SUPER_ADMIN') && <NavLink to="/manage">Manage events</NavLink>}
      <span className="text-slate-500 hidden sm:inline">{user?.name} · {user?.role?.replace('_', ' ')}</span>
      <button onClick={() => { logout(); navigate('/login'); }} className="rounded-lg bg-slate-900 text-white px-3 py-2">Logout</button>
    </nav></div></header><main className="max-w-6xl mx-auto px-5 py-8">{children}</main></div>;
}

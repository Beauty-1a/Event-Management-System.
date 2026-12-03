import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
export default function Login() {
  const [email,setEmail]=useState(''); const [password,setPassword]=useState(''); const [error,setError]=useState('');
  const {login}=useAuth(); const navigate=useNavigate();
  const submit=async e=>{e.preventDefault();setError('');try{await login(email,password);navigate('/');}catch(err){setError(err.response?.data?.message||'Login failed');}};
  return <div className="min-h-screen grid place-items-center px-4"><form onSubmit={submit} className="bg-white p-8 rounded-2xl shadow-sm w-full max-w-md space-y-4">
    <h1 className="text-2xl font-bold">Welcome back</h1><p className="text-slate-500">Sign in to EventHub</p>
    {error&&<p className="text-red-600 text-sm">{error}</p>}
    <input className="w-full border rounded-lg p-3" type="email" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} required/>
    <input className="w-full border rounded-lg p-3" type="password" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} required/>
    <button className="w-full bg-indigo-600 text-white p-3 rounded-lg font-semibold">Login</button>
    <p className="text-sm text-center">New here? <Link className="text-indigo-700 font-semibold" to="/register">Create account</Link></p>
  </form></div>;
}

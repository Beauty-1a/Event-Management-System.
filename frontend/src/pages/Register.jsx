import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
export default function Register() {
 const [form,setForm]=useState({name:'',email:'',password:''});const [error,setError]=useState('');
 const {register}=useAuth();const navigate=useNavigate();
 const change=e=>setForm({...form,[e.target.name]:e.target.value});
 const submit=async e=>{e.preventDefault();try{await register(form);navigate('/');}catch(err){setError(err.response?.data?.message||'Registration failed');}};
 return <div className="min-h-screen grid place-items-center px-4"><form onSubmit={submit} className="bg-white p-8 rounded-2xl shadow-sm w-full max-w-md space-y-4">
 <h1 className="text-2xl font-bold">Create participant account</h1><p className="text-slate-500 text-sm">New public accounts are registered as participants.</p>
 {error&&<p className="text-red-600">{error}</p>}
 <input className="w-full border rounded-lg p-3" name="name" placeholder="Full name" value={form.name} onChange={change} required/>
 <input className="w-full border rounded-lg p-3" name="email" type="email" placeholder="Email" value={form.email} onChange={change} required/>
 <input className="w-full border rounded-lg p-3" name="password" type="password" minLength="8" placeholder="Password (8+ characters)" value={form.password} onChange={change} required/>
 <button className="w-full bg-indigo-600 text-white p-3 rounded-lg">Create account</button><p className="text-sm text-center"><Link to="/login" className="text-indigo-700">Back to login</Link></p>
 </form></div>;
}

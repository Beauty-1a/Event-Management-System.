import { useEffect, useState } from 'react';
import api from '../api';
import { useAuth } from '../context/AuthContext';
export default function Events() {
 const [events,setEvents]=useState([]);const [message,setMessage]=useState('');const {user}=useAuth();
 const load=()=>api.get('/events').then(r=>setEvents(r.data.events)).catch(e=>setMessage(e.response?.data?.message||'Could not load events'));
 useEffect(()=>{load();},[]);
 const book=async id=>{setMessage('');try{await api.post(`/bookings/${id}`);setMessage('Booking confirmed!');load();}catch(e){setMessage(e.response?.data?.message||'Booking failed');}};
 return <><section className="rounded-3xl bg-gradient-to-r from-indigo-700 to-violet-600 text-white p-8 md:p-12 mb-8"><p className="uppercase tracking-widest text-indigo-200 text-xs font-bold">Discover · Connect · Experience</p><h1 className="text-3xl md:text-5xl font-black mt-3">Find your next event.</h1><p className="mt-3 text-indigo-100 max-w-xl">Explore events, reserve your seat and keep all your bookings in one place.</p></section>
 {message&&<p className="mb-4 bg-indigo-50 text-indigo-800 p-3 rounded-lg">{message}</p>}
 <div className="flex justify-between items-center mb-4"><h2 className="text-2xl font-bold">Upcoming events</h2><span className="text-sm text-slate-500">{events.length} events</span></div>
 <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">{events.map(ev=><article key={ev._id} className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 flex flex-col">
 <span className="text-xs font-bold text-indigo-700 bg-indigo-50 rounded-full px-3 py-1 w-fit">{ev.status}</span><h3 className="text-xl font-bold mt-4">{ev.title}</h3><p className="text-slate-500 text-sm mt-2 flex-1">{ev.description}</p>
 <div className="text-sm text-slate-600 space-y-1 mt-4"><p>📍 {ev.venue}</p><p>📅 {new Date(ev.date).toLocaleString()}</p><p>🪑 {ev.capacity-ev.bookedSeats} seats available</p></div>
 {user?.role==='PARTICIPANT'&&<button disabled={ev.capacity<=ev.bookedSeats} onClick={()=>book(ev._id)} className="mt-5 bg-indigo-600 disabled:bg-slate-300 text-white rounded-lg py-2.5 font-semibold">Book a seat</button>}
 </article>)}</div>{!events.length&&<p className="text-slate-500">No published events are available yet.</p>}</>;
}

import { useEffect, useState } from 'react';
import api from '../api';
export default function Bookings(){
 const [items,setItems]=useState([]);const [message,setMessage]=useState('');
 const load=()=>api.get('/bookings/mine').then(r=>setItems(r.data.bookings)).catch(e=>setMessage(e.response?.data?.message||'Could not load bookings'));
 useEffect(()=>{load();},[]);
 const cancel=async id=>{try{await api.patch(`/bookings/${id}/cancel`);setMessage('Booking cancelled');load();}catch(e){setMessage(e.response?.data?.message||'Cancellation failed');}};
 return <><h1 className="text-3xl font-black mb-6">My bookings</h1>{message&&<p className="mb-4 text-indigo-700">{message}</p>}<div className="space-y-3">{items.map(b=><div key={b._id} className="bg-white rounded-xl border p-5 flex flex-wrap justify-between gap-4 items-center"><div><h2 className="font-bold text-lg">{b.event?.title||'Event removed'}</h2><p className="text-sm text-slate-500">{b.event?.venue} · {b.event?.date?new Date(b.event.date).toLocaleString():''}</p><p className="text-xs mt-2 font-bold">{b.status}</p></div>{b.status==='CONFIRMED'&&<button onClick={()=>cancel(b._id)} className="border border-red-200 text-red-600 rounded-lg px-4 py-2">Cancel booking</button>}</div>)}</div>{!items.length&&<p className="text-slate-500">You have no bookings yet.</p>}</>;
}

import { useEffect, useState } from 'react';
import api from '../api';
const blank={title:'',description:'',venue:'',date:'',capacity:50,status:'DRAFT'};
export default function ManageEvents(){
 const [events,setEvents]=useState([]);const [form,setForm]=useState(blank);const [editing,setEditing]=useState(null);const [message,setMessage]=useState('');
 const load=()=>api.get('/events').then(r=>setEvents(r.data.events));
 useEffect(()=>{load();},[]);
 const change=e=>setForm({...form,[e.target.name]:e.target.value});
 const submit=async e=>{e.preventDefault();setMessage('');try{
  const payload={...form,capacity:Number(form.capacity),date:new Date(form.date).toISOString()};
  if(editing) await api.put(`/events/${editing}`,payload); else await api.post('/events',payload);
  setForm(blank);setEditing(null);setMessage('Event saved successfully');load();
 }catch(err){setMessage(err.response?.data?.message||'Could not save event');}};
 const edit=ev=>{setEditing(ev._id);setForm({title:ev.title,description:ev.description,venue:ev.venue,date:new Date(ev.date).toISOString().slice(0,16),capacity:ev.capacity,status:ev.status});window.scrollTo({top:0,behavior:'smooth'});};
 const remove=async id=>{if(!confirm('Delete this event?'))return;try{await api.delete(`/events/${id}`);setMessage('Event deleted');load();}catch(e){setMessage(e.response?.data?.message||'Delete failed');}};
 return <><h1 className="text-3xl font-black mb-6">Manage events</h1>{message&&<p className="mb-4 p-3 bg-indigo-50 text-indigo-700 rounded-lg">{message}</p>}
 <form onSubmit={submit} className="bg-white border rounded-2xl p-6 mb-8 grid md:grid-cols-2 gap-4"><h2 className="md:col-span-2 text-xl font-bold">{editing?'Edit event':'Create an event'}</h2>
 <input className="border rounded-lg p-3" name="title" placeholder="Event title" value={form.title} onChange={change} required/>
 <input className="border rounded-lg p-3" name="venue" placeholder="Venue" value={form.venue} onChange={change} required/>
 <textarea className="border rounded-lg p-3 md:col-span-2" name="description" placeholder="Description" value={form.description} onChange={change} required/>
 <label className="text-sm">Date and time<input className="block w-full border rounded-lg p-3 mt-1" type="datetime-local" name="date" value={form.date} onChange={change} required/></label>
 <label className="text-sm">Capacity<input className="block w-full border rounded-lg p-3 mt-1" type="number" min="1" name="capacity" value={form.capacity} onChange={change} required/></label>
 <label className="text-sm">Status<select className="block w-full border rounded-lg p-3 mt-1" name="status" value={form.status} onChange={change}><option value="DRAFT">Draft</option><option value="PUBLISHED">Published</option></select></label>
 <div className="flex gap-2 items-end"><button className="bg-indigo-600 text-white rounded-lg px-5 py-3">{editing?'Update event':'Create event'}</button>{editing&&<button type="button" onClick={()=>{setEditing(null);setForm(blank);}} className="border rounded-lg px-5 py-3">Clear</button>}</div>
 </form>
 <div className="space-y-3">{events.map(ev=><div key={ev._id} className="bg-white border rounded-xl p-5 flex flex-wrap justify-between gap-3 items-center"><div><h3 className="font-bold">{ev.title}</h3><p className="text-sm text-slate-500">{ev.status} · {ev.bookedSeats}/{ev.capacity} booked · {ev.venue}</p></div><div className="flex gap-2"><button onClick={()=>edit(ev)} className="border rounded-lg px-3 py-2">Edit</button><button onClick={()=>remove(ev._id)} className="text-red-600 border border-red-200 rounded-lg px-3 py-2">Delete</button></div></div>)}</div>
 </>;
}

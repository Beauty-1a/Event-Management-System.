import { useEffect, useState } from 'react';
import api from '../api';
export default function Dashboard(){
 const [stats,setStats]=useState(null);const [error,setError]=useState('');
 useEffect(()=>{api.get('/reports/dashboard').then(r=>setStats(r.data)).catch(e=>setError(e.response?.data?.message||'Unable to load dashboard'));},[]);
 const items=stats?[['Total events',stats.totalEvents],['Total bookings',stats.totalBookings],['Confirmed bookings',stats.confirmedBookings],['Participants',stats.totalParticipants],['Available seats',stats.availableSeats]]:[];
 return <><h1 className="text-3xl font-black mb-2">Dashboard</h1><p className="text-slate-500 mb-7">A quick overview of your event activity.</p>{error&&<p className="text-red-600">{error}</p>}
 {!stats?<p>Loading report...</p>:<div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">{items.map(([label,value])=><div key={label} className="bg-white rounded-2xl border p-6"><p className="text-slate-500 text-sm">{label}</p><p className="text-3xl font-black text-indigo-700 mt-2">{value}</p></div>)}</div>}</>;
}

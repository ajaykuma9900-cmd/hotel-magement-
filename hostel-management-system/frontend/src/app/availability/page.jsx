'use client';
import { useEffect, useState } from 'react';
import { api } from '../../lib/api';
export default function Availability(){const [rooms,setRooms]=useState([]);useEffect(()=>{api.get('/rooms/availability').then(r=>setRooms(r.data)).catch(()=>{})},[]);return <main className="min-h-screen px-6 py-12"><div className="mx-auto max-w-6xl"><h1 className="mb-6 text-4xl font-bold text-gold">Room Availability</h1><div className="grid gap-4 md:grid-cols-3">{rooms.map(r=><div className="card" key={r._id}><h2 className="text-2xl">Room {r.roomNumber}</h2><p className="text-white/70">{r.type} • ₹{r.pricePerNight}/night</p></div>)}</div></div></main>}

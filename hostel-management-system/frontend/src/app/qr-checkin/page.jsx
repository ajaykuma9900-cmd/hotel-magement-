'use client';
import { useState } from 'react';
import FormCard from '../../components/FormCard';
import { api } from '../../lib/api';
export default function QRCheckIn(){const [bookingId,setBookingId]=useState('');const [msg,setMsg]=useState('');async function act(type){try{await api.post(type==='in'?'/checkin':'/checkout',{bookingId});setMsg(type==='in'?'Checked in successfully':'Checked out successfully')}catch(err){setMsg(err.response?.data?.message||'Failed')}}return <FormCard title="QR Check-In / Check-Out"><input className="input" placeholder="Booking ID from QR" onChange={e=>setBookingId(e.target.value)}/><div className="mt-4 flex gap-3"><button onClick={()=>act('in')} className="btn">Check-In</button><button onClick={()=>act('out')} className="rounded-xl border border-gold px-5 py-3 text-gold">Check-Out</button></div>{msg&&<p className="mt-4">{msg}</p>}</FormCard>}

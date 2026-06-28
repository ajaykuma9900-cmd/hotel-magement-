'use client';
import { useState } from 'react';
import FormCard from '../../components/FormCard';
import { api } from '../../lib/api';
export default function Bill(){const [bookingId,setBookingId]=useState('');const [bill,setBill]=useState(null);async function submit(e){e.preventDefault();const {data}=await api.post('/bill/generate',{bookingId});setBill(data)}return <FormCard title="Generate Bill"><form onSubmit={submit} className="space-y-4"><input className="input" placeholder="Booking ID" onChange={e=>setBookingId(e.target.value)}/><button className="btn w-full">Generate</button></form>{bill&&<div className="mt-6 rounded-xl bg-black/40 p-4"><p>Room Charge: ₹{bill.roomCharge}</p><p>Tax: ₹{bill.tax}</p><p className="text-xl text-gold">Total: ₹{bill.totalAmount}</p></div>}</FormCard>}

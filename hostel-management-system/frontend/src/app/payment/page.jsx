'use client';
import { useState } from 'react';
import FormCard from '../../components/FormCard';
import { api } from '../../lib/api';
export default function Payment(){const [billId,setBillId]=useState('');const [msg,setMsg]=useState('');async function submit(e){e.preventDefault();try{const {data}=await api.post('/payment/create-order',{billId});setMsg(`Razorpay order created: ${data.order.id}`)}catch(err){setMsg(err.response?.data?.message||'Payment failed')}}return <FormCard title="Payment"><form onSubmit={submit} className="space-y-4"><input className="input" placeholder="Bill ID" onChange={e=>setBillId(e.target.value)}/><button className="btn w-full">Create Razorpay Order</button>{msg&&<p>{msg}</p>}</form></FormCard>}

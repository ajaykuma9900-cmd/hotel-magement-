'use client';
import { useState } from 'react';
import FormCard from '../../components/FormCard';
import { api } from '../../lib/api';
export default function CustomerDetails(){const [id,setId]=useState('');const [customer,setCustomer]=useState(null);const [msg,setMsg]=useState('');async function fetchCustomer(e){e.preventDefault();try{const {data}=await api.get(`/customers/${id}`);setCustomer(data);setMsg('')}catch(err){setMsg(err.response?.data?.message||'Not found')}}return <FormCard title="Customer Details"><form onSubmit={fetchCustomer} className="space-y-4"><input className="input" placeholder="Customer ID" onChange={e=>setId(e.target.value)}/><button className="btn w-full">View Details</button></form>{msg&&<p className="mt-4 text-red-300">{msg}</p>}{customer&&<div className="mt-6 rounded-xl bg-black/40 p-4"><p>Name: {customer.name}</p><p>Email: {customer.email}</p><p>Phone: {customer.phone}</p><p>Address: {customer.address}</p></div>}</FormCard>}

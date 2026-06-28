'use client';
import { useState } from 'react';
import FormCard from '../../components/FormCard';
import { api } from '../../lib/api';
export default function Customers(){const [form,setForm]=useState({name:'',email:'',phone:'',address:'',idProofType:'Aadhaar',idProofNumber:''});const [msg,setMsg]=useState('');async function submit(e){e.preventDefault();try{await api.post('/customers',form);setMsg('Customer added successfully')}catch(err){setMsg(err.response?.data?.message||'Failed')}}return <FormCard title="Add Customer"><form onSubmit={submit} className="space-y-4">{['name','email','phone','address','idProofNumber'].map(x=><input key={x} className="input" placeholder={x} onChange={e=>setForm({...form,[x]:e.target.value})}/>) }<button className="btn w-full">Save Customer</button>{msg&&<p>{msg}</p>}</form></FormCard>}

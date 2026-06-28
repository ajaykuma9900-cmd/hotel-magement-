'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import FormCard from '../../components/FormCard';
import { api } from '../../lib/api';
export default function Login(){const [form,setForm]=useState({email:'',password:''});const [msg,setMsg]=useState('');const router=useRouter();async function submit(e){e.preventDefault();try{const {data}=await api.post('/auth/login',form);localStorage.setItem('token',data.token);localStorage.setItem('user',JSON.stringify(data.user));router.push('/dashboard')}catch(err){setMsg(err.response?.data?.message||'Login failed')}}return <FormCard title="Login"><form onSubmit={submit} className="space-y-4"><input className="input" placeholder="Email" type="email" onChange={e=>setForm({...form,email:e.target.value})}/><input className="input" placeholder="Password" type="password" onChange={e=>setForm({...form,password:e.target.value})}/><button className="btn w-full">Login</button>{msg&&<p className="text-red-300">{msg}</p>}</form></FormCard>}

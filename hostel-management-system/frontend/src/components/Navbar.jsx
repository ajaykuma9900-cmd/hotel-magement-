'use client';
import Link from 'next/link';
const links = [['/','Home'],['/login','Login'],['/dashboard','Dashboard'],['/book-room','Book Room'],['/availability','Availability']];
export default function Navbar(){return <nav className="sticky top-0 z-50 border-b border-white/10 bg-ebony/90 backdrop-blur"><div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4"><Link href="/" className="text-xl font-bold text-gold">Hostel HMS</Link><div className="hidden gap-6 md:flex">{links.map(([h,t])=><Link key={h} href={h} className="text-sm text-white/80 hover:text-gold">{t}</Link>)}</div></div></nav>}

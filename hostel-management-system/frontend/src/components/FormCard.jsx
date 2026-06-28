'use client';
export default function FormCard({title,children}){return <main className="min-h-screen bg-gradient-to-br from-black via-ebony to-stone-900 px-6 py-12"><section className="mx-auto max-w-xl card"><h1 className="mb-6 text-3xl font-bold text-gold">{title}</h1>{children}</section></main>}

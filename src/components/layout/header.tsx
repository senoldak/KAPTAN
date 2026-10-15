'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search, Database, Shield } from 'lucide-react';

export default function Header() {
    const [query, setQuery] = useState('');
    const router = useRouter();

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        const trimmed = query.trim().toUpperCase();
        if (trimmed) {
            router.push(`/hisse/${trimmed}`);
        }
    };

    return (
        <header className="h-[60px] bg-[#0c121e]/80 backdrop-blur-md border-b border-[rgba(255,255,255,0.08)] px-6 flex items-center justify-between sticky top-0 z-20">
            {/* Quick Symbol Command Input */}
            <form onSubmit={handleSearch} className="relative w-80">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search Symbol or Company (e.g. THYAO, DOAS)..."
                    className="w-full bg-slate-900/90 text-xs font-mono text-slate-100 pl-8 pr-12 py-1.5 rounded border border-white/10 focus:border-sky-500 focus:outline-none placeholder:text-slate-500 transition-all"
                />
                <span className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[9px] font-mono font-semibold px-1 py-0.5 rounded bg-white/5 border border-white/10 text-slate-400">
                    ENTER
                </span>
            </form>

            {/* Institutional Live Badges */}
            <div className="flex items-center gap-4 text-xs font-mono">
                <div className="flex items-center gap-2 px-2.5 py-1 rounded bg-slate-900 border border-white/10 text-slate-300">
                    <Database className="w-3.5 h-3.5 text-sky-400" />
                    <span>Database: <strong className="text-white">Active (546 Equities)</strong></span>
                </div>
                <div className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-emerald-950/40 border border-emerald-500/30 text-emerald-400">
                    <Shield className="w-3.5 h-3.5" />
                    <span>Participation Screening Active</span>
                </div>
            </div>
        </header>
    );
}

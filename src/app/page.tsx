'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
    Search, 
    ArrowUpRight, 
    ArrowDownRight, 
    ShieldCheck, 
    ShieldAlert, 
    SlidersHorizontal,
    TrendingUp,
    Compass
} from 'lucide-react';
import { Stock } from '@/types';
import { formatNumber, formatPercent } from '@/lib/utils';

export default function HomePage() {
    const [stocks, setStocks] = useState<Stock[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const [sectorFilter, setSectorFilter] = useState('');
    const [katilimFilter, setKatilimFilter] = useState(false);

    useEffect(() => {
        const fetchStocks = async () => {
            try {
                const res = await fetch('/api/stocks');
                const data = await res.json();
                if (data.stocks) {
                    setStocks(data.stocks);
                }
            } catch (err) {
                console.error('Failed to load stock data:', err);
            } finally {
                setLoading(false);
            }
        };
        fetchStocks();
    }, []);

    // Sector unique list
    const sectors = Array.from(new Set(stocks.map(s => s.sektor).filter(Boolean))).sort();

    // Filtering
    const filtered = stocks.filter(stock => {
        const matchesQuery = stock.kod.toLowerCase().includes(searchQuery.toLowerCase()) ||
            stock.sirketAdi.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesSector = !sectorFilter || stock.sektor === sectorFilter;
        const matchesKatilim = !katilimFilter || stock.katilimOnay === 'UYGUN';
        return matchesQuery && matchesSector && matchesKatilim;
    });

    // Top Kaptan Score Leaders
    const topLeaders = [...stocks].sort((a, b) => b.kaptanPuani - a.kaptanPuani).slice(0, 4);

    return (
        <div className="space-y-6">
            {/* Terminal Hero & Metric Banner */}
            <div className="p-6 rounded-xl border border-white/10 bg-gradient-to-br from-slate-900/90 via-[#0f172a] to-[#090d16] backdrop-blur-md">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-white/5">
                    <div>
                        <div className="flex items-center gap-2 mb-1">
                            <span className="w-2 h-2 rounded-full bg-sky-400"></span>
                            <span className="text-[11px] font-mono tracking-wider uppercase text-sky-400 font-semibold">BIST 546 Equity Analytics</span>
                        </div>
                        <h1 className="text-2xl font-bold tracking-tight text-white">KAPTAN Valuation & Equity Terminal</h1>
                        <p className="text-xs text-slate-400 mt-1">Institutional multi-factor Kaptan Scoring, DuPont decomposition, and Islamic Participation screening for Borsa Istanbul equities.</p>
                    </div>

                    <div className="flex items-center gap-3">
                        <Link 
                            href="/kaptan-portfoyu"
                            className="inline-flex items-center gap-2 px-4 py-2 rounded text-xs font-semibold bg-sky-500 hover:bg-sky-400 text-slate-950 transition-colors shadow-sm"
                        >
                            <Compass className="w-4 h-4" />
                            Kaptan Portfolio
                        </Link>
                        <Link 
                            href="/sirketler"
                            className="inline-flex items-center gap-2 px-4 py-2 rounded text-xs font-semibold bg-white/5 hover:bg-white/10 text-slate-200 border border-white/10 transition-colors"
                        >
                            <SlidersHorizontal className="w-4 h-4" />
                            All Equities
                        </Link>
                    </div>
                </div>

                {/* Institutional Summary Stats */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-6">
                    <div>
                        <span className="text-[11px] text-slate-400 block font-mono">Total Tracked Equities</span>
                        <span className="text-xl font-bold font-mono text-white mt-0.5 block">{stocks.length || 546}</span>
                    </div>
                    <div>
                        <span className="text-[11px] text-slate-400 block font-mono">Participation Compliant</span>
                        <span className="text-xl font-bold font-mono text-emerald-400 mt-0.5 block">
                            {stocks.filter(s => s.katilimOnay === 'UYGUN').length} Companies
                        </span>
                    </div>
                    <div>
                        <span className="text-[11px] text-slate-400 block font-mono">Average Kaptan Score</span>
                        <span className="text-xl font-bold font-mono text-amber-400 mt-0.5 block">
                            {stocks.length ? (stocks.reduce((acc, s) => acc + s.kaptanPuani, 0) / stocks.length).toFixed(1) : '—'}
                        </span>
                    </div>
                    <div>
                        <span className="text-[11px] text-slate-400 block font-mono">Engine Status</span>
                        <span className="text-xl font-bold font-mono text-sky-400 mt-0.5 block">Standalone DB</span>
                    </div>
                </div>
            </div>

            {/* Top Ranked Leaders */}
            <div>
                <div className="flex items-center justify-between mb-3">
                    <h2 className="text-sm font-semibold text-slate-200 tracking-wide flex items-center gap-2">
                        <TrendingUp className="w-4 h-4 text-sky-400" />
                        Top Kaptan Valuation Leaders
                    </h2>
                    <span className="text-xs text-slate-400 font-mono">Top 4 Scores</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {topLeaders.map(stock => (
                        <Link 
                            key={stock.kod} 
                            href={`/hisse/${stock.kod}`}
                            className="p-4 rounded-xl border border-white/10 bg-slate-900/60 hover:border-sky-500/40 hover:bg-slate-900 transition-all group"
                        >
                            <div className="flex items-start justify-between">
                                <div>
                                    <span className="font-mono font-bold text-base text-white group-hover:text-sky-400 transition-colors">
                                        {stock.kod}
                                    </span>
                                    <span className="text-[11px] text-slate-400 block truncate max-w-[150px]">
                                        {stock.sirketAdi}
                                    </span>
                                </div>
                                <span className={`px-2 py-0.5 rounded text-xs font-bold font-mono ${
                                    stock.kaptanPuani >= 80 ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30' :
                                    stock.kaptanPuani >= 60 ? 'bg-sky-500/15 text-sky-400 border border-sky-500/30' :
                                    'bg-amber-500/15 text-amber-400 border border-amber-500/30'
                                }`}>
                                    {stock.kaptanPuani}
                                </span>
                            </div>

                            <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between font-mono text-xs">
                                <div>
                                    <span className="text-[10px] text-slate-400 block">Close Price</span>
                                    <span className="font-semibold text-slate-200">₺{formatNumber(stock.kapanisFiyati)}</span>
                                </div>
                                <div className="text-right">
                                    <span className="text-[10px] text-slate-400 block">Fair Value</span>
                                    <span className="font-semibold text-sky-400">₺{formatNumber(stock.adilDeger)}</span>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>

            {/* Filter Bar */}
            <div className="p-4 rounded-xl border border-white/10 bg-slate-900/50 flex flex-col md:flex-row gap-3 items-center justify-between">
                <div className="relative w-full md:w-72">
                    <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Filter by Symbol or Name..."
                        className="w-full bg-slate-950 text-xs font-mono text-slate-200 pl-8 pr-3 py-2 rounded border border-white/10 focus:border-sky-500 focus:outline-none"
                    />
                </div>

                <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
                    {/* Sector select */}
                    <select
                        value={sectorFilter}
                        onChange={(e) => setSectorFilter(e.target.value)}
                        className="bg-slate-950 text-xs text-slate-200 px-3 py-2 rounded border border-white/10 focus:border-sky-500 focus:outline-none font-sans"
                    >
                        <option value="">All Sectors ({sectors.length})</option>
                        {sectors.map(sec => (
                            <option key={sec} value={sec}>{sec}</option>
                        ))}
                    </select>

                    {/* Katılım Toggle */}
                    <button
                        type="button"
                        onClick={() => setKatilimFilter(!katilimFilter)}
                        className={`inline-flex items-center gap-1.5 px-3 py-2 rounded text-xs font-medium border transition-colors ${
                            katilimFilter 
                                ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40' 
                                : 'bg-slate-950 text-slate-400 border-white/10 hover:text-slate-200'
                        }`}
                    >
                        <ShieldCheck className="w-3.5 h-3.5" />
                        Participation Only
                    </button>
                </div>
            </div>

            {/* Main Stock Table */}
            <div className="rounded-xl border border-white/10 bg-slate-900/40 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="terminal-table">
                        <thead>
                            <tr>
                                <th>Symbol</th>
                                <th>Company</th>
                                <th>Sector</th>
                                <th className="text-right">Price</th>
                                <th className="text-right">Change 24h</th>
                                <th className="text-right">Kaptan Score</th>
                                <th className="text-right">Fair Value</th>
                                <th className="text-right">P/E</th>
                                <th className="text-right">P/B</th>
                                <th className="text-center">Compliance</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                            {loading ? (
                                <tr>
                                    <td colSpan={10} className="text-center py-12 text-slate-400 font-mono text-xs">
                                        Loading equity dataset...
                                    </td>
                                </tr>
                            ) : filtered.length === 0 ? (
                                <tr>
                                    <td colSpan={10} className="text-center py-12 text-slate-400 font-mono text-xs">
                                        No equities matched the active filter criteria.
                                    </td>
                                </tr>
                            ) : (
                                filtered.slice(0, 100).map((stock) => (
                                    <tr key={stock.kod} className="hover:bg-white/[0.02] transition-colors">
                                        <td className="font-mono font-bold">
                                            <Link href={`/hisse/${stock.kod}`} className="text-sky-400 hover:underline">
                                                {stock.kod}
                                            </Link>
                                        </td>
                                        <td className="text-slate-300 font-medium truncate max-w-[200px]">
                                            {stock.sirketAdi}
                                        </td>
                                        <td className="text-slate-400 text-xs">
                                            {stock.sektor}
                                        </td>
                                        <td className="text-right font-mono font-semibold text-slate-100">
                                            ₺{formatNumber(stock.kapanisFiyati)}
                                        </td>
                                        <td className="text-right font-mono">
                                            <span className={`inline-flex items-center gap-0.5 ${
                                                stock.gunlukFark > 0 ? 'text-emerald-400' :
                                                stock.gunlukFark < 0 ? 'text-rose-400' : 'text-slate-400'
                                            }`}>
                                                {stock.gunlukFark > 0 ? <ArrowUpRight className="w-3 h-3" /> : 
                                                 stock.gunlukFark < 0 ? <ArrowDownRight className="w-3 h-3" /> : null}
                                                {formatPercent(stock.gunlukFark)}
                                            </span>
                                        </td>
                                        <td className="text-right">
                                            <span className={`score-pill ${
                                                stock.kaptanPuani >= 80 ? 'score-pill-excellent' :
                                                stock.kaptanPuani >= 60 ? 'score-pill-good' :
                                                stock.kaptanPuani >= 40 ? 'score-pill-average' : 'score-pill-poor'
                                            }`}>
                                                {stock.kaptanPuani}
                                            </span>
                                        </td>
                                        <td className="text-right font-mono font-medium text-slate-300">
                                            ₺{formatNumber(stock.adilDeger)}
                                        </td>
                                        <td className="text-right font-mono text-slate-300">
                                            {stock.fk > 0 ? stock.fk.toFixed(2) : '—'}
                                        </td>
                                        <td className="text-right font-mono text-slate-300">
                                            {stock.pddd > 0 ? stock.pddd.toFixed(2) : '—'}
                                        </td>
                                        <td className="text-center">
                                            {stock.katilimOnay === 'UYGUN' ? (
                                                <span className="badge-clean badge-positive">
                                                    <ShieldCheck className="w-3 h-3" /> Compliant
                                                </span>
                                            ) : (
                                                <span className="badge-clean badge-negative">
                                                    <ShieldAlert className="w-3 h-3" /> Non-Compliant
                                                </span>
                                            )}
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>

                {filtered.length > 100 && (
                    <div className="p-3 border-t border-white/5 text-center text-xs font-mono text-slate-400 bg-slate-950/40">
                        Displaying first 100 results. Use the search input above to pinpoint specific symbols.
                    </div>
                )}
            </div>
        </div>
    );
}

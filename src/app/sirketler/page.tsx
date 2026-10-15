'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
    Search, 
    ArrowUpDown, 
    ArrowUpRight, 
    ArrowDownRight, 
    ShieldCheck, 
    ShieldAlert, 
    Download,
    Building2
} from 'lucide-react';
import { Stock } from '@/types';
import { formatNumber, formatPercent } from '@/lib/utils';

type SortKey = 'kod' | 'kaptanPuani' | 'kapanisFiyati' | 'gunlukFark' | 'potansiyel' | 'fk' | 'pddd' | 'roe' | 'piyasaDegeri';

export default function SirketlerPage() {
    const [stocks, setStocks] = useState<Stock[]>([]);
    const [loading, setLoading] = useState(true);
    const [sortKey, setSortKey] = useState<SortKey>('kaptanPuani');
    const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
    const [sektorFilter, setSektorFilter] = useState<string>('');
    const [katilimOnly, setKatilimOnly] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await fetch('/api/stocks');
                const data = await response.json();
                if (data.stocks) {
                    setStocks(data.stocks);
                }
            } catch (error) {
                console.error('Failed to load equity list:', error);
            }
            setLoading(false);
        };
        fetchData();
    }, []);

    const sectors = Array.from(new Set(stocks.map(s => s.sektor).filter(Boolean))).sort();

    // Filtering & Sorting
    let filtered = stocks.filter(s => {
        const matchesQuery = !searchQuery || 
            s.kod.toLowerCase().includes(searchQuery.toLowerCase()) || 
            s.sirketAdi.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesSector = !sektorFilter || s.sektor === sektorFilter;
        const matchesKatilim = !katilimOnly || s.katilimOnay === 'UYGUN';
        return matchesQuery && matchesSector && matchesKatilim;
    });

    filtered.sort((a, b) => {
        const aVal = a[sortKey];
        const bVal = b[sortKey];
        if (typeof aVal === 'number' && typeof bVal === 'number') {
            return sortOrder === 'asc' ? aVal - bVal : bVal - aVal;
        }
        return sortOrder === 'asc'
            ? String(aVal).localeCompare(String(bVal))
            : String(bVal).localeCompare(String(aVal));
    });

    const handleSort = (key: SortKey) => {
        if (sortKey === key) {
            setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
        } else {
            setSortKey(key);
            setSortOrder('desc');
        }
    };

    const exportCSV = () => {
        const headers = ['Symbol', 'Company', 'Sector', 'Price', 'ChangePercent', 'KaptanScore', 'FairValue', 'PE', 'PB', 'ROE', 'Participation'];
        const rows = filtered.map(s => [
            s.kod,
            `"${s.sirketAdi.replace(/"/g, '""')}"`,
            s.sektor,
            s.kapanisFiyati,
            s.gunlukFark,
            s.kaptanPuani,
            s.adilDeger,
            s.fk,
            s.pddd,
            s.roe,
            s.katilimOnay
        ]);
        const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
        const encodedUri = encodeURI(csvContent);
        const link = document.createElement('a');
        link.setAttribute('href', encodedUri);
        link.setAttribute('download', `bist_kaptan_equities_${new Date().toISOString().split('T')[0]}.csv`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    return (
        <div className="space-y-6">
            {/* Header Title */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 rounded-xl border border-white/10 bg-slate-900/60 backdrop-blur-md">
                <div>
                    <div className="flex items-center gap-2 mb-1">
                        <Building2 className="w-4 h-4 text-sky-400" />
                        <span className="text-[11px] font-mono tracking-wider uppercase text-sky-400 font-semibold">Borsa Istanbul Universe</span>
                    </div>
                    <h1 className="text-2xl font-bold tracking-tight text-white">Equities Database & Screener</h1>
                    <p className="text-xs text-slate-400 mt-1">546 publicly traded equities with live market pricing, valuation models, and balance sheet multiples.</p>
                </div>

                <div className="flex items-center gap-3">
                    <button
                        onClick={exportCSV}
                        className="inline-flex items-center gap-2 px-3 py-2 rounded text-xs font-semibold bg-white/5 hover:bg-white/10 text-slate-200 border border-white/10 transition-colors font-mono"
                    >
                        <Download className="w-3.5 h-3.5" /> Export CSV
                    </button>
                    <span className="px-3 py-1.5 rounded bg-sky-500/10 border border-sky-500/30 text-sky-400 font-mono text-xs font-semibold">
                        {filtered.length} / {stocks.length} Equities
                    </span>
                </div>
            </div>

            {/* Controls Bar */}
            <div className="p-4 rounded-xl border border-white/10 bg-slate-900/40 flex flex-col md:flex-row gap-3 items-center justify-between">
                <div className="relative w-full md:w-80">
                    <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search by Symbol or Name..."
                        className="w-full bg-slate-950 text-xs font-mono text-slate-200 pl-8 pr-3 py-2 rounded border border-white/10 focus:border-sky-500 focus:outline-none"
                    />
                </div>

                <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
                    <select
                        value={sektorFilter}
                        onChange={(e) => setSektorFilter(e.target.value)}
                        className="bg-slate-950 text-xs text-slate-200 px-3 py-2 rounded border border-white/10 focus:border-sky-500 focus:outline-none"
                    >
                        <option value="">All Sectors ({sectors.length})</option>
                        {sectors.map(sec => (
                            <option key={sec} value={sec}>{sec}</option>
                        ))}
                    </select>

                    <button
                        type="button"
                        onClick={() => setKatilimOnly(!katilimOnly)}
                        className={`inline-flex items-center gap-1.5 px-3 py-2 rounded text-xs font-medium border transition-colors ${
                            katilimOnly 
                                ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40' 
                                : 'bg-slate-950 text-slate-400 border-white/10 hover:text-slate-200'
                        }`}
                    >
                        <ShieldCheck className="w-3.5 h-3.5" />
                        Participation Only
                    </button>
                </div>
            </div>

            {/* Table */}
            <div className="rounded-xl border border-white/10 bg-slate-900/40 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="terminal-table">
                        <thead>
                            <tr>
                                <th onClick={() => handleSort('kod')} className="cursor-pointer hover:text-white">
                                    <div className="flex items-center gap-1">Symbol <ArrowUpDown className="w-3 h-3 text-slate-400" /></div>
                                </th>
                                <th>Company</th>
                                <th>Sector</th>
                                <th onClick={() => handleSort('kapanisFiyati')} className="text-right cursor-pointer hover:text-white">
                                    <div className="flex items-center justify-end gap-1">Price <ArrowUpDown className="w-3 h-3 text-slate-400" /></div>
                                </th>
                                <th onClick={() => handleSort('gunlukFark')} className="text-right cursor-pointer hover:text-white">
                                    <div className="flex items-center justify-end gap-1">24h % <ArrowUpDown className="w-3 h-3 text-slate-400" /></div>
                                </th>
                                <th onClick={() => handleSort('kaptanPuani')} className="text-right cursor-pointer hover:text-white">
                                    <div className="flex items-center justify-end gap-1">Kaptan Score <ArrowUpDown className="w-3 h-3 text-slate-400" /></div>
                                </th>
                                <th onClick={() => handleSort('potansiyel')} className="text-right cursor-pointer hover:text-white">
                                    <div className="flex items-center justify-end gap-1">Fair Value <ArrowUpDown className="w-3 h-3 text-slate-400" /></div>
                                </th>
                                <th onClick={() => handleSort('fk')} className="text-right cursor-pointer hover:text-white">
                                    <div className="flex items-center justify-end gap-1">P/E <ArrowUpDown className="w-3 h-3 text-slate-400" /></div>
                                </th>
                                <th onClick={() => handleSort('pddd')} className="text-right cursor-pointer hover:text-white">
                                    <div className="flex items-center justify-end gap-1">P/B <ArrowUpDown className="w-3 h-3 text-slate-400" /></div>
                                </th>
                                <th onClick={() => handleSort('roe')} className="text-right cursor-pointer hover:text-white">
                                    <div className="flex items-center justify-end gap-1">ROE % <ArrowUpDown className="w-3 h-3 text-slate-400" /></div>
                                </th>
                                <th className="text-center">Compliance</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                            {loading ? (
                                <tr>
                                    <td colSpan={11} className="text-center py-12 text-slate-400 font-mono text-xs">
                                        Loading equities...
                                    </td>
                                </tr>
                            ) : filtered.length === 0 ? (
                                <tr>
                                    <td colSpan={11} className="text-center py-12 text-slate-400 font-mono text-xs">
                                        No equities matched the specified criteria.
                                    </td>
                                </tr>
                            ) : (
                                filtered.map((stock) => (
                                    <tr key={stock.kod} className="hover:bg-white/[0.02] transition-colors">
                                        <td className="font-mono font-bold">
                                            <Link href={`/hisse/${stock.kod}`} className="text-sky-400 hover:underline">
                                                {stock.kod}
                                            </Link>
                                        </td>
                                        <td className="text-slate-300 font-medium truncate max-w-[220px]">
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
                                        <td className="text-right font-mono text-emerald-400 font-semibold">
                                            {stock.roe > 0 ? `${formatNumber(stock.roe)}%` : '—'}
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
            </div>
        </div>
    );
}

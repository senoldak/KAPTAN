'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
    ShieldCheck, 
    Search
} from 'lucide-react';
import { Stock } from '@/types';
import { formatNumber } from '@/lib/utils';

export default function KatilimPage() {
    const [stocks, setStocks] = useState<Stock[]>([]);
    const [loading, setLoading] = useState(true);
    const [tab, setTab] = useState<'uygun' | 'degil'>('uygun');
    const [search, setSearch] = useState('');

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await fetch('/api/stocks');
                const data = await response.json();
                if (data.stocks) setStocks(data.stocks);
            } catch (error) {
                console.error('Failed to load participation data:', error);
            }
            setLoading(false);
        };
        fetchData();
    }, []);

    const uygunList = stocks.filter(s => s.katilimOnay === 'UYGUN');
    const degilList = stocks.filter(s => s.katilimOnay !== 'UYGUN');
    const currentList = tab === 'uygun' ? uygunList : degilList;

    const filtered = currentList.filter(s => 
        !search || 
        s.kod.toLowerCase().includes(search.toLowerCase()) || 
        s.sirketAdi.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 rounded-xl border border-white/10 bg-slate-900/60 backdrop-blur-md">
                <div>
                    <div className="flex items-center gap-2 mb-1">
                        <ShieldCheck className="w-4 h-4 text-emerald-400" />
                        <span className="text-[11px] font-mono tracking-wider uppercase text-emerald-400 font-semibold">Islamic Participation Finance</span>
                    </div>
                    <h1 className="text-2xl font-bold tracking-tight text-white">BIST Participation Index Compliance Screener</h1>
                    <p className="text-xs text-slate-400 mt-1">Audit of interest-bearing debt, non-compliant assets, and impermissible revenue ratios according to Islamic finance rules.</p>
                </div>

                <div className="flex items-center gap-3 font-mono text-xs">
                    <span className="px-3 py-1.5 rounded bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-semibold">
                        {uygunList.length} Compliant
                    </span>
                    <span className="px-3 py-1.5 rounded bg-rose-500/10 border border-rose-500/30 text-rose-400 font-semibold">
                        {degilList.length} Non-Compliant
                    </span>
                </div>
            </div>

            {/* Criteria Info Banner */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 rounded-xl border border-white/10 bg-slate-900/40">
                    <span className="text-[10px] font-mono uppercase text-slate-400 block font-semibold">Criterion 1</span>
                    <h3 className="text-sm font-bold text-white mt-0.5">Non-Compliant Assets</h3>
                    <p className="text-xs text-slate-400 mt-1">Interest-bearing cash and marketable securities must be under <strong>33%</strong> of total assets.</p>
                </div>

                <div className="p-4 rounded-xl border border-white/10 bg-slate-900/40">
                    <span className="text-[10px] font-mono uppercase text-slate-400 block font-semibold">Criterion 2</span>
                    <h3 className="text-sm font-bold text-white mt-0.5">Interest-Bearing Debt</h3>
                    <p className="text-xs text-slate-400 mt-1">Interest-bearing borrowings must be under <strong>33%</strong> of total assets or market cap.</p>
                </div>

                <div className="p-4 rounded-xl border border-white/10 bg-slate-900/40">
                    <span className="text-[10px] font-mono uppercase text-slate-400 block font-semibold">Criterion 3</span>
                    <h3 className="text-sm font-bold text-white mt-0.5">Impermissible Income</h3>
                    <p className="text-xs text-slate-400 mt-1">Interest and non-sharia compliant revenues must not exceed <strong>5%</strong> of net turnover.</p>
                </div>
            </div>

            {/* Tabs & Search */}
            <div className="flex flex-col sm:flex-row gap-3 items-center justify-between p-3 rounded-xl border border-white/10 bg-slate-900/40">
                <div className="flex gap-2">
                    <button
                        onClick={() => setTab('uygun')}
                        className={`px-4 py-1.5 rounded text-xs font-mono transition-all ${
                            tab === 'uygun'
                                ? 'bg-emerald-500 text-slate-950 font-bold'
                                : 'bg-slate-950 text-slate-400 border border-white/5'
                        }`}
                    >
                        Compliant ({uygunList.length})
                    </button>
                    <button
                        onClick={() => setTab('degil')}
                        className={`px-4 py-1.5 rounded text-xs font-mono transition-all ${
                            tab === 'degil'
                                ? 'bg-rose-500 text-white font-bold'
                                : 'bg-slate-950 text-slate-400 border border-white/5'
                        }`}
                    >
                        Non-Compliant ({degilList.length})
                    </button>
                </div>

                <div className="relative w-full sm:w-64">
                    <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                        type="text"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Filter Equities..."
                        className="w-full bg-slate-950 text-xs font-mono text-slate-200 pl-8 pr-3 py-1.5 rounded border border-white/10 focus:border-sky-500 focus:outline-none"
                    />
                </div>
            </div>

            {/* Table */}
            <div className="rounded-xl border border-white/10 bg-slate-900/40 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="terminal-table">
                        <thead>
                            <tr>
                                <th>Symbol</th>
                                <th>Company</th>
                                <th>Sector</th>
                                <th className="text-right">Price</th>
                                <th className="text-right">Kaptan Score</th>
                                <th className="text-right">Non-Compliant Assets % (Max 33%)</th>
                                <th className="text-right">Interest Debt % (Max 33%)</th>
                                <th className="text-right">Impermissible Income % (Max 5%)</th>
                                <th className="text-center">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                            {loading ? (
                                <tr>
                                    <td colSpan={9} className="text-center py-12 text-slate-400 font-mono text-xs">
                                        Auditing compliance criteria...
                                    </td>
                                </tr>
                            ) : filtered.length === 0 ? (
                                <tr>
                                    <td colSpan={9} className="text-center py-12 text-slate-400 font-mono text-xs">
                                        No equities matched this criteria.
                                    </td>
                                </tr>
                            ) : (
                                filtered.map(stock => (
                                    <tr key={stock.kod} className="hover:bg-white/[0.02]">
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
                                        <td className="text-right font-mono font-bold text-white">
                                            {stock.kaptanPuani}
                                        </td>
                                        <td className="text-right font-mono">
                                            <span className={stock.uygunOlmayanVarlik > 33 ? 'text-rose-400 font-bold' : 'text-slate-300'}>
                                                {formatNumber(stock.uygunOlmayanVarlik)}%
                                            </span>
                                        </td>
                                        <td className="text-right font-mono">
                                            <span className={stock.uygunOlmayanBorc > 33 ? 'text-rose-400 font-bold' : 'text-slate-300'}>
                                                {formatNumber(stock.uygunOlmayanBorc)}%
                                            </span>
                                        </td>
                                        <td className="text-right font-mono">
                                            <span className={stock.uygunOlmayanGelir > 5 ? 'text-rose-400 font-bold' : 'text-slate-300'}>
                                                {formatNumber(stock.uygunOlmayanGelir)}%
                                            </span>
                                        </td>
                                        <td className="text-center">
                                            {stock.katilimOnay === 'UYGUN' ? (
                                                <span className="badge-clean badge-positive">Compliant</span>
                                            ) : (
                                                <span className="badge-clean badge-negative">Non-Compliant</span>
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

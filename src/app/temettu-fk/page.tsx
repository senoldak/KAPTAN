'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
    Percent
} from 'lucide-react';
import { Stock } from '@/types';
import { formatNumber } from '@/lib/utils';

export default function TemettuFKPage() {
    const [stocks, setStocks] = useState<Stock[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await fetch('/api/stocks');
                const data = await response.json();
                if (data.stocks) setStocks(data.stocks);
            } catch (error) {
                console.error('Failed to load dividend dataset:', error);
            }
            setLoading(false);
        };
        fetchData();
    }, []);

    // Dividend paying companies
    const temettuVerenler = stocks
        .filter(s => s.temettuVerimi > 0)
        .sort((a, b) => b.temettuVerimi - a.temettuVerimi);

    // Value opportunities: Dividend > 3% and P/E < 15
    const cazip = temettuVerenler.filter(s => s.temettuVerimi >= 3 && s.fk > 0 && s.fk <= 15);

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 rounded-xl border border-white/10 bg-slate-900/60 backdrop-blur-md">
                <div>
                    <div className="flex items-center gap-2 mb-1">
                        <Percent className="w-4 h-4 text-emerald-400" />
                        <span className="text-[11px] font-mono tracking-wider uppercase text-emerald-400 font-semibold">Shareholder Yield & Multiples</span>
                    </div>
                    <h1 className="text-2xl font-bold tracking-tight text-white">Dividend Yield & Valuation Multiples</h1>
                    <p className="text-xs text-slate-400 mt-1">High cash distribution yields cross-referenced against price-to-earnings and price-to-book ratios.</p>
                </div>

                <div className="flex items-center gap-3 font-mono text-xs">
                    <span className="px-3 py-1.5 rounded bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-semibold">
                        {temettuVerenler.length} Dividend Payers
                    </span>
                    <span className="px-3 py-1.5 rounded bg-sky-500/10 border border-sky-500/30 text-sky-400 font-semibold">
                        {cazip.length} Value Opportunities (P/E &lt; 15)
                    </span>
                </div>
            </div>

            {/* Highlights Grid */}
            <div>
                <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-400 font-mono mb-3">
                    Spotlight Value Opportunities (Dividend Yield ≥ 3% & P/E ≤ 15x)
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {cazip.slice(0, 4).map(stock => (
                        <Link 
                            key={stock.kod} 
                            href={`/hisse/${stock.kod}`}
                            className="p-4 rounded-xl border border-emerald-500/20 bg-slate-900/60 hover:border-emerald-500/40 transition-all group"
                        >
                            <div className="flex items-start justify-between">
                                <div>
                                    <span className="font-mono font-bold text-base text-white group-hover:text-emerald-400 transition-colors">
                                        {stock.kod}
                                    </span>
                                    <span className="text-[11px] text-slate-400 block truncate max-w-[140px]">
                                        {stock.sirketAdi}
                                    </span>
                                </div>
                                <span className="px-2 py-0.5 rounded text-xs font-bold font-mono bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                                    {formatNumber(stock.temettuVerimi)}%
                                </span>
                            </div>

                            <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between font-mono text-xs">
                                <div>
                                    <span className="text-[10px] text-slate-400 block">Price</span>
                                    <span className="font-semibold text-white">₺{formatNumber(stock.kapanisFiyati)}</span>
                                </div>
                                <div className="text-right">
                                    <span className="text-[10px] text-slate-400 block">P/E Multiple</span>
                                    <span className="font-semibold text-slate-300">{stock.fk.toFixed(2)}x</span>
                                </div>
                            </div>
                        </Link>
                    ))}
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
                                <th className="text-right">Dividend Yield %</th>
                                <th className="text-right">P/E Multiple</th>
                                <th className="text-right">P/B Multiple</th>
                                <th className="text-right">Kaptan Score</th>
                                <th className="text-right">ROE %</th>
                                <th className="text-center">Compliance</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                            {loading ? (
                                <tr>
                                    <td colSpan={10} className="text-center py-12 text-slate-400 font-mono text-xs">
                                        Loading dividend metrics...
                                    </td>
                                </tr>
                            ) : (
                                temettuVerenler.map(stock => (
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
                                        <td className="text-right font-mono font-bold text-emerald-400">
                                            {formatNumber(stock.temettuVerimi)}%
                                        </td>
                                        <td className="text-right font-mono text-slate-300">
                                            {stock.fk > 0 ? stock.fk.toFixed(2) : '—'}
                                        </td>
                                        <td className="text-right font-mono text-slate-300">
                                            {stock.pddd > 0 ? stock.pddd.toFixed(2) : '—'}
                                        </td>
                                        <td className="text-right font-mono font-bold text-white">
                                            {stock.kaptanPuani}
                                        </td>
                                        <td className="text-right font-mono text-emerald-400 font-semibold">
                                            {formatNumber(stock.roe)}%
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

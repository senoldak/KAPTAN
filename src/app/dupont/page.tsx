'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
    Layers
} from 'lucide-react';
import { Stock } from '@/types';
import { formatNumber } from '@/lib/utils';

export default function DupontPage() {
    const [stocks, setStocks] = useState<Stock[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await fetch('/api/stocks');
                const data = await response.json();
                if (data.stocks) setStocks(data.stocks);
            } catch (error) {
                console.error('Failed to load DuPont data:', error);
            }
            setLoading(false);
        };
        fetchData();
    }, []);

    // Sort by DuPont score
    const sortedByDupont = [...stocks]
        .filter(s => s.dupontPuani > 0)
        .sort((a, b) => b.dupontPuani - a.dupontPuani);

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 rounded-xl border border-white/10 bg-slate-900/60 backdrop-blur-md">
                <div>
                    <div className="flex items-center gap-2 mb-1">
                        <Layers className="w-4 h-4 text-emerald-400" />
                        <span className="text-[11px] font-mono tracking-wider uppercase text-emerald-400 font-semibold">Return on Equity Decomposition</span>
                    </div>
                    <h1 className="text-2xl font-bold tracking-tight text-white">DuPont Analysis Framework</h1>
                    <p className="text-xs text-slate-400 mt-1">Dissecting ROE quality across Net Profit Margin, Asset Turnover, and Financial Leverage equity multipliers.</p>
                </div>

                <div className="flex items-center gap-2 font-mono text-xs">
                    <span className="px-3 py-1.5 rounded bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-semibold">
                        DuPont Score ≥ 70: {sortedByDupont.filter(s => s.dupontPuani >= 70).length} Equities
                    </span>
                </div>
            </div>

            {/* Formula Breakdown Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 p-5 rounded-xl border border-white/10 bg-slate-900/40 font-mono text-xs">
                <div className="space-y-1">
                    <span className="text-slate-400 text-[10px] uppercase block font-semibold">Factor 1</span>
                    <span className="text-white font-bold text-sm block">Net Profit Margin</span>
                    <span className="text-slate-400 text-[11px] block">Net Income / Revenues (Operating Efficiency)</span>
                </div>
                <div className="space-y-1">
                    <span className="text-slate-400 text-[10px] uppercase block font-semibold">Factor 2</span>
                    <span className="text-white font-bold text-sm block">Asset Turnover</span>
                    <span className="text-slate-400 text-[11px] block">Revenues / Total Assets (Asset Utilization)</span>
                </div>
                <div className="space-y-1">
                    <span className="text-slate-400 text-[10px] uppercase block font-semibold">Factor 3</span>
                    <span className="text-white font-bold text-sm block">Equity Multiplier</span>
                    <span className="text-slate-400 text-[11px] block">Total Assets / Total Equity (Financial Leverage)</span>
                </div>
                <div className="space-y-1 border-l border-white/10 pl-4">
                    <span className="text-emerald-400 text-[10px] uppercase block font-semibold">Synthesis</span>
                    <span className="text-emerald-400 font-bold text-sm block">Return on Equity (ROE)</span>
                    <span className="text-slate-400 text-[11px] block">Product of factors = Authentic ROE</span>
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
                                <th className="text-right">DuPont Score</th>
                                <th className="text-right">ROE %</th>
                                <th className="text-right">Net Margin %</th>
                                <th className="text-right">Asset Turnover</th>
                                <th className="text-right">Debt / Equity %</th>
                                <th className="text-center">Compliance</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                            {loading ? (
                                <tr>
                                    <td colSpan={10} className="text-center py-12 text-slate-400 font-mono text-xs">
                                        Calculating DuPont decomposition...
                                    </td>
                                </tr>
                            ) : (
                                sortedByDupont.slice(0, 50).map(stock => (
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
                                        <td className="text-right">
                                            <span className="score-pill score-pill-excellent">
                                                {stock.dupontPuani}
                                            </span>
                                        </td>
                                        <td className="text-right font-mono text-emerald-400 font-bold">
                                            {formatNumber(stock.roe)}%
                                        </td>
                                        <td className="text-right font-mono text-slate-300">
                                            {formatNumber(stock.netKarMarjiYillik)}%
                                        </td>
                                        <td className="text-right font-mono text-slate-300">
                                            {stock.aktifDevirHizi || '—'}
                                        </td>
                                        <td className="text-right font-mono text-slate-300">
                                            {formatNumber(stock.borcKaynakOrani)}%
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

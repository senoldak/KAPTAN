'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
    Activity, 
    Compass, 
    Layers, 
    Scale
} from 'lucide-react';
import { Stock } from '@/types';

export default function PuanlamaPage() {
    const [stocks, setStocks] = useState<Stock[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await fetch('/api/stocks');
                const data = await response.json();
                if (data.stocks) setStocks(data.stocks);
            } catch (error) {
                console.error('Failed to load quantitative scoring data:', error);
            }
            setLoading(false);
        };
        fetchData();
    }, []);

    const topKaptan = [...stocks].sort((a, b) => b.kaptanPuani - a.kaptanPuani).slice(0, 5);
    const topDupont = [...stocks].sort((a, b) => b.dupontPuani - a.dupontPuani).slice(0, 5);
    const topBilanco = [...stocks].sort((a, b) => b.bilancoPuani - a.bilancoPuani).slice(0, 5);

    return (
        <div className="space-y-8">
            {/* Header */}
            <div className="p-6 rounded-xl border border-white/10 bg-slate-900/60 backdrop-blur-md">
                <div className="flex items-center gap-2 mb-1">
                    <Activity className="w-4 h-4 text-sky-400" />
                    <span className="text-[11px] font-mono tracking-wider uppercase text-sky-400 font-semibold">Quantitative Framework</span>
                </div>
                <h1 className="text-2xl font-bold tracking-tight text-white">Kaptan Quantitative Scoring Engine</h1>
                <p className="text-xs text-slate-400 mt-1">Proprietary mathematical algorithms rating Borsa Istanbul equities on a scale of 0-100 across valuation, operational efficiency, and capital safety.</p>
            </div>

            {/* Score Systems Breakdown */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* 1. Kaptan Score */}
                <div className="p-5 rounded-xl border border-white/10 bg-slate-900/40 space-y-4">
                    <div className="border-b border-white/5 pb-3">
                        <span className="text-[10px] font-mono uppercase text-sky-400 block font-semibold">Model 01</span>
                        <h2 className="text-base font-bold text-white flex items-center gap-2">
                            <Compass className="w-4 h-4 text-sky-400" /> Kaptan Score
                        </h2>
                        <p className="text-xs text-slate-400 mt-1">Multi-factor composite metric gauging holistic investment attractiveness.</p>
                    </div>

                    <div className="space-y-2 text-xs font-mono">
                        <div className="p-2 rounded bg-slate-950 border border-white/5 flex justify-between">
                            <span className="text-slate-300">Valuation Multiples (P/E, P/B)</span>
                            <span className="text-sky-400 font-bold">30% Weight</span>
                        </div>
                        <div className="p-2 rounded bg-slate-950 border border-white/5 flex justify-between">
                            <span className="text-slate-300">Profitability & ROE</span>
                            <span className="text-sky-400 font-bold">25% Weight</span>
                        </div>
                        <div className="p-2 rounded bg-slate-950 border border-white/5 flex justify-between">
                            <span className="text-slate-300">Revenue & Earnings Growth</span>
                            <span className="text-sky-400 font-bold">25% Weight</span>
                        </div>
                        <div className="p-2 rounded bg-slate-950 border border-white/5 flex justify-between">
                            <span className="text-slate-300">Capital Structure & Leverage</span>
                            <span className="text-sky-400 font-bold">20% Weight</span>
                        </div>
                    </div>

                    <div className="pt-2">
                        <span className="text-[10px] font-mono uppercase text-slate-400 block font-semibold mb-2">Category Leaders</span>
                        <div className="space-y-1.5">
                            {topKaptan.map(s => (
                                <Link key={s.kod} href={`/hisse/${s.kod}`} className="flex items-center justify-between p-2 rounded hover:bg-white/[0.03] transition-colors text-xs font-mono">
                                    <span className="font-bold text-sky-400">{s.kod}</span>
                                    <span className="font-bold text-white">{s.kaptanPuani}</span>
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>

                {/* 2. DuPont Score */}
                <div className="p-5 rounded-xl border border-white/10 bg-slate-900/40 space-y-4">
                    <div className="border-b border-white/5 pb-3">
                        <span className="text-[10px] font-mono uppercase text-emerald-400 block font-semibold">Model 02</span>
                        <h2 className="text-base font-bold text-white flex items-center gap-2">
                            <Layers className="w-4 h-4 text-emerald-400" /> DuPont Score
                        </h2>
                        <p className="text-xs text-slate-400 mt-1">Measures organic operational quality behind Return on Equity.</p>
                    </div>

                    <div className="space-y-2 text-xs font-mono">
                        <div className="p-2 rounded bg-slate-950 border border-white/5 flex justify-between">
                            <span className="text-slate-300">Net Profit Margin</span>
                            <span className="text-emerald-400 font-bold">Operating Margin</span>
                        </div>
                        <div className="p-2 rounded bg-slate-950 border border-white/5 flex justify-between">
                            <span className="text-slate-300">Asset Turnover Rate</span>
                            <span className="text-emerald-400 font-bold">Asset Efficiency</span>
                        </div>
                        <div className="p-2 rounded bg-slate-950 border border-white/5 flex justify-between">
                            <span className="text-slate-300">Financial Leverage Multiplier</span>
                            <span className="text-emerald-400 font-bold">Equity Gearing</span>
                        </div>
                        <div className="p-2 rounded bg-slate-950 border border-white/5 flex justify-between">
                            <span className="text-slate-300">Composite Factor</span>
                            <span className="text-emerald-400 font-bold">ROE Integrity</span>
                        </div>
                    </div>

                    <div className="pt-2">
                        <span className="text-[10px] font-mono uppercase text-slate-400 block font-semibold mb-2">Category Leaders</span>
                        <div className="space-y-1.5">
                            {topDupont.map(s => (
                                <Link key={s.kod} href={`/hisse/${s.kod}`} className="flex items-center justify-between p-2 rounded hover:bg-white/[0.03] transition-colors text-xs font-mono">
                                    <span className="font-bold text-emerald-400">{s.kod}</span>
                                    <span className="font-bold text-white">{s.dupontPuani}</span>
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>

                {/* 3. Balance Sheet Score */}
                <div className="p-5 rounded-xl border border-white/10 bg-slate-900/40 space-y-4">
                    <div className="border-b border-white/5 pb-3">
                        <span className="text-[10px] font-mono uppercase text-amber-400 block font-semibold">Model 03</span>
                        <h2 className="text-base font-bold text-white flex items-center gap-2">
                            <Scale className="w-4 h-4 text-amber-400" /> Balance Sheet Score
                        </h2>
                        <p className="text-xs text-slate-400 mt-1">Evaluates short-term liquidity, debt servicing capacity, and net cash resilience.</p>
                    </div>

                    <div className="space-y-2 text-xs font-mono">
                        <div className="p-2 rounded bg-slate-950 border border-white/5 flex justify-between">
                            <span className="text-slate-300">Current & Quick Ratio</span>
                            <span className="text-amber-400 font-bold">Short-Term Liquidity</span>
                        </div>
                        <div className="p-2 rounded bg-slate-950 border border-white/5 flex justify-between">
                            <span className="text-slate-300">Debt to Equity Ratio</span>
                            <span className="text-amber-400 font-bold">Solvency Safety</span>
                        </div>
                        <div className="p-2 rounded bg-slate-950 border border-white/5 flex justify-between">
                            <span className="text-slate-300">Net Debt to EBITDA</span>
                            <span className="text-amber-400 font-bold">Deleveraging Speed</span>
                        </div>
                        <div className="p-2 rounded bg-slate-950 border border-white/5 flex justify-between">
                            <span className="text-slate-300">Cash Flow Buffer</span>
                            <span className="text-amber-400 font-bold">Stress Testing</span>
                        </div>
                    </div>

                    <div className="pt-2">
                        <span className="text-[10px] font-mono uppercase text-slate-400 block font-semibold mb-2">Category Leaders</span>
                        <div className="space-y-1.5">
                            {topBilanco.map(s => (
                                <Link key={s.kod} href={`/hisse/${s.kod}`} className="flex items-center justify-between p-2 rounded hover:bg-white/[0.03] transition-colors text-xs font-mono">
                                    <span className="font-bold text-amber-400">{s.kod}</span>
                                    <span className="font-bold text-white">{s.bilancoPuani}</span>
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

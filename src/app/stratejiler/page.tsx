'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
    Target, 
    ArrowUpRight, 
    ArrowDownRight
} from 'lucide-react';
import { Stock } from '@/types';
import { formatNumber, formatPercent } from '@/lib/utils';

interface PredefinedStrategy {
    id: string;
    title: string;
    desc: string;
    tag: string;
    filter: (s: Stock) => boolean;
}

const PREDEFINED: PredefinedStrategy[] = [
    {
        id: 'value_gems',
        title: 'Deep Value Bargains',
        desc: 'P/E < 10x, P/B < 2.0x, and Kaptan Score ≥ 65 signifying fundamental undervaluation.',
        tag: 'Value',
        filter: (s: Stock) => s.fk > 0 && s.fk <= 10 && s.pddd > 0 && s.pddd <= 2 && s.kaptanPuani >= 65
    },
    {
        id: 'quality_growth',
        title: 'Quality Growth & Profitability',
        desc: 'Return on Equity (ROE) > 25%, positive revenue growth, and Kaptan Score ≥ 70.',
        tag: 'Growth',
        filter: (s: Stock) => s.roe >= 25 && s.netSatisBuyumeYillik > 0 && s.kaptanPuani >= 70
    },
    {
        id: 'katilim_defensive',
        title: 'Defensive Participation Leaders',
        desc: 'Islamic Participation compliant, Debt/Equity < 45%, and Current Ratio > 1.4x.',
        tag: 'Compliance',
        filter: (s: Stock) => s.katilimOnay === 'UYGUN' && s.borcKaynakOrani <= 45 && s.cariOran >= 1.4
    },
    {
        id: 'high_dividend_safe',
        title: 'Dividend Yield & Cash Flow',
        desc: 'Dividend Yield ≥ 3.5%, P/E < 15x, and robust operating cash flows.',
        tag: 'Dividend',
        filter: (s: Stock) => s.temettuVerimi >= 3.5 && s.fk > 0 && s.fk <= 15
    },
    {
        id: 'dupont_leaders',
        title: 'DuPont Operational Leaders',
        desc: 'DuPont Score ≥ 75 and Return on Assets (ROA) > 10%.',
        tag: 'DuPont',
        filter: (s: Stock) => s.dupontPuani >= 75 && s.roa >= 10
    }
];

export default function StratejilerPage() {
    const [stocks, setStocks] = useState<Stock[]>([]);
    const [loading, setLoading] = useState(true);
    const [activeId, setActiveId] = useState<string>('value_gems');

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await fetch('/api/stocks');
                const data = await response.json();
                if (data.stocks) setStocks(data.stocks);
            } catch (error) {
                console.error('Failed to load strategy screeners:', error);
            }
            setLoading(false);
        };
        fetchData();
    }, []);

    const activeStrat = PREDEFINED.find(s => s.id === activeId) || PREDEFINED[0];
    const filtered = stocks.filter(activeStrat.filter).sort((a, b) => b.kaptanPuani - a.kaptanPuani);

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 rounded-xl border border-white/10 bg-slate-900/60 backdrop-blur-md">
                <div>
                    <div className="flex items-center gap-2 mb-1">
                        <Target className="w-4 h-4 text-sky-400" />
                        <span className="text-[11px] font-mono tracking-wider uppercase text-sky-400 font-semibold">Algorithmic Screener Universe</span>
                    </div>
                    <h1 className="text-2xl font-bold tracking-tight text-white">Strategy-Based Equity Screeners</h1>
                    <p className="text-xs text-slate-400 mt-1">Pre-built quantitative filters tailored for distinct institutional mandates and risk tolerances.</p>
                </div>

                <div className="flex items-center gap-2 font-mono text-xs">
                    <span className="px-3 py-1.5 rounded bg-sky-500/10 border border-sky-500/30 text-sky-400 font-semibold">
                        {filtered.length} Matched Equities
                    </span>
                </div>
            </div>

            {/* Strategy Cards Selection */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                {PREDEFINED.map(s => {
                    const isSelected = activeId === s.id;
                    return (
                        <button
                            key={s.id}
                            onClick={() => setActiveId(s.id)}
                            className={`p-4 rounded-xl border text-left transition-all ${
                                isSelected
                                    ? 'bg-sky-500/15 border-sky-500/40 shadow-sm'
                                    : 'bg-slate-900/40 border-white/5 hover:border-white/20 hover:bg-slate-900/70'
                            }`}
                        >
                            <span className="text-[10px] font-mono font-semibold uppercase px-2 py-0.5 rounded bg-white/5 text-slate-400 mb-2 inline-block">
                                {s.tag}
                            </span>
                            <h3 className={`text-xs font-bold leading-snug ${isSelected ? 'text-sky-400' : 'text-white'}`}>
                                {s.title}
                            </h3>
                            <p className="text-[11px] text-slate-400 mt-1.5 line-clamp-2">
                                {s.desc}
                            </p>
                        </button>
                    );
                })}
            </div>

            {/* Table */}
            <div className="rounded-xl border border-white/10 bg-slate-900/40 overflow-hidden">
                <div className="p-4 border-b border-white/5 flex items-center justify-between">
                    <div>
                        <h2 className="text-xs font-mono font-bold text-white uppercase tracking-wider">{activeStrat.title}</h2>
                        <p className="text-[11px] text-slate-400 mt-0.5">{activeStrat.desc}</p>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="terminal-table">
                        <thead>
                            <tr>
                                <th>Symbol</th>
                                <th>Company</th>
                                <th>Sector</th>
                                <th className="text-right">Price</th>
                                <th className="text-right">24h %</th>
                                <th className="text-right">Kaptan Score</th>
                                <th className="text-right">Fair Value</th>
                                <th className="text-right">P/E</th>
                                <th className="text-right">P/B</th>
                                <th className="text-right">ROE %</th>
                                <th className="text-center">Compliance</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                            {loading ? (
                                <tr>
                                    <td colSpan={11} className="text-center py-12 text-slate-400 font-mono text-xs">
                                        Filtering equities by strategy...
                                    </td>
                                </tr>
                            ) : filtered.length === 0 ? (
                                <tr>
                                    <td colSpan={11} className="text-center py-12 text-slate-400 font-mono text-xs">
                                        No equities matched the criteria of this strategy.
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
                                            <span className="score-pill score-pill-excellent">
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

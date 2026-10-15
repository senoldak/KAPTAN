'use client';

import { use, useState, useEffect } from 'react';
import Link from 'next/link';
import { 
    ArrowLeft, 
    ArrowUpRight, 
    ArrowDownRight, 
    ShieldCheck, 
    ShieldAlert, 
    Bookmark, 
    Scale, 
    Layers, 
    Activity,
    Compass
} from 'lucide-react';
import { Stock } from '@/types';
import { formatNumber, formatPercent } from '@/lib/utils';
import { isInWatchlist, addToWatchlist, removeFromWatchlist } from '@/lib/watchlist';

interface PageProps {
    params: Promise<{ kod: string }>;
}

export default function HisseDetailPage({ params }: PageProps) {
    const { kod } = use(params);
    const [stock, setStock] = useState<Stock | null>(null);
    const [loading, setLoading] = useState(true);
    const [inWatchlist, setInWatchlist] = useState(() => isInWatchlist(kod));

    useEffect(() => {
        const fetchDetail = async () => {
            try {
                const res = await fetch(`/api/stocks?symbol=${kod}`);
                const data = await res.json();
                if (data.stock) {
                    setStock(data.stock);
                }
            } catch (err) {
                console.error('Failed to load equity details:', err);
            } finally {
                setLoading(false);
            }
        };
        fetchDetail();
    }, [kod]);

    const toggleWatchlist = () => {
        if (inWatchlist) {
            removeFromWatchlist(kod);
            setInWatchlist(false);
        } else {
            addToWatchlist(kod);
            setInWatchlist(true);
        }
    };

    if (loading) {
        return (
            <div className="py-24 text-center font-mono text-xs text-slate-400">
                Loading financial data for {kod}...
            </div>
        );
    }

    if (!stock) {
        return (
            <div className="py-24 text-center space-y-4">
                <p className="font-mono text-sm text-slate-400">Company with symbol {kod} was not found.</p>
                <Link href="/" className="inline-flex items-center gap-2 text-xs text-sky-400 hover:underline font-mono">
                    <ArrowLeft className="w-3.5 h-3.5" /> Return to Terminal
                </Link>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            {/* Top Navigation & Company Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 rounded-xl border border-white/10 bg-slate-900/60 backdrop-blur-md">
                <div className="space-y-2">
                    <Link href="/" className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-400 hover:text-slate-200 transition-colors">
                        <ArrowLeft className="w-3.5 h-3.5" /> Back to Terminal
                    </Link>
                    <div className="flex items-center gap-3">
                        <h1 className="text-3xl font-extrabold font-mono tracking-tight text-white">{stock.kod}</h1>
                        <span className="px-2.5 py-1 rounded text-xs font-mono bg-white/5 border border-white/10 text-slate-300">
                            {stock.sektor || 'BIST'}
                        </span>
                        {stock.katilimOnay === 'UYGUN' ? (
                            <span className="badge-clean badge-positive">
                                <ShieldCheck className="w-3.5 h-3.5" /> Participation Compliant
                            </span>
                        ) : (
                            <span className="badge-clean badge-negative">
                                <ShieldAlert className="w-3.5 h-3.5" /> Non-Compliant
                            </span>
                        )}
                    </div>
                    <p className="text-xs text-slate-400">{stock.sirketAdi}</p>
                </div>

                {/* Price and Watchlist */}
                <div className="flex items-center gap-6">
                    <div className="text-right font-mono">
                        <span className="text-2xl font-bold text-white block">₺{formatNumber(stock.kapanisFiyati)}</span>
                        <span className={`inline-flex items-center gap-0.5 text-xs font-semibold ${
                            stock.gunlukFark > 0 ? 'text-emerald-400' :
                            stock.gunlukFark < 0 ? 'text-rose-400' : 'text-slate-400'
                        }`}>
                            {stock.gunlukFark > 0 ? <ArrowUpRight className="w-3 h-3" /> :
                             stock.gunlukFark < 0 ? <ArrowDownRight className="w-3 h-3" /> : null}
                            {formatPercent(stock.gunlukFark)}
                        </span>
                    </div>

                    <button
                        onClick={toggleWatchlist}
                        className={`p-2.5 rounded-lg border transition-all ${
                            inWatchlist
                                ? 'bg-sky-500/20 text-sky-400 border-sky-500/40'
                                : 'bg-slate-950 text-slate-400 border-white/10 hover:text-slate-200 hover:bg-white/5'
                        }`}
                        title="Toggle Watchlist"
                    >
                        <Bookmark className="w-4 h-4" />
                    </button>
                </div>
            </div>

            {/* Score Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="p-4 rounded-xl border border-white/10 bg-slate-900/40">
                    <div className="flex items-center justify-between text-xs text-slate-400 font-mono mb-2">
                        <span>KAPTAN SCORE</span>
                        <Compass className="w-4 h-4 text-sky-400" />
                    </div>
                    <div className="flex items-baseline gap-2">
                        <span className="text-3xl font-extrabold font-mono text-white">{stock.kaptanPuani}</span>
                        <span className="text-xs text-slate-500 font-mono">/ 100</span>
                    </div>
                    <div className="mt-3 text-[11px] text-slate-400">
                        Multi-factor valuation, solvency, and growth composite
                    </div>
                </div>

                <div className="p-4 rounded-xl border border-white/10 bg-slate-900/40">
                    <div className="flex items-center justify-between text-xs text-slate-400 font-mono mb-2">
                        <span>DUPONT SCORE</span>
                        <Layers className="w-4 h-4 text-emerald-400" />
                    </div>
                    <div className="flex items-baseline gap-2">
                        <span className="text-3xl font-extrabold font-mono text-emerald-400">{stock.dupontPuani}</span>
                        <span className="text-xs text-slate-500 font-mono">/ 100</span>
                    </div>
                    <div className="mt-3 text-[11px] text-slate-400">
                        ROE decomposition: margin, turnover, and leverage
                    </div>
                </div>

                <div className="p-4 rounded-xl border border-white/10 bg-slate-900/40">
                    <div className="flex items-center justify-between text-xs text-slate-400 font-mono mb-2">
                        <span>BALANCE SHEET SCORE</span>
                        <Activity className="w-4 h-4 text-amber-400" />
                    </div>
                    <div className="flex items-baseline gap-2">
                        <span className="text-3xl font-extrabold font-mono text-amber-400">{stock.bilancoPuani}</span>
                        <span className="text-xs text-slate-500 font-mono">/ 100</span>
                    </div>
                    <div className="mt-3 text-[11px] text-slate-400">
                        Liquidity buffer, quick ratio, and solvency safety
                    </div>
                </div>

                <div className="p-4 rounded-xl border border-white/10 bg-slate-900/40">
                    <div className="flex items-center justify-between text-xs text-slate-400 font-mono mb-2">
                        <span>INTRINSIC FAIR VALUE</span>
                        <Scale className="w-4 h-4 text-purple-400" />
                    </div>
                    <div className="flex items-baseline gap-2">
                        <span className="text-3xl font-extrabold font-mono text-purple-400">₺{formatNumber(stock.adilDeger)}</span>
                    </div>
                    <div className="mt-3 text-[11px] font-mono text-slate-400">
                        Implied Upside: <strong className="text-white">{formatNumber(stock.potansiyel * 100)}%</strong>
                    </div>
                </div>
            </div>

            {/* Metrics Breakdown */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Valuation Multiples */}
                <div className="p-5 rounded-xl border border-white/10 bg-slate-900/40 space-y-3">
                    <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-400 font-mono border-b border-white/5 pb-2">
                        Market & Valuation Multiples
                    </h2>
                    <div className="space-y-2 text-xs font-mono">
                        <div className="flex justify-between py-1 border-b border-white/[0.03]">
                            <span className="text-slate-400">P/E Multiple</span>
                            <span className="text-white font-semibold">{stock.fk > 0 ? `${stock.fk.toFixed(2)}x` : '—'}</span>
                        </div>
                        <div className="flex justify-between py-1 border-b border-white/[0.03]">
                            <span className="text-slate-400">P/B Multiple</span>
                            <span className="text-white font-semibold">{stock.pddd > 0 ? `${stock.pddd.toFixed(2)}x` : '—'}</span>
                        </div>
                        <div className="flex justify-between py-1 border-b border-white/[0.03]">
                            <span className="text-slate-400">EV / EBITDA</span>
                            <span className="text-white font-semibold">{stock.firmaDegeriFavok > 0 ? `${stock.firmaDegeriFavok.toFixed(2)}x` : '—'}</span>
                        </div>
                        <div className="flex justify-between py-1 border-b border-white/[0.03]">
                            <span className="text-slate-400">PEG Ratio</span>
                            <span className="text-white font-semibold">{stock.pegOrani || '—'}</span>
                        </div>
                        <div className="flex justify-between py-1 border-b border-white/[0.03]">
                            <span className="text-slate-400">Free Float Rate</span>
                            <span className="text-white font-semibold">{formatNumber(stock.halkaAciklikOrani)}%</span>
                        </div>
                        <div className="flex justify-between py-1">
                            <span className="text-slate-400">Dividend Yield</span>
                            <span className="text-emerald-400 font-semibold">{formatNumber(stock.temettuVerimi)}%</span>
                        </div>
                    </div>
                </div>

                {/* Profitability & Return */}
                <div className="p-5 rounded-xl border border-white/10 bg-slate-900/40 space-y-3">
                    <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-400 font-mono border-b border-white/5 pb-2">
                        Profitability & Capital Return
                    </h2>
                    <div className="space-y-2 text-xs font-mono">
                        <div className="flex justify-between py-1 border-b border-white/[0.03]">
                            <span className="text-slate-400">Return on Equity (ROE)</span>
                            <span className="text-emerald-400 font-semibold">{formatNumber(stock.roe)}%</span>
                        </div>
                        <div className="flex justify-between py-1 border-b border-white/[0.03]">
                            <span className="text-slate-400">Return on Assets (ROA)</span>
                            <span className="text-white font-semibold">{formatNumber(stock.roa)}%</span>
                        </div>
                        <div className="flex justify-between py-1 border-b border-white/[0.03]">
                            <span className="text-slate-400">Gross Margin</span>
                            <span className="text-white font-semibold">{formatNumber(stock.brutKarMarji)}%</span>
                        </div>
                        <div className="flex justify-between py-1 border-b border-white/[0.03]">
                            <span className="text-slate-400">EBITDA Margin (TTM)</span>
                            <span className="text-white font-semibold">{formatNumber(stock.favokMarjiYillik)}%</span>
                        </div>
                        <div className="flex justify-between py-1 border-b border-white/[0.03]">
                            <span className="text-slate-400">Net Profit Margin (TTM)</span>
                            <span className="text-white font-semibold">{formatNumber(stock.netKarMarjiYillik)}%</span>
                        </div>
                        <div className="flex justify-between py-1">
                            <span className="text-slate-400">Export Ratio</span>
                            <span className="text-sky-400 font-semibold">{formatNumber(stock.ihracatOrani)}%</span>
                        </div>
                    </div>
                </div>

                {/* Liquidity & Participation Screener */}
                <div className="p-5 rounded-xl border border-white/10 bg-slate-900/40 space-y-3">
                    <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-400 font-mono border-b border-white/5 pb-2">
                        Liquidity & Compliance Screening
                    </h2>
                    <div className="space-y-2 text-xs font-mono">
                        <div className="flex justify-between py-1 border-b border-white/[0.03]">
                            <span className="text-slate-400">Current Ratio</span>
                            <span className="text-white font-semibold">{stock.cariOran ? `${stock.cariOran}x` : '—'}</span>
                        </div>
                        <div className="flex justify-between py-1 border-b border-white/[0.03]">
                            <span className="text-slate-400">Quick Ratio</span>
                            <span className="text-white font-semibold">{stock.likitOran ? `${stock.likitOran}x` : '—'}</span>
                        </div>
                        <div className="flex justify-between py-1 border-b border-white/[0.03]">
                            <span className="text-slate-400">Debt to Equity</span>
                            <span className="text-white font-semibold">{formatNumber(stock.borcKaynakOrani)}%</span>
                        </div>
                        <div className="flex justify-between py-1 border-b border-white/[0.03]">
                            <span className="text-slate-400">Non-Compliant Assets</span>
                            <span className={`font-semibold ${stock.uygunOlmayanVarlik > 33 ? 'text-rose-400' : 'text-emerald-400'}`}>
                                {formatNumber(stock.uygunOlmayanVarlik)}% (Max 33%)
                            </span>
                        </div>
                        <div className="flex justify-between py-1 border-b border-white/[0.03]">
                            <span className="text-slate-400">Interest-Bearing Debt</span>
                            <span className={`font-semibold ${stock.uygunOlmayanBorc > 33 ? 'text-rose-400' : 'text-emerald-400'}`}>
                                {formatNumber(stock.uygunOlmayanBorc)}% (Max 33%)
                            </span>
                        </div>
                        <div className="flex justify-between py-1">
                            <span className="text-slate-400">Impermissible Revenue</span>
                            <span className={`font-semibold ${stock.uygunOlmayanGelir > 5 ? 'text-rose-400' : 'text-emerald-400'}`}>
                                {formatNumber(stock.uygunOlmayanGelir)}% (Max 5%)
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
    Bookmark, 
    Trash2, 
    ArrowUpRight, 
    ArrowDownRight, 
    ShieldCheck, 
    ShieldAlert,
    Building2
} from 'lucide-react';
import { Stock } from '@/types';
import { getWatchlist, removeFromWatchlist } from '@/lib/watchlist';
import { formatNumber, formatPercent } from '@/lib/utils';

export default function WatchlistPage() {
    const [watchlistCodes, setWatchlistCodes] = useState<string[]>([]);
    const [stocks, setStocks] = useState<Stock[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const codes = getWatchlist();
        setWatchlistCodes(codes);

        const fetchData = async () => {
            try {
                const response = await fetch('/api/stocks');
                const data = await response.json();
                if (data.stocks) {
                    setStocks(data.stocks);
                }
            } catch (error) {
                console.error('Failed to load watchlist data:', error);
            }
            setLoading(false);
        };
        fetchData();
    }, []);

    const watchlistStocks = stocks.filter(s => watchlistCodes.includes(s.kod.toUpperCase()));

    const handleRemove = (kod: string) => {
        const updated = removeFromWatchlist(kod);
        setWatchlistCodes(updated);
    };

    return (
        <div className="space-y-6">
            {/* Header Title */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 rounded-xl border border-white/10 bg-slate-900/60 backdrop-blur-md">
                <div>
                    <div className="flex items-center gap-2 mb-1">
                        <Bookmark className="w-4 h-4 text-sky-400" />
                        <span className="text-[11px] font-mono tracking-wider uppercase text-sky-400 font-semibold">Personalized Watchlist</span>
                    </div>
                    <h1 className="text-2xl font-bold tracking-tight text-white">Equity Watchlist</h1>
                    <p className="text-xs text-slate-400 mt-1">Real-time valuation multiples and performance metrics for your saved equities.</p>
                </div>

                <div className="flex items-center gap-2">
                    <span className="px-3 py-1.5 rounded bg-sky-500/10 border border-sky-500/30 text-sky-400 font-mono text-xs font-semibold">
                        {watchlistStocks.length} Saved Equities
                    </span>
                </div>
            </div>

            {/* Content Table or Empty State */}
            {loading ? (
                <div className="p-12 text-center text-xs font-mono text-slate-400 border border-white/10 rounded-xl bg-slate-900/30">
                    Loading watchlist dataset...
                </div>
            ) : watchlistStocks.length === 0 ? (
                <div className="p-16 text-center space-y-4 border border-white/10 rounded-xl bg-slate-900/30">
                    <Bookmark className="w-8 h-8 text-slate-600 mx-auto" />
                    <h2 className="text-base font-semibold text-slate-300">Your Watchlist is Empty</h2>
                    <p className="text-xs text-slate-400 max-w-sm mx-auto">
                        Navigate to any equity breakdown page and click the bookmark button at the top right to pin it to your watchlist.
                    </p>
                    <Link
                        href="/sirketler"
                        className="inline-flex items-center gap-2 px-4 py-2 rounded text-xs font-semibold bg-sky-500 hover:bg-sky-400 text-slate-950 font-mono transition-colors"
                    >
                        <Building2 className="w-4 h-4" /> Browse Equities
                    </Link>
                </div>
            ) : (
                <div className="rounded-xl border border-white/10 bg-slate-900/40 overflow-hidden">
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
                                    <th className="text-right">ROE %</th>
                                    <th className="text-center">Compliance</th>
                                    <th className="text-center">Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-white/5">
                                {watchlistStocks.map(stock => (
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
                                            <span className={`score-pill ${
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
                                        <td className="text-center">
                                            <button
                                                onClick={() => handleRemove(stock.kod)}
                                                className="p-1.5 rounded hover:bg-rose-500/10 text-slate-500 hover:text-rose-400 transition-colors"
                                                title="Remove from Watchlist"
                                            >
                                                <Trash2 className="w-3.5 h-3.5" />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}
        </div>
    );
}

'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
    Compass, 
    ArrowUpRight, 
    ArrowDownRight
} from 'lucide-react';
import { Stock } from '@/types';
import { formatNumber, formatPercent } from '@/lib/utils';

export default function KaptanPortfoyuPage() {
    const [stocks, setStocks] = useState<Stock[]>([]);
    const [loading, setLoading] = useState(true);
    const [activeStrategy, setActiveStrategy] = useState<string>('top_score');

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await fetch('/api/stocks');
                const data = await response.json();
                if (data.stocks) setStocks(data.stocks);
            } catch (error) {
                console.error('Failed to load portfolio model:', error);
            }
            setLoading(false);
        };
        fetchData();
    }, []);

    // Quantitative Model Baskets
    const strategies = [
        { id: 'top_score', name: 'Alpha Leaders (Score ≥ 75)', filter: (s: Stock) => s.kaptanPuani >= 75 },
        { id: 'high_roe_value', name: 'High ROE & Sensible P/E', filter: (s: Stock) => s.roe >= 25 && s.fk > 0 && s.fk <= 12 },
        { id: 'katilim_champion', name: 'Participation Champions', filter: (s: Stock) => s.katilimOnay === 'UYGUN' && s.kaptanPuani >= 70 },
        { id: 'dividend_growth', name: 'Dividend & Growth Blend', filter: (s: Stock) => s.temettuVerimi >= 2.5 && s.kaptanPuani >= 50 },
        { id: 'safe_balance', name: 'Fortress Balance Sheet (Current Ratio > 1.5)', filter: (s: Stock) => s.cariOran >= 1.5 && s.borcKaynakOrani <= 50 },
    ];

    const currentStrategy = strategies.find(s => s.id === activeStrategy) || strategies[0];
    const portfolioStocks = stocks.filter(currentStrategy.filter).sort((a, b) => b.kaptanPuani - a.kaptanPuani);

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 rounded-xl border border-white/10 bg-slate-900/60 backdrop-blur-md">
                <div>
                    <div className="flex items-center gap-2 mb-1">
                        <Compass className="w-4 h-4 text-sky-400" />
                        <span className="text-[11px] font-mono tracking-wider uppercase text-sky-400 font-semibold">Algorithmic Portfolio Models</span>
                    </div>
                    <h1 className="text-2xl font-bold tracking-tight text-white">Kaptan Curated Portfolios</h1>
                    <p className="text-xs text-slate-400 mt-1">Multi-factor fundamental models screened via DuPont efficiency, balance sheet safety, and valuation metrics.</p>
                </div>

                <div className="flex items-center gap-2 font-mono text-xs">
                    <span className="px-3 py-1.5 rounded bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-semibold">
                        {portfolioStocks.length} Selected Equities
                    </span>
                </div>
            </div>

            {/* Strategy Selectors */}
            <div className="flex flex-wrap gap-2 p-3 rounded-xl border border-white/10 bg-slate-900/40">
                {strategies.map(strat => (
                    <button
                        key={strat.id}
                        onClick={() => setActiveStrategy(strat.id)}
                        className={`px-3 py-1.5 rounded text-xs font-mono transition-all ${
                            activeStrategy === strat.id
                                ? 'bg-sky-500 text-slate-950 font-bold shadow-sm'
                                : 'bg-slate-950 text-slate-400 hover:text-slate-200 border border-white/5'
                        }`}
                    >
                        {strat.name}
                    </button>
                ))}
            </div>

            {/* Portfolio Table */}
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
                                <th className="text-right">DuPont Score</th>
                                <th className="text-right">Fair Value</th>
                                <th className="text-right">P/E</th>
                                <th className="text-right">ROE %</th>
                                <th className="text-center">Compliance</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                            {loading ? (
                                <tr>
                                    <td colSpan={11} className="text-center py-12 text-slate-400 font-mono text-xs">
                                        Calculating portfolio holdings...
                                    </td>
                                </tr>
                            ) : portfolioStocks.length === 0 ? (
                                <tr>
                                    <td colSpan={11} className="text-center py-12 text-slate-400 font-mono text-xs">
                                        No equities currently meet this specific quantitative filter.
                                    </td>
                                </tr>
                            ) : (
                                portfolioStocks.map(stock => (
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
                                        <td className="text-right font-mono font-bold text-emerald-400">
                                            {stock.dupontPuani}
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

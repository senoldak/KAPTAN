'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
    PieChart
} from 'lucide-react';
import { Stock } from '@/types';
import { formatNumber, formatPercent } from '@/lib/utils';

interface SektorStat {
    sektor: string;
    hisseSayisi: number;
    fkMedian: number;
    pdddMedian: number;
    roeMedian: number;
    roaMedian: number;
    netKarMarjiMedian: number;
    favokMarjiMedian: number;
    borcKaynakMedian: number;
    cariOranMedian: number;
    avgKaptanPuani: number;
    avgGunlukFark: number;
    katilimUygun: number;
}

export default function SektorlerPage() {
    const [stocks, setStocks] = useState<Stock[]>([]);
    const [loading, setLoading] = useState(true);
    const [selectedSektor, setSelectedSektor] = useState<string | null>(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await fetch('/api/stocks');
                const data = await response.json();
                if (data.stocks) setStocks(data.stocks);
            } catch (error) {
                console.error('Failed to load sector metrics:', error);
            }
            setLoading(false);
        };
        fetchData();
    }, []);

    const avg = (arr: number[]) => arr.reduce((a, b) => a + b, 0) / (arr.length || 1);
    const median = (arr: number[]) => {
        if (!arr.length) return 0;
        const sorted = [...arr].sort((a, b) => a - b);
        const mid = Math.floor(sorted.length / 2);
        return sorted.length % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2 || 0;
    };

    // Dynamic distinct sectors
    const distinctSektors = Array.from(new Set(stocks.map(s => s.sektor).filter(Boolean))).sort();

    const sektorStats: SektorStat[] = distinctSektors.map(sektor => {
        const list = stocks.filter(s => s.sektor === sektor);
        if (list.length === 0) return null;

        const fks = list.map(s => s.fk).filter(v => v > 0 && v < 100);
        const pddds = list.map(s => s.pddd).filter(v => v > 0 && v < 50);
        const roes = list.map(s => s.roe).filter(v => !isNaN(v));
        const roas = list.map(s => s.roa).filter(v => !isNaN(v));
        const netKars = list.map(s => s.netKarMarjiYillik).filter(v => !isNaN(v));
        const favoks = list.map(s => s.favokMarjiYillik).filter(v => !isNaN(v));
        const borcs = list.map(s => s.borcKaynakOrani).filter(v => v > 0);
        const caris = list.map(s => s.cariOran).filter(v => v > 0);

        return {
            sektor,
            hisseSayisi: list.length,
            fkMedian: median(fks),
            pdddMedian: median(pddds),
            roeMedian: median(roes),
            roaMedian: median(roas),
            netKarMarjiMedian: median(netKars),
            favokMarjiMedian: median(favoks),
            borcKaynakMedian: median(borcs),
            cariOranMedian: median(caris),
            avgKaptanPuani: Math.round(avg(list.map(s => s.kaptanPuani))),
            avgGunlukFark: avg(list.map(s => s.gunlukFark)),
            katilimUygun: list.filter(s => s.katilimOnay === 'UYGUN').length,
        };
    }).filter(Boolean) as SektorStat[];

    // Selected sector stocks
    const selectedHisseler = selectedSektor
        ? stocks.filter(s => s.sektor === selectedSektor).sort((a, b) => b.kaptanPuani - a.kaptanPuani)
        : [];

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 rounded-xl border border-white/10 bg-slate-900/60 backdrop-blur-md">
                <div>
                    <div className="flex items-center gap-2 mb-1">
                        <PieChart className="w-4 h-4 text-sky-400" />
                        <span className="text-[11px] font-mono tracking-wider uppercase text-sky-400 font-semibold">Sector Benchmarking</span>
                    </div>
                    <h1 className="text-2xl font-bold tracking-tight text-white">Sector Analytics & Multiples Medians</h1>
                    <p className="text-xs text-slate-400 mt-1">Cross-industry valuation multiples, capital return metrics, and median Kaptan Scores.</p>
                </div>

                <div className="flex items-center gap-2">
                    <span className="px-3 py-1.5 rounded bg-sky-500/10 border border-sky-500/30 text-sky-400 font-mono text-xs font-semibold">
                        {sektorStats.length} Industry Sectors
                    </span>
                </div>
            </div>

            {/* Sectors Table */}
            <div className="rounded-xl border border-white/10 bg-slate-900/40 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="terminal-table">
                        <thead>
                            <tr>
                                <th>Sector Name</th>
                                <th className="text-right">Equities</th>
                                <th className="text-right">Kaptan Score</th>
                                <th className="text-right">Median P/E</th>
                                <th className="text-right">Median P/B</th>
                                <th className="text-right">Median ROE %</th>
                                <th className="text-right">Median Current Ratio</th>
                                <th className="text-right">Compliant</th>
                                <th className="text-center">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                            {loading ? (
                                <tr>
                                    <td colSpan={9} className="text-center py-12 text-slate-400 font-mono text-xs">
                                        Calculating sector aggregates...
                                    </td>
                                </tr>
                            ) : (
                                sektorStats.map(stat => (
                                    <tr 
                                        key={stat.sektor} 
                                        className={`transition-colors cursor-pointer ${
                                            selectedSektor === stat.sektor ? 'bg-sky-500/10 border-l-2 border-sky-400' : 'hover:bg-white/[0.02]'
                                        }`}
                                        onClick={() => setSelectedSektor(selectedSektor === stat.sektor ? null : stat.sektor)}
                                    >
                                        <td className="font-semibold text-slate-200">
                                            {stat.sektor}
                                        </td>
                                        <td className="text-right font-mono text-slate-400">
                                            {stat.hisseSayisi}
                                        </td>
                                        <td className="text-right">
                                            <span className={`score-pill ${
                                                stat.avgKaptanPuani >= 60 ? 'score-pill-good' :
                                                stat.avgKaptanPuani >= 40 ? 'score-pill-average' : 'score-pill-poor'
                                            }`}>
                                                {stat.avgKaptanPuani}
                                            </span>
                                        </td>
                                        <td className="text-right font-mono font-medium text-slate-300">
                                            {stat.fkMedian > 0 ? stat.fkMedian.toFixed(2) : '—'}
                                        </td>
                                        <td className="text-right font-mono font-medium text-slate-300">
                                            {stat.pdddMedian > 0 ? stat.pdddMedian.toFixed(2) : '—'}
                                        </td>
                                        <td className="text-right font-mono font-semibold text-emerald-400">
                                            {formatNumber(stat.roeMedian)}%
                                        </td>
                                        <td className="text-right font-mono text-slate-300">
                                            {stat.cariOranMedian > 0 ? stat.cariOranMedian.toFixed(2) : '—'}
                                        </td>
                                        <td className="text-right font-mono text-slate-400">
                                            {stat.katilimUygun} / {stat.hisseSayisi}
                                        </td>
                                        <td className="text-center">
                                            <button 
                                                className={`px-2 py-0.5 rounded text-[11px] font-mono border transition-colors ${
                                                    selectedSektor === stat.sektor 
                                                        ? 'bg-sky-500 text-slate-950 font-bold border-sky-400' 
                                                        : 'bg-white/5 text-slate-300 border-white/10 hover:text-white'
                                                }`}
                                            >
                                                {selectedSektor === stat.sektor ? 'Active' : 'Inspect'}
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Selected Sector Stocks */}
            {selectedSektor && (
                <div className="space-y-4 p-5 rounded-xl border border-sky-500/30 bg-slate-900/60">
                    <div className="flex items-center justify-between pb-3 border-b border-white/10">
                        <div>
                            <span className="text-[10px] font-mono uppercase tracking-wider text-sky-400 block font-semibold">Granular Breakdown</span>
                            <h2 className="text-base font-bold text-white">Equities in {selectedSektor} ({selectedHisseler.length})</h2>
                        </div>
                        <button 
                            onClick={() => setSelectedSektor(null)}
                            className="text-xs font-mono text-slate-400 hover:text-slate-200"
                        >
                            Close
                        </button>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="terminal-table">
                            <thead>
                                <tr>
                                    <th>Symbol</th>
                                    <th>Company</th>
                                    <th className="text-right">Price</th>
                                    <th className="text-right">Change %</th>
                                    <th className="text-right">Kaptan Score</th>
                                    <th className="text-right">P/E</th>
                                    <th className="text-right">P/B</th>
                                    <th className="text-right">ROE %</th>
                                    <th className="text-center">Compliance</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-white/5">
                                {selectedHisseler.map(stock => (
                                    <tr key={stock.kod} className="hover:bg-white/[0.02]">
                                        <td className="font-mono font-bold">
                                            <Link href={`/hisse/${stock.kod}`} className="text-sky-400 hover:underline">
                                                {stock.kod}
                                            </Link>
                                        </td>
                                        <td className="text-slate-300 font-medium truncate max-w-[200px]">
                                            {stock.sirketAdi}
                                        </td>
                                        <td className="text-right font-mono font-semibold text-slate-100">
                                            ₺{formatNumber(stock.kapanisFiyati)}
                                        </td>
                                        <td className="text-right font-mono">
                                            <span className={stock.gunlukFark > 0 ? 'text-emerald-400' : stock.gunlukFark < 0 ? 'text-rose-400' : 'text-slate-400'}>
                                                {formatPercent(stock.gunlukFark)}
                                            </span>
                                        </td>
                                        <td className="text-right font-mono font-bold text-white">
                                            {stock.kaptanPuani}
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
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}
        </div>
    );
}

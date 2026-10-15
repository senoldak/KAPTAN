'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
    Factory
} from 'lucide-react';
import { Stock } from '@/types';
import { formatNumber } from '@/lib/utils';

export default function YatirimlariArtanlarPage() {
    const [stocks, setStocks] = useState<Stock[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await fetch('/api/stocks');
                const data = await response.json();
                if (data.stocks) setStocks(data.stocks);
            } catch (error) {
                console.error('Failed to load capex expansion dataset:', error);
            }
            setLoading(false);
        };
        fetchData();
    }, []);

    // Equities expanding asset and equity bases (Asset Growth >= 30% and Equity Growth >= 30%)
    const yatirimArtanlar = stocks
        .filter(s => s.aktifBuyume >= 30 && s.ozsermayeBuyume >= 30)
        .sort((a, b) => b.aktifBuyume - a.aktifBuyume);

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 rounded-xl border border-white/10 bg-slate-900/60 backdrop-blur-md">
                <div>
                    <div className="flex items-center gap-2 mb-1">
                        <Factory className="w-4 h-4 text-sky-400" />
                        <span className="text-[11px] font-mono tracking-wider uppercase text-sky-400 font-semibold">Capex & Capacity Expansion</span>
                    </div>
                    <h1 className="text-2xl font-bold tracking-tight text-white">Aggressively Investing & Expanding Equities</h1>
                    <p className="text-xs text-slate-400 mt-1">Companies accelerating capital expenditure with asset growth and book equity expansion exceeding 30% YoY.</p>
                </div>

                <div className="flex items-center gap-2 font-mono text-xs">
                    <span className="px-3 py-1.5 rounded bg-sky-500/10 border border-sky-500/30 text-sky-400 font-semibold">
                        {yatirimArtanlar.length} Expanding Companies
                    </span>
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
                                <th className="text-right">Asset Growth %</th>
                                <th className="text-right">Book Equity Growth %</th>
                                <th className="text-right">Revenue Growth %</th>
                                <th className="text-right">ROE %</th>
                                <th className="text-center">Compliance</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                            {loading ? (
                                <tr>
                                    <td colSpan={10} className="text-center py-12 text-slate-400 font-mono text-xs">
                                        Calculating capex expansion metrics...
                                    </td>
                                </tr>
                            ) : yatirimArtanlar.length === 0 ? (
                                <tr>
                                    <td colSpan={10} className="text-center py-12 text-slate-400 font-mono text-xs">
                                        No equities matched the specified expansion growth thresholds.
                                    </td>
                                </tr>
                            ) : (
                                yatirimArtanlar.map(stock => (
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
                                        <td className="text-right font-mono font-bold text-sky-400">
                                            {formatNumber(stock.aktifBuyume)}%
                                        </td>
                                        <td className="text-right font-mono font-bold text-emerald-400">
                                            {formatNumber(stock.ozsermayeBuyume)}%
                                        </td>
                                        <td className="text-right font-mono text-slate-300">
                                            {formatNumber(stock.netSatisBuyumeYillik)}%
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

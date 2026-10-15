'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
    ShieldCheck
} from 'lucide-react';
import { Stock } from '@/types';
import { formatNumber } from '@/lib/utils';

export default function ArindimasizlarPage() {
    const [stocks, setStocks] = useState<Stock[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await fetch('/api/stocks');
                const data = await response.json();
                if (data.stocks) setStocks(data.stocks);
            } catch (error) {
                console.error('Failed to load purification-exempt equities:', error);
            }
            setLoading(false);
        };
        fetchData();
    }, []);

    // Companies requiring zero or minimal purification
    const arindimasizlar = stocks
        .filter(s =>
            s.katilimOnay === 'UYGUN' &&
            s.uygunOlmayanVarlik <= 5 &&
            s.uygunOlmayanBorc <= 5 &&
            s.uygunOlmayanGelir <= 1
        )
        .sort((a, b) => b.kaptanPuani - a.kaptanPuani);

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 rounded-xl border border-white/10 bg-slate-900/60 backdrop-blur-md">
                <div>
                    <div className="flex items-center gap-2 mb-1">
                        <ShieldCheck className="w-4 h-4 text-emerald-400" />
                        <span className="text-[11px] font-mono tracking-wider uppercase text-emerald-400 font-semibold">Zero / Minimal Purification</span>
                    </div>
                    <h1 className="text-2xl font-bold tracking-tight text-white">Zero Purification Equities</h1>
                    <p className="text-xs text-slate-400 mt-1">Companies with near-zero interest revenue and debt (0%-5%), exempt from Islamic dividend purification mandates.</p>
                </div>

                <div className="flex items-center gap-2 font-mono text-xs">
                    <span className="px-3 py-1.5 rounded bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-semibold">
                        {arindimasizlar.length} Exemplary Equities
                    </span>
                </div>
            </div>

            {/* Explanatory Banner */}
            <div className="p-4 rounded-xl border border-white/10 bg-slate-900/40 text-xs font-mono text-slate-300">
                <span className="text-emerald-400 font-bold block mb-1">What is Dividend Purification Exemption?</span>
                <p className="text-slate-400 leading-relaxed">
                    Under standard Islamic finance criteria, investors in participating companies donate a minor portion of dividends to charities to purify incidental interest revenues. 
                    In this select universe, non-compliant income is below 1%, with interest-bearing debt and assets below 5%, eliminating the need for proactive dividend purification.
                </p>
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
                                <th className="text-right">Fair Value</th>
                                <th className="text-right">Non-Compliant Income %</th>
                                <th className="text-right">Interest Debt %</th>
                                <th className="text-right">ROE %</th>
                                <th className="text-center">Purification Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                            {loading ? (
                                <tr>
                                    <td colSpan={10} className="text-center py-12 text-slate-400 font-mono text-xs">
                                        Auditing purification ratios...
                                    </td>
                                </tr>
                            ) : arindimasizlar.length === 0 ? (
                                <tr>
                                    <td colSpan={10} className="text-center py-12 text-slate-400 font-mono text-xs">
                                        No equities matched the strict zero-purification threshold.
                                    </td>
                                </tr>
                            ) : (
                                arindimasizlar.map(stock => (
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
                                                {stock.kaptanPuani}
                                            </span>
                                        </td>
                                        <td className="text-right font-mono font-medium text-slate-300">
                                            ₺{formatNumber(stock.adilDeger)}
                                        </td>
                                        <td className="text-right font-mono text-emerald-400 font-bold">
                                            {formatNumber(stock.uygunOlmayanGelir)}%
                                        </td>
                                        <td className="text-right font-mono text-emerald-400 font-bold">
                                            {formatNumber(stock.uygunOlmayanBorc)}%
                                        </td>
                                        <td className="text-right font-mono text-emerald-400 font-semibold">
                                            {formatNumber(stock.roe)}%
                                        </td>
                                        <td className="text-center">
                                            <span className="badge-clean badge-positive">Exempt</span>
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

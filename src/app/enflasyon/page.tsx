'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
    Scale
} from 'lucide-react';
import { Stock } from '@/types';
import { formatNumber } from '@/lib/utils';

export default function EnflasyonMuhasebesiPage() {
    const [stocks, setStocks] = useState<Stock[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await fetch('/api/stocks');
                const data = await response.json();
                if (data.stocks) setStocks(data.stocks);
            } catch (error) {
                console.error('Failed to load inflation accounting dataset:', error);
            }
            setLoading(false);
        };
        fetchData();
    }, []);

    // Beneficiaries of inflation adjustment: Non-financial, high equity growth, sensible debt/equity
    const enflasyonPozitif = stocks
        .filter(s =>
            !['Bankacılık', 'Sigorta', 'Finansal Kiralama ve Faktoring'].includes(s.sektor) &&
            s.ozsermayeBuyume >= 20 &&
            s.kaptanPuani >= 55
        )
        .sort((a, b) => b.ozsermayeBuyume - a.ozsermayeBuyume);

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 rounded-xl border border-white/10 bg-slate-900/60 backdrop-blur-md">
                <div>
                    <div className="flex items-center gap-2 mb-1">
                        <Scale className="w-4 h-4 text-sky-400" />
                        <span className="text-[11px] font-mono tracking-wider uppercase text-sky-400 font-semibold">IAS 29 Inflation Accounting</span>
                    </div>
                    <h1 className="text-2xl font-bold tracking-tight text-white">Inflation Accounting Impact Analysis</h1>
                    <p className="text-xs text-slate-400 mt-1">Companies holding high non-monetary tangible assets and substantial equity capital avoiding real purchasing-power erosion.</p>
                </div>

                <div className="flex items-center gap-2 font-mono text-xs">
                    <span className="px-3 py-1.5 rounded bg-sky-500/10 border border-sky-500/30 text-sky-400 font-semibold">
                        {enflasyonPozitif.length} Structurally Positioned Equities
                    </span>
                </div>
            </div>

            {/* Educational Banner */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 rounded-xl border border-white/10 bg-slate-900/40 text-xs font-mono">
                <div className="space-y-1">
                    <span className="text-emerald-400 font-bold block">Positive Real Protectors</span>
                    <p className="text-slate-400 leading-relaxed">
                        Industrial producers with high property, plant, equipment (PP&E), and inventories index their book value upward, safeguarding real shareholder equity against high inflation.
                    </p>
                </div>
                <div className="space-y-1">
                    <span className="text-rose-400 font-bold block">Monetary Asset Drag</span>
                    <p className="text-slate-400 leading-relaxed">
                        Firms hoarding uninvested cash or unindexed bond receivables register monetary losses under inflation adjustment standards due to currency depreciation.
                    </p>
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
                                <th className="text-right">Book Equity Growth %</th>
                                <th className="text-right">Debt / Equity %</th>
                                <th className="text-right">ROE %</th>
                                <th className="text-right">P/B</th>
                                <th className="text-center">Compliance</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                            {loading ? (
                                <tr>
                                    <td colSpan={10} className="text-center py-12 text-slate-400 font-mono text-xs">
                                        Auditing inflation accounting metrics...
                                    </td>
                                </tr>
                            ) : enflasyonPozitif.length === 0 ? (
                                <tr>
                                    <td colSpan={10} className="text-center py-12 text-slate-400 font-mono text-xs">
                                        No equities matched the specified inflation resilience criteria.
                                    </td>
                                </tr>
                            ) : (
                                enflasyonPozitif.map(stock => (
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
                                        <td className="text-right font-mono font-bold text-emerald-400">
                                            {formatNumber(stock.ozsermayeBuyume)}%
                                        </td>
                                        <td className="text-right font-mono text-slate-300">
                                            {formatNumber(stock.borcKaynakOrani)}%
                                        </td>
                                        <td className="text-right font-mono text-emerald-400 font-semibold">
                                            {formatNumber(stock.roe)}%
                                        </td>
                                        <td className="text-right font-mono text-slate-300">
                                            {stock.pddd > 0 ? stock.pddd.toFixed(2) : '—'}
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

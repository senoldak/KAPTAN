'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
    LayoutDashboard,
    Bookmark,
    Building,
    PieChart,
    Compass,
    Activity,
    Layers,
    ShieldCheck,
    TrendingUp,
    Percent,
    Factory,
    Scale,
    Target,
} from 'lucide-react';

interface NavSection {
    title: string;
    items: {
        name: string;
        href: string;
        icon: React.ComponentType<{ className?: string }>;
    }[];
}

const navSections: NavSection[] = [
    {
        title: 'Market & Screening',
        items: [
            { name: 'Terminal Overview', href: '/', icon: LayoutDashboard },
            { name: 'Watchlist', href: '/watchlist', icon: Bookmark },
            { name: 'All Equities (546)', href: '/sirketler', icon: Building },
            { name: 'Sector Analytics', href: '/sektorler', icon: PieChart },
        ]
    },
    {
        title: 'Kaptan Models',
        items: [
            { name: 'Kaptan Portfolio', href: '/kaptan-portfoyu', icon: Compass },
            { name: 'Scoring Engine', href: '/puanlama', icon: Activity },
            { name: 'DuPont Decomposition', href: '/dupont', icon: Layers },
            { name: 'Strategy Screeners', href: '/stratejiler', icon: Target },
        ]
    },
    {
        title: 'Participation & Valuation',
        items: [
            { name: 'Participation Compliant', href: '/katilim', icon: ShieldCheck },
            { name: 'Zero Purification Assets', href: '/arindimasizlar', icon: ShieldCheck },
            { name: 'Dividend & Multiples', href: '/temettu-fk', icon: Percent },
            { name: 'Consistent Profitability', href: '/istikrarli-kar', icon: TrendingUp },
            { name: 'Expanding Capex', href: '/yatirimlar-artan', icon: Factory },
            { name: 'Inflation Accounting', href: '/enflasyon', icon: Scale },
        ]
    }
];

export default function Sidebar() {
    const pathname = usePathname();

    return (
        <aside className="fixed left-0 top-0 bottom-0 w-[270px] bg-[#0c121e] border-r border-[rgba(255,255,255,0.08)] flex flex-col z-30 select-none">
            {/* Header Brand */}
            <div className="h-[60px] px-5 flex items-center gap-3 border-b border-[rgba(255,255,255,0.08)]">
                <div className="w-8 h-8 rounded bg-gradient-to-tr from-sky-600 to-cyan-400 flex items-center justify-center font-bold text-white text-sm tracking-wider">
                    K
                </div>
                <div>
                    <span className="font-bold text-sm tracking-wide text-white block">KAPTAN</span>
                    <span className="text-[10px] text-slate-400 tracking-wider uppercase block font-mono">BIST TERMINAL</span>
                </div>
            </div>

            {/* Nav Sections */}
            <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-6">
                {navSections.map((section, idx) => (
                    <div key={idx} className="space-y-1">
                        <div className="px-3 pb-1 text-[10px] font-semibold tracking-wider text-slate-400 uppercase">
                            {section.title}
                        </div>
                        {section.items.map((item) => {
                            const Icon = item.icon;
                            const isActive = pathname === item.href;
                            return (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    className={`flex items-center gap-3 px-3 py-2 rounded text-xs font-medium transition-all ${
                                        isActive
                                            ? 'bg-sky-500/15 text-sky-400 font-semibold border border-sky-500/30'
                                            : 'text-slate-400 hover:text-slate-200 hover:bg-white/[0.04]'
                                    }`}
                                >
                                    <Icon className={`w-4 h-4 ${isActive ? 'text-sky-400' : 'text-slate-400'}`} />
                                    <span>{item.name}</span>
                                </Link>
                            );
                        })}
                    </div>
                ))}
            </nav>

            {/* Footer Status */}
            <div className="p-4 border-t border-[rgba(255,255,255,0.08)] bg-[#090d16]/50">
                <div className="flex items-center justify-between text-[11px] text-slate-400 font-mono">
                    <span className="flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                        BIST ONLINE
                    </span>
                    <span>546 EQUITIES</span>
                </div>
            </div>
        </aside>
    );
}

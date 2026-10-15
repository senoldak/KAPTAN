import { FilterStrategy } from '@/types';

export const STRATEGIES: FilterStrategy[] = [
    {
        id: 'value',
        name: 'Deep Value Equity',
        description: 'Low valuation multiples coupled with solid capital return',
        icon: '',
        criteria: [
            { field: 'fk', operator: '<', value: 10, label: 'P/E < 10x' },
            { field: 'pddd', operator: '<', value: 1.5, label: 'P/B < 1.5x' },
            { field: 'roe', operator: '>', value: 10, label: 'ROE > 10%' },
        ],
    },
    {
        id: 'growth',
        name: 'High Growth',
        description: 'Fast expanding net earnings with attractive growth ratios',
        icon: '',
        criteria: [
            { field: 'netKarBuyumeYillik', operator: '>', value: 30, label: 'Net Income Growth > 30%' },
            { field: 'pegOrani', operator: '<', value: 1, label: 'PEG < 1.0x' },
        ],
    },
    {
        id: 'momentum',
        name: 'Earnings Momentum',
        description: 'Accelerating financial metrics with strong return on capital',
        icon: '',
        criteria: [
            { field: 'netKarBuyumeYillik', operator: '>', value: 20, label: 'Net Income Growth > 20%' },
            { field: 'roe', operator: '>', value: 15, label: 'ROE > 15%' },
        ],
    },
    {
        id: 'quality',
        name: 'Quality Factor Leaders',
        description: 'Institutional-grade balance sheets and composite scores',
        icon: '',
        criteria: [
            { field: 'kaptanPuani', operator: '>', value: 70, label: 'Kaptan Score > 70' },
            { field: 'bilancoPuani', operator: '>', value: 70, label: 'Balance Sheet Score > 70' },
        ],
    },
    {
        id: 'katilim',
        name: 'Participation Finance',
        description: 'Screened against BIST Islamic financial index criteria',
        icon: '',
        criteria: [
            { field: 'katilimOnay', operator: '==', value: 'UYGUN', label: 'Participation Compliant' },
        ],
    },
    {
        id: 'dividend',
        name: 'High Dividend Yield',
        description: 'Generous shareholder cash distributions and dividend yield',
        icon: '',
        criteria: [
            { field: 'temettuVerimi', operator: '>', value: 5, label: 'Dividend Yield > 5%' },
        ],
    },
    {
        id: 'lowDebt',
        name: 'Conservative Leverage',
        description: 'Substantial liquidity reserves and low debt obligations',
        icon: '',
        criteria: [
            { field: 'borcKaynakOrani', operator: '<', value: 50, label: 'Debt/Equity < 50%' },
            { field: 'cariOran', operator: '>', value: 2, label: 'Current Ratio > 2.0x' },
        ],
    },
    {
        id: 'exporter',
        name: 'FX Revenue / Exporters',
        description: 'Significant export volume providing FX revenue protection',
        icon: '',
        criteria: [
            { field: 'ihracatOrani', operator: '>', value: 50, label: 'Export Ratio > 50%' },
        ],
    },
    {
        id: 'inflation',
        name: 'Inflation Resilient',
        description: 'Superior pricing power and real equity returns',
        icon: '',
        criteria: [
            { field: 'roe', operator: '>', value: 15, label: 'ROE > 15%' },
        ],
    },
    {
        id: 'consensus',
        name: 'Analyst Target Upside',
        description: 'Consensus target price upside potential',
        icon: '',
        criteria: [
            { field: 'ortalamaGetiriPotansiyeli', operator: '>', value: 20, label: 'Upside Potential > 20%' },
        ],
    },
];

export function getStrategyById(id: string): FilterStrategy | undefined {
    return STRATEGIES.find((s) => s.id === id);
}

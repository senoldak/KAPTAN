import { NextResponse } from 'next/server';
import stocksData from '@/data/stocks.json';
import financialsData from '@/data/financials.json';

export async function GET(request: Request) {
    try {
        const { searchParams } = new URL(request.url);
        const symbolParam = searchParams.get('symbol');

        // CASE 1: Single Equity Details
        if (symbolParam) {
            const symbol = symbolParam.toUpperCase();
            const finMap = financialsData as Record<string, any>;
            const stock = finMap[symbol] || stocksData.find((s: any) => s.kod === symbol);

            if (!stock) {
                return NextResponse.json({ error: 'Equity not found.' }, { status: 404 });
            }

            return NextResponse.json({
                stock,
                source: 'database'
            });
        }

        // CASE 2: All Equities
        return NextResponse.json({
            stocks: stocksData,
            total: stocksData.length,
            lastUpdate: new Date().toISOString(),
            source: 'database'
        });

    } catch (error) {
        console.error('API Error:', error);
        return NextResponse.json({ error: 'Internal server error while processing request.' }, { status: 500 });
    }
}

import { Stock, SectorAverages } from '@/types';

// ========================================
// STOCK DATA SERVICE - CLIENT API ADAPTER
// ========================================

export class StockDataService {
    private cache: Map<string, { data: Stock[]; timestamp: number }> = new Map();
    private cacheTimeout = 5 * 60 * 1000; // 5 minutes

    // Fetch all equities
    async getAllStocks(): Promise<Stock[]> {
        const cached = this.cache.get('all');
        if (cached && Date.now() - cached.timestamp < this.cacheTimeout) {
            return cached.data;
        }

        try {
            const response = await fetch('/api/stocks');
            const data = await response.json();

            if (data.stocks) {
                this.cache.set('all', { data: data.stocks, timestamp: Date.now() });
                return data.stocks;
            }
            return [];
        } catch (error) {
            console.error('Stock fetch error:', error);
            return [];
        }
    }

    // Fetch single equity detail
    async getStock(kod: string): Promise<Stock | null> {
        try {
            const response = await fetch(`/api/stocks?symbol=${kod}`);
            const data = await response.json();
            return data.stock || null;
        } catch (error) {
            console.error('Stock detail fetch error:', error);
            return null;
        }
    }

    // Clear local cache
    clearCache(): void {
        this.cache.clear();
    }
}

// Singleton instance
export const stockService = new StockDataService();

// React Hook helper
export function useStockData() {
    return {
        getAllStocks: () => stockService.getAllStocks(),
        getStock: (kod: string) => stockService.getStock(kod),
        refreshData: () => stockService.clearCache(),
    };
}

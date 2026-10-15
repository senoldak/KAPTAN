// Watchlist yönetimi - LocalStorage tabanlı

const WATCHLIST_KEY = 'hisseni-sor-watchlist';

export function getWatchlist(): string[] {
 if (typeof window === 'undefined') return [];
 try {
 const data = localStorage.getItem(WATCHLIST_KEY);
 return data ? JSON.parse(data) : [];
 } catch {
 return [];
 }
}

export function addToWatchlist(kod: string): string[] {
 const current = getWatchlist();
 if (!current.includes(kod.toUpperCase())) {
 const updated = [...current, kod.toUpperCase()];
 localStorage.setItem(WATCHLIST_KEY, JSON.stringify(updated));
 return updated;
 }
 return current;
}

export function removeFromWatchlist(kod: string): string[] {
 const current = getWatchlist();
 const updated = current.filter(k => k !== kod.toUpperCase());
 localStorage.setItem(WATCHLIST_KEY, JSON.stringify(updated));
 return updated;
}

export function isInWatchlist(kod: string): boolean {
 return getWatchlist().includes(kod.toUpperCase());
}

export function clearWatchlist(): void {
 localStorage.removeItem(WATCHLIST_KEY);
}

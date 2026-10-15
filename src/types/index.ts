// ========================================
// HİSSENİ SOR - TYPE DEFINITIONS
// ========================================

// Ana Hisse Veri Yapısı (132 Metrik)
export interface Stock {
 // Temel Bilgiler
 sno: number;
 kod: string;
 sirketAdi: string;
 sektor: string;
 kapanisFiyati: number;
 gunlukFark: number;

 // Değerleme
 adilDeger: number;
 potansiyel: number;
 kaptanPuani: number;
 dupontPuani: number;
 bilancoPuani: number;
 halkaAciklikOrani: number;

 // Likidite Oranları
 cariOran: number;
 likitOran: number;
 nakitOran: number;
 donenVarlikAktif: number;

 // Karlılık Oranları
 roa: number;
 roe: number;
 brutKarMarji: number;
 esasFaaliyetKarMarji: number;
 favokCeyrek: number;
 favokYillik: number;
 favokMarjiCeyrek: number;
 favokMarjiYillik: number;
 netKarMarjiCeyrek: number;
 netKarMarjiYillik: number;
 finansmanGiderNetSatis: number;

 // Değerleme Multipleleri
 firmaDegeri: number;
 firmaDegeriDefterDegeri: number;
 firmaDegeriFavok: number;
 firmaDegeriNetSatis: number;
 fiyatNakitAkis: number;
 fk: number; // P/E
 halkaAcikPiyasaDegeri: number;
 hisseBasinaKar: number;
 piyasaDegeri: number;
 piyasaDegeriAktifler: number;
 piyasaDegeriEsasFaaliyetKari: number;
 pddd: number; // P/B

 // Büyüme Oranları
 aktifBuyume: number;
 favokBuyumeYillik: number;
 favokBuyumeCeyrek: number;
 netKarBuyumeYillik: number;
 netKarBuyumeCeyrek: number;
 netSatisBuyumeYillik: number;
 netSatisBuyumeCeyrek: number;
 ozsermayeBuyume: number;

 // Borçlanma Oranları
 borcKaynakOrani: number;
 netBorcFavok: number;
 maliBorcAktif: number;
 maliBorcOzsermaye: number;
 kisaVadeBorcAktif: number;
 kisaVadeBorcOzsermaye: number;

 // Verimlilik
 pegOrani: number;
 roic: number;
 roce: number;
 temettuVerimi: number;
 aktifDevirHizi: number;
 alacakDevirHizi: number;
 stokDevirHizi: number;
 ihracatOrani: number;

 // Katılım Finans
 katilimOnay: KatilimStatus;
 uygunOlmayanVarlik: number;
 uygunOlmayanBorc: number;
 uygunOlmayanGelir: number;



 // Aracı Kurum
 hedefFiyatKurumSayisi: number;
 ortalamaHedefFiyat: number;
 ortalamaGetiriPotansiyeli: number;
 portfoyundeBulunanFonSayisi: number;

 // Bilanço Kalemleri (Milyon TL)
 aktifler: number;
 ozsermaye: number;
 netSatislarYillik: number;
 netKarYillik: number;
 maddiDuranVarliklar: number;
 yabanciParaNetPozisyonu: number;

 // Özel Metrikler
 sharpNetKarMarji: number;
 yatirimArtis: number;
 maddiDuranVarlikAktif: number;
}

// Katılım Durumu
export type KatilimStatus = 'UYGUN' | 'UYGUN DEĞİL' | 'BELİRSİZ';

// Puanlama Sonucu
export interface ScoringResult {
 kaptanPuani: number;
 dupontPuani: number;
 bilancoPuani: number;

 components: {
 degerlemeSkor: number;
 karlilikSkor: number;
 buyumeSkor: number;
 maliYapiSkor: number;
 verimlilikSkor: number;
 };
}

// Sektör Ortalamaları
export interface SectorAverages {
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
 aktifDevirHiziMedian: number;
}

// Filtre Stratejisi
export interface FilterStrategy {
 id: string;
 name: string;
 description: string;
 icon: string;
 criteria: FilterCriteria[];
}

export interface FilterCriteria {
 field: keyof Stock;
 operator: '>' | '<' | '>=' | '<=' | '==' | '!=' | 'includes';
 value: number | string;
 sectorRelative?: boolean;
 label?: string;
}

// Stock List Response
export interface StockListResponse {
 data: Stock[];
 total: number;
 page: number;
 pageSize: number;
}



// Kaptan Portföy Hissesi
export interface KaptanPortfoyItem {
 kod: string;
 sirketAdi: string;
 sektor: string;
 katilimOnay: KatilimStatus;
 kapanisFiyati: number;
 adilDeger: number;
 potansiyel: number;
 kaptanPuani: number;
 pegOrani: number;
 fk: number;
 sektorFk: number;
 sharpNetKarMarji: number;
 roe: number;
 borcKaynakOrani: number;
 cariOran: number;

}

// Arındırmasız (Tamamen Helal) Hisse
export interface ArindirmasizHisse {
 kod: string;
 sirketAdi: string;
 sektor: string;
 kapanisFiyati: number;
 kaptanPuani: number;
 dupontPuani: number;
 bilancoPuani: number;

}

// Aracı Kurum Hedef
export interface AraciKurumHedef {
 kod: string;
 sektor: string;
 hedefFiyatVerenKurumSayisi: number;
 ortalamaHedefFiyat: number;
 ortalamaGetiriPotansiyeli: number;
 portfoyundeBulunanFonSayisi: number;
 fonlar: string[];
}

// Örnek Analiz
export interface OrnekAnaliz {
 sno: number;
 katilimOnay: KatilimStatus;
 kod: string;
 sektor: string;
 analizTarihi: string;
 analizFiyati: number;
 kapanis: number;
 karZarar: number;
 haftalikDegisim: number;
 aylikDegisim: number;
 yillikDegisim: number;
}

// UI State Types
export interface FilterState {
 search: string;
 sektor: string | null;
 katilimOnly: boolean;
 minKaptanPuani: number | null;
 maxFk: number | null;
 sortBy: keyof Stock;
 sortOrder: 'asc' | 'desc';
}

export interface PaginationState {
 page: number;
 pageSize: number;
 total: number;
}

// Score Level
export type ScoreLevel = 'excellent' | 'good' | 'average' | 'poor';

export function getScoreLevel(score: number): ScoreLevel {
 if (score >= 80) return 'excellent';
 if (score >= 60) return 'good';
 if (score >= 40) return 'average';
 return 'poor';
}

export function getScoreColor(score: number): string {
 const level = getScoreLevel(score);
 switch (level) {
 case 'excellent': return 'var(--green-500)';
 case 'good': return 'var(--primary-500)';
 case 'average': return 'var(--amber-500)';
 case 'poor': return 'var(--red-500)';
 }
}

// Sektör Listesi
export const SEKTORLER = [
 'Bankacılık',
 'Sigorta',
 'Finansal Kiralama ve Faktoring',
 'Holding ve Yatırım',
 'GMYO',
 'Çimento',
 'İnşaat ve Bayındırlık',
 'Demir Çelik Metal Ana',
 'Demir Çelik Metal Eşya Makine',
 'Elektrik',
 'Elektronik',
 'Taşıt Araçları',
 'Ana Metal Sanayi',
 'Metal Eşya Makine',
 'Taş Toprak',
 'Kimya Petrol Plastik',
 'Cam ve Cam Ürünleri',
 'Orman Kağıt Basım',
 'Tekstil Deri',
 'Gıda İçecek',
 'Ticaret',
 'Turizm',
 'Ulaştırma',
 'Haberleşme',
 'Spor',
 'Teknoloji',
 'Eğitim Sağlık',
 'Yazılım',
 'İletişim',
 'Bilişim',
 'Perakende Ticaret',
 'Havayolu Taşımacılığı',
 'Deniz Taşımacılığı',
 'Kara Taşımacılığı',
 'Elektrikli Ev Aletleri',
 'Otomotiv',
 'Madencilik',
 'Enerji',
 'İmalat Sanayi',
 'Gübre',
 'Kuyumculuk',
 'Sebze Meyve',
 'Et ve Ürünleri',
 'Su Ürünleri',
 'Mobilya',
 'Savunma',
 'Ambalaj',
 'Boya',
 'İlaç',
 'Restoran ve Lokanta',
 'Diğer',
] as const;

export type Sektor = typeof SEKTORLER[number];

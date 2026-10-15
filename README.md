# KAPTAN Terminal - BIST Fundamental Equity Research & Valuation

An institutional-grade, Bloomberg/TradingView styled fundamental equity research terminal designed for **Borsa Istanbul (BIST)**. KAPTAN delivers multi-factor quantitative scores, DuPont return-on-equity decomposition, intrinsic fair value estimation, and Islamic Participation finance screening across 546 publicly traded equities.

---

## Key Highlights

- **Complete BIST Universe (546 Equities)**: Comprehensive dataset containing live prices, market caps, balance sheet items, and profitability metrics.
- **Kaptan Quantitative Valuation Score**: Proprietary composite rating (0–100) weighing P/E, P/B, EV/EBITDA multiples (30%), ROE & profit margins (25%), revenue & net income growth (25%), and balance sheet solvency (20%).
- **DuPont ROE Decomposition**: Deconstructs shareholder return into three distinct operational drivers: Net Profit Margin, Asset Turnover, and Financial Leverage equity multipliers.
- **Islamic Participation Finance Screening**: Real-time compliance audit checking interest-bearing debt (&le;33%), non-compliant financial assets (&le;33%), and impermissible revenues (&le;5%) according to participation index standards.
- **Zero Purification Screener**: Pinpoints equities with near-zero interest exposure (&le;1% non-compliant income, &le;5% debt/assets), eliminating dividend purification obligations.
- **Standalone Architecture**: Zero reliance on external Excel spreadsheets or Python runtime scrapers. All data is structured in standalone JSON fixtures and served via Next.js App Router APIs.
- **Institutional Dark Theme**: Tailored Bloomberg terminal aesthetic using tabular numerals, slate palettes, and clean status indicators without emoji glyphs.

---

## Architecture & Technology Stack

- **Framework**: Next.js 16 (App Router, Turbopack)
- **UI & Components**: React 19, Lucide React Icons
- **Styling**: TailwindCSS v4 with custom dark terminal design system
- **Data Engine**: JSON-backed static datasets (`stocks.json`, `financials.json`) with client-side caching
- **Language**: TypeScript 5 (Strict Mode)

---

## Project Structure

```text
hisseni-sor/
├── public/                 # Static assets and icons
├── src/
│   ├── app/                # Next.js App Router pages
│   │   ├── api/            # REST API endpoints (/api/stocks)
│   │   ├── arindimasizlar/ # Zero dividend purification screener
│   │   ├── dupont/         # DuPont ROE decomposition engine
│   │   ├── enflasyon/      # IAS 29 inflation accounting impact analysis
│   │   ├── hisse/[kod]/    # Individual equity financial breakdown
│   │   ├── istikrarli-kar/ # Consistent high profitability equities
│   │   ├── kaptan-portfoyu/# Curated algorithmic portfolio baskets
│   │   ├── katilim/        # Islamic Participation compliance audit
│   │   ├── puanlama/       # Scoring engine documentation & top ranks
│   │   ├── sektorler/      # Sector analytics & valuation medians
│   │   ├── sirketler/      # Full equity directory with CSV export
│   │   ├── stratejiler/    # Pre-built quantitative strategy screeners
│   │   ├── temettu-fk/     # Dividend yield vs. valuation multiples
│   │   ├── watchlist/      # LocalStorage-backed equity watchlist
│   │   ├── globals.css     # Institutional terminal styles & tokens
│   │   ├── layout.tsx      # Terminal root layout (sidebar + header)
│   │   └── page.tsx        # Terminal dashboard overview
│   ├── components/
│   │   └── layout/         # Persistent Header and Sidebar navigation
│   ├── data/
│   │   ├── stocks.json     # Primary dataset for 546 BIST equities
│   │   ├── financials.json # Detailed financial statement mappings
│   │   └── strategies.ts   # Quantitative strategy rules & criteria
│   ├── lib/
│   │   ├── stock-service.ts# Client API service with caching
│   │   ├── utils.ts        # Formatting & mathematical helpers
│   │   └── watchlist.ts    # Watchlist local storage manager
│   └── types/
│       └── index.ts        # TypeScript data contracts & schemas
├── .gitignore              # Repository exclusion rules
├── LICENSE                 # MIT License
├── package.json            # Dependencies & build scripts
├── postcss.config.mjs      # PostCSS configuration
├── README.md               # Repository documentation
└── tsconfig.json           # TypeScript configuration
```

---

## Getting Started

### Prerequisites

- **Node.js**: `v20.x` or higher
- **Package Manager**: `npm` (v10+), `pnpm`, or `yarn`

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/senoldak/KAPTAN.git
   cd hisseni-sor
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to:
   ```text
   http://localhost:3000
   ```

---

## Build & Production

To create an optimized production build:

```bash
npm run build
```

To run the production build locally:

```bash
npm run start
```

To run ESLint code verification:

```bash
npm run lint
```

---

## License

This project is licensed under the [MIT License](LICENSE).

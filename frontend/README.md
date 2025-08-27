# Pyth Price Monitor Frontend

Frontend application for interacting with the Solana price monitoring program through Pyth Network.

## Features

- Create price monitors for 25+ assets (BTC, ETH, SOL, USDC, BNB, XRP, ADA, DOGE, MATIC, DOT, LTC, AVAX, LINK, UNI, ATOM, ETC, FIL, NEAR, ALGO, VET and more)
- Configure threshold values for alerts
- View current prices and change history
- Manage monitor status (active/inactive)
- Integration with Pyth Network for real-time price data
- Internationalization support (English and Russian)
- Responsive design with Tailwind CSS

## Technologies

- React 19
- TypeScript
- Solana Web3.js
- Anchor Framework 0.31.1
- Tailwind CSS
- Vite
- i18next for internationalization

## Installation and Setup

```bash
# Install dependencies
npm install

# Run in development mode
npm run dev

# Build for production
npm run build

# Preview build
npm run preview
```

## Project Structure

```
src/
├── components/          # React components
│   ├── PriceMonitor.tsx    # Main monitor component
│   ├── AssetSelector.tsx   # Asset selection
│   ├── ThresholdInput.tsx  # Threshold input
│   ├── PriceDisplay.tsx    # Price display
│   ├── ExistingMonitors.tsx # Monitor management
│   ├── WalletConnect.tsx   # Wallet connection
│   ├── WalletInstructions.tsx # Wallet setup guide
│   └── LanguageSwitcher.tsx # Language selection
├── hooks/              # React hooks
│   ├── useSolana.ts        # Solana integration
│   └── usePriceMonitor.ts  # Monitor management
├── utils/              # Utilities
│   ├── constants.ts        # Constants and configuration
│   └── solana.ts          # Solana utilities
├── types/              # TypeScript types
│   ├── index.ts           # Main types
│   └── pyth_price_monitor.ts # Generated types
├── locales/            # i18n translations
│   ├── en.json            # English translations
│   └── ru.json            # Russian translations
├── i18n.ts             # i18n configuration
└── App.tsx             # Main component
```

## Configuration

Before running, ensure:

1. Solana CLI is installed
2. Solana wallet is configured
3. Program is deployed on devnet
4. All dependencies are installed

## 🚀 Wallet Connection

### Step 1: Install Wallet

Choose one of the supported wallets:

- **Phantom** (👻) - [phantom.app](https://phantom.app/) - Most popular Solana wallet
- **Solflare** (🔥) - [solflare.com](https://solflare.com/) - Fast and secure wallet
- **Backpack** (🎒) - [backpack.app](https://backpack.app/) - Developer wallet
- **Glow** (✨) - [glow.app](https://glow.app/) - Simple and elegant wallet

### Step 2: Wallet Setup

1. Install browser extension
2. Create new wallet or import existing one
3. **Important**: Switch to Solana Devnet for testing
4. Get test SOL through Solana Faucet

### Step 3: Connect to Application

1. Open application in browser
2. Click "Connect Wallet" button
3. Select your wallet from the list
4. Confirm connection in wallet

### Get Test SOL

For Devnet testing, you'll need test SOL:

```bash
# Install Solana CLI
sh -c "$(curl -sSfL https://release.solana.com/stable/install)"

# Configure wallet
solana config set --url devnet

# Get test SOL
solana airdrop 2
```

## Supported Assets

The application supports 25+ cryptocurrency assets including:

- **SOL/USD** - Solana
- **BTC/USD** - Bitcoin
- **ETH/USD** - Ethereum
- **USDC/USD** - USD Coin
- **BNB/USD** - Binance Coin
- **XRP/USD** - Ripple
- **ADA/USD** - Cardano
- **DOGE/USD** - Dogecoin
- **MATIC/USD** - Polygon
- **DOT/USD** - Polkadot
- **LTC/USD** - Litecoin
- **AVAX/USD** - Avalanche
- **LINK/USD** - Chainlink
- **UNI/USD** - Uniswap
- **ATOM/USD** - Cosmos
- **ETC/USD** - Ethereum Classic
- **FIL/USD** - Filecoin
- **NEAR/USD** - NEAR Protocol
- **ALGO/USD** - Algorand
- **VET/USD** - VeChain

## Internationalization (i18n)

The application supports multiple languages:

- **English** - Default language
- **Russian** - Full translation support

Language switching is available through the LanguageSwitcher component.

## Docker Support

The application includes Docker configuration for easy deployment:

```bash
# Simple deployment
docker-compose up -d

# Development mode
docker-compose -f docker-compose.dev.yml up -d

# Production mode
docker-compose -f docker-compose.prod.yml up -d
```

## Deployment

The application can be deployed on:
- Vercel
- Netlify
- GitHub Pages
- Any static hosting service

## Development

### Code Quality

- ESLint configuration for code quality
- Prettier for code formatting
- TypeScript for type safety

### Building

```bash
# Development build
npm run dev

# Production build
npm run build

# Lint code
npm run lint
```

## License

MIT
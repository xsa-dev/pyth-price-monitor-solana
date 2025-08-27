# Pyth Price Monitor - Solana dApp

A full-featured decentralized application for on-chain cryptocurrency price monitoring through Pyth Network on the Solana blockchain.

## 🚀 Project Description

Pyth Price Monitor is an innovative dApp that allows users to create personal price monitors for various crypto assets, receive notifications when threshold values are reached, and track price changes in real-time.

### Key Features:
- **Real-time price monitoring** through Pyth Network Oracle
- **Personal monitors** for each user using PDAs
- **Configurable alerts** with upper and lower threshold values
- **Support for 25+ assets**: SOL, BTC, ETH, USDC, BNB, XRP, ADA, DOGE, MATIC, DOT, LTC, AVAX, LINK, UNI, ATOM, ETC, FIL, NEAR, ALGO, VET and more
- **Modern React frontend** with Solana wallet integration
- **Secure architecture** with access control verification

## 🏗️ Architecture

### Backend (Solana Program)
- **Anchor Framework 0.31.1** for Solana program development
- **Pyth Network Integration** for real-time price data
- **PDA (Program Derived Address)** for user data isolation
- **Rust** for smart contract implementation

### Frontend
- **React 19** with TypeScript for modern UI
- **Tailwind CSS** for styling
- **Solana Web3.js** for blockchain interaction
- **Wallet Adapters** for wallet integration
- **i18n support** for English and Russian languages

## 📁 Project Structure

```
program-xsa-dev/
├── anchor_project/                 # Solana program
│   ├── pyth_price_monitor/        # Main program
│   │   ├── programs/              # Rust program code
│   │   ├── tests/                 # TypeScript tests
│   │   ├── Anchor.toml            # Anchor configuration
│   │   └── Cargo.toml             # Rust dependencies
│   └── README.md                  # Program documentation
├── frontend/                      # React frontend
│   ├── src/
│   │   ├── components/            # React components
│   │   ├── hooks/                 # React hooks
│   │   ├── types/                 # TypeScript types
│   │   ├── utils/                 # Utilities
│   │   ├── locales/               # i18n translations
│   │   └── App.tsx                # Main component
│   ├── package.json               # Node.js dependencies
│   └── README.md                  # Frontend documentation
├── PROJECT_DESCRIPTION.md         # Complete project description
└── README.md                      # This file
```

## 🛠️ Technologies

### Blockchain
- **Solana** - High-performance blockchain
- **Anchor Framework 0.31.1** - Framework for Solana program development
- **Pyth Network** - Decentralized oracle for price data

### Frontend
- **React 19** - Modern UI library
- **TypeScript** - Typed JavaScript
- **Tailwind CSS** - Utility-first CSS framework
- **Vite** - Fast build tool

### Solana Integration
- **@solana/web3.js** - JavaScript API for Solana
- **@coral-xyz/anchor** - TypeScript SDK for Anchor
- **Wallet Adapters** - Wallet integration

## 🚀 Quick Start

### Prerequisites
1. **Node.js** 18+ and npm/yarn
2. **Rust** (latest stable version)
3. **Solana CLI** (latest version)
4. **Anchor CLI** 0.31.1

### Installation

```bash
# Clone repository
git clone <repository-url>
cd program-xsa-dev

# Install frontend dependencies
cd frontend
npm install

# Install Solana program dependencies
cd ../anchor_project/pyth_price_monitor
yarn install
```

### Run Frontend

```bash
cd frontend
npm run dev
```

Frontend will be available at: http://localhost:5173

### Build and Test Solana Program

```bash
cd anchor_project/pyth_price_monitor

# Build program
anchor build

# Run tests
anchor test

# Deploy to devnet
anchor deploy --provider.cluster devnet
```

## 📱 Using the dApp

1. **Connect Wallet**
   - Open application in browser
   - Connect Solana wallet (Phantom, Solflare)

2. **Select Asset**
   - Choose crypto asset for monitoring
   - Available assets: SOL, BTC, ETH, USDC, BNB, XRP, ADA, DOGE, MATIC, DOT, LTC, AVAX, LINK, UNI, ATOM, ETC, FIL, NEAR, ALGO, VET and more

3. **Configure Monitor**
   - Set threshold values for alerts
   - Create personal price monitor

4. **Monitoring**
   - Track price changes in real-time
   - Receive notifications when thresholds are reached

## 🔧 Configuration

### Solana Network
By default, the application is configured for **devnet**. To change to mainnet:

1. Update `SOLANA_NETWORK` in `frontend/src/utils/constants.ts`
2. Change `cluster` in `anchor_project/pyth_price_monitor/Anchor.toml`

### Pyth Network
The application is integrated with Pyth Network devnet feeds for 25+ assets including:
- SOL/USD: `J83w4HKfqxwcq3BEMMkPFSppX3gqekLyLJBexebFVkix`
- BTC/USD: `HovQMDrbAgAYPCmHVSrezcSmkMtXSSUsLDFANExrZh2J`
- ETH/USD: `EdVCmQ9FSPcVe5YySXDPCRmc8aDQLKJ9xvYBMZPie1Vw`
- USDC/USD: `8GWTTbNiXdmyZREXbjsZBmCRuzdPrW55dnZGDkTRjWvb`

## 🧪 Testing

### Frontend Tests
```bash
cd frontend
npm run test
```

### Solana Program Tests
```bash
cd anchor_project/pyth_price_monitor
anchor test
```

Tests cover:
- ✅ Happy path scenarios
- ✅ Error handling
- ✅ Authorization checks
- ✅ PDA operations

## 🚀 Deployment

### Frontend
```bash
cd frontend
npm run build
```

Built files in `dist/` folder can be deployed on:
- Vercel
- Netlify
- GitHub Pages
- Any static hosting

### Solana Program
```bash
cd anchor_project/pyth_price_monitor

# Devnet
anchor deploy --provider.cluster devnet

# Mainnet
anchor deploy --provider.cluster mainnet-beta
```

## 🔒 Security

- **PDA Isolation** - Each user has unique monitor
- **Authorization Checks** - Access control verification for all operations
- **Input Validation** - Input data validation
- **Oracle Integration** - Verified Pyth Network Oracle usage

## 📈 Performance

- **Efficient PDA Derivation** - Optimized address computation
- **Minimal Storage** - Compact data structure
- **Batch Operations** - Group operation capability
- **Lazy Loading** - On-demand data loading

## 🚧 Project Development

### Planned Improvements
- [ ] Multiple asset monitoring
- [ ] Push notifications and email alerts
- [ ] Historical data and charts
- [ ] Mobile application
- [ ] Cross-chain support

### Contributing
We welcome contributions to project development! Please:
1. Fork the repository
2. Create feature branch
3. Make changes
4. Create Pull Request

## 📚 Documentation

- [Solana Documentation](https://docs.solana.com/)
- [Anchor Framework](https://www.anchor-lang.com/)
- [Pyth Network](https://docs.pyth.network/)
- [React Documentation](https://react.dev/)

## 🤝 Support

For help:
- Create Issue in GitHub
- Join Solana Discord
- Join Anchor Discord

## 📄 License

MIT License - see [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Solana Foundation for creating the blockchain
- Coral for Anchor Framework
- Pyth Network for oracle data
- React Team for excellent library

---

**Pyth Price Monitor** - Real-time price monitoring on Solana! 🚀

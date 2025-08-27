# Project Description

**Deployed Frontend URL:** 
- [DEMO](https://pyth-price-monitor-frontend-ny3v2pq78-xsas-projects-5b8599c9.vercel.app/)

**Solana Program ID:** 7uofSN9N1BD9G4hAeYNtVDztuSAqqAYspp5B3Jp75cVM

## Project Overview

### Description
Pyth Price Monitor is a decentralized application for on-chain cryptocurrency price monitoring through Pyth Network on the Solana blockchain. Users can create personal price monitors, configure alerts when threshold values are reached, and track price changes in real-time.

The application demonstrates integration with Pyth Network Oracle, usage of PDAs (Program Derived Addresses) for user data isolation, and a modern React frontend for interacting with the Solana program.

### Key Features
- **Real-time price monitoring**: Get current price data through Pyth Network
- **Personal monitors**: Create individual monitors for each user
- **Configurable alerts**: Set upper and lower threshold values
- **Status management**: Activate/deactivate monitors
- **Support for 25+ assets**: BTC, ETH, SOL, USDC, BNB, XRP, ADA, DOGE, MATIC, DOT, LTC, AVAX, LINK, UNI, ATOM, ETC, FIL, NEAR, ALGO, VET and more
- **PDA usage**: Secure data storage with Program Derived Addresses
- **Internationalization**: Support for English and Russian languages

### How to Use the dApp
1. **Connect Wallet** - Connect Solana wallet (Phantom, Solflare)
2. **Select Asset** - Choose cryptocurrency for monitoring from available list
3. **Configure Thresholds** - Set upper and lower threshold values for alerts
4. **Create Monitor** - Initialize personal price monitor
5. **Monitor** - Track price changes and receive notifications
6. **Manage** - Modify settings and monitor status

## Program Architecture

### PDA Usage
The program uses Program Derived Addresses to create unique price monitors for each user.

**PDAs Used:**
- **Price Monitor PDA**: Derived from seeds `["price_monitor", user_wallet_pubkey, asset_symbol]` - ensures uniqueness of monitor for each user-asset pair

### Program Instructions
**Instructions Implemented:**
- **initialize_monitor**: Creates new price monitor for user with specified threshold values
- **update_price**: Updates price data and checks alert triggers
- **set_alert_thresholds**: Changes threshold values for existing monitor
- **toggle_monitor**: Toggles monitor status (active/inactive)
- **get_price_data**: Returns current price information and monitor status
- **get_monitor_info**: Returns detailed monitor information
- **check_monitor_exists**: Verifies monitor existence
- **close_monitor**: Closes and removes monitor

### Account Structure
```rust
#[account]
#[derive(InitSpace)]
pub struct PriceMonitor {
    pub owner: Pubkey,                    // Monitor owner
    #[max_length(20)]
    pub asset_symbol: String,             // Asset symbol (e.g., "SOL/USD")
    pub alert_threshold_high: Option<i64>, // Upper threshold for alert
    pub alert_threshold_low: Option<i64>,  // Lower threshold for alert
    pub is_active: bool,                  // Monitor status
    pub created_at: i64,                  // Creation time
    pub last_updated: i64,                // Last update time
    pub current_price: i64,               // Current price
    pub price_change_24h: i64,            // 24-hour price change
    pub total_alerts: u32,                // Total number of triggered alerts
}
```

### Pyth Network Integration
The program integrates with Pyth Network for real-time price data:
- Uses Pyth Network price feeds for 25+ assets
- Supports devnet feeds for testing
- Validates price data before use
- Handles confidence scores and timestamps

## Testing

### Test Coverage
Comprehensive testing system covering all instructions with verification of both successful operations and error scenarios.

**Happy Path Tests:**
- **Initialize Monitor**: Successful creation of new price monitor with correct initial values
- **Update Price**: Proper price data updates and alert checking
- **Set Alert Thresholds**: Correct threshold value changes
- **Toggle Monitor**: Monitor status switching
- **Get Price Data**: Getting current price information

**Unhappy Path Tests:**
- **Unauthorized Access**: Verification of access denial for unauthorized users
- **Invalid Asset Symbol**: Handling of incorrect asset symbols
- **Threshold Validation**: Threshold value validation checking
- **Non-existent Monitor**: Handling attempts to access non-existent monitors
- **PDA Collision**: PDA uniqueness verification

### Running Tests
```bash
cd anchor_project/pyth_price_monitor
yarn install
anchor test
```

## Frontend Implementation

### Technology Stack
- **React 19** - Modern UI library with TypeScript
- **Tailwind CSS** - Utility-first CSS framework
- **Solana Web3.js** - JavaScript API for Solana
- **Anchor Framework** - TypeScript SDK for Solana programs
- **i18next** - Internationalization support
- **Vite** - Fast build tool

### Key Components
- **PriceMonitor** - Main monitor management component
- **AssetSelector** - Asset selection interface
- **ThresholdInput** - Threshold configuration
- **PriceDisplay** - Price information display
- **ExistingMonitors** - Monitor management interface
- **WalletConnect** - Wallet connection component
- **LanguageSwitcher** - Language selection

### Supported Assets
The frontend supports monitoring for 25+ cryptocurrency assets:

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

### Internationalization
- **English** - Default language
- **Russian** - Full translation support
- Automatic language detection
- Language switching capability

## Deployment

### Frontend Deployment
- **Platform**: Vercel
- **URL**: https://pyth-price-monitor-frontend-ny3v2pq78-xsas-projects-5b8599c9.vercel.app/
- **Build**: Automated from GitHub repository
- **Environment**: Production-ready with optimizations

### Solana Program Deployment
- **Network**: Devnet
- **Program ID**: 7uofSN9N1BD9G4hAeYNtVDztuSAqqAYspp5B3Jp75cVM
- **Status**: Active and tested
- **Version**: Anchor Framework 0.31.1

## Security Features

### Access Control
- **Owner Verification**: Only monitor owners can modify settings
- **PDA Isolation**: Each user has unique monitor addresses
- **Input Validation**: All input parameters are validated
- **Authorization Checks**: Secure access control for all operations

### Data Integrity
- **Pyth Network Oracle**: Verified price data source
- **Confidence Metrics**: Data reliability monitoring
- **Timestamp Validation**: Fresh data verification
- **Error Handling**: Comprehensive error management

## Performance Optimization

### Frontend
- **Lazy Loading**: On-demand component loading
- **Optimized Builds**: Vite-based build optimization
- **Responsive Design**: Mobile-first approach
- **Caching**: Efficient data caching strategies

### Blockchain
- **Efficient PDAs**: Optimized address computation
- **Minimal Storage**: Compact data structures
- **Batch Operations**: Support for grouped operations
- **Gas Optimization**: Cost-effective transactions

## Future Development

### Planned Features
- **Multiple Asset Monitoring**: Monitor several assets simultaneously
- **Push Notifications**: Real-time alert notifications
- **Historical Data**: Price history and charts
- **Mobile Application**: Native mobile app
- **Cross-chain Support**: Multi-blockchain integration

### Technical Improvements
- **Enhanced Oracle Integration**: Additional price feed sources
- **Advanced Analytics**: Price prediction and analysis
- **Social Features**: Monitor sharing and collaboration
- **API Development**: Public API for third-party integration

## Conclusion

Pyth Price Monitor demonstrates a complete Solana dApp implementation with:
- Secure smart contract architecture using PDAs
- Real-time price monitoring through Pyth Network
- Modern React frontend with internationalization
- Comprehensive testing and error handling
- Production-ready deployment configuration

The project serves as an excellent example of building decentralized applications on Solana with real-world use cases and professional-grade implementation.
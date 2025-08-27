# Pyth Price Monitor - Solana Program

Solana program for on-chain price monitoring through Pyth Network, built using Anchor Framework 0.31.1.

## Description

The program allows users to create personal price monitors for various crypto assets, receive notifications when threshold values are reached, and track price changes in real-time.

## Features

- **Create Price Monitors**: Initialize personal monitors for selected assets
- **Configure Alerts**: Set upper and lower threshold values for automatic notifications
- **Pyth Integration**: Get real-time price data through Pyth Network Oracle
- **PDA Usage**: Program Derived Addresses for storing monitoring data
- **Status Management**: Activate/deactivate monitors

## Architecture

### Main Components

1. **PriceMonitor Account**: Main data structure for storing monitor information
2. **PDA (Program Derived Address)**: Deterministic addresses for each monitor
3. **Pyth Integration**: Integration with Pyth Network for price data

### Program Instructions

- `initialize_monitor`: Create new price monitor
- `update_price`: Update price data
- `set_alert_thresholds`: Configure threshold values
- `toggle_monitor`: Toggle monitor status
- `get_price_data`: Get current price data
- `get_monitor_info`: Get monitor information
- `check_monitor_exists`: Check if monitor exists
- `close_monitor`: Close and remove monitor

## Technologies

- **Anchor Framework**: 0.31.1
- **Solana**: Devnet
- **Pyth Network**: Oracle integration
- **Rust**: Programming language

## Installation and Setup

### Prerequisites

1. Rust (latest stable version)
2. Solana CLI
3. Anchor CLI 0.31.1

### Install Dependencies

```bash
# Install Rust
curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh

# Install Solana CLI
sh -c "$(curl -sSfL https://release.solana.com/stable/install)"

# Install Anchor CLI
cargo install --git https://github.com/coral-xyz/anchor avm --locked --force
avm install 0.31.1
avm use 0.31.1
```

### Build and Test

```bash
# Navigate to project directory
cd pyth_price_monitor

# Install dependencies
yarn install

# Build program
anchor build

# Run tests
anchor test

# Deploy to devnet
anchor deploy --provider.cluster devnet
```

## Configuration

### Anchor.toml

```toml
[provider]
cluster = "devnet"
wallet = "~/.config/solana/id.json"

[programs.devnet]
pyth_price_monitor = "7uofSN9N1BD9G4hAeYNtVDztuSAqqAYspp5B3Jp75cVM"
```

### Supported Assets

The program supports monitoring for various assets through Pyth Network:

- **SOL/USD**: Solana
- **BTC/USD**: Bitcoin  
- **ETH/USD**: Ethereum
- **USDC/USD**: USD Coin
- **BNB/USD**: Binance Coin
- **XRP/USD**: Ripple
- **ADA/USD**: Cardano
- **DOGE/USD**: Dogecoin
- **MATIC/USD**: Polygon
- **DOT/USD**: Polkadot
- And many more...

## Testing

The program includes comprehensive tests covering:

- **Happy Path**: Successful operations
- **Error Scenarios**: Error handling
- **Authorization**: Access control verification
- **PDA Operations**: Program Derived Address operations

### Run Tests

```bash
anchor test
```

## Deployment

### On Devnet

```bash
# Ensure you have SOL on devnet
solana airdrop 2 --url devnet

# Deploy program
anchor deploy --provider.cluster devnet
```

### On Mainnet

```bash
# Change cluster in Anchor.toml to "mainnet-beta"
anchor deploy --provider.cluster mainnet-beta
```

## Project Structure

```
pyth_price_monitor/
├── programs/
│   └── pyth_price_monitor/
│       ├── src/
│       │   └── lib.rs          # Main program logic
│       └── Cargo.toml          # Rust dependencies
├── tests/
│   └── pyth_price_monitor.ts   # TypeScript tests
├── Anchor.toml                  # Anchor configuration
└── Cargo.toml                   # Workspace dependencies
```

## Program Features

### Monitor Management

- **Create Monitor**: Initialize new price monitor for specific asset
- **Update Thresholds**: Modify alert threshold values
- **Toggle Status**: Activate/deactivate monitors
- **Close Monitor**: Remove and clean up monitor data

### Price Data

- **Real-time Updates**: Get current price information
- **Threshold Alerts**: Automatic notifications when thresholds are reached
- **Price History**: Track 24-hour price changes
- **Confidence Metrics**: Monitor data reliability

### Security Features

- **PDA Isolation**: Each user has unique monitor addresses
- **Owner Verification**: Only monitor owners can modify settings
- **Input Validation**: Validate all input parameters
- **Access Control**: Secure authorization for all operations

## Error Handling

The program includes comprehensive error handling:

- `AssetMismatch`: Asset symbol verification
- `Unauthorized`: Access control verification
- `InvalidPriceData`: Price data validation

## Performance Optimization

- **Efficient PDA Derivation**: Optimized address computation
- **Minimal Storage**: Compact data structures
- **Batch Operations**: Support for grouped operations
- **Lazy Loading**: On-demand data processing

## License

MIT

## Support

For help and project discussion:
- GitHub Issues
- Solana Discord
- Anchor Discord
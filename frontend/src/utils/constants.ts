// Solana Network Configuration
export const SOLANA_NETWORK = "devnet";
export const SOLANA_RPC_URL = "https://api.devnet.solana.com";

// Pyth Network Configuration
export const PYTH_PROGRAM_ID = "gSbePebfvPy7tRqimPoVecS2UsBvYv46ynrzWocc92s";

// Program ID for our Pyth Price Monitor (Deployed on Devnet)
export const PROGRAM_ID = "7uofSN9N1BD9G4hAeYNtVDztuSAqqAYspp5B3Jp75cVM";

// Available Assets for Price Monitoring
export const AVAILABLE_ASSETS = [
  {
    symbol: "SOL/USD",
    name: "Solana",
    pythFeedId: "J83w4HKfqxwcq3BEMMkPFSppX3gqekLyLJBexebFVkix",
    decimals: 6,
    description: "Solana to US Dollar price feed"
  },
  {
    symbol: "BTC/USD",
    name: "Bitcoin",
    pythFeedId: "HovQMDrbAgAYPCmHVSrezcSmkMtXSSUsLDFANExrZh2J",
    decimals: 8,
    description: "Bitcoin to US Dollar price feed"
  },
  {
    symbol: "ETH/USD",
    name: "Ethereum",
    pythFeedId: "EdVCmQ9FSPcVe5YySXDPCRmc8aDQLKJ9xvYBMZPie1Vw",
    decimals: 8,
    description: "Ethereum to US Dollar price feed"
  },
  {
    symbol: "USDC/USD",
    name: "USD Coin",
    pythFeedId: "8GWTTbNiXdmyZREXbjsZBmCRuzdPrW55dnZGDkTRjWvb",
    decimals: 6,
    description: "USD Coin to US Dollar price feed"
  },
  {
    symbol: "BNB/USD",
    name: "Binance Coin",
    pythFeedId: "4CkQJBxhU8EZ2UjhigbtdaPbpTbnRcqtXQ1X7nXZzJjX",
    decimals: 8,
    description: "Binance Coin to US Dollar price feed"
  },
  {
    symbol: "XRP/USD",
    name: "Ripple",
    pythFeedId: "23AqrTjQyxCmrKuDYySxfN2L2bRfFZzq4TpvZ4xgGJtE",
    decimals: 6,
    description: "Ripple to US Dollar price feed"
  },
  {
    symbol: "ADA/USD",
    name: "Cardano",
    pythFeedId: "3pyn4svBbxJ9Wqqj9vALtrM65J26a1j8wbciM1BZL5Ci",
    decimals: 6,
    description: "Cardano to US Dollar price feed"
  },
  {
    symbol: "DOGE/USD",
    name: "Dogecoin",
    pythFeedId: "FsSM3s38X9DvuMqWgcN5bYwz7zL6Jp5K5SvJQrH3RJq",
    decimals: 8,
    description: "Dogecoin to US Dollar price feed"
  },
  {
    symbol: "MATIC/USD",
    name: "Polygon",
    pythFeedId: "7KVswA9FXm2YFfT3aE5Hg45kXQeh1DYD6zAqs6fj6ZvG",
    decimals: 8,
    description: "Polygon to US Dollar price feed"
  },
  {
    symbol: "DOT/USD",
    name: "Polkadot",
    pythFeedId: "EcV1X1gYqybts9N6d6EvG63JgrFRe6yq81aJqvLTbMqH",
    decimals: 8,
    description: "Polkadot to US Dollar price feed"
  },
  {
    symbol: "LTC/USD",
    name: "Litecoin",
    pythFeedId: "8RMnV1eD55iqUFJLMguPkYBWqRB1Ya3WHnHqHbdS3vH1",
    decimals: 8,
    description: "Litecoin to US Dollar price feed"
  },
  {
    symbol: "AVAX/USD",
    name: "Avalanche",
    pythFeedId: "Ax9ujW5B9oqcv59N8m6f1BpTBq2rGeGaBcpKj5CNUvrZ",
    decimals: 8,
    description: "Avalanche to US Dollar price feed"
  },
  {
    symbol: "LINK/USD",
    name: "Chainlink",
    pythFeedId: "8BnEgHoWFysVcuFFX7QztDmzuH8r5ZFvyP3sYwn1XTh6",
    decimals: 8,
    description: "Chainlink to US Dollar price feed"
  },
  {
    symbol: "UNI/USD",
    name: "Uniswap",
    pythFeedId: "Ee9MmSKEzzBkqK1qMpwPFH6trVErFD7qJECXcHFmiLsD",
    decimals: 8,
    description: "Uniswap to US Dollar price feed"
  },
  {
    symbol: "ATOM/USD",
    name: "Cosmos",
    pythFeedId: "CrWpX6cLXNFdJ4uEG8rQfz6cPrCFKVwWTySBs65vR5Wn",
    decimals: 8,
    description: "Cosmos to US Dollar price feed"
  },
  {
    symbol: "ETC/USD",
    name: "Ethereum Classic",
    pythFeedId: "Gz3zFnT1V3yF3fJzEToZCZVdJkwNd1jYY1gnAq5N3L9H",
    decimals: 8,
    description: "Ethereum Classic to US Dollar price feed"
  },
  {
    symbol: "FIL/USD",
    name: "Filecoin",
    pythFeedId: "EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v",
    decimals: 8,
    description: "Filecoin to US Dollar price feed"
  },
  {
    symbol: "NEAR/USD",
    name: "NEAR Protocol",
    pythFeedId: "C12KQV8m2BrojZ4VzKPSKHN1yq4K8RFH3kydKj4KZdmh",
    decimals: 8,
    description: "NEAR Protocol to US Dollar price feed"
  },
  {
    symbol: "ALGO/USD",
    name: "Algorand",
    pythFeedId: "HqFyq1whHxMn7N9mU7S2fbqoQCGGgT2AqTh9Uj5K1C3L",
    decimals: 8,
    description: "Algorand to US Dollar price feed"
  },
  {
    symbol: "VET/USD",
    name: "VeChain",
    pythFeedId: "C4m6UW7zTm8vQ57QCSN3DaM4QQNm1jFAL4B8K5aSWL1P",
    decimals: 8,
    description: "VeChain to US Dollar price feed"
  }
];

// Default Alert Thresholds
export const DEFAULT_THRESHOLDS = {
  SOL: { high: 100, low: 50 },
  BTC: { high: 50000, low: 25000 },
  ETH: { high: 3000, low: 1500 },
  USDC: { high: 1.05, low: 0.95 },
  BNB: { high: 400, low: 200 },
  XRP: { high: 1.0, low: 0.5 },
  ADA: { high: 1.0, low: 0.5 },
  DOGE: { high: 0.15, low: 0.05 },
  MATIC: { high: 2.0, low: 1.0 },
  DOT: { high: 15, low: 7 },
  LTC: { high: 150, low: 75 },
  AVAX: { high: 50, low: 25 },
  LINK: { high: 20, low: 10 },
  UNI: { high: 15, low: 7 },
  ATOM: { high: 20, low: 10 },
  ETC: { high: 50, low: 25 },
  FIL: { high: 10, low: 5 },
  NEAR: { high: 8, low: 4 },
  ALGO: { high: 2.0, low: 1.0 },
  VET: { high: 0.05, low: 0.02 }
};

// UI Constants
export const REFRESH_INTERVAL = 30000; // 30 seconds
export const MAX_ASSET_SYMBOL_LENGTH = 20;
export const PRICE_PRECISION = 6;

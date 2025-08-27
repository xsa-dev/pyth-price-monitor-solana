// Asset type definition
export interface Asset {
  symbol: string;
  name: string;
  decimals: number;
  description?: string;
  pythFeedId?: string;
}

// Alert thresholds type definition
export interface AlertThresholds {
  high: number | null;
  low: number | null;
}

// Monitor configuration type definition
export interface MonitorConfig {
  asset: Asset;
  assetSymbol: string;
  thresholds: AlertThresholds;
  alertThresholds: AlertThresholds;
  isActive: boolean;
  createdAt: number;
  lastUpdated: number;
  totalAlerts: number;
}

// Price data type definition
export interface PriceData {
  price: number;
  confidence: number;
  timestamp: number;
  change24h: number;
}

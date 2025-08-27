import React from 'react';
import { useTranslation } from 'react-i18next';
import type { PriceData, Asset } from '../types';

interface PriceDisplayProps {
  priceData: PriceData | null;
  asset: Asset | null;
  loading?: boolean;
}

export const PriceDisplay: React.FC<PriceDisplayProps> = ({
  priceData,
  asset,
  loading = false
}) => {
  const { t } = useTranslation();

  if (!asset) {
    return (
      <div className="card text-center py-12">
        <div className="text-gray-400">
          <svg className="mx-auto h-12 w-12 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
          </svg>
          <h3 className="text-lg font-medium text-gray-900 mb-2">{t('price.selectAsset')}</h3>
          <p className="text-gray-500">{t('price.selectAssetDescription')}</p>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="card text-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-solana-600 mx-auto mb-4"></div>
        <h3 className="text-lg font-medium text-gray-900 mb-2">{t('price.loadingData')}</h3>
        <p className="text-gray-500">{t('price.loadingDescription')}</p>
      </div>
    );
  }

  if (!priceData) {
    return (
      <div className="card text-center py-12">
        <div className="text-gray-400">
          <svg className="mx-auto h-12 w-12 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
          </svg>
          <h3 className="text-lg font-medium text-gray-900 mb-2">{t('price.noData')}</h3>
          <p className="text-gray-500">{t('price.noDataDescription', { assetName: asset.name })}</p>
        </div>
      </div>
    );
  }

  const formatPrice = (price: number): string => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: asset.decimals,
      maximumFractionDigits: asset.decimals,
    }).format(price);
  };

  const formatChange = (change: number): string => {
    const sign = change >= 0 ? '+' : '';
    return `${sign}${change.toFixed(2)}%`;
  };

  const getConfidenceColor = (confidence: number): string => {
    if (confidence >= 0.8) return 'text-green-600';
    if (confidence >= 0.6) return 'text-yellow-600';
    return 'text-red-600';
  };

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">{asset.name} {t('price.monitor')}</h2>
          <p className="text-gray-600">{asset.symbol} • {asset.description}</p>
        </div>
        <div className="text-right">
          <div className="text-sm text-gray-500">Pyth Feed ID</div>
          <div className="text-xs font-mono text-gray-700 break-all max-w-32">
            {asset.pythFeedId}
          </div>
        </div>
      </div>

      {/* Current Price */}
      <div className="bg-gradient-to-r from-solana-50 to-blue-50 rounded-lg p-6 mb-6">
        <div className="text-center">
          <div className="text-sm text-gray-600 mb-2">{t('price.currentPrice')}</div>
          <div className="text-4xl font-bold text-gray-900 mb-2">
            {formatPrice(priceData.price)}
          </div>
          <div className="text-lg">
            {t('price.change24h')}: <span className={priceData.change24h >= 0 ? 'text-green-600' : 'text-red-600'}>
              {formatChange(priceData.change24h)}
            </span>
          </div>
        </div>
      </div>

      {/* Price Details */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="text-center">
          <div className="text-sm text-gray-500 mb-2">{t('price.price')}</div>
          <div className="text-2xl font-semibold text-gray-900">
            {formatPrice(priceData.price)}
          </div>
        </div>
        
        <div className="text-center">
          <div className="text-sm text-gray-500 mb-2">{t('price.confidence')}</div>
          <div className={`text-2xl font-semibold ${getConfidenceColor(priceData.confidence)}`}>
            {(priceData.confidence * 100).toFixed(1)}%
          </div>
        </div>
        
        <div className="text-center">
          <div className="text-sm text-gray-500 mb-2">{t('price.updated')}</div>
          <div className="text-2xl font-semibold text-gray-900">
            {new Date(priceData.timestamp).toLocaleTimeString()}
          </div>
        </div>
      </div>

      {/* Additional Info */}
      <div className="mt-6 pt-6 border-t border-gray-200">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div>
            <span className="text-gray-600">{t('price.decimals')}:</span>
            <span className="ml-2 font-medium text-gray-900">{asset.decimals} {t('price.decimalsUnit')}</span>
          </div>
          <div>
            <span className="text-gray-600">{t('price.lastUpdate')}:</span>
            <span className="ml-2 font-medium text-gray-900">
              {new Date(priceData.timestamp).toLocaleString()}
            </span>
          </div>
        </div>
      </div>

      {/* Status Indicator */}
      <div className="mt-6 flex items-center justify-center">
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
          <span className="text-sm text-gray-600">{t('price.dataUpToDate')}</span>
        </div>
      </div>
    </div>
  );
};

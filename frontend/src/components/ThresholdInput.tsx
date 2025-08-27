import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import type { AlertThresholds } from '../types';

interface ThresholdInputProps {
  thresholds: AlertThresholds;
  onThresholdsChange: (thresholds: AlertThresholds) => void;
  assetSymbol: string;
  disabled?: boolean;
}

export const ThresholdInput: React.FC<ThresholdInputProps> = ({
  thresholds,
  onThresholdsChange,
  assetSymbol,
  disabled = false
}) => {
  const { t } = useTranslation();
  const [localThresholds, setLocalThresholds] = useState<AlertThresholds>(thresholds);
  const [errors, setErrors] = useState<{ high?: string; low?: string }>({});

  useEffect(() => {
    setLocalThresholds(thresholds);
  }, [thresholds]);

  const validateThresholds = (): boolean => {
    const newErrors: { high?: string; low?: string } = {};

    if (localThresholds.high !== null && localThresholds.low !== null) {
      if (localThresholds.high <= localThresholds.low) {
        newErrors.high = t('thresholds.errors.highAboveLow');
        newErrors.low = t('thresholds.errors.lowBelowHigh');
      }
    }

    if (localThresholds.high !== null && localThresholds.high <= 0) {
      newErrors.high = t('thresholds.errors.highPositive');
    }

    if (localThresholds.low !== null && localThresholds.low <= 0) {
      newErrors.low = t('thresholds.errors.lowPositive');
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleThresholdChange = (type: 'high' | 'low', value: string) => {
    const numValue = value === '' ? null : parseFloat(value);
    
    setLocalThresholds((prev: AlertThresholds) => ({
      ...prev,
      [type]: numValue
    }));

    // Clear error when user starts typing
    if (errors[type]) {
      setErrors(prev => ({ ...prev, [type]: undefined }));
    }
  };

  const handleApply = () => {
    if (validateThresholds()) {
      onThresholdsChange(localThresholds);
    }
  };

  const handleReset = () => {
    setLocalThresholds(thresholds);
    setErrors({});
  };

  const getAssetName = (symbol: string): string => {
    const asset = symbol.split('/')[0];
    switch (asset) {
      case 'SOL': return t('assets.solana');
      case 'BTC': return t('assets.bitcoin');
      case 'ETH': return t('assets.ethereum');
      case 'USDC': return t('assets.usdCoin');
      case 'BNB': return t('assets.binanceCoin');
      case 'XRP': return t('assets.ripple');
      case 'ADA': return t('assets.cardano');
      case 'DOGE': return t('assets.dogecoin');
      case 'MATIC': return t('assets.polygon');
      case 'DOT': return t('assets.polkadot');
      case 'LTC': return t('assets.litecoin');
      case 'AVAX': return t('assets.avalanche');
      case 'LINK': return t('assets.chainlink');
      case 'UNI': return t('assets.uniswap');
      case 'ATOM': return t('assets.cosmos');
      case 'ETC': return t('assets.ethereumClassic');
      case 'FIL': return t('assets.filecoin');
      case 'NEAR': return t('assets.nearProtocol');
      case 'ALGO': return t('assets.algorand');
      case 'VET': return t('assets.veChain');
      default: return asset;
    }
  };

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-gray-900">
        {t('thresholds.title')} для {getAssetName(assetSymbol)}
      </h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* High Threshold */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {t('thresholds.high')} (High Alert)
          </label>
          <div className="relative">
            <input
              type="number"
              step="0.000001"
              value={localThresholds.high || ''}
              onChange={(e) => handleThresholdChange('high', e.target.value)}
              className={`input-field ${errors.high ? 'border-red-500 focus:ring-red-500' : ''}`}
              placeholder={t('thresholds.enterHighThreshold')}
              disabled={disabled}
            />
            {errors.high && (
              <p className="mt-1 text-sm text-red-600">{errors.high}</p>
            )}
          </div>
          <p className="mt-1 text-xs text-gray-500">
            {t('thresholds.highDescription')}
          </p>
        </div>

        {/* Low Threshold */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {t('thresholds.low')} (Low Alert)
          </label>
          <div className="relative">
            <input
              type="number"
              step="0.000001"
              value={localThresholds.low || ''}
              onChange={(e) => handleThresholdChange('low', e.target.value)}
              className={`input-field ${errors.low ? 'border-red-500 focus:ring-red-500' : ''}`}
              placeholder={t('thresholds.enterLowThreshold')}
              disabled={disabled}
            />
            {errors.low && (
              <p className="mt-1 text-sm text-red-600">{errors.low}</p>
            )}
          </div>
          <p className="mt-1 text-xs text-gray-500">
            {t('thresholds.lowDescription')}
          </p>
        </div>
      </div>

      {/* Current Thresholds Display */}
      <div className="bg-gray-50 rounded-lg p-4">
        <h4 className="text-sm font-medium text-gray-700 mb-2">{t('thresholds.currentSettings')}:</h4>
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <span className="text-gray-600">{t('thresholds.high')}:</span>
            <span className="ml-2 font-medium text-gray-900">
              {localThresholds.high !== null ? localThresholds.high : t('thresholds.notSet')}
            </span>
          </div>
          <div>
            <span className="text-gray-600">{t('thresholds.low')}:</span>
            <span className="ml-2 font-medium text-gray-900">
              {localThresholds.low !== null ? localThresholds.low : t('thresholds.notSet')}
            </span>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex space-x-3">
        <button
          onClick={handleApply}
          disabled={disabled || Object.keys(errors).length > 0}
          className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {t('thresholds.applySettings')}
        </button>
        <button
          onClick={handleReset}
          disabled={disabled}
          className="btn-secondary disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {t('common.reset')}
        </button>
      </div>

      {/* Info */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <div className="flex">
          <div className="flex-shrink-0">
            <svg className="h-5 w-5 text-blue-400" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
            </svg>
          </div>
          <div className="ml-3">
            <h3 className="text-sm font-medium text-blue-800">{t('thresholds.info.title')}</h3>
            <div className="mt-2 text-sm text-blue-700">
              <p>• {t('thresholds.info.setThresholds')}</p>
              <p>• {t('thresholds.info.leaveEmpty')}</p>
              <p>• {t('thresholds.info.canChange')}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

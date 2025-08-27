import React from 'react';
import { useTranslation } from 'react-i18next';
import type { Asset } from '../types';

interface AssetSelectorProps {
  assets: Asset[];
  selectedAsset: Asset | null;
  onAssetSelect: (asset: Asset) => void;
  disabled?: boolean;
}

export const AssetSelector: React.FC<AssetSelectorProps> = ({
  assets,
  selectedAsset,
  onAssetSelect,
  disabled = false
}) => {
  const { t } = useTranslation();

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-gray-900">{t('assets.selectAsset')}</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {assets.map((asset) => (
          <div
            key={asset.symbol}
            className={`card cursor-pointer transition-all duration-200 ${
              selectedAsset?.symbol === asset.symbol
                ? 'ring-2 ring-solana-500 bg-solana-50'
                : 'hover:shadow-xl hover:scale-105'
            } ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
            onClick={() => !disabled && onAssetSelect(asset)}
          >
            <div className="flex items-center justify-between">
              <div>
                <h4 className="text-xl font-bold text-gray-900">{asset.name}</h4>
                <p className="text-sm text-gray-600">{asset.symbol}</p>
                <p className="text-xs text-gray-500 mt-1">{asset.description}</p>
              </div>
              
              <div className="text-right">
                <div className="text-xs text-gray-500">Decimals</div>
                <div className="text-lg font-semibold text-solana-600">{asset.decimals}</div>
              </div>
            </div>
            
            {selectedAsset?.symbol === asset.symbol && (
              <div className="mt-3 pt-3 border-t border-solana-200">
                <div className="flex items-center text-solana-600">
                  <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span className="text-sm font-medium">{t('common.selected')}</span>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
      
      {selectedAsset && (
        <div className="mt-4 p-4 bg-solana-50 rounded-lg border border-solana-200">
          <h4 className="font-medium text-solana-800 mb-2">{t('assets.selectedAsset')}:</h4>
          <div className="text-sm text-solana-700">
            <p><strong>{t('assets.name')}:</strong> {selectedAsset.name}</p>
            <p><strong>{t('assets.symbol')}:</strong> {selectedAsset.symbol}</p>
            <p><strong>{t('assets.pythFeedId')}:</strong> {selectedAsset.pythFeedId}</p>
            <p><strong>{t('assets.decimals')}:</strong> {selectedAsset.decimals} {t('assets.decimalsUnit')}</p>
          </div>
        </div>
      )}
    </div>
  );
};

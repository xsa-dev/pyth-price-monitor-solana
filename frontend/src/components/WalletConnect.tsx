import React from 'react';
import { useTranslation } from 'react-i18next';
import { WalletMultiButton } from '@solana/wallet-adapter-react-ui';
import { WalletInstructions } from './WalletInstructions';

export const WalletConnect: React.FC = () => {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-gradient-to-br from-solana-50 via-blue-50 to-indigo-50 flex items-center justify-center p-4">
      <div className="card text-center max-w-md w-full">
        {/* Logo/Icon */}
        <div className="text-solana-500 mb-6">
          <svg className="mx-auto h-20 w-20" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
          </svg>
        </div>
        
        {/* Title */}
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          {t('header.title')}
        </h1>
        <p className="text-lg text-gray-600 mb-8">
          {t('wallet.description')}
        </p>
        
        {/* Connect Button */}
        <div className="mb-8">
          <WalletMultiButton className="btn-primary text-lg px-8 py-4 w-full" />
        </div>
        
        {/* Info Cards */}
        <div className="space-y-4">
          {/* Supported Wallets */}
          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <h3 className="font-medium text-gray-800 mb-3">{t('wallet.supportedWallets')}</h3>
            <div className="grid grid-cols-2 gap-2 text-sm text-gray-600">
              <div className="flex items-center">
                <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                Phantom
              </div>
              <div className="flex items-center">
                <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                Solflare
              </div>
              <div className="flex items-center">
                <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                Backpack
              </div>
              <div className="flex items-center">
                <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                Glow
              </div>
            </div>
          </div>
          
          {/* Features */}
          <div className="bg-solana-50 border border-solana-200 rounded-lg p-4">
            <h3 className="font-medium text-solana-800 mb-3">{t('wallet.features')}</h3>
            <ul className="text-sm text-solana-700 space-y-1">
              <li>• {t('wallet.featureList.monitoring')}</li>
              <li>• {t('wallet.featureList.alerts')}</li>
              <li>• {t('wallet.featureList.realData')}</li>
              <li>• {t('wallet.featureList.security')}</li>
            </ul>
          </div>
        </div>
        
        {/* Instructions */}
        <WalletInstructions />
        
        {/* Footer */}
        <div className="mt-8 pt-6 border-t border-gray-200">
          <p className="text-xs text-gray-500">
            {t('wallet.footer')}
          </p>
        </div>
      </div>
    </div>
  );
};

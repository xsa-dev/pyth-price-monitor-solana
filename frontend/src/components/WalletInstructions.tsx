import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

export const WalletInstructions: React.FC = () => {
  const { t } = useTranslation();
  const [showInstructions, setShowInstructions] = useState(false);

  const wallets = [
    {
      name: 'Phantom',
      url: 'https://phantom.app/',
      description: t('wallet.walletDescriptions.phantom'),
      icon: '👻'
    },
    {
      name: 'Solflare',
      url: 'https://solflare.com/',
      description: t('wallet.walletDescriptions.solflare'),
      icon: '🔥'
    },
    {
      name: 'Backpack',
      url: 'https://backpack.app/',
      description: t('wallet.walletDescriptions.backpack'),
      icon: '🎒'
    },
    {
      name: 'Glow',
      url: 'https://glow.app/',
      description: t('wallet.walletDescriptions.glow'),
      icon: '✨'
    }
  ];

  return (
    <div className="mt-6">
      <button
        onClick={() => setShowInstructions(!showInstructions)}
        className="text-solana-600 hover:text-solana-700 text-sm font-medium flex items-center"
      >
        <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        {showInstructions ? t('wallet.hideInstructions') : t('wallet.howToInstall')}
      </button>
      
      {showInstructions && (
        <div className="mt-4 bg-blue-50 border border-blue-200 rounded-lg p-4">
          <h4 className="font-medium text-blue-800 mb-3">{t('wallet.stepByStep')}:</h4>
          <ol className="text-sm text-blue-700 space-y-2 list-decimal list-inside">
            <li>{t('wallet.steps.selectWallet')}</li>
            <li>{t('wallet.steps.visitWebsite')}</li>
            <li>{t('wallet.steps.installExtension')}</li>
            <li>{t('wallet.steps.createOrImport')}</li>
            <li>{t('wallet.steps.switchToDevnet')}</li>
            <li>{t('wallet.steps.returnAndConnect')}</li>
          </ol>
          
          <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-3">
            {wallets.map((wallet) => (
              <a
                key={wallet.name}
                href={wallet.url}
                target="_blank"
                rel="noopener noreferrer"
                className="block p-3 bg-white border border-blue-200 rounded-lg hover:border-blue-300 transition-colors"
              >
                <div className="flex items-center">
                  <span className="text-2xl mr-3">{wallet.icon}</span>
                  <div>
                    <div className="font-medium text-blue-800">{wallet.name}</div>
                    <div className="text-xs text-blue-600">{wallet.description}</div>
                  </div>
                </div>
              </a>
            ))}
          </div>
          
          <div className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
            <div className="flex items-start">
              <svg className="w-5 h-5 text-yellow-400 mr-2 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              <div className="text-sm text-yellow-700">
                <strong>{t('wallet.important')}:</strong> {t('wallet.devnetWarning')}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

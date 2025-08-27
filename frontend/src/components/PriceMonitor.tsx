import React, { useState, useEffect } from 'react';
import { WalletMultiButton } from '@solana/wallet-adapter-react-ui';
import { useTranslation } from 'react-i18next';
import { AssetSelector } from './AssetSelector';
import { ThresholdInput } from './ThresholdInput';
import { PriceDisplay } from './PriceDisplay';
import { WalletConnect } from './WalletConnect';
import { ExistingMonitors } from './ExistingMonitors';
import { LanguageSwitcher } from './LanguageSwitcher';
import { usePriceMonitor } from '../hooks/usePriceMonitor';
import { useSolana } from '../hooks/useSolana';
import { AVAILABLE_ASSETS } from '../utils/constants';
import type { Asset, AlertThresholds } from '../types';

export const PriceMonitor: React.FC = () => {
  const { t } = useTranslation();
  const { isConnected, shortAddress, network, balance, formatBalance, publicKey, wallet } = useSolana();
  const {
    selectedAsset,
    priceData,
    loading,
    error,
    existingMonitors,
    initializeMonitor,
    updateThresholds,
    toggleMonitor,
    deleteMonitor,
    selectAsset,
    loadExistingMonitors,
    clearError,
    getDefaultThresholds,
    toggleSuccess,
    refreshExistingMonitors
  } = usePriceMonitor();

  const [currentThresholds, setCurrentThresholds] = useState<AlertThresholds>({ high: null, low: null });
  const [showThresholdInput, setShowThresholdInput] = useState(false);
  const [monitorAddress, setMonitorAddress] = useState<string | null>(null);

  // Get available assets from constants
  const assets = AVAILABLE_ASSETS;

  // Load existing monitors when wallet connects
  useEffect(() => {
    if (isConnected && publicKey && wallet) {
      loadExistingMonitors(publicKey.toString(), wallet);
    }
  }, [isConnected, publicKey, wallet, loadExistingMonitors]);

  // Set default thresholds when asset is selected
  useEffect(() => {
    if (selectedAsset) {
      const defaults = getDefaultThresholds(selectedAsset.symbol);
      setCurrentThresholds(defaults);
    }
  }, [selectedAsset, getDefaultThresholds]);

  // Handle asset selection
  const handleAssetSelect = (asset: Asset) => {
    selectAsset(asset);
    setShowThresholdInput(false);
    setMonitorAddress(null);
  };

  // Handle threshold changes
  const handleThresholdsChange = (thresholds: AlertThresholds) => {
    setCurrentThresholds(thresholds);
  };

  // Initialize monitor
  const handleInitializeMonitor = async () => {
    if (!selectedAsset || !wallet) return;

    const address = await initializeMonitor(selectedAsset.symbol, currentThresholds, wallet);
    if (address) {
      setMonitorAddress(address);
      setShowThresholdInput(false);
      
      // Refresh the existing monitors list to show the newly created monitor
      await refreshExistingMonitors(wallet);
    }
  };

  // Update thresholds
  const handleUpdateThresholds = async () => {
    if (!selectedAsset || !wallet) return;

    const success = await updateThresholds(selectedAsset.symbol, currentThresholds, wallet);
    if (success) {
      setShowThresholdInput(false);
      
      // Refresh the existing monitors list to show updated thresholds
      await refreshExistingMonitors(wallet);
    }
  };

  // Toggle monitor
  const handleToggleMonitor = async () => {
    if (!selectedAsset || !wallet) return;

    await toggleMonitor(selectedAsset.symbol, wallet);
  };

  // Toggle monitor for existing monitors list
  const handleToggleExistingMonitor = async (assetSymbol: string) => {
    if (!wallet) return;

    await toggleMonitor(assetSymbol, wallet);
    
    // Refresh the existing monitors list to show updated status
    await refreshExistingMonitors(wallet);
  };

  // Delete existing monitor
  const handleDeleteMonitor = async (assetSymbol: string) => {
    if (!wallet) return;
    
    try {
      const success = await deleteMonitor(assetSymbol, wallet);
      if (success) {
        // If we're currently viewing this monitor, clear the selection
        if (monitorAddress === `existing_${assetSymbol}`) {
          setMonitorAddress(null);
          setShowThresholdInput(false);
        }
      }
    } catch (err) {
      console.error('Failed to delete monitor:', err);
    }
  };

  if (!isConnected) {
    return <WalletConnect />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-solana-600">{t('header.title')}</h1>
              <span className="ml-3 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-solana-100 text-solana-800">
                {network}
              </span>
            </div>
            
            <div className="flex items-center space-x-4">
              <LanguageSwitcher />
              <div className="text-right">
                <div className="text-sm text-gray-500">{t('header.balance')}</div>
                <div className="text-lg font-semibold text-gray-900">
                  {balance ? `${formatBalance(balance)} SOL` : '...'}
                </div>
              </div>
              
              <div className="bg-gray-100 rounded-lg px-3 py-2">
                <div className="text-xs text-gray-500">{t('header.wallet')}</div>
                <div className="text-sm font-medium text-gray-900 font-mono">
                  {shortAddress}
                </div>
              </div>
              
              {/* Wallet Disconnect Button */}
              <WalletMultiButton className="bg-gray-100 hover:bg-gray-200 text-gray-800 font-medium py-2 px-4 rounded-lg transition-colors duration-200" />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Error Display */}
        {error && (
          <div className="mb-6 bg-red-50 border border-red-200 rounded-lg p-4">
            <div className="flex">
              <div className="flex-shrink-0">
                <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="ml-3">
                <h3 className="text-sm font-medium text-red-800">{t('common.error')}</h3>
                <div className="mt-2 text-sm text-red-700">
                  <p>{error}</p>
                </div>
              </div>
              <div className="ml-auto pl-3">
                <button
                  onClick={clearError}
                  className="inline-flex bg-red-50 rounded-md p-1.5 text-red-500 hover:bg-red-100"
                >
                  <svg className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Success Display */}
        {toggleSuccess && (
          <div className="mb-6 bg-green-50 border border-green-200 rounded-lg p-4">
            <div className="flex">
              <div className="flex-shrink-0">
                <svg className="h-5 w-5 text-green-400" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="ml-3">
                <h3 className="text-sm font-medium text-green-800">{t('common.success')}</h3>
                <div className="mt-2 text-sm text-green-700">
                  <p>{toggleSuccess}</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Existing Monitors */}
        <div className="mb-8">
          <ExistingMonitors
            monitors={existingMonitors}
            onMonitorSelect={(monitor) => {
              // Find the asset for this monitor
              const asset = assets.find(a => a.symbol === monitor.assetSymbol);
              if (asset) {
                handleAssetSelect(asset);
                setCurrentThresholds(monitor.alertThresholds);
                setMonitorAddress(`existing_${monitor.assetSymbol}`);
              }
            }}
            onToggleMonitor={handleToggleExistingMonitor}
            onDeleteMonitor={handleDeleteMonitor}
            loading={loading}
          />
        </div>

        {/* Asset Selection */}
        <div className="mb-8">
          <AssetSelector
            assets={assets}
            selectedAsset={selectedAsset}
            onAssetSelect={handleAssetSelect}
            disabled={loading}
          />
        </div>

        {/* Monitor Controls */}
        {selectedAsset && (
          <div className="mb-8">
            <div className="card">
              <div className="flex items-center justify-between mb-4">
                                  <h2 className="text-xl font-semibold text-gray-900">
                    {t('monitor.title', { assetName: selectedAsset.name })}
                  </h2>
                
                <div className="flex space-x-3">
                  {!monitorAddress ? (
                    <button
                      onClick={() => setShowThresholdInput(true)}
                      className="btn-primary"
                      disabled={loading}
                    >
                      {t('monitor.configure')}
                    </button>
                  ) : (
                    <>
                      <button
                        onClick={() => setShowThresholdInput(true)}
                        className="btn-secondary"
                        disabled={loading}
                      >
                        {t('monitor.changeSettings')}
                      </button>
                      <button
                        onClick={handleToggleMonitor}
                        className="btn-primary"
                        disabled={loading}
                      >
                        {t('monitor.toggleStatus')}
                      </button>
                    </>
                  )}
                </div>
              </div>

              {monitorAddress && (
                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <div className="flex items-center">
                    <svg className="h-5 w-5 text-green-400 mr-2" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                                         <span className="text-green-800 font-medium">{t('monitor.monitorActive')}</span>
                  </div>
                  <div className="mt-2 text-sm text-green-700">
                                         <p><strong>{t('monitor.address')}:</strong> {monitorAddress}</p>
                     <p><strong>{t('monitor.status')}:</strong> {t('monitor.active')}</p>
                  </div>
                </div>
              )}

              {showThresholdInput && (
                <div className="mt-6 pt-6 border-t border-gray-200">
                  <ThresholdInput
                    thresholds={currentThresholds}
                    onThresholdsChange={handleThresholdsChange}
                    assetSymbol={selectedAsset.symbol}
                    disabled={loading}
                  />
                  
                  <div className="mt-6 flex space-x-3">
                    {!monitorAddress ? (
                      <button
                        onClick={handleInitializeMonitor}
                        className="btn-primary"
                        disabled={loading}
                      >
                        {loading ? t('monitor.creating') : t('monitor.create')}
                      </button>
                    ) : (
                      <button
                        onClick={handleUpdateThresholds}
                        className="btn-primary"
                        disabled={loading}
                      >
                        {loading ? t('monitor.updating') : t('monitor.update')}
                      </button>
                    )}
                    
                    <button
                      onClick={() => setShowThresholdInput(false)}
                      className="btn-secondary"
                      disabled={loading}
                    >
                      {t('common.cancel')}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Price Display */}
        <div className="mb-8">
          <PriceDisplay
            priceData={priceData}
            asset={selectedAsset}
            loading={loading}
          />
        </div>

        {/* Info Section */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
                     <h3 className="text-lg font-medium text-blue-800 mb-4">{t('info.aboutProject')}</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-blue-700">
            <div>
                             <h4 className="font-medium mb-2">{t('info.technologies')}</h4>
              <ul className="space-y-1">
                                 <li>• {t('info.techList.solana')}</li>
                 <li>• {t('info.techList.anchor')}</li>
                 <li>• {t('info.techList.pyth')}</li>
                 <li>• {t('info.techList.react')}</li>
              </ul>
            </div>
            <div>
                             <h4 className="font-medium mb-2">{t('info.features')}</h4>
              <ul className="space-y-1">
                                 <li>• {t('info.featureList.realtime')}</li>
                 <li>• {t('info.featureList.alerts')}</li>
                 <li>• {t('info.featureList.pdas')}</li>
                 <li>• {t('info.featureList.integration')}</li>
              </ul>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

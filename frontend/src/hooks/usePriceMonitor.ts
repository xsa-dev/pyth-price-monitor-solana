import { useState, useCallback } from 'react';
import { PublicKey } from '@solana/web3.js';
import { DEFAULT_THRESHOLDS, PROGRAM_ID } from '../utils/constants';
import { getProvider, getProgram, findPriceMonitorPDA } from '../utils/solana';
import type { Asset, AlertThresholds, MonitorConfig, PriceData } from '../types';

export const usePriceMonitor = () => {
  const [monitors, setMonitors] = useState<MonitorConfig[]>([]);
  const [selectedAsset, setSelectedAsset] = useState<Asset | null>(null);
  const [priceData, setPriceData] = useState<PriceData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [existingMonitors, setExistingMonitors] = useState<MonitorConfig[]>([]);
  const [toggleSuccess, setToggleSuccess] = useState<string | null>(null);

  // Select asset
  const selectAsset = useCallback((asset: Asset) => {
    setSelectedAsset(asset);
    setError(null);
    
    // Simulate price data for demo
    if (asset) {
      const mockPriceData: PriceData = {
        price: getMockPrice(asset.symbol),
        confidence: 0.95,
        timestamp: Date.now(),
        change24h: getMockChange24h(asset.symbol)
      };
      setPriceData(mockPriceData);
    }
  }, []);

  // Get default thresholds for asset
  const getDefaultThresholds = useCallback((assetSymbol: string): AlertThresholds => {
    const asset = assetSymbol.split('/')[0];
    return DEFAULT_THRESHOLDS[asset as keyof typeof DEFAULT_THRESHOLDS] || { high: null, low: null };
  }, []);

  // Initialize monitor
  const initializeMonitor = useCallback(async (
    assetSymbol: string, 
    alertThresholds: AlertThresholds,
    wallet: any
  ): Promise<string | null> => {
    try {
      setLoading(true);
      setError(null);

      // Get provider and program
      const provider = getProvider(wallet);
      const program = await getProgram(provider);
      
      // Find PDA for the monitor
      const [monitorPDA] = findPriceMonitorPDA(
        wallet.publicKey,
        assetSymbol,
        new PublicKey(PROGRAM_ID)
      );
      
      // Check if monitor already exists
      let monitorExists = false;
      try {
        const existingMonitor = await (program.account as any).priceMonitor.fetch(monitorPDA);
        monitorExists = existingMonitor && existingMonitor.owner.equals(wallet.publicKey);
      } catch (error) {
        // Monitor doesn't exist, which is fine
        monitorExists = false;
      }
      
      // If monitor exists, close it first
      if (monitorExists) {
        try {
          await program.methods
            .closeMonitor(assetSymbol)
            .accounts({
              monitor: monitorPDA,
              owner: wallet.publicKey
            })
            .rpc();
          
          console.log(`Closed existing monitor for ${assetSymbol}`);
        } catch (closeError) {
          console.warn('Failed to close existing monitor:', closeError);
          // Continue anyway, the new initialization might still work
        }
      }
      
      // Convert thresholds to program format (multiply by 100 for cent precision)
      const thresholdHigh = alertThresholds.high ? Math.floor(alertThresholds.high * 100) : null;
      const thresholdLow = alertThresholds.low ? Math.floor(alertThresholds.low * 100) : null;
      
      // Create monitor on-chain
      const tx = await program.methods
        .initializeMonitor(
          assetSymbol,
          thresholdHigh,
          thresholdLow
        )
        .accounts({
          monitor: monitorPDA,
          owner: wallet.publicKey,
          systemProgram: new PublicKey('11111111111111111111111111111111')
        })
        .rpc();
      
      // Create monitor config for local state
      const monitorConfig: MonitorConfig = {
        asset: { symbol: assetSymbol, name: assetSymbol, decimals: 6 },
        assetSymbol,
        thresholds: alertThresholds,
        alertThresholds,
        isActive: true,
        createdAt: Date.now(),
        lastUpdated: Date.now(),
        totalAlerts: 0
      };

      // Update both monitors and existingMonitors state
      setMonitors(prev => [...prev, monitorConfig]);
      setExistingMonitors(prev => [...prev, monitorConfig]);
      
      return tx;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to initialize monitor');
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  // Update thresholds
  const updateThresholds = useCallback(async (
    assetSymbol: string, 
    alertThresholds: AlertThresholds,
    wallet: any
  ): Promise<boolean> => {
    try {
      setLoading(true);
      setError(null);

      // Get provider and program
      const provider = getProvider(wallet);
      const program = await getProgram(provider);
      
      // Find PDA for the monitor
      const [monitorPDA] = findPriceMonitorPDA(
        wallet.publicKey,
        assetSymbol,
        new PublicKey(PROGRAM_ID)
      );
      
      // Convert thresholds to program format (multiply by 100 for cent precision)
      const thresholdHigh = alertThresholds.high ? Math.floor(alertThresholds.high * 100) : null;
      const thresholdLow = alertThresholds.low ? Math.floor(alertThresholds.low * 100) : null;
      
      // Update thresholds on-chain
      await program.methods
        .setAlertThresholds(thresholdHigh, thresholdLow)
        .accounts({
          monitor: monitorPDA,
          owner: wallet.publicKey
        })
        .rpc();

      // Update local state
      setMonitors(prev => prev.map(monitor => 
        monitor.assetSymbol === assetSymbol 
          ? { ...monitor, alertThresholds }
          : monitor
      ));
      
      // Also update existingMonitors state
      setExistingMonitors(prev => prev.map(monitor => 
        monitor.assetSymbol === assetSymbol 
          ? { ...monitor, alertThresholds }
          : monitor
      ));

      return true;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update thresholds');
      return false;
    } finally {
      setLoading(false);
    }
  }, []);

  // Toggle monitor
  const toggleMonitor = useCallback(async (assetSymbol: string, wallet: any): Promise<void> => {
    try {
      setLoading(true);
      setError(null);
      setToggleSuccess(null);

      // Get provider and program
      const provider = getProvider(wallet);
      const program = await getProgram(provider);
      
      // Find PDA for the monitor
      const [monitorPDA] = findPriceMonitorPDA(
        wallet.publicKey,
        assetSymbol,
        new PublicKey(PROGRAM_ID)
      );
      
      // Toggle monitor on-chain - no arguments needed according to IDL
      await program.methods
        .toggleMonitor()
        .accounts({
          monitor: monitorPDA,
          owner: wallet.publicKey
        })
        .rpc();

      // Update local state
      setMonitors(prev => prev.map(monitor => 
        monitor.assetSymbol === assetSymbol 
          ? { ...monitor, isActive: !monitor.isActive }
          : monitor
      ));
      
      // Also update existingMonitors state
      setExistingMonitors(prev => prev.map(monitor => 
        monitor.assetSymbol === assetSymbol 
          ? { ...monitor, isActive: !monitor.isActive }
          : monitor
      ));
      
      // Show success message
      setToggleSuccess(`Monitor for ${assetSymbol} ${existingMonitors.find(m => m.assetSymbol === assetSymbol)?.isActive ? 'disabled' : 'enabled'} successfully`);
      
      // Clear success message after 3 seconds
      setTimeout(() => setToggleSuccess(null), 3000);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to toggle monitor');
    } finally {
      setLoading(false);
    }
  }, [existingMonitors]);

  // Delete monitor
  const deleteMonitor = useCallback(async (assetSymbol: string, wallet: any): Promise<boolean> => {
    try {
      setLoading(true);
      setError(null);

      // Get provider and program
      const provider = getProvider(wallet);
      const program = await getProgram(provider);
      
      // Find PDA for the monitor
      const [monitorPDA] = findPriceMonitorPDA(
        wallet.publicKey,
        assetSymbol,
        new PublicKey(PROGRAM_ID)
      );
      
      // Check if monitor exists before trying to delete it
      try {
        const monitorAccount = await (program.account as any).priceMonitor.fetch(monitorPDA);
        
        if (!monitorAccount) {
          setError(`Monitor for ${assetSymbol} does not exist on blockchain`);
          return false;
        }
        
        // Verify ownership
        if (!monitorAccount.owner.equals(wallet.publicKey)) {
          setError('You can only delete your own monitors');
          return false;
        }
      } catch (error) {
        setError(`Monitor for ${assetSymbol} does not exist on blockchain`);
        return false;
      }
      
      // Close monitor on-chain
      await program.methods
        .closeMonitor(assetSymbol)
        .accounts({
          monitor: monitorPDA,
          owner: wallet.publicKey
        })
        .rpc();

      // Remove from local state
      setMonitors(prev => prev.filter(monitor => monitor.assetSymbol !== assetSymbol));
      setExistingMonitors(prev => prev.filter(monitor => monitor.assetSymbol !== assetSymbol));
      
      return true;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete monitor');
      return false;
    } finally {
      setLoading(false);
    }
  }, []);

  // Load existing monitors for user
  const loadExistingMonitors = useCallback(async (userPublicKey: string, wallet: any) => {
    try {
      setLoading(true);
      setError(null);
      
      // Get provider and program
      const provider = getProvider(wallet);
      const program = await getProgram(provider);
      
      // For now, we'll use a simple approach to find monitors
      // In a production app, you might want to use a more sophisticated indexing approach
      const userPubkey = new PublicKey(userPublicKey);
      
      // Try to find monitors for known assets
      const knownAssets = ['SOL/USD', 'BTC/USD', 'ETH/USD', 'USDC/USD', 'BNB/USD', 'XRP/USD', 'ADA/USD', 'DOGE/USD', 'MATIC/USD', 'DOT/USD', 'LTC/USD', 'AVAX/USD', 'LINK/USD', 'UNI/USD', 'ATOM/USD', 'ETC/USD', 'FIL/USD', 'NEAR/USD', 'ALGO/USD', 'VET/USD'];
      const foundMonitors: MonitorConfig[] = [];
      
      for (const assetSymbol of knownAssets) {
        try {
          const [monitorPDA] = findPriceMonitorPDA(
            userPubkey,
            assetSymbol,
            new PublicKey(PROGRAM_ID)
          );
          
          // Try to fetch the monitor account
          const monitorAccount = await (program.account as any).priceMonitor.fetch(monitorPDA);
          
          if (monitorAccount && monitorAccount.owner.equals(userPubkey)) {
            foundMonitors.push({
              asset: { symbol: assetSymbol, name: assetSymbol, decimals: 6 },
              assetSymbol,
              thresholds: {
                high: monitorAccount.alertThresholdHigh ? monitorAccount.alertThresholdHigh.toNumber() / 100 : null,
                low: monitorAccount.alertThresholdLow ? monitorAccount.alertThresholdLow.toNumber() / 100 : null
              },
              alertThresholds: {
                high: monitorAccount.alertThresholdHigh ? monitorAccount.alertThresholdHigh.toNumber() / 100 : null,
                low: monitorAccount.alertThresholdLow ? monitorAccount.alertThresholdLow.toNumber() / 100 : null
              },
              isActive: monitorAccount.isActive,
              createdAt: monitorAccount.createdAt ? monitorAccount.createdAt.toNumber() : Date.now(),
              lastUpdated: monitorAccount.lastUpdated ? monitorAccount.lastUpdated.toNumber() : Date.now(),
              totalAlerts: monitorAccount.totalAlerts ? monitorAccount.totalAlerts.toNumber() : 0
            });
          }
        } catch (error) {
          // Monitor doesn't exist for this asset, skip
          continue;
        }
      }
      
      setExistingMonitors(foundMonitors);
      setMonitors(foundMonitors);
      
      return foundMonitors;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load existing monitors');
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  // Clear error
  const clearError = useCallback(() => {
    setError(null);
  }, []);

  // Refresh existing monitors (useful after creating new ones)
  const refreshExistingMonitors = useCallback(async (wallet: any) => {
    if (wallet && wallet.publicKey) {
      await loadExistingMonitors(wallet.publicKey.toString(), wallet);
    }
  }, [loadExistingMonitors]);

  // Mock price data for demo
  const getMockPrice = (symbol: string): number => {
    const prices: { [key: string]: number } = {
      'SOL/USD': 95.50,
      'BTC/USD': 43250.00,
      'ETH/USD': 2650.00,
      'USDC/USD': 1.00,
      'BNB/USD': 320.00,
      'XRP/USD': 0.75,
      'ADA/USD': 0.65,
      'DOGE/USD': 0.12,
      'MATIC/USD': 1.25,
      'DOT/USD': 12.50,
      'LTC/USD': 125.00,
      'AVAX/USD': 35.00,
      'LINK/USD': 15.50,
      'UNI/USD': 12.00,
      'ATOM/USD': 18.00,
      'ETC/USD': 35.00,
      'FIL/USD': 7.50,
      'NEAR/USD': 6.00,
      'ALGO/USD': 1.50,
      'VET/USD': 0.035
    };
    return prices[symbol] || 100.00;
  };

  const getMockChange24h = (symbol: string): number => {
    const changes: { [key: string]: number } = {
      'SOL/USD': 2.5,
      'BTC/USD': -1.2,
      'ETH/USD': 0.8,
      'USDC/USD': 0.0,
      'BNB/USD': 1.8,
      'XRP/USD': -0.5,
      'ADA/USD': 1.2,
      'DOGE/USD': 3.0,
      'MATIC/USD': -0.8,
      'DOT/USD': 2.1,
      'LTC/USD': 0.9,
      'AVAX/USD': -1.5,
      'LINK/USD': 1.7,
      'UNI/USD': -0.3,
      'ATOM/USD': 0.6,
      'ETC/USD': -0.9,
      'FIL/USD': 1.4,
      'NEAR/USD': 2.8,
      'ALGO/USD': -0.7,
      'VET/USD': 1.1
    };
    return changes[symbol] || 0.0;
  };

  return {
    monitors,
    existingMonitors,
    selectedAsset,
    priceData,
    loading,
    error,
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
  };
};

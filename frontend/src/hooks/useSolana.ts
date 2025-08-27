import { useState, useEffect, useCallback } from 'react';
import { useWallet } from '@solana/wallet-adapter-react';
import { Connection } from '@solana/web3.js';
import { getConnection, getNetworkDisplayName } from '../utils/solana';

export const useSolana = () => {
  const { publicKey, connected, disconnect } = useWallet();
  const [connection, setConnection] = useState<Connection | null>(null);
  const [balance, setBalance] = useState<number | null>(null);
  const [network, setNetwork] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Initialize connection
  useEffect(() => {
    if (connected) {
      const conn = getConnection();
      setConnection(conn);
      setNetwork(getNetworkDisplayName());
    }
  }, [connected]);

  // Get balance
  const getBalance = useCallback(async () => {
    if (!connection || !publicKey) return;

    try {
      setLoading(true);
      const bal = await connection.getBalance(publicKey);
      setBalance(bal / 1e9); // Convert lamports to SOL
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to get balance');
    } finally {
      setLoading(false);
    }
  }, [connection, publicKey]);

  // Update balance periodically
  useEffect(() => {
    if (connected) {
      getBalance();
      const interval = setInterval(getBalance, 30000); // Update every 30 seconds
      return () => clearInterval(interval);
    }
  }, [connected, getBalance]);

  // Format balance
  const formatBalance = (balance: number): string => {
    return balance.toFixed(4);
  };

  // Get short address
  const shortAddress = publicKey ? 
    `${publicKey.toString().slice(0, 4)}...${publicKey.toString().slice(-4)}` : 
    '';

  return {
    connection,
    publicKey,
    isConnected: connected,
    balance,
    network,
    loading,
    error,
    shortAddress,
    formatBalance,
    disconnect,
    getBalance,
    wallet: useWallet()
  };
};

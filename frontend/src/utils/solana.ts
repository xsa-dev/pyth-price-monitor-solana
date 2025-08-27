import { Connection, PublicKey } from '@solana/web3.js';
import { AnchorProvider, Program } from '@coral-xyz/anchor';

import { SOLANA_NETWORK, SOLANA_RPC_URL } from './constants';

// Initialize Solana connection
export const getConnection = (): Connection => {
  return new Connection(SOLANA_RPC_URL, 'confirmed');
};

// Initialize Anchor provider
export const getProvider = (wallet: any): AnchorProvider => {
  const connection = getConnection();
  return new AnchorProvider(connection, wallet, {
    commitment: 'confirmed',
    preflightCommitment: 'confirmed',
  });
};

// Get program instance
export const getProgram = async (provider: AnchorProvider): Promise<Program> => {
  try {
    // Import the IDL from the copied file
    const { default: idl } = await import('../pyth_price_monitor.json');
    
    if (!idl) {
      throw new Error('Failed to load IDL');
    }
    
    // Create the program instance - new API for Anchor 0.31.0+
    const program = new Program(idl, provider);
    
    console.log('Program loaded successfully:', program.programId.toString());
    return program;
  } catch (error) {
    console.error('Error loading program:', error);
    throw error;
  }
};

// Find PDA for price monitor
export const findPriceMonitorPDA = (
  owner: PublicKey,
  assetSymbol: string,
  programId: PublicKey
): [PublicKey, number] => {
  const seeds = [
    Buffer.from('price_monitor'),
    owner.toBuffer(),
    Buffer.from(assetSymbol)
  ];
  
  return PublicKey.findProgramAddressSync(seeds, programId);
};

// Get network display name
export const getNetworkDisplayName = (): string => {
  if (SOLANA_NETWORK === 'devnet') {
    return 'Devnet';
  } else if (SOLANA_NETWORK === 'testnet') {
    return 'Testnet';
  } else if (SOLANA_NETWORK === 'mainnet-beta') {
    return 'Mainnet Beta';
  } else {
    return SOLANA_NETWORK;
  }
};

// Format SOL amount
export const formatSOL = (lamports: number): string => {
  return (lamports / 1e9).toFixed(4);
};

// Validate public key
export const isValidPublicKey = (key: string): boolean => {
  try {
    new PublicKey(key);
    return true;
  } catch {
    return false;
  }
};

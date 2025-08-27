import { ConnectionProvider, WalletProvider } from '@solana/wallet-adapter-react';
import { WalletModalProvider } from '@solana/wallet-adapter-react-ui';
import { PhantomWalletAdapter, SolflareWalletAdapter } from '@solana/wallet-adapter-wallets';
import { PriceMonitor } from './components/PriceMonitor';
import { SOLANA_RPC_URL } from './utils/constants';

// Import i18n configuration
import './i18n';

// Import wallet adapter styles
import '@solana/wallet-adapter-react-ui/styles.css';

// Configure wallet adapters
const wallets = [
  new PhantomWalletAdapter(),
  new SolflareWalletAdapter(),
];

// Configure endpoint
const endpoint = SOLANA_RPC_URL;

function App() {
  return (
    <ConnectionProvider endpoint={endpoint}>
      <WalletProvider wallets={wallets} autoConnect>
        <WalletModalProvider>
          <PriceMonitor />
        </WalletModalProvider>
      </WalletProvider>
    </ConnectionProvider>
  );
}

export default App;

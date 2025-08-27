# i18next Internationalization Guide

This project uses i18next for internationalization (i18n) and supports English and Russian languages.

## Installed Packages

- `i18next` - Main internationalization library
- `react-i18next` - React integration for i18next
- `i18next-browser-languagedetector` - Automatic browser language detection

## File Structure

```
src/
├── i18n.ts                    # i18next configuration
├── locales/                   # Localization files
│   ├── en.json               # English language
│   └── ru.json               # Russian language
└── components/
    └── LanguageSwitcher.tsx  # Language switching component
```

## Usage

### 1. Import i18n

In `main.tsx` and `App.tsx`, import is already added:
```typescript
import './i18n';
```

### 2. Usage in Components

```typescript
import { useTranslation } from 'react-i18next';

export const MyComponent: React.FC = () => {
  const { t, i18n } = useTranslation();
  
  // Simple translation
  const title = t('common.title');
  
  // Translation with parameters
  const message = t('welcome.message', { name: 'John' });
  
  // Change language
  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
  };
  
  return (
    <div>
      <h1>{title}</h1>
      <p>{message}</p>
      <button onClick={() => changeLanguage('ru')}>RU</button>
      <button onClick={() => changeLanguage('en')}>EN</button>
    </div>
  );
};
```

### 3. Translation Structure

Translations are organized in hierarchical structure:

```json
{
  "translation": {
    "common": {
      "loading": "Loading...",
      "error": "Error"
    },
    "header": {
      "title": "Pyth Price Monitor"
    },
    "wallet": {
      "connect": "Connect Wallet",
      "features": {
        "monitoring": "Price monitoring"
      }
    }
  }
}
```

### 4. Available Translation Keys

#### Common
- `common.loading` - Loading...
- `common.error` - Error
- `common.cancel` - Cancel
- `common.save` - Save
- `common.language` - Language
- `common.selected` - Selected

#### Header
- `header.title` - Pyth Price Monitor
- `header.balance` - Balance
- `header.wallet` - Wallet

#### Wallet
- `wallet.connect` - Connect Wallet
- `wallet.description` - Description
- `wallet.supportedWallets` - Supported Wallets
- `wallet.features` - Features

#### Monitor
- `monitor.title` - Monitor title
- `monitor.configure` - Configure monitor
- `monitor.active` - Active
- `monitor.inactive` - Inactive

#### Assets
- `assets.selectAsset` - Select asset
- `assets.selectedAsset` - Selected asset
- `assets.name` - Name
- `assets.symbol` - Symbol

#### Thresholds
- `thresholds.title` - Threshold configuration
- `thresholds.high` - High threshold
- `thresholds.low` - Low threshold
- `thresholds.errors.*` - Error messages

#### Price
- `price.currentPrice` - Current price
- `price.loadingData` - Loading data
- `price.noData` - No data

#### Monitors
- `monitors.existingMonitors` - Existing monitors
- `monitors.noMonitors` - No active monitors
- `monitors.yourMonitors` - Your price monitors

#### Info
- `info.aboutProject` - About project
- `info.technologies` - Technologies
- `info.features` - Features

## Adding New Languages

1. Create new file in `src/locales/` (e.g., `de.json`)
2. Add translations in same format as existing ones
3. Update `src/i18n.ts`:

```typescript
import deTranslations from './locales/de.json';

const resources = {
  en: { translation: enTranslations.translation },
  ru: { translation: ruTranslations.translation },
  de: { translation: deTranslations.translation }  // New language
};
```

4. Update `LanguageSwitcher.tsx`:

```typescript
<button onClick={() => changeLanguage('de')}>DE</button>
```

## Adding New Translations

1. Add key to both localization files (`en.json` and `ru.json`)
2. Use in components via `t('new.key')`

## Features

- **Auto-language detection**: Application automatically detects browser language
- **Caching**: Selected language is saved in localStorage
- **Fallback**: If translation not found, English is used
- **Interpolation**: Parameter substitution supported: `t('welcome', { name: 'John' })`

## Debugging

In development mode, i18next debug mode is enabled. In browser console, you'll see information about translation loading and missing keys.

## Useful Links

- [i18next Documentation](https://www.i18next.com/)
- [react-i18next Documentation](https://react.i18next.com/)
- [i18next Browser Language Detector](https://github.com/i18next/i18next-browser-languagedetector)

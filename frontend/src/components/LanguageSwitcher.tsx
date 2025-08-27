import React from 'react';
import { useTranslation } from 'react-i18next';

export const LanguageSwitcher: React.FC = () => {
  const { t, i18n } = useTranslation();

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
  };

  const currentLanguage = i18n.language;

  return (
    <div className="flex items-center space-x-2">
      <span className="text-sm text-gray-500">{t('common.language')}:</span>
      <div className="flex bg-gray-100 rounded-lg p-1">
        <button
          onClick={() => changeLanguage('ru')}
          className={`px-3 py-1 text-sm font-medium rounded-md transition-colors duration-200 ${
            currentLanguage === 'ru'
              ? 'bg-white text-gray-900 shadow-sm'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          RU
        </button>
        <button
          onClick={() => changeLanguage('en')}
          className={`px-3 py-1 text-sm font-medium rounded-md transition-colors duration-200 ${
            currentLanguage === 'en'
              ? 'bg-white text-gray-900 shadow-sm'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          EN
        </button>
      </div>
    </div>
  );
};

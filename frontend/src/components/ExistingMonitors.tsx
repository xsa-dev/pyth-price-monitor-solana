import React from 'react';
import { useTranslation } from 'react-i18next';
import type { MonitorConfig } from '../types';

interface ExistingMonitorsProps {
  monitors: MonitorConfig[];
  onMonitorSelect: (monitor: MonitorConfig) => void;
  onToggleMonitor: (assetSymbol: string) => void;
  onDeleteMonitor: (assetSymbol: string) => void;
  loading?: boolean;
}

export const ExistingMonitors: React.FC<ExistingMonitorsProps> = ({
  monitors,
  onMonitorSelect,
  onToggleMonitor,
  onDeleteMonitor,
  loading = false
}) => {
  const { t } = useTranslation();

  if (monitors.length === 0) {
    return (
      <div className="card text-center py-8">
        <div className="text-gray-400 mb-4">
          <svg className="mx-auto h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
          </svg>
        </div>
        <h3 className="text-lg font-medium text-gray-900 mb-2">{t('monitors.noMonitors')}</h3>
        <p className="text-gray-500">{t('monitors.createFirst')}</p>
      </div>
    );
  }

  return (
    <div className="card">
      <h2 className="text-xl font-semibold text-gray-900 mb-6">{t('monitors.yourMonitors')}</h2>
      
      <div className="space-y-4">
        {monitors.map((monitor) => (
          <div
            key={monitor.assetSymbol}
            className="border border-gray-200 rounded-lg p-4 hover:border-solana-300 transition-colors cursor-pointer"
            onClick={() => onMonitorSelect(monitor)}
          >
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <div className="flex items-center space-x-3">
                  <h3 className="text-lg font-medium text-gray-900">{monitor.assetSymbol}</h3>
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                    monitor.isActive 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-gray-100 text-gray-800'
                  }`}>
                    {monitor.isActive ? t('monitor.active') : t('monitor.inactive')}
                  </span>
                </div>
                
                <div className="mt-2 grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-gray-500">{t('thresholds.high')}:</span>
                    <span className="ml-2 font-medium text-gray-900">
                      {monitor.alertThresholds.high !== null ? `$${monitor.alertThresholds.high}` : t('thresholds.notSet')}
                    </span>
                  </div>
                  <div>
                    <span className="text-gray-500">{t('thresholds.low')}:</span>
                    <span className="ml-2 font-medium text-gray-900">
                      {monitor.alertThresholds.low !== null ? `$${monitor.alertThresholds.low}` : t('thresholds.notSet')}
                    </span>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggleMonitor(monitor.assetSymbol);
                  }}
                  disabled={loading}
                  className={`px-3 py-1 text-sm rounded-md transition-colors ${
                    monitor.isActive
                      ? 'bg-red-100 text-red-700 hover:bg-red-200'
                      : 'bg-green-100 text-green-700 hover:bg-green-200'
                  }`}
                >
                  {monitor.isActive ? t('monitors.disable') : t('monitors.enable')}
                </button>
                
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    if (window.confirm(t('monitors.confirmDelete', { asset: monitor.assetSymbol }))) {
                      onDeleteMonitor(monitor.assetSymbol);
                    }
                  }}
                  disabled={loading}
                  className="px-3 py-1 text-sm rounded-md bg-red-100 text-red-700 hover:bg-red-200 transition-colors"
                  title={t('monitors.delete')}
                >
                  {t('monitors.delete')}
                </button>
                
                <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-6 pt-4 border-t border-gray-200">
        <p className="text-sm text-gray-600 text-center">
          {t('monitors.clickForDetails')}
        </p>
      </div>
    </div>
  );
};

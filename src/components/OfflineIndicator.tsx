import React from 'react';
import { WifiOff } from 'lucide-react';
import { useOnlineStatus } from '../hooks/useOnlineStatus';

interface OfflineIndicatorProps {
  uiLang: 'am' | 'en';
}

export const OfflineIndicator: React.FC<OfflineIndicatorProps> = ({ uiLang }) => {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-20 left-4 z-40 flex items-center gap-2 rounded-lg border border-amber-300 bg-amber-50 px-3.5 py-2 text-xs font-semibold text-amber-900 shadow-sm lg:bottom-4"
    >
      <WifiOff className="h-4 w-4 text-amber-700 shrink-0" />
      <span>
        {uiLang === 'am'
          ? 'ያለ ኢንተርኔት ሁነታ — ሁሉም ትርጉሞች እና ፎቶዎች በነፃ ይሰራሉ'
          : 'Offline Mode — All translations & photos work locally'}
      </span>
    </div>
  );
};

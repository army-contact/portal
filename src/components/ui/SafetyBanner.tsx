'use client';

import { LogOut } from 'lucide-react';
import { useFormContext } from '@/context/FormContext';
import { t } from '@/lib/translations';
import { QUICK_EXIT_URL } from '@/lib/constants';

export default function SafetyBanner() {
  const { language } = useFormContext();

  const handleQuickExit = () => {
    window.location.replace(QUICK_EXIT_URL);
  };

  return (
    <div className="bg-red-700 text-white px-4 py-2 flex items-center justify-between text-sm">
      <span className="font-medium">{t('safety.helpline', language)}</span>
      <button
        onClick={handleQuickExit}
        className="flex items-center gap-1.5 bg-white text-red-700 px-3 py-1.5 rounded-md font-bold text-xs hover:bg-red-50 active:bg-red-100 min-h-[36px]"
      >
        <LogOut size={14} />
        {t('safety.exit', language)}
      </button>
    </div>
  );
}

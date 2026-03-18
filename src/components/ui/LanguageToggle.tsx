'use client';

import { useFormContext } from '@/context/FormContext';
import { t } from '@/lib/translations';

export default function LanguageToggle() {
  const { language, setLanguage } = useFormContext();

  return (
    <div className="flex items-center gap-1 bg-stone-100 rounded-full p-1">
      <button
        onClick={() => setLanguage('hi')}
        className={`px-4 py-2 rounded-full text-sm font-medium transition-colors min-h-[40px] ${
          language === 'hi'
            ? 'bg-terracotta text-white shadow-sm'
            : 'text-stone-600 hover:text-stone-900'
        }`}
      >
        {t('lang.hindi', language)}
      </button>
      <button
        onClick={() => setLanguage('en')}
        className={`px-4 py-2 rounded-full text-sm font-medium transition-colors min-h-[40px] ${
          language === 'en'
            ? 'bg-terracotta text-white shadow-sm'
            : 'text-stone-600 hover:text-stone-900'
        }`}
      >
        {t('lang.english', language)}
      </button>
    </div>
  );
}

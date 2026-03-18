'use client';

import SafetyBanner from '@/components/ui/SafetyBanner';
import LanguageToggle from '@/components/ui/LanguageToggle';
import WizardContainer from '@/components/wizard/WizardContainer';
import { useFormContext } from '@/context/FormContext';
import { t } from '@/lib/translations';

export default function Home() {
  const { language } = useFormContext();

  return (
    <main className="min-h-screen bg-background">
      <SafetyBanner />

      {/* Header */}
      <header className="text-center pt-4 pb-2 px-4 space-y-3">
        <div className="flex justify-center">
          <LanguageToggle />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-terracotta">
            {t('app.title', language)}
          </h1>
          <p className="text-sm text-stone-500 mt-1">
            {t('app.subtitle', language)}
          </p>
        </div>
      </header>

      {/* Wizard */}
      <WizardContainer />
    </main>
  );
}

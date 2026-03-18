'use client';

import { ArrowLeft, ArrowRight, Send, Loader2 } from 'lucide-react';
import { useFormContext } from '@/context/FormContext';
import { t } from '@/lib/translations';
import { WizardStep } from '@/types';

interface NavigationButtonsProps {
  currentStep: WizardStep;
  onNext: () => void;
  onBack: () => void;
  onSubmit: () => void;
  isSubmitting: boolean;
}

export default function NavigationButtons({
  currentStep,
  onNext,
  onBack,
  onSubmit,
  isSubmitting,
}: NavigationButtonsProps) {
  const { language } = useFormContext();
  const isLastStep = currentStep === 4;

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-stone-200 px-4 py-3 flex gap-3 safe-area-bottom">
      {currentStep > 1 && (
        <button
          onClick={onBack}
          disabled={isSubmitting}
          className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl border border-stone-300 text-stone-700 font-medium min-h-[48px] hover:bg-stone-50 active:bg-stone-100 disabled:opacity-50"
        >
          <ArrowLeft size={18} />
          {t('nav.back', language)}
        </button>
      )}

      {isLastStep ? (
        <button
          onClick={onSubmit}
          disabled={isSubmitting}
          className="flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-sage text-white font-semibold min-h-[48px] hover:bg-sage/90 active:bg-sage/80 disabled:opacity-70 shadow-md"
        >
          {isSubmitting ? (
            <>
              <Loader2 size={18} className="animate-spin" />
              {t('nav.submitting', language)}
            </>
          ) : (
            <>
              <Send size={18} />
              {t('nav.submit', language)}
            </>
          )}
        </button>
      ) : (
        <button
          onClick={onNext}
          className="flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-terracotta text-white font-semibold min-h-[48px] hover:bg-terracotta/90 active:bg-terracotta/80 shadow-md"
        >
          {t('nav.next', language)}
          <ArrowRight size={18} />
        </button>
      )}
    </div>
  );
}

'use client';

import { useFormContext } from '@/context/FormContext';
import { t } from '@/lib/translations';
import { TOTAL_STEPS } from '@/lib/constants';
import { WizardStep } from '@/types';

interface ProgressBarProps {
  currentStep: WizardStep;
}

export default function ProgressBar({ currentStep }: ProgressBarProps) {
  const { language } = useFormContext();

  return (
    <div className="space-y-2">
      {/* Step labels */}
      <div className="flex justify-between text-xs">
        {Array.from({ length: TOTAL_STEPS }, (_, i) => {
          const step = (i + 1) as WizardStep;
          const isActive = step === currentStep;
          const isCompleted = step < currentStep;
          return (
            <span
              key={step}
              className={`text-center flex-1 ${
                isActive
                  ? 'text-terracotta font-semibold'
                  : isCompleted
                  ? 'text-sage font-medium'
                  : 'text-stone-400'
              }`}
            >
              {t(`step.${step}`, language)}
            </span>
          );
        })}
      </div>

      {/* Progress dots and bar */}
      <div className="flex items-center gap-1">
        {Array.from({ length: TOTAL_STEPS }, (_, i) => {
          const step = (i + 1) as WizardStep;
          const isActive = step === currentStep;
          const isCompleted = step < currentStep;
          return (
            <div
              key={step}
              className={`h-1.5 flex-1 rounded-full transition-colors ${
                isActive
                  ? 'bg-terracotta'
                  : isCompleted
                  ? 'bg-sage'
                  : 'bg-stone-200'
              }`}
            />
          );
        })}
      </div>
    </div>
  );
}

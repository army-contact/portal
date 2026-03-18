'use client';

import { useFormContext } from '@/context/FormContext';
import { t } from '@/lib/translations';
import { WizardStep } from '@/types';

interface StepReviewProps {
  onGoToStep: (step: WizardStep) => void;
}

export default function StepReview({ onGoToStep }: StepReviewProps) {
  const { formData, language } = useFormContext();

  const rows: { label: string; value: string; step: WizardStep }[] = [
    {
      label: t('review.name', language),
      value: formData.name,
      step: 1,
    },
    {
      label: t('review.phone', language),
      value: formData.phone,
      step: 1,
    },
    {
      label: t('review.email', language),
      value: formData.email || t('review.notProvided', language),
      step: 1,
    },
    {
      label: t('review.abuseTypes', language),
      value: formData.abuseTypes.map((type) => t(`abuse.${type}`, language)).join(', '),
      step: 2,
    },
    {
      label: t('review.description', language),
      value: formData.description || t('review.notProvided', language),
      step: 3,
    },
    {
      label: t('review.voiceNote', language),
      value: formData.voiceNote
        ? t('review.voiceAttached', language) + ` (${Math.round(formData.voiceNoteDuration)}s)`
        : t('review.notProvided', language),
      step: 3,
    },
  ];

  return (
    <div className="space-y-4">
      <p className="text-center text-stone-600 text-sm font-medium">
        {t('review.title', language)}
      </p>

      <div className="divide-y divide-stone-200 rounded-2xl border border-stone-200 bg-white overflow-hidden">
        {rows.map((row, i) => (
          <div key={i} className="flex items-start justify-between p-4 gap-3">
            <div className="flex-1 min-w-0">
              <p className="text-xs text-stone-400 uppercase tracking-wide">{row.label}</p>
              <p className="text-sm text-stone-800 mt-0.5 break-words">{row.value}</p>
            </div>
            <button
              onClick={() => onGoToStep(row.step)}
              className="text-terracotta text-xs font-medium hover:underline flex-shrink-0 min-h-[32px] flex items-center"
            >
              {t('review.edit', language)}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

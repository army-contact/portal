'use client';

import { useFormContext } from '@/context/FormContext';
import { t } from '@/lib/translations';
import { ABUSE_CATEGORIES } from '@/lib/constants';
import AbuseTypeCard from '@/components/ui/AbuseTypeCard';

interface StepAbuseTypeProps {
  errors: Record<string, string>;
}

export default function StepAbuseType({ errors }: StepAbuseTypeProps) {
  const { formData, dispatch, language } = useFormContext();

  return (
    <div className="space-y-4">
      <p className="text-center text-stone-500 text-sm">{t('abuse.select', language)}</p>

      <div className="space-y-3">
        {ABUSE_CATEGORIES.map((category) => (
          <AbuseTypeCard
            key={category}
            category={category}
            selected={formData.abuseTypes.includes(category)}
            onToggle={() => dispatch({ type: 'TOGGLE_ABUSE_TYPE', payload: category })}
          />
        ))}
      </div>

      {errors.abuseTypes && (
        <p className="text-red-500 text-sm text-center">{errors.abuseTypes}</p>
      )}
    </div>
  );
}

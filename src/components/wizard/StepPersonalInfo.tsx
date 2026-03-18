'use client';

import { useFormContext } from '@/context/FormContext';
import { t } from '@/lib/translations';
import InputField from '@/components/ui/InputField';
interface StepPersonalInfoProps {
  errors: Record<string, string>;
}

export default function StepPersonalInfo({ errors }: StepPersonalInfoProps) {
  const { formData, dispatch, language } = useFormContext();

  return (
    <div className="space-y-6">
      <InputField
        label={t('personal.name', language)}
        value={formData.name}
        onChange={(v) => dispatch({ type: 'SET_NAME', payload: v })}
        placeholder={t('personal.name.placeholder', language)}
        error={errors.name}
        required
      />

      <InputField
        label={t('personal.phone', language)}
        value={formData.phone}
        onChange={(v) => dispatch({ type: 'SET_PHONE', payload: v })}
        placeholder={t('personal.phone.placeholder', language)}
        type="tel"
        error={errors.phone}
      />

      <InputField
        label={t('personal.email', language)}
        value={formData.email}
        onChange={(v) => dispatch({ type: 'SET_EMAIL', payload: v })}
        placeholder={t('personal.email.placeholder', language)}
        type="email"
        error={errors.email}
      />
    </div>
  );
}

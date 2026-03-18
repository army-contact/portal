import { FormData, StepValidation, WizardStep, Language } from '@/types';
import { t } from './translations';

export function validatePhone(phone: string): boolean {
  return /^[6-9]\d{9}$/.test(phone.replace(/\s/g, ''));
}

export function validateEmail(email: string): boolean {
  if (!email) return true; // optional
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function validateStep(step: WizardStep, data: FormData, lang: Language): StepValidation {
  const errors: Record<string, string> = {};

  switch (step) {
    case 1: {
      if (!data.name.trim()) {
        errors.name = t('validation.nameRequired', lang);
      }
      if (data.phone.trim() && !validatePhone(data.phone)) {
        errors.phone = t('validation.phoneInvalid', lang);
      }
      if (data.email && !validateEmail(data.email)) {
        errors.email = t('validation.emailInvalid', lang);
      }
      break;
    }
    case 2: {
      if (data.abuseTypes.length === 0) {
        errors.abuseTypes = t('validation.abuseRequired', lang);
      }
      break;
    }
    case 3: {
      if (!data.description.trim() && !data.voiceNote) {
        errors.description = t('validation.descRequired', lang);
      }
      break;
    }
    case 4:
      break;
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

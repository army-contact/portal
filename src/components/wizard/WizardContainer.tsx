'use client';

import { useState } from 'react';
import { CheckCircle2, AlertCircle } from 'lucide-react';
import { useFormContext } from '@/context/FormContext';
import { t } from '@/lib/translations';
import { validateStep } from '@/lib/validators';
import { sendComplaint } from '@/lib/emailjs';
import { WizardStep } from '@/types';
import ProgressBar from './ProgressBar';
import StepPersonalInfo from './StepPersonalInfo';
import StepAbuseType from './StepAbuseType';
import StepDescription from './StepDescription';
import StepReview from './StepReview';
import NavigationButtons from './NavigationButtons';

export default function WizardContainer() {
  const { formData, dispatch, language } = useFormContext();
  const [currentStep, setCurrentStep] = useState<WizardStep>(1);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitState, setSubmitState] = useState<'idle' | 'success' | 'error'>('idle');

  const handleNext = () => {
    const validation = validateStep(currentStep, formData, language);
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }
    setErrors({});
    setCurrentStep((prev) => Math.min(prev + 1, 4) as WizardStep);
  };

  const handleBack = () => {
    setErrors({});
    setCurrentStep((prev) => Math.max(prev - 1, 1) as WizardStep);
  };

  const handleGoToStep = (step: WizardStep) => {
    setErrors({});
    setCurrentStep(step);
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    try {
      await sendComplaint(formData, language);
      setSubmitState('success');
    } catch {
      setSubmitState('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleNewComplaint = () => {
    dispatch({ type: 'RESET' });
    setCurrentStep(1);
    setSubmitState('idle');
    setErrors({});
  };

  // Success screen
  if (submitState === 'success') {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] px-6 text-center space-y-6">
        <div className="w-20 h-20 rounded-full bg-sage/20 flex items-center justify-center">
          <CheckCircle2 size={48} className="text-sage" />
        </div>
        <p className="text-lg text-stone-700 leading-relaxed max-w-sm">
          {t('submit.success', language)}
        </p>
        <button
          onClick={handleNewComplaint}
          className="px-6 py-3 rounded-xl bg-terracotta text-white font-semibold min-h-[48px]"
        >
          {t('submit.newComplaint', language)}
        </button>
      </div>
    );
  }

  // Error screen
  if (submitState === 'error') {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] px-6 text-center space-y-6">
        <div className="w-20 h-20 rounded-full bg-red-100 flex items-center justify-center">
          <AlertCircle size={48} className="text-red-500" />
        </div>
        <p className="text-lg text-stone-700 leading-relaxed max-w-sm">
          {t('submit.error', language)}
        </p>
        <button
          onClick={() => setSubmitState('idle')}
          className="px-6 py-3 rounded-xl bg-terracotta text-white font-semibold min-h-[48px]"
        >
          {t('nav.back', language)}
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-[calc(100vh-theme(spacing.24))]">
      {/* Progress */}
      <div className="px-4 pt-4 pb-2">
        <ProgressBar currentStep={currentStep} />
      </div>

      {/* Step title */}
      <h2 className="text-xl font-bold text-stone-800 text-center px-4 py-3">
        {t(`step.${currentStep}`, language)}
      </h2>

      {/* Step content */}
      <div className="flex-1 px-4 pb-24 overflow-y-auto">
        {currentStep === 1 && <StepPersonalInfo errors={errors} />}
        {currentStep === 2 && <StepAbuseType errors={errors} />}
        {currentStep === 3 && <StepDescription errors={errors} />}
        {currentStep === 4 && <StepReview onGoToStep={handleGoToStep} />}
      </div>

      {/* Navigation */}
      <NavigationButtons
        currentStep={currentStep}
        onNext={handleNext}
        onBack={handleBack}
        onSubmit={handleSubmit}
        isSubmitting={isSubmitting}
      />
    </div>
  );
}

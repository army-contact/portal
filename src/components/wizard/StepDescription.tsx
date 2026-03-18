'use client';

import { useState } from 'react';
import { PenLine, Mic } from 'lucide-react';
import { useFormContext } from '@/context/FormContext';
import { t } from '@/lib/translations';
import VoiceRecorder from '@/components/ui/VoiceRecorder';

interface StepDescriptionProps {
  errors: Record<string, string>;
}

export default function StepDescription({ errors }: StepDescriptionProps) {
  const { formData, dispatch, language } = useFormContext();
  const [mode, setMode] = useState<'text' | 'voice'>(formData.voiceNote ? 'voice' : 'text');

  return (
    <div className="space-y-4">
      {/* Mode toggle */}
      <div className="flex gap-2 bg-stone-100 p-1 rounded-xl">
        <button
          onClick={() => setMode('text')}
          className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg text-sm font-medium transition-colors min-h-[48px] ${
            mode === 'text'
              ? 'bg-white text-terracotta shadow-sm'
              : 'text-stone-500 hover:text-stone-700'
          }`}
        >
          <PenLine size={18} />
          {t('desc.text', language)}
        </button>
        <button
          onClick={() => setMode('voice')}
          className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg text-sm font-medium transition-colors min-h-[48px] ${
            mode === 'voice'
              ? 'bg-white text-terracotta shadow-sm'
              : 'text-stone-500 hover:text-stone-700'
          }`}
        >
          <Mic size={18} />
          {t('desc.voice', language)}
        </button>
      </div>

      {/* Content */}
      {mode === 'text' ? (
        <div>
          <textarea
            value={formData.description}
            onChange={(e) => dispatch({ type: 'SET_DESCRIPTION', payload: e.target.value })}
            placeholder={t('desc.placeholder', language)}
            rows={6}
            className="w-full px-4 py-3 rounded-xl border border-stone-300 text-base bg-white focus:outline-none focus:ring-2 focus:ring-terracotta/30 focus:border-transparent resize-none"
          />
        </div>
      ) : (
        <VoiceRecorder />
      )}

      {errors.description && (
        <p className="text-red-500 text-sm text-center">{errors.description}</p>
      )}
    </div>
  );
}

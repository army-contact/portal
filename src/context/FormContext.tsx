'use client';

import { createContext, useContext, useReducer, useState, useCallback, ReactNode } from 'react';
import { FormData, FormAction, Language } from '@/types';

const initialFormData: FormData = {
  name: '',
  phone: '',
  email: '',
  abuseTypes: [],
  description: '',
  voiceNote: null,
  voiceNoteDuration: 0,
};

function formReducer(state: FormData, action: FormAction): FormData {
  switch (action.type) {
    case 'SET_NAME':
      return { ...state, name: action.payload };
    case 'SET_PHONE':
      return { ...state, phone: action.payload };
    case 'SET_EMAIL':
      return { ...state, email: action.payload };
    case 'TOGGLE_ABUSE_TYPE': {
      const exists = state.abuseTypes.includes(action.payload);
      return {
        ...state,
        abuseTypes: exists
          ? state.abuseTypes.filter((t) => t !== action.payload)
          : [...state.abuseTypes, action.payload],
      };
    }
    case 'SET_DESCRIPTION':
      return { ...state, description: action.payload };
    case 'SET_VOICE_NOTE':
      return {
        ...state,
        voiceNote: action.payload.data,
        voiceNoteDuration: action.payload.duration,
      };
    case 'RESET':
      return initialFormData;
    default:
      return state;
  }
}

interface FormContextValue {
  formData: FormData;
  dispatch: React.Dispatch<FormAction>;
  language: Language;
  setLanguage: (lang: Language) => void;
}

const FormContext = createContext<FormContextValue | null>(null);

export function FormProvider({ children }: { children: ReactNode }) {
  const [formData, dispatch] = useReducer(formReducer, initialFormData);
  const [language, setLanguageState] = useState<Language>('hi');

  const setLanguage = useCallback((lang: Language) => {
    setLanguageState(lang);
    try {
      localStorage.setItem('sahara-lang', lang);
    } catch {
      // ignore
    }
  }, []);

  return (
    <FormContext.Provider value={{ formData, dispatch, language, setLanguage }}>
      {children}
    </FormContext.Provider>
  );
}

export function useFormContext(): FormContextValue {
  const context = useContext(FormContext);
  if (!context) {
    throw new Error('useFormContext must be used within a FormProvider');
  }
  return context;
}

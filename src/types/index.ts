export type Language = 'hi' | 'en';

export type AbuseCategory = 'physical' | 'emotional' | 'financial' | 'sexual' | 'neglect';

export interface FormData {
  name: string;
  phone: string;
  email: string;
  abuseTypes: AbuseCategory[];
  description: string;
  voiceNote: string | null; // base64 encoded
  voiceNoteDuration: number; // seconds
}

export type FormAction =
  | { type: 'SET_NAME'; payload: string }
  | { type: 'SET_PHONE'; payload: string }
  | { type: 'SET_EMAIL'; payload: string }
  | { type: 'TOGGLE_ABUSE_TYPE'; payload: AbuseCategory }
  | { type: 'SET_DESCRIPTION'; payload: string }
  | { type: 'SET_VOICE_NOTE'; payload: { data: string | null; duration: number } }
  | { type: 'RESET' };

export interface StepValidation {
  isValid: boolean;
  errors: Record<string, string>;
}

export type WizardStep = 1 | 2 | 3 | 4;

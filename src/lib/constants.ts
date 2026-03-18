import { AbuseCategory } from '@/types';

export const ABUSE_CATEGORIES: AbuseCategory[] = [
  'physical',
  'emotional',
  'financial',
  'sexual',
  'neglect',
];

export const ABUSE_ICONS: Record<AbuseCategory, string> = {
  physical: 'ShieldAlert',
  emotional: 'HeartCrack',
  financial: 'Wallet',
  sexual: 'Ban',
  neglect: 'EyeOff',
};

export const MAX_VOICE_DURATION = 120; // 2 minutes in seconds

export const VOICE_MIME_TYPES = [
  'audio/webm;codecs=opus',
  'audio/webm',
  'audio/mp4',
];

export const TOTAL_STEPS = 4;

export const HELPLINE_WOMEN = '181';
export const HELPLINE_POLICE = '100';

export const QUICK_EXIT_URL = 'https://google.com';

export const MAX_VOICE_SIZE_FOR_EMAIL = 50 * 1024; // 50KB

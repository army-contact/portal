import { FormData, Language } from '@/types';
import { t } from './translations';

export async function sendComplaint(data: FormData, lang: Language): Promise<void> {
  const abuseLabels = data.abuseTypes
    .map((type) => t(`abuse.${type}`, lang))
    .join(', ');

  const timestamp = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' });

  const res = await fetch('/api/send', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      name: data.name,
      phone: data.phone,
      email: data.email,
      abuseTypes: abuseLabels,
      description: data.description,
      voiceNoteDuration: data.voiceNoteDuration,
      hasVoiceNote: !!data.voiceNote,
      voiceNote: data.voiceNote,
      timestamp,
    }),
  });

  if (!res.ok) {
    const body = await res.json();
    throw new Error(body.error || 'Failed to send');
  }
}

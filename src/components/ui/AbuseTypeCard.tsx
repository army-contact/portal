'use client';

import { ShieldAlert, HeartCrack, Wallet, Ban, EyeOff } from 'lucide-react';
import { AbuseCategory } from '@/types';
import { useFormContext } from '@/context/FormContext';
import { t } from '@/lib/translations';

const iconMap = {
  physical: ShieldAlert,
  emotional: HeartCrack,
  financial: Wallet,
  sexual: Ban,
  neglect: EyeOff,
};

interface AbuseTypeCardProps {
  category: AbuseCategory;
  selected: boolean;
  onToggle: () => void;
}

export default function AbuseTypeCard({ category, selected, onToggle }: AbuseTypeCardProps) {
  const { language } = useFormContext();
  const Icon = iconMap[category];

  return (
    <button
      onClick={onToggle}
      className={`w-full flex items-center gap-4 p-4 rounded-2xl border-2 transition-all min-h-[72px] text-left ${
        selected
          ? 'border-terracotta bg-terracotta/10 shadow-sm'
          : 'border-stone-200 bg-white hover:border-stone-300 hover:bg-stone-50'
      }`}
    >
      <div
        className={`flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center ${
          selected ? 'bg-terracotta text-white' : 'bg-stone-100 text-stone-500'
        }`}
      >
        <Icon size={24} />
      </div>
      <div className="flex-1 min-w-0">
        <p className={`font-semibold text-base ${selected ? 'text-terracotta' : 'text-stone-800'}`}>
          {t(`abuse.${category}`, language)}
        </p>
        <p className="text-sm text-stone-500 mt-0.5">
          {t(`abuse.${category}.desc`, language)}
        </p>
      </div>
      <div
        className={`flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center ${
          selected ? 'border-terracotta bg-terracotta' : 'border-stone-300'
        }`}
      >
        {selected && (
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path d="M2 6L5 9L10 3" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
      </div>
    </button>
  );
}

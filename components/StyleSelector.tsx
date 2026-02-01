import React from 'react';
import { StylePreference } from '../types';
import { Check } from 'lucide-react';

interface StyleSelectorProps {
  value?: StylePreference;
  onChange: (value: StylePreference) => void;
  label: string;
}

export const StyleSelector: React.FC<StyleSelectorProps> = ({ value, onChange, label }) => {
  return (
    <div className="w-full animate-fade-in">
      <label className="block text-xs text-stone-500 dark:text-stone-400 uppercase tracking-widest mb-3 ml-1 font-medium">
        {label}
      </label>
      <div className="flex flex-wrap gap-2.5">
        {Object.values(StylePreference).map((style) => {
          const isSelected = value === style;
          return (
            <button
              key={style}
              type="button"
              onClick={() => onChange(style)}
              className={`
                relative px-5 py-2.5 text-sm rounded-full border transition-all duration-300 ease-out
                flex items-center gap-2 group
                ${isSelected 
                  ? 'bg-stone-900 border-stone-900 text-white dark:bg-stone-100 dark:border-stone-100 dark:text-stone-900 shadow-lg shadow-stone-900/10 dark:shadow-none transform scale-105' 
                  : 'bg-transparent border-stone-200 dark:border-stone-700 text-stone-600 dark:text-stone-400 hover:border-gold-400 dark:hover:border-gold-400 hover:text-stone-900 dark:hover:text-stone-200'
                }
              `}
            >
              <span className={`relative z-10 ${isSelected ? 'font-medium' : 'font-normal'}`}>
                {style}
              </span>
              {isSelected && (
                <Check className="w-3.5 h-3.5" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};
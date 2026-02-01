import React from 'react';

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  options: { label: string; value: string }[];
}

export const Select: React.FC<SelectProps> = ({ label, id, options, ...props }) => {
  return (
    <div className="relative w-full group">
      <select
        id={id}
        className={`
          peer w-full bg-transparent border-b border-stone-300 dark:border-stone-600 
          py-3 text-stone-900 dark:text-stone-100 focus:outline-none focus:border-gold-400 
          dark:focus:border-gold-400 transition-colors duration-300 appearance-none
          cursor-pointer
        `}
        {...props}
      >
        <option value="" disabled selected hidden></option>
        {options.map((opt) => (
          <option key={opt.value} value={opt.value} className="bg-white dark:bg-stone-800 text-stone-900 dark:text-stone-100">
            {opt.label}
          </option>
        ))}
      </select>
      <label
        htmlFor={id}
        className={`
          absolute left-0 -top-3.5 text-xs text-stone-500 dark:text-stone-400 
          transition-all duration-300 
          peer-valid:-top-3.5 peer-valid:text-xs peer-valid:text-gold-400
          peer-focus:-top-3.5 peer-focus:text-xs peer-focus:text-gold-400
          ${!props.value ? 'top-3 text-base' : ''}
        `}
      >
        {label}
      </label>
      {/* Custom Chevron */}
      <div className="absolute right-0 top-4 pointer-events-none text-stone-400">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="m6 9 6 6 6-6"/>
        </svg>
      </div>
    </div>
  );
};
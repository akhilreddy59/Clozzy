import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

export const Input: React.FC<InputProps> = ({ label, id, error, className, ...props }) => {
  return (
    <div className="relative w-full group">
      <input
        id={id}
        placeholder=" "
        className={`
          peer w-full bg-transparent border-b border-stone-300 dark:border-stone-600 
          py-3 text-stone-900 dark:text-stone-100 focus:outline-none focus:border-gold-400 
          dark:focus:border-gold-400 transition-colors duration-300 placeholder-transparent
          ${className}
        `}
        {...props}
      />
      <label
        htmlFor={id}
        className={`
          absolute left-0 -top-3.5 text-xs text-stone-500 dark:text-stone-400 
          transition-all duration-300 peer-placeholder-shown:text-base 
          peer-placeholder-shown:text-stone-400 peer-placeholder-shown:top-3 
          peer-focus:-top-3.5 peer-focus:text-xs peer-focus:text-gold-400
          cursor-text
        `}
      >
        {label}
      </label>
      {error && (
        <span className="text-xs text-rose-500 mt-1 absolute -bottom-5 left-0">{error}</span>
      )}
    </div>
  );
};
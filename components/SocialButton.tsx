import React from 'react';
import { Loader2, AlertCircle } from 'lucide-react';

interface SocialButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  provider: 'google' | 'apple';
  isLoading?: boolean;
  error?: string | null;
}

export const SocialButton: React.FC<SocialButtonProps> = ({ provider, isLoading, error, className, children, ...props }) => {
  const isGoogle = provider === 'google';
  
  return (
    <div className="w-full flex flex-col gap-1">
      <button
        type="button"
        disabled={isLoading}
        className={`
          relative w-full flex items-center justify-center gap-3 py-3 px-4 
          border border-stone-200 dark:border-stone-700 rounded-lg
          bg-white/50 dark:bg-stone-800/50 backdrop-blur-sm
          hover:bg-stone-50 dark:hover:bg-stone-700
          disabled:opacity-70 disabled:cursor-not-allowed
          transition-all duration-300 group
          ${className}
        `}
        {...props}
      >
        {isLoading ? (
          <Loader2 className="w-5 h-5 animate-spin text-stone-400" />
        ) : (
          <>
            {isGoogle ? (
              <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.26-1.19-.58z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                />
              </svg>
            ) : (
              <svg className="w-5 h-5 shrink-0 text-stone-900 dark:text-white" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.74 1.18 0 2.21-1.17 3.36-1.14 2.18.17 3.2.98 3.9 1.93-3.5 1.83-2.9 6.22 1.35 7.84-.71 1.74-1.74 2.76-3.69 3.6zM13.03 5.38c-1.89 1.1-3.66-.44-3.5-2.48 2.08-.2 3.86.85 3.5 2.48z" />
              </svg>
            )}
            <span className="text-sm font-medium text-stone-600 dark:text-stone-300 group-hover:text-stone-900 dark:group-hover:text-white">
              Continue with {isGoogle ? 'Google' : 'Apple'}
            </span>
          </>
        )}
      </button>
      {error && (
        <div className="flex items-center gap-1.5 justify-center text-[10px] text-rose-500 animate-fade-in">
          <AlertCircle className="w-3 h-3" />
          <span>{error}</span>
        </div>
      )}
    </div>
  );
};
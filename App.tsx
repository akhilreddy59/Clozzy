import React, { useState, useEffect } from 'react';
import { AuthMode, StylePreference, UserData } from './types';
import { Input } from './components/Input';
import { StyleSelector } from './components/StyleSelector';
import { SocialButton } from './components/SocialButton';
import { Sun, Moon, ArrowRight, Loader2, Eye, EyeOff } from 'lucide-react';

export default function App() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [authMode, setAuthMode] = useState<AuthMode>(AuthMode.SIGN_IN);
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  
  // Social login states
  const [socialLoading, setSocialLoading] = useState<{google: boolean; apple: boolean}>({
    google: false,
    apple: false
  });
  const [socialError, setSocialError] = useState<{google: string | null; apple: string | null}>({
    google: null,
    apple: null
  });

  const [formData, setFormData] = useState<UserData>({
    email: '',
    password: '',
    fullName: '',
    stylePreference: undefined
  });

  // Handle system theme preference on mount
  useEffect(() => {
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setIsDarkMode(true);
    }
  }, []);

  // Update HTML class for Tailwind dark mode
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const toggleTheme = () => setIsDarkMode(!isDarkMode);

  const toggleAuthMode = () => {
    setAuthMode(prev => prev === AuthMode.SIGN_IN ? AuthMode.SIGN_UP : AuthMode.SIGN_IN);
    // Reset form errors/state if needed
    setSocialError({ google: null, apple: null });
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target;
    setFormData(prev => ({ ...prev, [id]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsLoading(false);
    console.log('Form submitted:', formData);
    // Here you would integrate the Gemini API or your backend
  };

  const handleSocialLogin = async (provider: 'google' | 'apple') => {
    setSocialLoading(prev => ({ ...prev, [provider]: true }));
    setSocialError(prev => ({ ...prev, [provider]: null }));

    // Simulate API call and random error
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Randomly simulate error for demonstration
      if (Math.random() > 0.5) {
        throw new Error('Connection failed');
      }
      
      console.log(`${provider} login success`);
    } catch (err) {
      setSocialError(prev => ({ ...prev, [provider]: `Unable to connect to ${provider}` }));
    } finally {
      setSocialLoading(prev => ({ ...prev, [provider]: false }));
    }
  };

  const isSignIn = authMode === AuthMode.SIGN_IN;

  return (
    <div className={`min-h-screen w-full transition-colors duration-500 ${isDarkMode ? 'bg-stone-900 text-stone-100' : 'bg-stone-50 text-stone-900'}`}>
      
      {/* Theme Toggle - Sticky/Fixed */}
      <button 
        onClick={toggleTheme}
        className="fixed top-6 right-6 z-50 p-2 rounded-full bg-white/20 dark:bg-black/20 backdrop-blur-md border border-stone-200/20 dark:border-stone-700/30 hover:bg-white/40 dark:hover:bg-black/40 transition-all duration-300"
        aria-label="Toggle Theme"
      >
        {isDarkMode ? <Sun className="w-5 h-5 text-gold-400" /> : <Moon className="w-5 h-5 text-stone-600" />}
      </button>

      <div className="flex flex-col lg:flex-row min-h-screen">
        
        {/* Left Side - Image Section */}
        <div className="relative w-full lg:w-1/2 h-64 lg:h-auto overflow-hidden">
           {/* Dark overlay for text readability if we add text over image, and for consistent vibe */}
           <div className={`absolute inset-0 z-10 transition-opacity duration-700 ${isDarkMode ? 'bg-black/40' : 'bg-stone-900/10'}`}></div>
           
           <img 
            src="https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=2788&auto=format&fit=crop" 
            alt="Fashion Model" 
            className="w-full h-full object-cover object-center transition-transform duration-[20s] hover:scale-105 ease-in-out"
           />

           {/* Brand Overlay */}
           <div className="absolute top-8 left-8 z-20">
             <h1 className="font-serif text-3xl font-bold tracking-tight text-white">CLOZZY.</h1>
           </div>

           {/* Editorial Text Overlay (Desktop Only) */}
           <div className="hidden lg:block absolute bottom-12 left-12 z-20 max-w-md text-white">
             <p className="font-serif text-3xl italic leading-tight mb-4">"Fashion is the armor to survive the reality of everyday life."</p>
             <p className="text-sm tracking-widest uppercase opacity-80">— Bill Cunningham</p>
           </div>
        </div>

        {/* Right Side - Form Section */}
        <div className="w-full lg:w-1/2 flex items-center justify-center p-6 lg:p-12 relative">
          {/* Background decoration elements */}
          <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-rose-400/10 rounded-full blur-3xl pointer-events-none"></div>
          <div className="absolute bottom-1/4 left-1/4 w-80 h-80 bg-gold-400/10 rounded-full blur-3xl pointer-events-none"></div>

          <div className="w-full max-w-md z-10 animate-fade-in">
            <div className={`
              backdrop-blur-xl rounded-2xl p-8 lg:p-10 shadow-2xl border
              transition-colors duration-500
              ${isDarkMode 
                ? 'bg-stone-900/60 border-stone-700/50 shadow-black/20' 
                : 'bg-white/60 border-white/50 shadow-stone-200/50'
              }
            `}>
              {/* Form Header */}
              <div className="mb-10 text-center">
                <h2 className="font-serif text-3xl lg:text-4xl font-medium mb-3">
                  {isSignIn ? 'Welcome Back' : 'Join the Atelier'}
                </h2>
                <p className={`text-sm ${isDarkMode ? 'text-stone-400' : 'text-stone-500'}`}>
                  {isSignIn ? 'Enter your details to access your collection.' : 'Begin your sartorial journey with us.'}
                </p>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-6">
                
                {/* Sign Up Specific Fields */}
                {!isSignIn && (
                  <div className="animate-slide-up space-y-6">
                    <Input 
                      id="fullName" 
                      label="Full Name" 
                      type="text" 
                      value={formData.fullName} 
                      onChange={handleInputChange}
                      required={!isSignIn}
                    />
                    <StyleSelector
                      label="Style Preference"
                      value={formData.stylePreference}
                      onChange={(val) => setFormData(prev => ({ ...prev, stylePreference: val }))}
                    />
                  </div>
                )}

                <div className="space-y-6 animate-slide-up" style={{ animationDelay: '0.1s' }}>
                  <Input 
                    id="email" 
                    label="Email Address" 
                    type="email" 
                    value={formData.email} 
                    onChange={handleInputChange}
                    required
                  />
                  
                  <div className="relative">
                    <Input 
                      id="password" 
                      label="Password" 
                      type={showPassword ? 'text' : 'password'} 
                      value={formData.password} 
                      onChange={handleInputChange}
                      required
                      className="pr-10"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-0 top-3 text-stone-400 hover:text-stone-600 dark:hover:text-stone-300 transition-colors p-1"
                      aria-label={showPassword ? "Hide password" : "Show password"}
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>

                    {isSignIn && (
                      <button type="button" className="absolute right-0 -bottom-6 text-xs text-stone-400 hover:text-gold-400 transition-colors">
                        Forgot Password?
                      </button>
                    )}
                  </div>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isLoading}
                  className={`
                    w-full py-4 mt-8 flex items-center justify-center gap-2
                    bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900
                    font-medium tracking-wide uppercase text-sm
                    hover:bg-gold-500 dark:hover:bg-gold-400 hover:text-white dark:hover:text-white
                    disabled:opacity-70 disabled:cursor-not-allowed
                    transition-all duration-300 rounded-sm
                    group
                  `}
                >
                  {isLoading ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    <>
                      {isSignIn ? 'Sign In' : 'Create Account'}
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                </button>
              </form>

              {/* Divider */}
              <div className="relative my-8">
                <div className="absolute inset-0 flex items-center">
                  <div className={`w-full border-t ${isDarkMode ? 'border-stone-700' : 'border-stone-200'}`}></div>
                </div>
                <div className="relative flex justify-center text-xs uppercase tracking-widest">
                  <span className={`px-2 ${isDarkMode ? 'bg-stone-900/60 text-stone-500' : 'bg-white/60 text-stone-400'} backdrop-blur-xl`}>
                    Or continue with
                  </span>
                </div>
              </div>

              {/* Social Login */}
              <div className="grid grid-cols-2 gap-4">
                <SocialButton 
                  provider="google" 
                  onClick={() => handleSocialLogin('google')} 
                  isLoading={socialLoading.google}
                  error={socialError.google}
                />
                <SocialButton 
                  provider="apple" 
                  onClick={() => handleSocialLogin('apple')} 
                  isLoading={socialLoading.apple}
                  error={socialError.apple}
                />
              </div>

              {/* Toggle Auth Mode */}
              <div className="mt-8 text-center">
                <p className={`text-sm ${isDarkMode ? 'text-stone-400' : 'text-stone-500'}`}>
                  {isSignIn ? "Don't have an account?" : "Already have an account?"}
                  <button 
                    onClick={toggleAuthMode}
                    className="ml-2 font-medium text-stone-900 dark:text-stone-100 hover:text-gold-400 dark:hover:text-gold-400 transition-colors underline underline-offset-4 decoration-1 decoration-stone-300 dark:decoration-stone-600"
                  >
                    {isSignIn ? 'Sign Up' : 'Log In'}
                  </button>
                </p>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
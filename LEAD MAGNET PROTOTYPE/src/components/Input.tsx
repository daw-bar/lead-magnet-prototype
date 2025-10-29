import React from 'react';
interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
  variant?: 'default' | 'dark';
  className?: string;
}
export const Input = ({
  label,
  error,
  hint,
  variant = 'default',
  className = '',
  id,
  ...props
}: InputProps) => {
  const inputId = id || `input-${Math.random().toString(36).substr(2, 9)}`;
  const baseStyles = 'w-full px-4 py-3 rounded-lg focus:outline-none focus:ring-2 transition-all duration-200';
  const variantStyles = {
    default: 'bg-white border border-gray-300 focus:ring-primary focus:border-primary text-gray-900 placeholder-gray-500',
    dark: 'bg-gray-900 border border-gray-700 focus:ring-primary focus:border-primary text-white placeholder-gray-500'
  };
  const errorStyles = error ? 'border-warning focus:ring-warning' : '';
  return <div className={className}>
      {label && <label htmlFor={inputId} className={`block text-sm font-medium mb-2 ${variant === 'dark' ? 'text-white/80' : 'text-gray-700'}`}>
          {label}
        </label>}
      <input id={inputId} className={`${baseStyles} ${variantStyles[variant]} ${errorStyles}`} {...props} />
      {error && <p className="mt-1 text-sm text-warning">{error}</p>}
      {hint && !error && <p className={`mt-1 text-xs ${variant === 'dark' ? 'text-white/60' : 'text-gray-500'}`}>
          {hint}
        </p>}
    </div>;
};
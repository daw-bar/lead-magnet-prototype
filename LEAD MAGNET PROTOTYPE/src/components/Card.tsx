import React from 'react';
interface CardProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'default' | 'primary' | 'dark' | 'warning';
  hover?: boolean;
}
export const Card = ({
  children,
  className = '',
  variant = 'default',
  hover = true
}: CardProps) => {
  const baseStyles = 'rounded-2xl overflow-hidden';
  const variantStyles = {
    default: 'bg-white border border-gray-200',
    primary: 'bg-white border border-primary/20',
    dark: 'bg-gray-900 border border-gray-800 text-white',
    warning: 'bg-white border border-warning/20'
  };
  const hoverStyles = hover ? 'transition-all duration-300 hover:shadow-lg hover:-translate-y-1' : '';
  return <div className={`${baseStyles} ${variantStyles[variant]} ${hoverStyles} ${className}`}>
      {children}
    </div>;
};
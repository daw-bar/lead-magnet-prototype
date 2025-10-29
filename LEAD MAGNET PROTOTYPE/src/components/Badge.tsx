import React from 'react';
interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'primary' | 'success' | 'warning';
  size?: 'small' | 'medium';
  className?: string;
}
export const Badge = ({
  children,
  variant = 'default',
  size = 'small',
  className = ''
}: BadgeProps) => {
  const baseStyles = 'inline-flex items-center justify-center font-medium rounded-full';
  const variantStyles = {
    default: 'bg-gray-100 text-gray-800',
    primary: 'bg-primary/10 text-primary',
    success: 'bg-success/10 text-success',
    warning: 'bg-warning/10 text-warning'
  };
  const sizeStyles = {
    small: 'text-xs px-2 py-0.5',
    medium: 'text-sm px-3 py-1'
  };
  return <span className={`${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}>
      {children}
    </span>;
};
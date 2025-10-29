import React, { Component } from 'react';
interface TypographyProps {
  children: React.ReactNode;
  variant?: 'h1' | 'h2' | 'h3' | 'h4' | 'body' | 'body-small' | 'caption' | 'gradient';
  as?: React.ElementType;
  className?: string;
}
export const Typography = ({
  children,
  variant = 'body',
  as: Component = getDefaultTag(variant),
  className = ''
}: TypographyProps) => {
  const styles = {
    h1: 'text-5xl sm:text-6xl md:text-7xl font-black tracking-tight leading-tight',
    h2: 'text-3xl sm:text-4xl font-bold tracking-tight',
    h3: 'text-2xl font-bold',
    h4: 'text-xl font-bold',
    body: 'text-base text-gray-700',
    'body-small': 'text-sm text-gray-600',
    caption: 'text-xs text-gray-500',
    gradient: 'bg-gradient-to-r from-primary to-primary-light bg-clip-text text-transparent font-bold'
  };
  return <Component className={`${styles[variant]} ${className}`}>
      {children}
    </Component>;
};
function getDefaultTag(variant: string): React.ElementType {
  switch (variant) {
    case 'h1':
      return 'h1';
    case 'h2':
      return 'h2';
    case 'h3':
      return 'h3';
    case 'h4':
      return 'h4';
    case 'body':
    case 'body-small':
    case 'gradient':
      return 'p';
    case 'caption':
      return 'span';
    default:
      return 'p';
  }
}
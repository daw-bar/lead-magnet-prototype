import React from 'react';
import { XIcon, CheckIcon } from 'lucide-react';
import { Typography } from './Typography';
interface CarouselCardProps {
  title: string;
  description: string;
  icon?: React.ReactNode;
  variant: 'light' | 'dark';
  className?: string;
}
export const CarouselCard: React.FC<CarouselCardProps> = ({
  title,
  description,
  icon,
  variant = 'light',
  className = ''
}) => {
  const variantStyles = {
    light: 'bg-[#F8F9FA] border border-gray-300 text-gray-900',
    dark: 'bg-gray-900 border border-primary/20 text-white'
  };
  return <div className={`rounded-2xl p-5 h-full flex flex-col ${variantStyles[variant]} ${className}`}>
      {icon && <div className="mb-3">
          {variant === 'dark' ? <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center shadow-md">
              {icon}
            </div> : <div className="h-10 w-10 rounded-full bg-gray-200 flex items-center justify-center">
              {icon}
            </div>}
        </div>}
      <Typography variant="h3" className={`mb-2 ${variant === 'dark' ? 'text-white' : 'text-gray-900'} ${variant === 'light' ? "font-['Courier_New',monospace]" : ''}`}>
        {title}
      </Typography>
      <Typography className={`${variant === 'dark' ? 'text-white/70' : 'text-gray-700'} ${variant === 'light' ? "font-['Courier_New',monospace]" : ''}`}>
        {description}
      </Typography>
    </div>;
};
export const ResultCard: React.FC<{
  results: Array<{
    number?: string;
    text: string;
  }>;
  variant: 'light' | 'dark';
  className?: string;
}> = ({
  results,
  variant,
  className = ''
}) => {
  const variantStyles = {
    light: 'bg-white/80 border border-gray-300 text-gray-900',
    dark: 'bg-gray-900 border border-primary/30 text-white'
  };
  return <div className={`rounded-2xl p-5 ${variantStyles[variant]} ${className}`}>
      <div className="space-y-4">
        {results.map((result, index) => <div key={index} className="flex items-center">
            <div className={`h-10 w-10 flex-shrink-0 rounded-full ${variant === 'light' ? 'bg-warning bg-opacity-10' : 'bg-success bg-opacity-10'} flex items-center justify-center mr-4`}>
              {variant === 'light' ? <XIcon className="h-5 w-5 text-warning" strokeWidth={3} /> : <CheckIcon className="h-5 w-5 text-success" strokeWidth={3} />}
            </div>
            <Typography className={`font-medium text-left tracking-normal ${variant === 'light' ? "text-warning font-['Courier_New',monospace] normal-case" : 'text-success'} whitespace-normal`} style={{
          wordSpacing: 'normal'
        }}>
              {result.number && <span className="font-bold">{result.number} </span>}
              {result.text}
            </Typography>
          </div>)}
      </div>
    </div>;
};
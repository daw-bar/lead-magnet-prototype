import React from 'react';
import { Typography } from './Typography';
interface AnimatedFeatureProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  delay?: number;
  className?: string;
}
export const AnimatedFeature = ({
  icon,
  title,
  description,
  delay = 0,
  className = ''
}: AnimatedFeatureProps) => {
  return <div className={`flex p-5 bg-gray-900 rounded-xl border border-primary/20 hover:border-primary/40 
        transition-all duration-500 transform hover:-translate-y-1 hover:shadow-lg ${className}`} style={{
    animationDelay: `${delay}ms`,
    animation: 'fadeInUp 0.6s ease-out forwards',
    opacity: 0,
    transform: 'translateY(20px)'
  }}>
      <div className="flex-shrink-0 mr-4">
        <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center shadow-md">
          {icon}
        </div>
      </div>
      <div className="min-w-0 flex-1">
        <Typography variant="h3" className="text-white mb-2">
          {title}
        </Typography>
        <Typography className="text-white/70">{description}</Typography>
      </div>
    </div>;
};
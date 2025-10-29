import React from 'react';
import { BrainCircuitIcon, CircuitBoardIcon, TargetIcon, SearchIcon, LineChartIcon, BarChartIcon, BuildingIcon, UserIcon, UsersIcon, CheckCircleIcon, LightbulbIcon, FileTextIcon, GlobeIcon, StarIcon, TrendingUpIcon } from 'lucide-react';
interface IconProps {
  icon: React.ReactNode;
  size: number;
  top: string;
  left?: string;
  right?: string;
  opacity: number;
  color: string;
  rotation?: number;
  delay?: number;
}
const IconElement: React.FC<IconProps> = ({
  icon,
  size,
  top,
  left,
  right,
  opacity,
  color,
  rotation = 0,
  delay = 0
}) => {
  return <div className="absolute pointer-events-none" style={{
    top,
    left,
    right,
    opacity,
    transform: `rotate(${rotation}deg)`,
    animation: 'float 4s ease-in-out infinite',
    animationDelay: `${delay}s`,
    filter: 'drop-shadow(0 2px 8px rgba(0,0,0,0.08))'
  }}>
      <div style={{
      color,
      width: size,
      height: size
    }}>
        {icon}
      </div>
    </div>;
};
export const FloatingIcons: React.FC = () => {
  const icons: IconProps[] = [
  // Top left area - 3-4 icons
  {
    icon: <BrainCircuitIcon strokeWidth={2} />,
    size: 80,
    top: '5%',
    left: '5%',
    opacity: 0.5,
    color: '#FF6347',
    rotation: 5,
    delay: 0.2
  }, {
    icon: <CircuitBoardIcon strokeWidth={2} />,
    size: 60,
    top: '12%',
    left: '15%',
    opacity: 0.4,
    color: '#6B7280',
    rotation: -3,
    delay: 1.5
  }, {
    icon: <LineChartIcon strokeWidth={2} />,
    size: 70,
    top: '8%',
    left: '25%',
    opacity: 0.5,
    color: '#FF6347',
    delay: 0.8
  },
  // Top right area - 3-4 icons
  {
    icon: <TargetIcon strokeWidth={2} />,
    size: 75,
    top: '6%',
    right: '8%',
    opacity: 0.5,
    color: '#FF6347',
    rotation: -5,
    delay: 0.5
  }, {
    icon: <SearchIcon strokeWidth={2} />,
    size: 65,
    top: '15%',
    right: '20%',
    opacity: 0.4,
    color: '#6B7280',
    delay: 1.2
  }, {
    icon: <LightbulbIcon strokeWidth={2} />,
    size: 55,
    top: '10%',
    right: '30%',
    opacity: 0.5,
    color: '#FF6347',
    rotation: 3,
    delay: 0.3
  },
  // Middle left - 2-3 icons
  {
    icon: <UserIcon strokeWidth={2} />,
    size: 50,
    top: '35%',
    left: '7%',
    opacity: 0.4,
    color: '#6B7280',
    delay: 1.7
  }, {
    icon: <BuildingIcon strokeWidth={2} />,
    size: 45,
    top: '42%',
    left: '18%',
    opacity: 0.5,
    color: '#FF6347',
    rotation: -2,
    delay: 0.9
  },
  // Middle right - 2-3 icons
  {
    icon: <CheckCircleIcon strokeWidth={2} />,
    size: 50,
    top: '38%',
    right: '10%',
    opacity: 0.5,
    color: '#FF6347',
    delay: 1.1
  }, {
    icon: <FileTextIcon strokeWidth={2} />,
    size: 45,
    top: '45%',
    right: '22%',
    opacity: 0.4,
    color: '#6B7280',
    rotation: 4,
    delay: 0.7
  },
  // Bottom areas - 2-3 very faint icons
  {
    icon: <GlobeIcon strokeWidth={2} />,
    size: 60,
    top: '65%',
    left: '12%',
    opacity: 0.3,
    color: '#6B7280',
    delay: 1.4
  }, {
    icon: <StarIcon strokeWidth={2} />,
    size: 50,
    top: '70%',
    right: '15%',
    opacity: 0.3,
    color: '#FF6347',
    rotation: -3,
    delay: 0.4
  }, {
    icon: <BarChartIcon strokeWidth={2} />,
    size: 55,
    top: '75%',
    left: '25%',
    opacity: 0.3,
    color: '#FF6347',
    delay: 1.0
  }, {
    icon: <UsersIcon strokeWidth={2} />,
    size: 60,
    top: '68%',
    right: '28%',
    opacity: 0.3,
    color: '#6B7280',
    rotation: 2,
    delay: 1.3
  }, {
    icon: <TrendingUpIcon strokeWidth={2} />,
    size: 65,
    top: '80%',
    right: '10%',
    opacity: 0.3,
    color: '#FF6347',
    rotation: 5,
    delay: 0.6
  }];
  return <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {icons.map((iconProps, index) => <IconElement key={index} {...iconProps} />)}
    </div>;
};
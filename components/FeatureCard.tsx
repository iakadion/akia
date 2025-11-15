import React from 'react';
import { IconType } from '../types';
import { Icon } from './Icon';

interface FeatureCardProps {
  icon: IconType;
  title: string;
  description: string;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ icon, title, description }) => {
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { currentTarget: target } = e;
    const rect = target.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const rotateX = (y / rect.height - 0.5) * -15; // -7.5 to 7.5
    const rotateY = (x / rect.width - 0.5) * 15; // -7.5 to 7.5

    target.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.05, 1.05, 1.05)`;
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    e.currentTarget.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
  };

  return (
    <div 
      className="card-3d relative bg-brand-glass p-6 rounded-2xl border border-white/10 backdrop-blur-xl group transition-transform duration-300 ease-out before:absolute before:inset-0 before:p-px before:rounded-2xl before:bg-gradient-to-b before:from-brand-primary/60 before:to-transparent before:opacity-0 group-hover:before:opacity-100 before:transition-opacity before:duration-300"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
        <div className="card-3d-inner">
            <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 bg-brand-surface p-3 rounded-full border border-white/10 group-hover:border-brand-primary/80 transition-colors">
                    <Icon name={icon as IconType} className="h-6 w-6 text-brand-primary"/>
                </div>
                <div>
                    <h4 className="font-semibold text-white text-lg">{title}</h4>
                    <p className="text-md text-brand-muted mt-1">{description}</p>
                </div>
            </div>
        </div>
    </div>
  );
};

export default FeatureCard;
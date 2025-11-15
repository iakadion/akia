import React from 'react';
import { Icon } from './Icon';

interface HeroBannerProps {
  title: string;
  subtitle: string;
}

const HeroBanner: React.FC<HeroBannerProps> = ({ title, subtitle }) => {
  return (
    <div className="relative text-center py-20 md:py-32 rounded-3xl overflow-hidden mb-12">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-brand-surface to-brand-bg"></div>
      <div className="absolute inset-0 -z-20 bg-gradient-to-r from-brand-primary/10 via-brand-accent/10 to-brand-primary/10 bg-[length:400%_400%] animate-aurora"></div>
      
      <div className="max-w-4xl mx-auto px-6">
        <h1 className="text-5xl md:text-7xl font-black font-heading text-white tracking-tight leading-tight animate-enter" style={{animationDelay: '100ms'}}>{title}</h1>
        <p className="mt-6 text-xl md:text-2xl text-brand-muted max-w-2xl mx-auto animate-enter" style={{animationDelay: '300ms'}}>{subtitle}</p>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-float">
          <Icon name="chevron-down" className="h-8 w-8 text-brand-muted" />
      </div>
    </div>
  );
};

export default HeroBanner;
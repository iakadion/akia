import React from 'react';
import { Icon } from './Icon';
import { IconType } from '../types';

interface BannerProps {
  title: string;
  content: string;
  icon: IconType;
}

const Banner: React.FC<BannerProps> = ({ title, content, icon }) => {
  return (
    <div className="relative my-8 p-8 rounded-2xl overflow-hidden border border-white/10 bg-brand-glass backdrop-blur-xl shadow-2xl shadow-black/30">
        <div className="absolute -inset-20 -z-10 bg-gradient-to-r from-brand-primary/20 via-brand-accent/20 to-brand-primary/20 opacity-30 animate-aurora"></div>
        <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
            <div className="flex-shrink-0 bg-brand-surface p-4 rounded-full border border-white/10">
                <Icon name={icon} className="h-8 w-8 text-brand-primary"/>
            </div>
            <div>
                <h3 className="font-heading text-2xl font-bold text-white">{title}</h3>
                <p className="mt-2 text-lg text-brand-muted">{content}</p>
            </div>
        </div>
    </div>
  );
};

export default Banner;
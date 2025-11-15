import React from 'react';

const AnimatedBackground: React.FC = () => {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-brand-bg">
        <div className="absolute top-0 -left-1/4 w-[50vw] h-[50vw] bg-brand-cyan/20 rounded-full filter blur-3xl opacity-50 animate-aurora-blob-float-1"></div>
        <div className="absolute bottom-0 -right-1/4 w-[50vw] h-[50vw] bg-brand-magenta/20 rounded-full filter blur-3xl opacity-50 animate-aurora-blob-float-2"></div>
        <div className="absolute top-1/4 left-1/3 w-[40vw] h-[40vw] bg-brand-yellow/15 rounded-full filter blur-3xl opacity-50 animate-aurora-blob-float-3"></div>
    </div>
  );
};

export default AnimatedBackground;
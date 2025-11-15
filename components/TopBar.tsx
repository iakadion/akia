import React from 'react';
import { Icon } from './Icon';

interface SearchFilterProps {
    searchTerm: string;
    onSearchChange: (term: string) => void;
}

const SearchFilter: React.FC<SearchFilterProps> = ({ searchTerm, onSearchChange }) => {
    return (
        <div className="relative hidden md:block">
            <input
                type="text"
                value={searchTerm}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search documentation..."
                className="w-64 bg-white/5 border border-white/10 rounded-lg py-2 pl-10 pr-4 text-sm text-brand-light placeholder-brand-muted focus:outline-none focus:ring-2 focus:ring-brand-cyan/50 transition-all"
            />
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                <Icon name="search" className="h-5 w-5 text-brand-muted" />
            </div>
        </div>
    );
};

const ParticleCoreLogo: React.FC = () => {
    const orbitPaths = [
        { id: "topbar-p1", color: "brand-cyan", duration: "8s", d: "M 50,50 m -18,0 a 18,18 0 1,1 36,0 a 18,18 0 1,1 -36,0" },
        { id: "topbar-p2", color: "brand-magenta", duration: "10s", d: "M 50,50 m 0,-14 a 14,14 0 1,1 0,28 a 14,14 0 1,1 0,-28" },
    ];
    return (
        <div className="relative h-10 w-10">
            <svg viewBox="0 0 100 100" className="absolute inset-0">
                <defs>
                    {orbitPaths.map(path => <path id={path.id} d={path.d} key={path.id} />)}
                </defs>
                <circle cx="50" cy="50" r="6" className="fill-white group-hover:scale-110 transition-transform" style={{ filter: `drop-shadow(0 0 8px white)` }} />
                {orbitPaths.map(path => (
                    <g key={path.id} className={`text-${path.color}`}>
                        <circle r="1.5" className="fill-current opacity-70 group-hover:opacity-100 transition-opacity">
                            <animateMotion dur={path.duration} repeatCount="indefinite" rotate="auto">
                                <mpath xlinkHref={`#${path.id}`} />
                            </animateMotion>
                        </circle>
                    </g>
                ))}
            </svg>
        </div>
    );
};

interface TopBarProps {
    searchTerm: string;
    onSearchChange: (term: string) => void;
}

const TopBar: React.FC<TopBarProps> = ({ searchTerm, onSearchChange }) => {
  return (
    <header className="fixed top-4 left-1/2 -translate-x-1/2 w-[calc(100%-2rem)] max-w-6xl h-20 px-6 sm:px-10 z-50 flex items-center justify-between bg-brand-glass backdrop-blur-lg border border-white/10 rounded-2xl shadow-2xl shadow-black/30">
      <div className="flex items-center gap-4 group cursor-pointer">
        <ParticleCoreLogo />
        <h1 className="text-2xl font-bold text-white font-heading tracking-wider flex items-center relative group">
           <span className="transition-colors duration-300">AKIA</span>
           <span className="text-brand-cyan transition-all duration-300 group-hover:text-brand-magenta group-hover:animate-pulse">.js</span>
        </h1>
      </div>
      <SearchFilter searchTerm={searchTerm} onSearchChange={onSearchChange} />
    </header>
  );
};

export default TopBar;
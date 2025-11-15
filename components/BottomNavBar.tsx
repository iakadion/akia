import React from 'react';
import { NavGroup } from '../types';
import { Icon } from './Icon';

interface BottomNavBarProps {
  navGroups: NavGroup[];
  activeGroupId: string;
  onSelectSection: (id: string) => void;
  onOpenModal: () => void;
}

const BottomNavBar: React.FC<BottomNavBarProps> = ({ navGroups, activeGroupId, onSelectSection, onOpenModal }) => {
  
  const handlePress = (group: NavGroup) => {
    if (group.id === 'more') {
      onOpenModal();
    } else {
      onSelectSection(group.sectionIds[0]); // Select first section in group
    }
  };

  return (
    <nav className="fixed bottom-0 left-0 w-full h-20 z-50 bg-brand-glass backdrop-blur-lg border-t border-white/10">
      <div className="max-w-5xl mx-auto h-full flex justify-around items-center px-4">
        {navGroups.map((group) => {
          const isActive = activeGroupId === group.id;
          return (
            <button
              key={group.id}
              onClick={() => handlePress(group)}
              className={`flex flex-col items-center justify-center w-24 h-full text-center transition-colors duration-300 rounded-lg group focus:outline-none ${
                isActive ? 'text-brand-primary' : 'text-brand-muted hover:text-white'
              }`}
              aria-label={group.title}
            >
              <div className={`relative p-2 rounded-full transition-all duration-300 ${isActive ? 'animate-icon-bounce' : 'group-hover:scale-110'}`}>
                <Icon name={group.icon} className="h-7 w-7" />
              </div>
              <span className={`mt-1 text-xs font-bold transition-opacity duration-300 ${isActive ? 'opacity-100' : 'opacity-70 group-hover:opacity-100'}`}>
                {group.title}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};

export default BottomNavBar;
import React, { useState } from 'react';
import { TabItem } from '../types';
import { Icon } from './Icon';
import { ContentBlock } from './Content';

interface TabsProps {
  items: TabItem[];
}

const Tabs: React.FC<TabsProps> = ({ items }) => {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="my-8">
      <div className="border-b border-white/10 overflow-x-auto" style={{scrollbarWidth: 'none'}}>
        <div className="flex -mb-px">
          {items.map((item, index) => (
            <button
              key={index}
              onClick={() => setActiveIndex(index)}
              className={`flex items-center gap-2 px-6 py-4 text-sm font-semibold border-b-2 transition-colors duration-300 focus:outline-none whitespace-nowrap ${
                activeIndex === index
                  ? 'border-brand-primary text-brand-primary'
                  : 'border-transparent text-brand-muted hover:text-white'
              }`}
              role="tab"
              aria-selected={activeIndex === index}
            >
              <Icon name={item.icon} className="h-5 w-5" />
              <span>{item.title}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="py-6">
        {items[activeIndex].content.map((block, index) => (
          <ContentBlock key={index} block={block} />
        ))}
      </div>
    </div>
  );
};

export default Tabs;
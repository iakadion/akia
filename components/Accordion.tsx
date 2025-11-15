import React, { useState } from 'react';
import { AccordionItem as AccordionItemType } from '../types';
import { Icon } from './Icon';
import { ContentBlock } from './Content';

interface AccordionProps {
  items: AccordionItemType[];
}

const AccordionItem: React.FC<{ item: AccordionItemType, isOpen: boolean, onClick: () => void }> = ({ item, isOpen, onClick }) => {
  return (
    <div className="border-b border-white/10 last:border-b-0">
      <button 
        onClick={onClick}
        className="w-full flex justify-between items-center text-left p-6 hover:bg-white/5 transition-colors duration-300"
        aria-expanded={isOpen}
      >
        <div className="flex items-center gap-4">
          <Icon name={item.icon} className="h-6 w-6 text-brand-primary flex-shrink-0" />
          <span className="text-lg font-semibold text-white">{item.title}</span>
        </div>
        <Icon name={isOpen ? 'chevron-up' : 'chevron-down'} className={`h-5 w-5 text-brand-muted transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      <div 
        className="overflow-hidden transition-all duration-500 ease-in-out"
        style={{ maxHeight: isOpen ? '1000px' : '0px' }}
      >
        <div className="p-6 pt-0">
          {item.content.map((block, index) => <ContentBlock key={index} block={block} />)}
        </div>
      </div>
    </div>
  );
};

const Accordion: React.FC<AccordionProps> = ({ items }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const handleClick = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="my-8 bg-brand-glass rounded-xl border border-white/10 backdrop-blur-xl overflow-hidden">
      {items.map((item, index) => (
        <AccordionItem 
          key={index} 
          item={item}
          isOpen={openIndex === index}
          onClick={() => handleClick(index)}
        />
      ))}
    </div>
  );
};

export default Accordion;
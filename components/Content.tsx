import React from 'react';
import { DocumentationSection, ContentBlock as ContentBlockType, IconType } from '../types';
import CodeBlock from './CodeBlock';
import { Icon } from './Icon';
import Banner from './Banner';
import HeroBanner from './HeroBanner';
import Tabs from './Tabs';
import Accordion from './Accordion';
import Carousel from './Carousel';
import Alert from './Alert';
import FeatureCard from './FeatureCard';
import Button from './Button';
import Breadcrumbs from './Breadcrumbs';

interface ContentProps {
  section: DocumentationSection;
}

export const ContentBlock: React.FC<{ block: ContentBlockType }> = ({ block }) => {
  switch (block.type) {
    case 'hero':
      return <HeroBanner title={block.title} subtitle={block.subtitle} />;
    case 'heading':
      const Tag: React.ElementType = `h${block.level}`;
      const size = block.level === 2 ? 'text-3xl' : 'text-2xl';
      return <Tag className={`font-heading text-white font-extrabold mt-12 mb-6 pb-3 border-b border-white/10 ${size}`}>{block.content}</Tag>;
    case 'paragraph':
      return <p className="mb-4 text-lg leading-relaxed text-brand-muted">{block.content}</p>;
    case 'code':
      return <CodeBlock language={block.language} content={block.content} />;
    case 'list':
      return (
        <ul className="list-none mb-4 pl-0 space-y-3 text-brand-muted text-lg">
          {block.items.map((item, index) => (
            <li key={index} className="flex items-start">
              <span className="text-brand-primary mr-3 mt-1">&#8227;</span>
              <span className="text-brand-light flex-1">{item}</span>
            </li>
          ))}
        </ul>
      );
    case 'note':
      return (
        <div className="my-8 p-5 border-l-4 border-brand-accent bg-brand-surface/50 rounded-r-lg backdrop-blur-sm">
          <p className="text-brand-light italic">{block.content}</p>
        </div>
      );
    case 'graphicList':
      return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 my-8">
          {block.items.map((item, index) => (
             <FeatureCard key={index} title={item.title} description={item.description} icon={item.icon} />
          ))}
        </div>
      );
    case 'banner':
      return <Banner title={block.title} content={block.content} icon={block.icon} />;
    case 'tabs':
      return <Tabs items={block.items} />;
    case 'accordion':
      return <Accordion items={block.items} />;
    case 'carousel':
      return <Carousel slides={block.slides} />;
    case 'alert':
      return <Alert severity={block.severity} content={block.content} />;
    case 'featureCard':
        return <FeatureCard title={block.title} description={block.description} icon={block.icon} />
    case 'button':
        return <div className="my-6"><Button style={block.style || 'primary'} href={block.link}>{block.text}</Button></div>;
    default:
      return null;
  }
};

const Content: React.FC<ContentProps> = ({ section }) => {
  return (
    <div className="px-6 py-10 max-w-5xl mx-auto animate-enter">
        <Breadcrumbs sectionTitle={section.title} />
        {section.contentBlocks.map((block, index) => (
          <ContentBlock key={index} block={block} />
        ))}
    </div>
  );
};

export default Content;
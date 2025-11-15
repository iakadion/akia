export type IconType = 'book' | 'rocket' | 'code' | 'config' | 'api' | 'layers' | 'tree' | 'ecosystem' | 'check' | 'compat' | 'legacy' | 'speed' | 'feature' | 'light' | 'experimental' | 'cdn' | 'custom' | 'fallback' | 'brain' | 'question' | 'toggle' | 'git' | 'validate' | 'brand' | 'search' | 'close' | 'chevron-down' | 'chevron-up' | 'chevron-left' | 'chevron-right' | 'alert-info' | 'alert-success' | 'alert-error' | 'palette' | 'star' | 'shield' | 'glitch';

export interface TabItem {
  title: string;
  icon: IconType;
  content: ContentBlock[];
}

export interface AccordionItem {
  title: string;
  icon: IconType;
  content: ContentBlock[];
}

export interface CarouselSlide {
  image: string; // URL to image
  title: string;
  description: string;
}

export type ContentBlock = 
  | { type: 'paragraph'; content: string; }
  | { type: 'heading'; level: 2 | 3 | 4; content: string; }
  | { type: 'code'; language: string; content: string; }
  | { type: 'list'; items: string[]; }
  | { type: 'note'; content: string; }
  | { type: 'graphicList'; items: { title: string; description: string; icon: IconType }[] }
  | { type: 'banner'; title: string; content: string; icon: IconType; }
  | { type: 'hero'; title: string; subtitle: string; }
  | { type: 'tabs'; items: TabItem[] }
  | { type: 'accordion'; items: AccordionItem[] }
  | { type: 'carousel'; slides: CarouselSlide[] }
  | { type: 'alert'; severity: 'info' | 'success' | 'error'; content: string; }
  | { type: 'featureCard'; title: string; description: string; icon: IconType; }
  | { type: 'button'; text: string; link?: string; style?: 'primary' | 'secondary' };

export interface DocumentationSection {
  id: string;
  title: string;
  icon: IconType;
  contentBlocks: ContentBlock[];
}

export interface NavGroup {
  id: string;
  title: string;
  icon: IconType;
  sectionIds: string[];
}
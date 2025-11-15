import { DocumentationSection } from '../types';

export const documentationData: DocumentationSection[] = [
  {
    id: 'introduction',
    title: 'Introduction: The End of Build Tools',
    icon: 'book',
    contentBlocks: [
      { type: 'hero', title: 'The End of Build Tools.', subtitle: 'AKIA.js transpiles 40+ languages directly in the browser, in real-time. No npm, no build steps, no complexity. Just code.' },
      { type: 'note', content: 'First and foremost, gratitude is expressed to God for providing this development opportunity to the creator, AKADION (GitHub: @iakadion, GitLab: @akadion). This documentation outlines the comprehensive functionality and revolutionary methodology of the AKIA.js framework.' },
      { type: 'paragraph', content: 'Akia.js is a revolutionary singleton JavaScript framework that functions as an intelligent real-time transpiler, interpreter, renderer, and language bridge for over 40 programming languages. It is engineered to eliminate traditional build processes, npm package dependencies, and complex configuration requirements, enabling the direct browser execution of non-browser-native languages through a sophisticated and intelligent singleton architecture.' },
      { type: 'paragraph', content: 'The framework serves as the exclusive execution bridge for languages that cannot naturally render in browsers—including React (TypeScript, TSX, JSX), Vue.js, Svelte, Angular, Tailwind CSS, and even Node.js components—to display seamlessly, without any build steps.' },
      { type: 'heading', level: 2, content: 'Core Mission & Philosophy' },
      { type: 'list', items: [
        'To completely eliminate build system complexity from multi-language web development.',
        'To provide instantaneous, real-time browser rendering for 40+ programming languages.',
        'To establish intelligent, automated dependency resolution with automated execution flow management.',
        'To create a modular and extensible architecture aligned with 2025+ industry standards.',
        'To maintain clean, modern JavaScript practices following the AX organizational philosophy.',
        'To seamlessly integrate with existing CDN infrastructures and a broader ecosystem of developer tools.',
      ]},
    ],
  },
  {
    id: 'quick-start',
    title: 'Quick Start',
    icon: 'rocket',
    contentBlocks: [
      { type: 'paragraph', content: 'Integrating AKIA.js is radically simple. Include the main script in your HTML, and the framework will automatically discover, transpile, and render your application entry point in real-time.' },
      { type: 'heading', level: 3, content: '1. Add AKIA.js to your HTML' },
      { type: 'paragraph', content: 'Create an `index.html` file and add the AKIA.js script tag. This single line bootstraps the entire framework.' },
      { type: 'code', language: 'html', content: `
<!DOCTYPE html>
<html>
<head>
    <title>My AKIA.js App</title>
</head>
<body>
    <div id="root"></div>
    <!-- The AKIA.js script functions as a repository-based CDN -->
    <script src="https://github.com/iakadion/akia/raw/main/akia.js"></script>
</body>
</html>
      `},
      { type: 'heading', level: 3, content: '2. Create Your Application' },
      { type: 'paragraph', content: 'AKIA automatically detects common entry points like `app.tsx`. Create your application file in the same directory, and AKIA will handle the rest.' },
      { type: 'code', language: 'typescript', content: `
// File: app.tsx
import React from 'react';
import ReactDOM from 'react-dom/client';

const App = () => <h1>Hello, AKIA.js! React is running live.</h1>;

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
      `},
      { type: 'note', content: 'That\'s it. Open `index.html` in your browser. There are no build steps, no package managers, and no configuration files. Your application just works.'}
    ],
  },
    {
    id: 'core-architecture',
    title: 'Core Architecture',
    icon: 'brain',
    contentBlocks: [
      { type: 'paragraph', content: 'AKIA operates on a sophisticated, fully automated architecture designed to process files, resolve dependencies, and identify application entry points without user intervention. It functions as an intelligent language player, renderer, and interpreter.'},
      { type: 'heading', level: 3, content: 'Automation Systems' },
      { type: 'graphicList', items: [
          { icon: 'code', title: 'Extension Recognition & Processing', description: 'Automatically identifies file extensions (.tsx, .vue, .svelte, etc.) to route files through the appropriate language-specific transpilation pipeline.' },
          { icon: 'tree', title: 'Advanced Dependency Resolution', description: 'Sophisticated algorithms analyze relative path structures and module imports to construct and verify a complete dependency tree in real-time, handling both linked and independent file structures.' },
          { icon: 'rocket', title: 'Default Entry Point Recognition', description: 'Intelligently recognizes standard application entry points (e.g., app.tsx, index.tsx, main.jsx) to automatically discover and launch your application, while allowing for full user customization.' },
      ]}
    ],
  },
  {
    id: 'transpilation-engine',
    title: 'Transpilation Engine',
    icon: 'layers',
    contentBlocks: [
        { type: 'paragraph', content: 'The core of AKIA is its multi-method cascading transpilation system. For each of the 40+ supported languages, the framework implements ten distinct, validated transpilation methodologies to ensure maximum compatibility and successful rendering. It leverages technologies like Babel transforms, CDN-based compilers, blob URL generation, dynamic imports, and intelligent caching.'},
        { type: 'heading', level: 3, content: 'Cascading Method Hierarchy' },
        { type: 'paragraph', content: 'The system executes transpilation methods sequentially, from most optimized to most compatible. Upon the first successful transformation, the cascade terminates, guaranteeing the best possible performance for the given environment.' },
        { type: 'graphicList', items: [
            { icon: 'check', title: 'Primary Optimization', description: 'Performance-optimized approach using modern techniques.' },
            { icon: 'compat', title: 'Secondary Compatibility', description: 'Fallback emphasizing maximum browser compatibility.' },
            { icon: 'legacy', title: 'Legacy Support', description: 'Backward compatibility for older environments.' },
            { icon: 'speed', title: 'Performance-Focused', description: 'Speed-optimized with reduced feature complexity.' },
            { icon: 'feature', title: 'Feature-Complete', description: 'Comprehensive transformation supporting all language features.' },
            { icon: 'light', title: 'Minimalist Method', description: 'Lightweight transpilation for basic functionality.' },
            { icon: 'experimental', title: 'Experimental Method', description: 'Cutting-edge techniques for modern browsers.' },
            { icon: 'cdn', title: 'Hybrid CDN Method', description: 'Utilizes external transpilation services and CDNs.' },
            { icon: 'custom', title: 'Custom Parser', description: 'User-defined transformation rules and logic.' },
            { icon: 'fallback', title: 'Emergency Fallback', description: 'Ultimate compatibility to ensure basic functionality.' },
        ]},
        { type: 'heading', level: 3, content: 'Intelligent Communication Protocol' },
        { type: 'paragraph', content: 'Advanced internal communication systems enable seamless interaction between the main `akia.js` framework and modular components (`ak-*.js`). The protocol implements intelligent conflict resolution algorithms to prevent command duplication and property interference, automatically merging identical commands to ensure flawless integration.' },
    ],
  },
  {
    id: 'configuration',
    title: 'Configuration',
    icon: 'config',
    contentBlocks: [
      { type: 'paragraph', content: 'AKIA provides complete flexibility through three distinct interaction methodologies. By default, all features are enabled (`true`) for maximum out-of-the-box functionality, but every aspect can be fine-tuned to your specific needs.' },
      { type: 'heading', level: 3, content: 'Interaction Methods' },
      { type: 'graphicList', items: [
          { icon: 'code', title: 'Automatic Discovery (Default)', description: 'AKIA operates in a zero-configuration mode by default, automatically scanning for entry points and dependencies.' },
          { icon: 'question', title: 'Intelligent Questionnaire', description: 'An advanced interactive system that guides users through setup by asking for files, rendering sequences, and preferences to generate a configuration.' },
          { icon: 'toggle', title: 'Boolean Configuration Blocks', description: 'Manually override any behavior using a simple `true`/`false` configuration object for granular, declarative control over all features.' },
      ]},
      { type: 'heading', level: 3, content: 'Boolean Configuration Example' },
      { type: 'paragraph', content: 'You can define an `akiaConfig` object in a script tag before `akia.js` to override default settings.' },
      { type: 'code', language: 'javascript', content: `
const akiaConfig = {
    // Disable automatic scanning to specify an entry point manually.
    automaticFileDiscovery: false,
    entryPoints: ['/my-app/start.vue'],

    // Mute all console feedback messages for production.
    feedbackAndLogging: false, 

    // Selectively enable or disable integrated utilities.
    utilities: {
        tailwind: true,
        icons: false,
    },

    // Disable the optional AKIA branding attribution.
    brandIntegration: false,
};
      `},
    ],
  },
  {
    id: 'repository-api',
    title: 'Repository & API',
    icon: 'git',
    contentBlocks: [
      { type: 'paragraph', content: 'AKIA is organized according to the AX philosophy, which promotes a clean, efficient repository structure. The framework is distributed directly from its repositories, which function as a high-performance, version-controlled CDN.' },
      { type: 'heading', level: 3, content: 'Repository-as-CDN Distribution' },
      { type: 'paragraph', content: 'The main `akia.js` script is served directly from its GitHub (@iakadion) and GitLab (@akadion) repositories. This provides CDN-equivalent functionality without traditional hosting, ensuring universal accessibility and transparent versioning.'},
      { type: 'heading', level: 3, content: 'AX Philosophy Directory Structure' },
      { type: 'paragraph', content: 'The AX philosophy mandates a flat structure (max 10 directories), no `src` folder, and two-letter directory abbreviations to streamline developer navigation.'},
      { type: 'code', language: 'bash', content: `
/
├── akia.js             # Core framework singleton script
├── README.md           # Primary documentation entry point
├── logo.svg            # Root-level branding assets
├── dc/                 # (dc) Detailed documentation files
├── cd/                 # (cd) Commented code examples
└── md/                 # (md) Modular components (e.g., ak-vue.js)
      `},
    ],
  },
    {
    id: 'ui-showcase',
    title: 'UI Component Showcase',
    icon: 'palette',
    contentBlocks: [
      { type: 'paragraph', content: 'This documentation is built with a suite of premium, interactive components. Explore them below.' },
      { type: 'heading', level: 2, content: 'Alerts' },
      { type: 'alert', severity: 'info', content: 'This is an informational message about a feature.' },
      { type: 'alert', severity: 'success', content: 'Your action was completed successfully.' },
      { type: 'alert', severity: 'error', content: 'An error occurred during the operation.' },
      { type: 'heading', level: 2, content: 'Tabs' },
      { type: 'tabs', items: [
          { title: 'React', icon: 'code', content: [{ type: 'code', language: 'jsx', content: `const App = () => <h1>Hello, React!</h1>;` }] },
          { title: 'Vue', icon: 'code', content: [{ type: 'code', language: 'html', content: `<template>\n  <h1>Hello, Vue!</h1>\n</template>` }] },
          { title: 'Svelte', icon: 'code', content: [{ type: 'code', language: 'html', content: `<h1>Hello, Svelte!</h1>` }] },
        ] 
      },
      { type: 'heading', level: 2, content: 'Accordion' },
      { type: 'accordion', items: [
        { title: 'What is Real-Time Transpilation?', icon: 'question', content: [{ type: 'paragraph', content: 'It is the process of converting code from one language to another on-the-fly, directly in the user\'s browser, without a pre-compilation or "build" step. AKIA.js performs this instantly.' }] },
        { title: 'Is it Performant?', icon: 'speed', content: [{ type: 'paragraph', content: 'Yes. AKIA.js uses intelligent caching and a cascading system of transpilation methods to ensure the most performant approach is used, often rivaling traditional build tool speeds for development.' }] },
      ]},
      { type: 'heading', level: 2, content: 'Carousel' },
      { type: 'carousel', slides: [
          { image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=2070&auto=format&fit=crop', title: 'Develop with React', description: 'Build complex UIs with React and TSX, transpiled in real-time.' },
          { image: 'https://images.unsplash.com/photo-1618477388954-7852f32655ec?q=80&w=1964&auto=format&fit=crop', title: 'Code with Freedom', description: 'Use over 40 languages and frameworks seamlessly in the browser.' },
          { image: 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?q=80&w=2070&auto=format&fit=crop', title: 'Zero Configuration', description: 'AKIA.js handles everything automatically, so you can focus on coding.' },
        ]
      },
    ],
  },
  {
    id: 'ecosystem',
    title: 'Ecosystem',
    icon: 'ecosystem',
    contentBlocks: [
      { type: 'paragraph', content: 'AKIA integrates seamlessly with a suite of companion tools and platforms within the broader AKADION developer ecosystem, providing a holistic and powerful development experience.' },
      { type: 'graphicList', items: [
        { icon: 'brand', title: 'UIKKA', description: 'An advanced media streaming and multimedia player with comprehensive audio and video processing tools.' },
        { icon: 'code', title: 'OWNI', description: 'A comprehensive component and icon library with SVG processing and design system management capabilities.' },
        { icon: 'config', title: 'AKASH', description: 'An advanced site and dashboard creator with tools for automating administrative interfaces.' },
        { icon: 'book', title: 'AKADION Platform', description: 'The personal developer platform of the creator, featuring a blog, portfolio, and exploration pages.' },
      ]},
    ],
  },
    {
    id: 'branding-validation',
    title: 'Branding & Validation',
    icon: 'validate',
    contentBlocks: [
      { type: 'paragraph', content: 'AKIA is built to the highest technical standards of modern web development. All functionalities are validated for cross-browser compatibility and performance. The framework also includes optional, configurable branding features for attribution.' },
      { type: 'heading', level: 3, content: 'Branding & Attribution (Future)' },
       { type: 'graphicList', items: [
        { icon: 'brand', title: 'Optional Attribution', description: 'Future versions will include an optional, configurable logo animation to display "Running with akia.js" attribution.' },
        { icon: 'custom', title: 'Custom Pages', description: 'Support for generating custom pages that display framework and developer branding via PNG logos and SVG animations.' },
      ]},
      { type: 'heading', level: 3, content: 'Technical Validation & Standards' },
       { type: 'graphicList', items: [
        { icon: 'speed', title: '2025+ Development Standards', description: 'Utilizes cutting-edge JavaScript ES6+ features, advanced DOM manipulation, and intelligent module management.' },
        { icon: 'compat', title: 'Cross-Browser Compatibility', description: 'Leverages modern APIs like Web Workers, Service Workers, and dynamic imports for optimal cross-browser performance and reliability.' },
        { icon: 'check', title: 'Standards Compliance', description: 'All functionality adheres strictly to modern web standards, accessibility guidelines (WCAG), and performance best practices.' },
      ]},
    ],
  },
];
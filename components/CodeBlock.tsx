import React, { useState } from 'react';
import { Icon } from './Icon';

interface CodeBlockProps {
  language: string;
  content: string;
}

const CodeBlock: React.FC<CodeBlockProps> = ({ language, content }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(content.trim());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-brand-glass rounded-xl my-8 overflow-hidden border border-white/10 backdrop-blur-xl shadow-2xl shadow-black/30 group">
      <div className="flex justify-between items-center px-4 py-2 bg-black/20 border-b border-white/5">
        <span className="text-xs font-mono text-brand-secondary-accent uppercase tracking-wider">{language}</span>
        <button 
          onClick={handleCopy}
          className="text-xs font-semibold px-3 py-1 rounded-md bg-white/5 hover:bg-white/10 text-brand-muted hover:text-white transition-all flex items-center gap-2 relative overflow-hidden"
        >
          {copied ? (
            <>
              <Icon name="check" className="h-4 w-4 text-brand-success" />
              <span>Copied</span>
            </>
          ) : (
            <>
              <Icon name="code" className="h-4 w-4" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>
      <pre className="p-5 text-sm overflow-x-auto font-mono">
        <code className={`language-${language}`}>
          {content.trim()}
        </code>
      </pre>
    </div>
  );
};

export default CodeBlock;
import React from 'react';

interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  href?: string;
  style?: 'primary' | 'secondary';
  className?: string;
}

const Button: React.FC<ButtonProps> = ({ children, onClick, href, style = 'primary', className = '' }) => {
  const baseClasses = "relative inline-block px-8 py-3 font-bold text-white rounded-lg transition-all duration-300 overflow-hidden transform active:scale-95 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-brand-bg";
  
  const styles = {
    primary: "bg-brand-primary hover:bg-indigo-500 focus:ring-brand-primary",
    secondary: "bg-brand-accent hover:bg-pink-500 focus:ring-brand-accent",
  };

  const finalClassName = `${baseClasses} ${styles[style]} ${className}`;

  const content = (
    <>
      <span className="absolute top-0 left-0 w-full h-full bg-black/20 mix-blend-overlay"></span>
      <span className="relative z-10">{children}</span>
      <span className="absolute top-0 left-0 w-full h-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-t from-white/20 to-transparent"></span>
    </>
  );

  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={`${finalClassName} group`}>
        {content}
      </a>
    );
  }

  return (
    <button onClick={onClick} className={`${finalClassName} group`}>
      {content}
    </button>
  );
};

export default Button;
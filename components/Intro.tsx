import React, { useState, useEffect, useRef, useCallback } from 'react';
import AnimatedBackground from './AnimatedBackground';

// Particle Core Logo Component
const ParticleCoreLogo: React.FC = () => {
    const particles = Array.from({ length: 10 });
    const orbitPaths = [
        { id: "p1", color: "brand-cyan", duration: "10s", delay: "0.5s", d: "M 50,50 m -40,0 a 40,40 0 1,1 80,0 a 40,40 0 1,1 -80,0" },
        { id: "p2", color: "brand-magenta", duration: "12s", delay: "0.7s", d: "M 50,50 m 0,-30 a 30,30 0 1,1 0,60 a 30,30 0 1,1 0,-60" },
        { id: "p3", color: "brand-yellow", duration: "15s", delay: "0.9s", d: "M 50,50 m -20,0 a 20,20 0 1,1 40,0 a 20,20 0 1,1 -40,0" },
    ];

    return (
        <div className="relative h-32 w-32 md:h-40 md:w-40">
            <svg viewBox="0 0 100 100" className="absolute inset-0">
                <defs>
                    {orbitPaths.map(path => <path id={path.id} d={path.d} key={path.id} />)}
                </defs>
                
                {/* Core */}
                <circle cx="50" cy="50" r="8" className="fill-white animate-core-in" style={{ filter: `drop-shadow(0 0 10px white)` }} />

                {/* Orbiting Particles */}
                {orbitPaths.map(path => (
                    <g key={path.id} className={`text-${path.color}`}>
                        {particles.map((_, i) => (
                            <circle key={i} r="1.5" className="fill-current" style={{ animation: `particle-fade ${path.duration} infinite ease-in-out ${path.delay} ${i * (parseFloat(path.duration) / particles.length)}s` }}>
                                <animateMotion dur={path.duration} repeatCount="indefinite" rotate="auto">
                                    <mpath xlinkHref={`#${path.id}`} />
                                </animateMotion>
                            </circle>
                        ))}
                    </g>
                ))}
            </svg>
        </div>
    );
};

// Scrambled Text Component (User-approved)
const ScrambledText: React.FC<{ text: string }> = ({ text }) => {
    const [displayedText, setDisplayedText] = useState('');
    const intervalRef = useRef<number>();
    const chars = '!<>-_\\/[]{}—=+*^?#________';

    const scramble = useCallback(() => {
        let iteration = 0;
        clearInterval(intervalRef.current);

        intervalRef.current = window.setInterval(() => {
            const newText = text
                .split("")
                .map((letter, index) => {
                    if (index < iteration) {
                        return text[index];
                    }
                    return chars[Math.floor(Math.random() * chars.length)];
                })
                .join("");
            setDisplayedText(newText);
            
            if (iteration >= text.length) {
                clearInterval(intervalRef.current);
            }
            iteration += 1 / 3;
        }, 30);

    }, [text]);

    useEffect(() => {
        scramble();
        return () => clearInterval(intervalRef.current);
    }, [scramble]);

    return <span className="font-heading tracking-widest">{displayedText}</span>;
};


// Main Intro Component
const Intro: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const [stage, setStage] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setStage(1), 100),   // Start logo
      setTimeout(() => setStage(2), 1500),  // Start title
      setTimeout(() => setStage(3), 2000),  // Start subtitle
      setTimeout(() => {
        setStage(4); // Start fade out
        setTimeout(onFinish, 1000);
      }, 4500),
    ];
    return () => timers.forEach(clearTimeout);
  }, [onFinish]);
  
  const subtitle = "The Real-Time Transpilation Framework".split(" ");

  return (
    <div className={`fixed inset-0 bg-brand-dark flex items-center justify-center transition-opacity duration-1000 ${stage === 4 ? 'opacity-0' : 'opacity-100'}`}>
       <AnimatedBackground />
       
      <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-12 p-8 w-full max-w-4xl text-center md:text-left">
        {stage >= 1 && <ParticleCoreLogo />}
        
        <div className="flex flex-col">
          <h1 className="text-5xl md:text-7xl font-extrabold text-white">
             {stage >= 2 && <ScrambledText text="AKIA.js" />}
          </h1>
           <p className="mt-2 md:mt-4 text-lg md:text-xl text-brand-muted">
            {subtitle.map((word, index) => (
                <span key={index} className="inline-block mr-2">
                    <span 
                        className={`inline-block transition-all duration-500 ${stage >= 3 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
                        style={{ transitionDelay: `${index * 100}ms`}}
                    >
                        {word}
                    </span>
                </span>
            ))}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Intro;
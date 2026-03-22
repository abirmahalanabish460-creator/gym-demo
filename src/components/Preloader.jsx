import { useEffect, useState, useRef } from 'react';
import gsap from 'gsap';
import { Activity } from 'lucide-react';

export default function Preloader({ onComplete }) {
  const [counter, setCounter] = useState(0);
  const preloaderRef = useRef(null);
  const pulseRef = useRef(null);

  useEffect(() => {
    let count = 0;
    
    // Counter animation
    const timer = setInterval(() => {
      count += Math.floor(Math.random() * 10) + 1;
      if (count > 100) {
        count = 100;
        clearInterval(timer);
        
        // Outro animation
        const tl = gsap.timeline({
          onComplete: onComplete 
        });

        tl.to(pulseRef.current, {
          scale: 3,
          opacity: 0,
          duration: 0.5,
          ease: "power2.inOut"
        })
        .to('.loading-text', {
          y: -20,
          opacity: 0,
          duration: 0.4,
          stagger: 0.1,
          ease: "power2.in"
        }, "-=0.3")
        .to(preloaderRef.current, {
          yPercent: -100,
          duration: 1,
          ease: "power4.inOut",
          delay: 0.2
        });
      }
      setCounter(count);
    }, 40); // Fast countdown

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <div 
      ref={preloaderRef}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-darker overflow-hidden"
    >
      <div className="absolute inset-0 noise-bg opacity-10" />
      
      {/* Central Icon */}
      <div ref={pulseRef} className="relative flex items-center justify-center mb-8">
        <Activity className="w-24 h-24 text-accent animate-pulse" strokeWidth={1} />
        <div className="absolute inset-0 rounded-full bg-accent blur-[60px] opacity-20 animate-pulse" />
      </div>

      {/* Typography */}
      <h1 className="text-4xl md:text-6xl font-heading font-black text-white loading-text uppercase tracking-widest relative z-10 flex items-center gap-2">
        Fitness<span className="text-accent">Hub</span>
      </h1>
      
      {/* Loading Counter */}
      <div className="mt-8 flex flex-col items-center loading-text relative z-10">
        <div className="text-accent font-mono text-5xl font-light tabular-nums tracking-tighter">
          {counter}%
        </div>
        <div className="w-48 h-1 bg-darkSecondary rounded-full mt-4 overflow-hidden">
          <div 
            className="h-full bg-accent transition-all duration-75 ease-out"
            style={{ width: `${counter}%` }}
          />
        </div>
      </div>
    </div>
  );
}

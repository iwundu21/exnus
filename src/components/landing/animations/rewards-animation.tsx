'use client';

import { useEffect, useState } from 'react';

const NUM_PARTICLES = 30;

export function RewardsAnimation() {
  const [particles, setParticles] = useState<Array<{ id: number, x: number, y: number, delay: number, duration: number }>>([]);
  
  useEffect(() => {
    setParticles(
        Array.from({ length: NUM_PARTICLES }).map((_, i) => ({
            id: i,
            x: Math.random() * 100,
            y: Math.random() * 100,
            delay: Math.random() * 10,
            duration: Math.random() * 5 + 5,
        }))
    );
  }, []);

  return (
    <div className="relative w-full h-full flex items-center justify-center overflow-hidden bg-card/50 rounded-2xl border border-border">
      <style>{`
        @keyframes converge-to-center {
          0% { 
            transform: translate(0, 0) scale(0.5); 
            opacity: 0;
          }
          50% {
            opacity: 1;
          }
          100% { 
            transform: translate(calc(50vw - 50% - var(--x)), calc(50vh - 50% - var(--y))) scale(1);
            opacity: 0; 
          }
        }
        @keyframes pulse-core {
          0%, 100% { 
            transform: scale(1); 
            box-shadow: 0 0 30px 5px hsl(var(--purple-accent) / 0.2), inset 0 0 10px hsl(var(--purple-accent) / 0.3);
          }
          50% { 
            transform: scale(1.05); 
            box-shadow: 0 0 45px 10px hsl(var(--purple-accent) / 0.3), inset 0 0 15px hsl(var(--purple-accent) / 0.5);
          }
        }
        .line {
            stroke-width: 0.5;
            stroke: hsl(var(--purple-accent));
            opacity: 0;
            animation: converge-to-center var(--duration) linear infinite;
            animation-delay: var(--delay);
        }
      `}</style>

      {/* Central protocol element */}
      <div 
        className="absolute w-24 h-24 bg-card rounded-full flex items-center justify-center border-2 border-purple-accent" 
        style={{ animation: 'pulse-core 4s infinite ease-in-out'}}>
        <span className="font-bold text-lg text-purple-accent">EXN</span>
      </div>

      {/* Converging particles and lines */}
      <svg className="absolute w-full h-full overflow-visible">
        {particles.map((p) => (
          <g key={p.id} style={{ transform: `translate(${p.x}%, ${p.y}%)` }}>
            <line
                className="line"
                x1="0"
                y1="0"
                x2={50 - p.x}
                y2={50 - p.y}
                style={{
                  // @ts-ignore
                  '--duration': `${p.duration}s`,
                  '--delay': `${p.delay}s`,
                }}
            />
            <circle
              r="2"
              fill="hsl(var(--purple-accent))"
              style={{
                opacity: 0,
                animation: `converge-to-center ${p.duration}s linear infinite`,
                animationDelay: `${p.delay}s`,
                // @ts-ignore
                '--x': `${p.x}%`,
                '--y': `${p.y}%`,
              }}
            />
          </g>
        ))}
      </svg>
    </div>
  );
}

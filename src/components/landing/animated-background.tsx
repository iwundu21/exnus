'use client';

import { useState, useEffect } from 'react';

const PARTICLE_COUNT = 75;

export function AnimatedBackground() {
  const [particles, setParticles] = useState<Array<{ id: number; x: number; y: number; size: number; duration: number; delay: number }>>([]);

  useEffect(() => {
    const newParticles = Array.from({ length: PARTICLE_COUNT }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 2.5 + 1,
      duration: Math.random() * 15 + 15,
      delay: Math.random() * -30,
    }));
    setParticles(newParticles);
  }, []);

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      {particles.map((p) => (
        <style key={`style-${p.id}`}>{`
          @keyframes drift-${p.id} {
            0% { transform: translate(0, 0); opacity: ${Math.random() * 0.3 + 0.1}; }
            100% { transform: translate(${Math.random() * 40 - 20}vw, ${Math.random() * 30 - 15}vh); opacity: 0; }
          }
        `}</style>
      ))}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background" />
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute rounded-full bg-primary"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            animation: `drift-${p.id} ${p.duration}s ${p.delay}s linear infinite`,
            animationFillMode: 'forwards',
          }}
        />
      ))}
       <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,_transparent_40%,_hsl(var(--background))_90%)]" />
    </div>
  );
}

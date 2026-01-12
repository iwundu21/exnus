'use client';

import { useState, useEffect } from 'react';

const PARTICLE_COUNT = 75;

export function AnimatedBackground() {
  const [particles, setParticles] = useState<Array<{ id: number; x: number; y: number; size: number; duration: number; delay: number; color: string }>>([]);

  useEffect(() => {
    const colors = ['#4FD1C5', '#38BDF8', '#A78BFA', '#8B5CF6'];
    const newParticles = Array.from({ length: PARTICLE_COUNT }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 2.5 + 1,
      duration: Math.random() * 15 + 20,
      delay: Math.random() * -40,
      color: colors[Math.floor(Math.random() * colors.length)],
    }));
    setParticles(newParticles);
  }, []);

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      {particles.map((p) => (
        <style key={`style-${p.id}`}>{`
          @keyframes drift-${p.id} {
            0% { transform: translate(0, 0) scale(1); opacity: ${Math.random() * 0.2 + 0.1}; }
            50% { opacity: ${Math.random() * 0.3 + 0.2}; }
            100% { transform: translate(${Math.random() * 30 - 15}vw, ${Math.random() * 30 - 15}vh) scale(${Math.random() * 0.5 + 0.5}); opacity: 0; }
          }
        `}</style>
      ))}
      <div className="absolute inset-0 bg-background" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#1A2233] via-transparent to-transparent" />
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute rounded-full"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            backgroundColor: p.color,
            animation: `drift-${p.id} ${p.duration}s ${p.delay}s linear infinite`,
            animationFillMode: 'forwards',
            filter: 'blur(1px)'
          }}
        />
      ))}
       <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,_transparent_50%,_hsl(var(--background))_80%)]" />
    </div>
  );
}

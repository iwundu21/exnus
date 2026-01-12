'use client';

import { useState, useEffect } from 'react';

const BLOB_COUNT = 5;

export function AnimatedBackground() {
  const [blobs, setBlobs] = useState<Array<{ id: number; x: number; y: number; size: number; duration: number; delay: number; color: string }>>([]);

  useEffect(() => {
    const colors = ['hsl(var(--cyan))', 'hsl(var(--purple))', 'hsl(var(--teal))', 'hsl(var(--lavender))'];
    const newBlobs = Array.from({ length: BLOB_COUNT }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 300 + 200, // Larger blobs
      duration: Math.random() * 30 + 30, // Slower animation
      delay: Math.random() * -60,
      color: colors[Math.floor(Math.random() * colors.length)],
    }));
    setBlobs(newBlobs);
  }, []);

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      {blobs.map((b) => (
        <style key={`style-${b.id}`}>{`
          @keyframes move-blob-${b.id} {
            0% { 
              transform: translate(0, 0) scale(1); 
              opacity: 0.3;
            }
            50% { 
              transform: translate(${Math.random() * 60 - 30}vw, ${Math.random() * 60 - 30}vh) scale(${Math.random() * 0.8 + 0.6});
              opacity: 0.5;
            }
            100% { 
              transform: translate(0, 0) scale(1); 
              opacity: 0.3;
            }
          }
        `}</style>
      ))}
      <div className="absolute inset-0 bg-background" />
      {blobs.map((b) => (
        <div
          key={b.id}
          className="absolute rounded-full"
          style={{
            left: `${b.x}%`,
            top: `${b.y}%`,
            width: `${b.size}px`,
            height: `${b.size}px`,
            backgroundColor: b.color,
            animation: `move-blob-${b.id} ${b.duration}s ${b.delay}s linear infinite`,
            animationFillMode: 'forwards',
            filter: 'blur(100px)',
            opacity: 0.3,
          }}
        />
      ))}
       <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_40%,hsl(var(--background))_75%)]" />
    </div>
  );
}

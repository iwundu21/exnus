'use client';

import { useState, useEffect } from 'react';

const BLOB_COUNT = 4;

export function AnimatedBackground() {
  const [blobs, setBlobs] = useState<Array<{ id: number; x: number; y: number; size: number; duration: number; delay: number; color: string }>>([]);

  useEffect(() => {
    // Colors from the new palette
    const colors = ['hsl(var(--teal-accent))', 'hsl(var(--cyan-accent))', 'hsl(var(--purple-accent))', 'hsl(var(--lavender-accent))'];
    const newBlobs = Array.from({ length: BLOB_COUNT }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 400 + 300, 
      duration: Math.random() * 40 + 40,
      delay: Math.random() * -80,
      color: colors[i % colors.length],
    }));
    setBlobs(newBlobs);
  }, []);

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-background" aria-hidden="true">
      {blobs.map((b) => (
        <style key={`style-${b.id}`}>{`
          @keyframes move-blob-${b.id} {
            0% { 
              transform: translate(${b.x - 50}vw, ${b.y - 50}vh) scale(1) rotate(0deg); 
              opacity: 0.1;
            }
            50% { 
              transform: translate(${Math.random() * 40 - 20}vw, ${Math.random() * 40 - 20}vh) scale(${Math.random() * 0.5 + 0.8}) rotate(${Math.random() * 180}deg);
              opacity: 0.2;
            }
            100% { 
              transform: translate(${b.x - 50}vw, ${b.y - 50}vh) scale(1) rotate(360deg); 
              opacity: 0.1;
            }
          }
        `}</style>
      ))}
      <div className="absolute inset-0 backdrop-blur-3xl">
        {blobs.map((b) => (
          <div
            key={b.id}
            className="absolute rounded-full"
            style={{
              left: `50%`,
              top: `50%`,
              width: `${b.size}px`,
              height: `${b.size}px`,
              backgroundColor: b.color,
              animation: `move-blob-${b.id} ${b.duration}s ${b.delay}s linear infinite`,
              filter: 'blur(200px)',
              opacity: 0.1,
            }}
          />
        ))}
      </div>
      <div className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-5" />
    </div>
  );
}

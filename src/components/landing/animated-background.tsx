'use client';

import { useState, useEffect } from 'react';

const BLOB_COUNT = 6; // Increased blob count for more complexity

export function AnimatedBackground() {
  const [blobs, setBlobs] = useState<Array<{ id: number; x: number; y: number; size: number; duration: number; delay: number; color: string }>>([]);

  useEffect(() => {
    // Colors from the palette
    const colors = ['hsl(var(--teal-accent))', 'hsl(var(--cyan-accent))', 'hsl(var(--purple-accent))', 'hsl(var(--lavender-accent))', 'hsl(var(--teal-accent) / 0.7)', 'hsl(var(--purple-accent) / 0.7)'];
    const newBlobs = Array.from({ length: BLOB_COUNT }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 500 + 400, // Larger blobs
      duration: Math.random() * 30 + 30, // Slightly faster, more varied duration
      delay: Math.random() * -60,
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
              transform: translate(${b.x - 50}vw, ${b.y - 50}vh) scale(1.2) rotate(0deg); 
              opacity: 0.15;
            }
            50% { 
              transform: translate(${Math.random() * 50 - 25}vw, ${Math.random() * 50 - 25}vh) scale(${Math.random() * 0.6 + 0.9}) rotate(${Math.random() * 180 - 90}deg);
              opacity: 0.25;
            }
            100% { 
              transform: translate(${b.x - 50}vw, ${b.y - 50}vh) scale(1.2) rotate(360deg); 
              opacity: 0.15;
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
              filter: 'blur(250px)', // Increased blur for a softer, oil-slick look
              opacity: 0.15, // Slightly higher base opacity
            }}
          />
        ))}
      </div>
      <div className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-5" />
    </div>
  );
}

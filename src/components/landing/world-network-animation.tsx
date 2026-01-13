
'use client';

import { useEffect, useState } from 'react';

const NUM_DOTS = 100;
const NUM_CONNECTIONS = 150;

export function WorldNetworkAnimation() {
  const [dots, setDots] = useState<Array<{ id: number, x: number, y: number, z: number, size: number }>>([]);
  const [lines, setLines] = useState<Array<{ id: string, start: number, end: number }>>([]);

  useEffect(() => {
    // Generate dots on a sphere
    const newDots = Array.from({ length: NUM_DOTS }).map((_, i) => {
      const phi = Math.acos(-1 + (2 * i) / NUM_DOTS);
      const theta = Math.sqrt(NUM_DOTS * Math.PI) * phi;
      return {
        id: i,
        x: Math.cos(theta) * Math.sin(phi),
        y: Math.sin(theta) * Math.sin(phi),
        z: Math.cos(phi),
        size: Math.random() * 2 + 1,
      };
    });
    setDots(newDots);

    // Generate random connections between dots
    const newLines: Array<{ id: string, start: number, end: number }> = [];
    const usedPairs = new Set<string>();

    for (let i = 0; i < NUM_CONNECTIONS; i++) {
        let startIdx = Math.floor(Math.random() * NUM_DOTS);
        let endIdx = Math.floor(Math.random() * NUM_DOTS);
        
        // Ensure not the same dot and pair doesn't already exist
        while (startIdx === endIdx || usedPairs.has(`${startIdx}-${endIdx}`) || usedPairs.has(`${endIdx}-${startIdx}`)) {
            startIdx = Math.floor(Math.random() * NUM_DOTS);
            endIdx = Math.floor(Math.random() * NUM_DOTS);
        }
        
        usedPairs.add(`${startIdx}-${endIdx}`);
        newLines.push({
            id: `line-${i}`,
            start: startIdx,
            end: endIdx,
        });
    }
    setLines(newLines);

  }, []);

  return (
    <div className="absolute inset-0 -z-10 flex items-center justify-center overflow-hidden">
        <style>{`
          @keyframes rotate-world {
            0% { transform: rotateY(0deg) rotateX(10deg); }
            100% { transform: rotateY(360deg) rotateX(10deg); }
          }
          @keyframes pulse-dot {
            0%, 100% { r: 1; opacity: 0.6; }
            50% { r: 2.5; opacity: 1; }
          }
          @keyframes pulse-line {
            0%, 100% { stroke-opacity: 0.1; }
            50% { stroke-opacity: 0.4; }
          }
        `}</style>
      <svg viewBox="-300 -300 600 600" width="1200" height="1200" className="opacity-80">
        <defs>
            <radialGradient id="grad-sphere" cx="50%" cy="50%" r="50%" fx="20%" fy="20%">
                <stop offset="0%" style={{stopColor: 'hsl(var(--primary) / 0.5)', stopOpacity: 1}} />
                <stop offset="100%" style={{stopColor: 'hsl(var(--purple-accent) / 0.2)', stopOpacity: 1}} />
            </radialGradient>
        </defs>
        <g style={{ animation: 'rotate-world 45s linear infinite' }}>
            {/* Main sphere */}
            <circle cx="0" cy="0" r="250" fill="url(#grad-sphere)" opacity="0.1" />

            {/* Lines */}
            {lines.map((line, index) => {
                const startDot = dots[line.start];
                const endDot = dots[line.end];
                if (!startDot || !endDot) return null;

                const startVisible = startDot.z > -0.5;
                const endVisible = endDot.z > -0.5;

                return (
                    <line
                        key={line.id}
                        x1={startDot.x * 250} y1={startDot.y * 250}
                        x2={endDot.x * 250} y2={endDot.y * 250}
                        stroke="hsl(var(--primary))"
                        strokeWidth="0.5"
                        style={{
                            animation: `pulse-line ${Math.random() * 10 + 5}s ease-in-out infinite`,
                            animationDelay: `${Math.random() * -15}s`,
                            opacity: startVisible && endVisible ? 1 : 0.2,
                            transition: 'opacity 0.5s ease'
                        }}
                    />
                );
            })}
          
            {/* Dots */}
            {dots.map(dot => {
                 const isVisible = dot.z > -0.3;
                 return (
                    <circle
                        key={dot.id}
                        cx={dot.x * 250}
                        cy={dot.y * 250}
                        r={dot.size}
                        fill={isVisible ? 'hsl(var(--logo-gold))' : 'hsl(var(--primary))'}
                        style={{
                            animation: `pulse-dot ${Math.random() * 5 + 3}s ease-in-out infinite`,
                            animationDelay: `${Math.random() * -8}s`,
                            opacity: dot.z > 0 ? 1 : 0.3,
                            transition: 'opacity 0.5s ease, fill 0.5s ease',
                        }}
                    />
                 )
            })}
        </g>
      </svg>
    </div>
  );
}

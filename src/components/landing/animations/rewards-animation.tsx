'use client';

import { Award, Coins, GitCommit } from 'lucide-react';
import { useEffect, useState } from 'react';

const NUM_CONTRIBUTIONS = 20;

export function RewardsAnimation() {
  const [contributions, setContributions] = useState<Array<{ id: number, x: number, y: number, delay: number, type: 'code' | 'community' | 'docs' }>>([]);
  
  useEffect(() => {
    const types: Array<'code' | 'community' | 'docs'> = ['code', 'community', 'docs'];
    setContributions(
        Array.from({ length: NUM_CONTRIBUTIONS }).map((_, i) => ({
            id: i,
            x: Math.random() * 80 + 10,
            y: Math.random() * 80 + 10,
            delay: Math.random() * 8,
            type: types[i % types.length]
        }))
    );
  }, []);
  
  const getIcon = (type: 'code' | 'community' | 'docs') => {
      switch(type) {
          case 'code': return <GitCommit className="w-4 h-4" />;
          case 'community': return <Award className="w-4 h-4" />;
          case 'docs': return <Coins className="w-4 h-4" />;
      }
  }

  return (
    <div className="relative w-full h-full flex items-center justify-center overflow-hidden bg-card/50 rounded-2xl border border-border">
      <style>{`
        @keyframes float-up {
          0% { transform: translateY(0); opacity: 1; }
          100% { transform: translateY(-100px); opacity: 0; }
        }
        @keyframes pulse-center {
          0%, 100% { transform: scale(1); box-shadow: 0 0 30px 10px hsl(var(--purple-accent) / 0.1); }
          50% { transform: scale(1.05); box-shadow: 0 0 40px 15px hsl(var(--purple-accent) / 0.2); }
        }
      `}</style>

      {/* Central protocol element */}
      <div className="absolute w-24 h-24 bg-card rounded-full flex items-center justify-center border-2 border-purple-accent" style={{ animation: 'pulse-center 5s infinite ease-in-out'}}>
        <span className="font-bold text-lg text-purple-accent">EXN</span>
      </div>

      {/* Contribution icons floating up */}
      {contributions.map((c) => (
        <div
          key={c.id}
          className="absolute p-2 bg-card-background rounded-full border border-border text-lavender-accent"
          style={{
            left: `${c.x}%`,
            top: `${c.y}%`,
            animation: `float-up 5s ${c.delay}s linear infinite`,
          }}
        >
          {getIcon(c.type)}
        </div>
      ))}
    </div>
  );
}

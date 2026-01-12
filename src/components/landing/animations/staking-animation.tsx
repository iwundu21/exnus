'use client';

import { Lock } from "lucide-react";

export function StakingAnimation() {

  return (
    <div className="relative w-full h-full flex items-center justify-center">
        <style>{`
            @keyframes orbit-cw {
                from { transform: rotate(0deg) translateX(100px) rotate(0deg); }
                to { transform: rotate(360deg) translateX(100px) rotate(-360deg); }
            }
            @keyframes orbit-ccw {
                from { transform: rotate(0deg) translateX(60px) rotate(0deg); }
                to { transform: rotate(-360deg) translateX(60px) rotate(360deg); }
            }
            @keyframes pulse-core {
                0%, 100% { transform: scale(1); box-shadow: 0 0 40px 10px hsl(var(--teal-accent) / 0.2); }
                50% { transform: scale(1.1); box-shadow: 0 0 50px 20px hsl(var(--teal-accent) / 0.3); }
            }
        `}</style>
      
      {/* Core */}
      <div 
        className="relative w-24 h-24 rounded-full bg-card border-2 border-teal-accent flex items-center justify-center"
        style={{ animation: 'pulse-core 6s infinite ease-in-out'}}
       >
        <Lock className="w-10 h-10 text-teal-accent"/>
      </div>
      
      {/* Orbiting Nodes */}
      <div 
        className="absolute w-8 h-8 rounded-full bg-card-background border border-border"
        style={{ animation: 'orbit-cw 10s linear infinite' }}
      />
       <div 
        className="absolute w-6 h-6 rounded-full bg-card-background border border-border"
        style={{ animation: 'orbit-cw 10s 5s linear infinite' }}
      />
      
      <div 
        className="absolute w-5 h-5 rounded-full bg-card-background border border-border"
        style={{ animation: 'orbit-ccw 8s linear infinite' }}
      />
        <div 
        className="absolute w-4 h-4 rounded-full bg-card-background border border-border"
        style={{ animation: 'orbit-ccw 8s 4s linear infinite' }}
      />
    </div>
  );
}

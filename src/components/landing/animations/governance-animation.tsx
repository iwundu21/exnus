'use client';

import { Check, X } from 'lucide-react';
import { useEffect, useState } from 'react';

const NUM_PARTICLES = 50;

export function GovernanceAnimation() {
  const [particles, setParticles] = useState<Array<{ id: number, x: number, y: number, delay: number, isVoter: boolean }>>([]);
  const [proposalState, setProposalState] = useState<'pending' | 'passed' | 'failed'>('pending');

  useEffect(() => {
    setParticles(
      Array.from({ length: NUM_PARTICLES }).map((_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        delay: Math.random() * 5,
        isVoter: Math.random() > 0.3,
      }))
    );
    
    const cycleProposal = () => {
        setProposalState('pending');
        setTimeout(() => setProposalState(Math.random() > 0.4 ? 'passed' : 'failed'), 4000);
    };

    cycleProposal();
    const interval = setInterval(cycleProposal, 8000);
    
    return () => clearInterval(interval);

  }, []);

  return (
    <div className="relative w-full h-full flex items-center justify-center overflow-hidden">
        <style>{`
            @keyframes fly-to-center {
                0% { transform: translate(0, 0); opacity: 0.5; }
                100% { transform: translate(var(--tx, 0), var(--ty, 0)); opacity: 1; }
            }
            @keyframes pulse-proposal {
                 0%, 100% { transform: scale(1); box-shadow: 0 0 20px 5px hsl(var(--primary) / 0.2); }
                 50% { transform: scale(1.05); box-shadow: 0 0 30px 10px hsl(var(--primary) / 0.3); }
            }
            @keyframes fade-in {
                from { opacity: 0; transform: scale(0.8); }
                to { opacity: 1; transform: scale(1); }
            }
        `}</style>

      {/* Proposal Box */}
      <div 
        key={proposalState}
        className="relative z-10 w-32 h-32 bg-card border border-border rounded-2xl flex items-center justify-center"
        style={{ animation: proposalState === 'pending' ? 'pulse-proposal 4s infinite ease-in-out' : 'fade-in 0.5s ease-out' }}
      >
        {proposalState === 'passed' && <Check className="w-16 h-16 text-teal-accent" />}
        {proposalState === 'failed' && <X className="w-16 h-16 text-destructive" />}
      </div>

      {/* Particles */}
      {particles.map((p) => {
          const targetX = 50;
          const targetY = 50;
          const tx = targetX - p.x;
          const ty = targetY - p.y;
          const isVoting = proposalState === 'pending' && p.isVoter;

        return (
          <div
            key={p.id}
            className="absolute rounded-full"
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              width: isVoting ? '8px' : '4px',
              height: isVoting ? '8px' : '4px',
              backgroundColor: isVoting ? 'hsl(var(--logo-gold))' : 'hsl(var(--muted) / 0.5)',
              opacity: 0.5,
              animation: isVoting ? `fly-to-center 4s ${p.delay}s ease-in-out forwards` : 'none',
              transition: 'all 0.5s ease',
              // @ts-ignore
              '--tx': `${tx}vw`,
              '--ty': `${ty}vh`,
            }}
          />
        );
      })}
    </div>
  );
}

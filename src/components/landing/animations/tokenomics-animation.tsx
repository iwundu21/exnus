'use client';

import { Circle } from 'lucide-react';

const segments = [
    { name: 'Gov', percentage: 25, color: 'hsl(var(--primary))' },
    { name: 'Staking', percentage: 40, color: 'hsl(var(--purple-accent))' },
    { name: 'Incentives', percentage: 35, color: 'hsl(var(--teal-accent))' },
];

const STROKE_WIDTH = 10;
const RADIUS = 80;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export function TokenomicsAnimation() {
    let accumulatedPercentage = 0;

    return (
        <div className="relative w-full h-full flex items-center justify-center">
            <style>{`
                @keyframes draw-circle {
                    from { stroke-dashoffset: ${CIRCUMFERENCE}; }
                    to { stroke-dashoffset: 0; }
                }
                .circle-segment {
                    animation: draw-circle 2s ease-out forwards;
                }
            `}</style>
            <svg viewBox="0 0 200 200" className="w-full h-full -rotate-90">
                <circle
                    cx="100"
                    cy="100"
                    r={RADIUS}
                    fill="transparent"
                    stroke="hsl(var(--border))"
                    strokeWidth={STROKE_WIDTH}
                />
                {segments.map((segment, index) => {
                    const offset = (accumulatedPercentage / 100) * CIRCUMFERENCE;
                    const dashArray = (segment.percentage / 100) * CIRCUMFERENCE;
                    accumulatedPercentage += segment.percentage;

                    return (
                        <circle
                            key={index}
                            className="circle-segment"
                            cx="100"
                            cy="100"
                            r={RADIUS}
                            fill="transparent"
                            stroke={segment.color}
                            strokeWidth={STROKE_WIDTH}
                            strokeDasharray={`${dashArray} ${CIRCUMFERENCE}`}
                            strokeDashoffset={CIRCUMFERENCE - offset}
                            strokeLinecap="round"
                            style={{ animationDelay: `${index * 0.5}s`}}
                        />
                    );
                })}

                {/* Text in center */}
                 <foreignObject x="50" y="75" width="100" height="50">
                    <div 
                        xmlns="http://www.w3.org/1999/xhtml"
                        className="w-full h-full flex flex-col items-center justify-center text-center -rotate-[-90deg]">
                       <div className="text-2xl font-bold text-white">EXN</div>
                       <div className="text-xs text-muted-secondary-text">Token</div>
                    </div>
                </foreignObject>

            </svg>
        </div>
    );
}

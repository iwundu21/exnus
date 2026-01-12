'use client';

import { useEffect, useMemo, useState } from 'react';

const NUM_NODES = 40;
const CONNECTION_RADIUS = 1.0;

export function NetworkAnimation() {
    const [nodes, setNodes] = useState<Array<{ id: number, x: number, y: number, z: number }>>([]);
    const [lines, setLines] = useState<Array<{ id: string, start: number, end: number }>>([]);

    const [isFragmented, setIsFragmented] = useState(true);

    useEffect(() => {
        const generatedNodes = Array.from({ length: NUM_NODES }).map((_, i) => {
            const u = Math.random();
            const v = Math.random();
            const theta = 2 * Math.PI * u;
            const phi = Math.acos(2 * v - 1);
            return {
                id: i,
                x: Math.sin(phi) * Math.cos(theta),
                y: Math.sin(phi) * Math.sin(theta),
                z: Math.cos(phi),
            };
        });
        setNodes(generatedNodes);

        const toggleFragmentation = () => {
            setIsFragmented(prev => !prev);
        };

        const intervalId = setInterval(toggleFragmentation, 5000);

        return () => clearInterval(intervalId);
    }, []);

    const connections = useMemo(() => {
        const newLines: Array<{ id: string, start: number, end: number }> = [];
        for (let i = 0; i < nodes.length; i++) {
            for (let j = i + 1; j < nodes.length; j++) {
                const n1 = nodes[i];
                const n2 = nodes[j];
                const distance = Math.sqrt(
                    Math.pow(n1.x - n2.x, 2) +
                    Math.pow(n1.y - n2.y, 2) +
                    Math.pow(n1.z - n2.z, 2)
                );

                const inCentralCluster = (n1.x > 0 && n2.x > 0);

                if (isFragmented) {
                    // Fragmented: connect only within the central cluster
                    if (inCentralCluster && distance < CONNECTION_RADIUS * 0.8) {
                        newLines.push({ id: `line-${i}-${j}`, start: i, end: j });
                    }
                } else {
                    // Connected: connect all nodes within radius
                    if (distance < CONNECTION_RADIUS) {
                         newLines.push({ id: `line-${i}-${j}`, start: i, end: j });
                    }
                }
            }
        }
        return newLines;
    }, [nodes, isFragmented]);


    return (
        <div className="absolute inset-0 -z-10 flex items-center justify-center overflow-hidden">
            <style>{`
              @keyframes rotate-network {
                0% { transform: rotateY(0deg) rotateX(10deg) scale(1.2); }
                100% { transform: rotateY(360deg) rotateX(10deg) scale(1.2); }
              }
              @keyframes pulse-node {
                0%, 100% { r: 1.5; opacity: 0.7; }
                50% { r: 2.5; opacity: 1; }
              }
              @keyframes pulse-line-strong {
                0%, 100% { stroke-opacity: 0.4; }
                50% { stroke-opacity: 0.8; }
              }
               @keyframes pulse-line-weak {
                0%, 100% { stroke-opacity: 0.1; }
                50% { stroke-opacity: 0.3; }
              }
            `}</style>
            <svg viewBox="-250 -250 500 500" width="1000" height="1000" className="opacity-80">
                <g style={{ animation: 'rotate-network 60s linear infinite' }}>
                    {connections.map((line, index) => {
                        const startNode = nodes[line.start];
                        const endNode = nodes[line.end];
                        if (!startNode || !endNode) return null;

                        const isVisible = startNode.z > -0.5 && endNode.z > -0.5;
                        const inCentralCluster = startNode.x > 0 && endNode.x > 0;
                        
                        return (
                            <line
                                key={line.id}
                                x1={startNode.x * 200} y1={startNode.y * 200}
                                x2={endNode.x * 200} y2={endNode.y * 200}
                                stroke={isFragmented && !inCentralCluster ? "hsl(var(--muted) / 0.5)" : "hsl(var(--primary))"}
                                strokeWidth={isFragmented && !inCentralCluster ? "0.5" : "1"}
                                style={{
                                    animation: `${isFragmented && !inCentralCluster ? 'pulse-line-weak' : 'pulse-line-strong'} ${Math.random() * 8 + 6}s ease-in-out infinite`,
                                    animationDelay: `${Math.random() * -14}s`,
                                    transition: 'stroke 1s ease, stroke-width 1s ease, opacity 0.5s ease',
                                    opacity: isVisible ? 1 : 0.2
                                }}
                            />
                        );
                    })}

                    {nodes.map(node => {
                        const isVisible = node.z > -0.3;
                        const inCentralCluster = node.x > 0;
                        const isConnected = connections.some(c => c.start === node.id || c.end === node.id);

                        return (
                            <circle
                                key={node.id}
                                cx={node.x * 200}
                                cy={node.y * 200}
                                r={isFragmented && !isConnected ? 1.5 : 2}
                                fill={isFragmented && !isConnected ? "hsl(var(--muted))" : isVisible ? 'hsl(var(--logo-gold))' : 'hsl(var(--primary))'}
                                style={{
                                    animation: `pulse-node ${Math.random() * 5 + 4}s ease-in-out infinite`,
                                    animationDelay: `${Math.random() * -9}s`,
                                    opacity: node.z > 0 ? (isFragmented && !isConnected ? 0.5 : 1) : 0.4,
                                    transition: 'opacity 0.5s ease, fill 1s ease, r 1s ease',
                                }}
                            />
                        )
                    })}
                </g>
            </svg>
        </div>
    );
}

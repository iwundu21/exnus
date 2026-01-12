import { Section } from "./section";
import { Database, Layers, Network } from "lucide-react";

const architectureLayers = [
    {
        icon: <Layers className="w-7 h-7 text-primary" />,
        name: "Application Layer",
        description: "Decentralized applications and user-facing interfaces that integrate with the Exnus protocol.",
    },
    {
        icon: <Network className="w-7 h-7 text-primary" />,
        name: "Protocol Layer",
        description: "The core smart contracts governing contribution tracking, reputation, rewards, and governance.",
    },
    {
        icon: <Database className="w-7 h-7 text-primary" />,
        name: "Solana Base Layer",
        description: "Built on Solana for high throughput, low fees, and a secure, decentralized foundation.",
    },
];

export function ArchitectureSection() {
    return (
        <Section id="architecture">
            <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4 font-headline">Technical Architecture</h2>
                <p className="max-w-3xl mx-auto text-lg text-foreground/80">
                    Exnus is a modular protocol built on a high-performance stack to ensure scalability and decentralization.
                </p>
            </div>
            <div className="relative max-w-2xl mx-auto">
                <div className="absolute top-1/2 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
                <div className="flex flex-col gap-10">
                    {architectureLayers.map((layer, index) => (
                        <div key={index} className="relative z-10 grid md:grid-cols-3 items-center gap-8">
                           <div className="flex items-center gap-4 md:justify-end">
                                <h3 className="text-xl font-semibold text-foreground text-right">{layer.name}</h3>
                                <div className="bg-card p-3 rounded-full border border-primary/20 neon-glow">
                                    {layer.icon}
                                </div>
                           </div>
                           <div className="md:col-span-2 text-muted-foreground">
                                {layer.description}
                           </div>
                        </div>
                    ))}
                </div>
            </div>
        </Section>
    );
}

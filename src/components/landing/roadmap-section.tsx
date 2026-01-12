import { Section } from "./section";
import { CheckCircle2, Circle, Rocket } from "lucide-react";

const roadmapPhases = [
  {
    status: "complete",
    title: "Phase 1: Protocol Genesis",
    description: "Core protocol contracts deployed on testnet. Initial governance module and contribution tracking implemented.",
  },
  {
    status: "active",
    title: "Phase 2: Mainnet Launch",
    description: "Full mainnet deployment on Solana. Staking and reward distribution activated. Security audits completed.",
  },
  {
    status: "upcoming",
    title: "Phase 3: Ecosystem Expansion",
    description: "Launch of grant program, integration with partner dApps, and development of advanced governance features.",
  },
    {
    status: "upcoming",
    title: "Phase 4: Decentralized AI",
    description: "Research and development into integrating AI for contribution analysis and protocol optimization.",
  },
];

export function RoadmapSection() {
  return (
    <Section id="roadmap">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4 font-headline">Roadmap</h2>
        <p className="max-w-3xl mx-auto text-lg text-foreground/80">
          Our journey towards a fully decentralized and autonomous collaboration layer.
        </p>
      </div>
      <div className="relative max-w-3xl mx-auto">
        <div className="absolute left-3.5 top-0 h-full w-0.5 bg-primary/20" />
        <div className="flex flex-col gap-12">
          {roadmapPhases.map((phase, index) => (
            <div key={index} className="relative pl-12">
              <div className="absolute top-1 left-0 flex items-center justify-center">
                {phase.status === 'complete' && <CheckCircle2 className="w-8 h-8 text-primary bg-background" />}
                {phase.status === 'active' && <Rocket className="w-8 h-8 text-primary bg-background animate-pulse" />}
                {phase.status === 'upcoming' && <Circle className="w-8 h-8 text-muted-foreground bg-background" />}
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-1">{phase.title}</h3>
              <p className="text-muted-foreground">{phase.description}</p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

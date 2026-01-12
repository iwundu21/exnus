import { Section } from "@/components/landing/section";
import { CheckCircle2, Circle, Rocket, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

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

export default function RoadmapPage() {
  return (
    <div className="flex flex-col min-h-dvh">
      <main className="flex-1">
        <Section id="roadmap">
          <div className="absolute top-10 left-10">
            <Button asChild variant="outline" className="rounded-full border-border text-muted-secondary-text hover:bg-accent hover:text-foreground hover:border-border/60">
              <Link href="/">
                <ArrowLeft className="mr-2 h-5 w-5" />
                Back to Home
              </Link>
            </Button>
          </div>
          <div className="text-center mb-12 pt-16 sm:pt-0">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 font-headline">Roadmap</h1>
            <p className="max-w-3xl mx-auto text-lg text-primary-paragraph-text">
              Our journey towards a fully decentralized and autonomous collaboration layer.
            </p>
          </div>
          <div className="relative max-w-3xl mx-auto">
            <div className="absolute left-3.5 top-0 h-full w-0.5 bg-border" />
            <div className="flex flex-col gap-12">
              {roadmapPhases.map((phase, index) => (
                <div key={index} className="relative pl-12">
                  <div className="absolute top-1 left-0 flex items-center justify-center">
                    {phase.status === 'complete' && <CheckCircle2 className="w-8 h-8 text-teal-accent" />}
                    {phase.status === 'active' && <Rocket className="w-8 h-8 text-purple-accent bg-background animate-pulse" />}
                    {phase.status === 'upcoming' && <Circle className="w-8 h-8 text-muted-secondary-text/50 bg-background" />}
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-1">{phase.title}</h3>
                  <p className="text-muted-secondary-text">{phase.description}</p>
                </div>
              ))}
            </div>
          </div>
        </Section>
      </main>
    </div>
  );
}

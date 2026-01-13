
'use client';

import { Section } from "./section";
import { CheckCircle2, Rocket, PauseCircle } from "lucide-react";
import { cn } from "@/lib/utils";

type RoadmapPhase = {
    quarter: string;
    title: string;
    description: string;
    status?: 'completed' | 'upcoming' | 'postponed';
};

const roadmapPhases: RoadmapPhase[] = [
  {
    quarter: "Q1 2025",
    title: "Project Kickstart & Core Development",
    description: "The first quarter will be dedicated to the foundational development of the Exnus Protocol. Key objectives include building the core architecture, finalizing the whitepaper, and initiating community building efforts.",
  },
  {
    quarter: "Q2 2025",
    title: "Project Plan & Team Formation",
    description: "This quarter is focused on creating a detailed project plan, defining scope, and assembling the core team to execute the vision.",
  },
  {
    quarter: "Q3 2025",
    title: "Whitepaper Release & Airdrop System Launch",
    description: "Publication of the official whitepaper detailing the protocol's architecture and tokenomics, alongside the launch of the airdrop task system to begin community engagement.",
  },
  {
    quarter: "Q4 2025",
    title: "TGE & Listing",
    description: "The Token Generation Event and exchange listings have been postponed to ensure product maturity and market readiness.",
    status: 'postponed',
  },
  {
    quarter: "Q1 2026 - Q2 2026",
    title: "TGE & Platform Launch",
    description: "The Token Generation Event (TGE), airdrop distribution, listings on major CEX/DEX platforms, and the launch of the staking rewards system.",
  },
  {
    quarter: "Q3 2026",
    title: "Ecosystem Expansion & Protocol V2 Scoping",
    description: "Following a successful launch, this quarter will focus on forging strategic partnerships. We will also begin scoping Protocol V2, incorporating community feedback to guide future development.",
  },
  {
    quarter: "Q4 2026",
    title: "Advanced Staking & Governance Features",
    description: "Introduction of advanced staking options, including multi-asset staking and dynamic reward models, alongside enhanced governance modules for more granular community control.",
  },
  {
    quarter: "Q1 2027",
    title: "Cross-Chain Integration & Developer SDK",
    description: "Begin research and development for cross-chain integration. A comprehensive Developer SDK will be released to simplify third-party integration with the Exnus reward system.",
  },
  {
    quarter: "Q2 2027",
    title: "DAO Treasury Diversification & Sustainability",
    description: "The DAO will focus on diversifying its treasury through strategic investments and yield-generating activities to ensure the long-term sustainability and growth of the protocol.",
  },
];

const getQuarterEndDate = (quarterString: string): Date => {
    const parts = quarterString.split(' ');
    const year = parseInt(parts[parts.length - 1]);
    const quarterPart = parts[0];
    const lastQuarter = quarterPart.includes('-') ? quarterPart.split('-')[1] : quarterPart;
    const quarterEndMonth = parseInt(lastQuarter.substring(1)) * 3;
    const date = new Date(year, quarterEndMonth, 0); 
    return date;
}

const getStatus = (phase: RoadmapPhase): 'completed' | 'upcoming' | 'postponed' => {
    if (phase.status) {
        return phase.status;
    }
    return getQuarterEndDate(phase.quarter) < new Date() ? 'completed' : 'upcoming';
}


export function RoadmapSection() {
    return (
        <Section id="roadmap">
            <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold mb-4 font-headline gradient-text bg-gradient-to-r from-teal-accent to-purple-accent">Our Roadmap</h2>
                <p className="max-w-3xl mx-auto text-base text-primary-paragraph-text">
                    Follow our journey as we build the future of decentralized technology, one milestone at a time.
                </p>
            </div>
            <div className="relative max-w-3xl mx-auto">
                <div className="absolute left-4 top-0 h-full w-0.5 bg-border -z-10" />
                <div className="flex flex-col gap-12">
                    {roadmapPhases.map((phase, index) => {
                        const status = getStatus(phase);
                        const isCompleted = status === 'completed';
                        const isPostponed = status === 'postponed';

                        return (
                            <div key={index} className={cn("relative pl-16", (isCompleted || isPostponed) && "opacity-60")}>
                                <div className="absolute top-0 left-0 flex items-center justify-center h-full">
                                    <div className={cn(
                                        "h-8 w-8 rounded-full bg-card border-2 flex items-center justify-center",
                                        isCompleted ? "border-teal-accent" :
                                        isPostponed ? "border-logo-gold" : "border-primary"
                                    )}>
                                        {isCompleted ? (
                                            <CheckCircle2 className="w-4 h-4 text-teal-accent" />
                                        ) : isPostponed ? (
                                            <PauseCircle className="w-4 h-4 text-logo-gold" />
                                        ) : (
                                            <Rocket className="w-4 h-4 text-primary" />
                                        )}
                                    </div>
                                </div>
                                <p className={cn(
                                    "text-sm font-semibold mb-1", 
                                    isCompleted ? "text-teal-accent" : 
                                    isPostponed ? "text-logo-gold" : "text-primary"
                                )}>{phase.quarter} {isPostponed && '(Postponed)'}</p>
                                <h3 className="text-xl font-semibold text-white mb-2">{phase.title}</h3>
                                <p className="text-muted-secondary-text">{phase.description}</p>
                            </div>
                        )
                    })}
                </div>
            </div>
            <div className="max-w-3xl mx-auto mt-16 text-left p-8 bg-card border border-border rounded-2xl">
                <h3 className="text-2xl font-bold text-white mb-4 font-headline">Beyond the Roadmap: Our Vision for the Future</h3>
                <p className="text-primary-paragraph-text mb-6">The milestones outlined above represent the foundational steps in our journey to build a more equitable and decentralized digital future. However, our vision extends far beyond these initial phases. We are committed to continuous innovation, ecosystem growth, and empowering our community to shape the future of Web3.</p>

                <h4 className="text-xl font-semibold text-white mt-6 mb-2">Ecosystem Expansion</h4>
                <p className="text-primary-paragraph-text mb-6">We plan to forge strategic partnerships with other innovative projects and platforms to broaden the utility of the Exnus protocol. Our goal is to create a seamless, interconnected network of dApps that leverage our unique incentive models to foster vibrant and engaged communities across the Web3 space.</p>

                <h4 className="text-xl font-semibold text-white mt-6 mb-2">Decentralization & Autonomy</h4>
                <p className="text-primary-paragraph-text mb-6">True decentralization is our ultimate objective. As the protocol matures, we will progressively hand over more control to the Exnus DAO. We envision a future where all protocol upgrades, treasury management, and strategic decisions are governed entirely by our community of token holders, creating a self-sustaining and autonomous organization.</p>

                <p className="text-white font-semibold mt-8">Join us as we build the next generation of decentralized infrastructure. The future is collaborative, transparent, and community-owned.</p>
            </div>
        </Section>
    );
}

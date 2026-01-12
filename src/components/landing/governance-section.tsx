import { Section } from "./section";
import { Scale, ShieldCheck, Vote } from "lucide-react";

const governanceFeatures = [
    {
        icon: <Vote className="w-8 h-8 text-primary" />,
        title: "Proposal System",
        description: "Any token holder can submit proposals for protocol upgrades, treasury spending, or parameter changes.",
    },
    {
        icon: <Scale className="w-8 h-8 text-primary" />,
        title: "Reputation-based Voting",
        description: "Voting power is weighted by a combination of token stake and historical contribution score, rewarding active participants.",
    },
    {
        icon: <ShieldCheck className="w-8 h-8 text-primary" />,
        title: "On-Chain Execution",
        description: "Passed proposals are automatically executed via smart contracts, ensuring decentralized and trustless governance.",
    },
];

export function GovernanceSection() {
  return (
    <Section id="governance">
      <div className="grid md:grid-cols-2 gap-16 items-center">
        <div className="flex flex-col gap-4">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4 font-headline">Protocol Governance</h2>
          <p className="text-lg text-foreground/80">
            Exnus is governed by its community. We believe that those who contribute the most value should have the greatest say in the protocol's direction. Our governance model is designed to be fair, transparent, and resilient.
          </p>
        </div>
        <div className="flex flex-col gap-6">
          {governanceFeatures.map((feature, index) => (
            <div key={index} className="flex items-start gap-4 p-4 rounded-lg bg-card/50 backdrop-blur-sm border border-transparent hover:border-primary/20 transition-colors">
              <div className="bg-primary/10 p-3 rounded-full mt-1">
                {feature.icon}
              </div>
              <div>
                <h3 className="text-xl font-semibold text-foreground">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

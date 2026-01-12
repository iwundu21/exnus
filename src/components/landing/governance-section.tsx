import { Section } from "./section";
import { Scale, ShieldCheck, Vote } from "lucide-react";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const governanceFeatures = [
    {
        icon: <Vote className="w-8 h-8 text-lavender-accent" />,
        title: "Proposal System",
        description: "Any token holder can submit proposals for protocol upgrades, treasury spending, or parameter changes.",
    },
    {
        icon: <Scale className="w-8 h-8 text-lavender-accent" />,
        title: "Reputation-based Voting",
        description: "Voting power is weighted by a combination of token stake and historical contribution score.",
    },
    {
        icon: <ShieldCheck className="w-8 h-8 text-lavender-accent" />,
        title: "On-Chain Execution",
        description: "Passed proposals are automatically executed via smart contracts, ensuring trustless governance.",
    },
];

export function GovernanceSection() {
  const governanceImage = PlaceHolderImages.find(p => p.id === 'governance-diagram');
  return (
    <Section id="governance">
      <div className="grid md:grid-cols-2 gap-16 items-center">
        <div className="flex flex-col gap-4">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 font-headline">Protocol Governance</h2>
          <p className="text-lg text-primary-paragraph-text">
            Exnus is governed by its community. We believe that those who contribute the most value should have the greatest say in the protocol's direction. Our governance model is designed to be fair, transparent, and resilient.
          </p>
           <div className="relative h-[300px] mt-4 md:hidden">
              {governanceImage && (
                <Image 
                    src={governanceImage.imageUrl}
                    alt={governanceImage.description}
                    fill
                    className="object-cover rounded-2xl"
                    data-ai-hint={governanceImage.imageHint}
                  />
              )}
            </div>
          <div className="flex flex-col gap-6 mt-4">
            {governanceFeatures.map((feature, index) => (
              <div key={index} className="flex items-start gap-4 p-4 rounded-lg bg-card border border-transparent hover:border-border transition-colors">
                <div className="bg-card-background p-3 rounded-full mt-1">
                  {feature.icon}
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-white">{feature.title}</h3>
                  <p className="text-primary-paragraph-text">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="relative h-[500px] hidden md:block">
            {governanceImage && (
              <Image 
                  src={governanceImage.imageUrl}
                  alt={governanceImage.description}
                  fill
                  className="object-cover rounded-2xl"
                  data-ai-hint={governanceImage.imageHint}
                />
            )}
        </div>
      </div>
    </Section>
  );
}

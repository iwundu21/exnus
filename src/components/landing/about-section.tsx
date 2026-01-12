import { Section } from "./section";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export function AboutSection() {
  const aboutImage = PlaceHolderImages.find(p => p.id === 'about-diagram');

  return (
    <Section id="about">
      <div className="grid md:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 font-headline text-primary">Overcoming Web3’s Core Challenges</h2>
          <p className="text-lg text-primary-paragraph-text mb-8">
            Exnus Protocol addresses the critical challenge of coordinating and rewarding value creation in decentralized networks. Traditional models often fail to recognize diverse contributions, leading to misaligned incentives and unsustainable ecosystems.
          </p>
          <div className="space-y-6">
            <div className="bg-card p-6 rounded-2xl border border-border text-left transition-all duration-300 hover:border-primary/40 hover:shadow-2xl hover:shadow-primary/10">
              <h3 className="text-xl font-semibold text-white mb-2 font-headline">The Problem</h3>
              <p className="text-primary-paragraph-text leading-relaxed">Fragmented efforts, unrecognized contributions, and a lack of shared purpose plague many decentralized projects.</p>
            </div>
            <div className="bg-card p-6 rounded-2xl border border-border text-left transition-all duration-300 hover:border-primary/40 hover:shadow-2xl hover:shadow-primary/10">
              <h3 className="text-xl font-semibold text-white mb-2 font-headline">The Solution</h3>
              <p className="text-primary-paragraph-text leading-relaxed">Exnus provides a transparent, on-chain framework to track, measure, and reward contributions, creating a flywheel for sustainable growth.</p>
            </div>
          </div>
        </div>
        <div className="relative h-[500px] hidden md:block">
           {aboutImage && (
             <Image 
                src={aboutImage.imageUrl}
                alt={aboutImage.description}
                fill
                className="object-cover rounded-2xl"
                data-ai-hint={aboutImage.imageHint}
              />
           )}
        </div>
      </div>
    </Section>
  );
}

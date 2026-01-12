import { Section } from "./section";
import { Circle, Orbit } from "lucide-react";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export function TokenModelSection() {
  const tokenImage = PlaceHolderImages.find(p => p.id === 'token-model-diagram');
  return (
    <Section id="token" className="relative overflow-hidden">
       <Orbit className="absolute -top-1/4 -right-1/4 w-3/4 h-3/4 text-purple-accent/5 opacity-50 -z-10" strokeWidth={0.5} />
       <Orbit className="absolute -bottom-1/4 -left-1/4 w-3/4 h-3/4 text-teal-accent/5 opacity-50 -z-10" strokeWidth={0.5} />
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 font-headline">The Exnus Token (EXN)</h2>
        <p className="max-w-3xl mx-auto text-lg text-primary-paragraph-text">
          EXN is the native utility token that powers the Exnus ecosystem. It is designed to facilitate governance, incentivize contribution, and secure the network.
        </p>
      </div>
      <div className="max-w-4xl mx-auto bg-card p-8 rounded-2xl border border-border">
        <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
              <div className="flex flex-col items-center text-center gap-2">
                <div className="bg-card-background p-3 rounded-full">
                  <Circle className="w-7 h-7 text-lavender-accent" />
                </div>
                <h3 className="text-xl font-semibold text-white">Governance</h3>
                <p className="text-primary-paragraph-text text-sm">Propose and vote on protocol changes.</p>
              </div>
              <div className="flex flex-col items-center text-center gap-2">
                <div className="bg-card-background p-3 rounded-full">
                  <Circle className="w-7 h-7 text-lavender-accent" />
                </div>
                <h3 className="text-xl font-semibold text-white">Staking</h3>
                <p className="text-primary-paragraph-text text-sm">Secure the network and earn rewards.</p>
              </div>
              <div className="flex flex-col items-center text-center gap-2">
                <div className="bg-card-background p-3 rounded-full">
                  <Circle className="w-7 h-7 text-lavender-accent" />
                </div>
                <h3 className="text-xl font-semibold text-white">Incentives</h3>
                <p className="text-primary-paragraph-text text-sm">Receive rewards for valuable contributions.</p>
              </div>
            </div>
            <div className="relative h-[300px]">
                {tokenImage && (
                    <Image
                        src={tokenImage.imageUrl}
                        alt={tokenImage.description}
                        fill
                        className="object-cover rounded-2xl"
                        data-ai-hint={tokenImage.imageHint}
                    />
                )}
            </div>
        </div>
      </div>
    </Section>
  );
}

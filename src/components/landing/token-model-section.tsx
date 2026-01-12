import { Section } from "./section";
import { Circle, Orbit } from "lucide-react";

export function TokenModelSection() {
  return (
    <Section id="token" className="relative overflow-hidden">
       <Orbit className="absolute -top-1/4 -right-1/4 w-3/4 h-3/4 text-primary/5 opacity-50 -z-10" strokeWidth={0.5} />
       <Orbit className="absolute -bottom-1/4 -left-1/4 w-3/4 h-3/4 text-secondary/5 opacity-50 -z-10" strokeWidth={0.5} />
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4 font-headline">The Exnus Token (EXN)</h2>
        <p className="max-w-3xl mx-auto text-lg text-soft-mint">
          EXN is the native utility token that powers the Exnus ecosystem. It is designed to facilitate governance, incentivize contribution, and secure the network.
        </p>
      </div>
      <div className="max-w-4xl mx-auto bg-card/50 p-8 rounded-2xl border border-neon-green/20">
        <div className="grid md:grid-cols-3 gap-8">
          <div className="flex flex-col items-center text-center gap-2">
            <div className="bg-accent/30 p-3 rounded-full">
              <Circle className="w-7 h-7 text-primary" />
            </div>
            <h3 className="text-xl font-semibold text-primary">Governance</h3>
            <p className="text-soft-mint text-sm">Propose and vote on protocol changes.</p>
          </div>
          <div className="flex flex-col items-center text-center gap-2">
            <div className="bg-accent/30 p-3 rounded-full">
              <Circle className="w-7 h-7 text-primary" />
            </div>
            <h3 className="text-xl font-semibold text-primary">Staking</h3>
            <p className="text-soft-mint text-sm">Secure the network and earn rewards.</p>
          </div>
          <div className="flex flex-col items-center text-center gap-2">
            <div className="bg-accent/30 p-3 rounded-full">
              <Circle className="w-7 h-7 text-primary" />
            </div>
            <h3 className="text-xl font-semibold text-primary">Incentives</h3>
            <p className="text-soft-mint text-sm">Receive rewards for valuable contributions.</p>
          </div>
        </div>
      </div>
    </Section>
  );
}

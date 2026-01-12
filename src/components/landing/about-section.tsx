import { Section } from "./section";

export function AboutSection() {
  return (
    <Section id="about" className="text-center">
      <h2 className="text-3xl md:text-4xl font-bold mb-4 font-headline gradient-text bg-gradient-to-r from-secondary to-primary">Overcoming Web3’s Core Challenges</h2>
      <p className="max-w-4xl mx-auto text-lg text-soft-mint mb-12">
        Exnus Protocol addresses the critical challenge of coordinating and rewarding value creation in decentralized networks. Traditional models often fail to recognize diverse contributions, leading to misaligned incentives and unsustainable ecosystems.
      </p>
      <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
        <div className="bg-card/50 backdrop-blur-sm p-8 rounded-2xl border border-neon-green/20 text-left transition-all duration-300 hover:border-neon-green/40 hover:shadow-2xl hover:shadow-primary/10">
          <h3 className="text-2xl font-semibold text-primary mb-3 font-headline">The Problem</h3>
          <p className="text-soft-mint leading-relaxed">Fragmented efforts, unrecognized contributions, and a lack of shared purpose plague many decentralized projects. Value flows out, but is rarely captured and redistributed effectively among active participants.</p>
        </div>
        <div className="bg-card/50 backdrop-blur-sm p-8 rounded-2xl border border-neon-green/20 text-left transition-all duration-300 hover:border-neon-green/40 hover:shadow-2xl hover:shadow-primary/10">
          <h3 className="text-2xl font-semibold text-primary mb-3 font-headline">The Solution</h3>
          <p className="text-soft-mint leading-relaxed">Exnus provides a transparent, on-chain framework to track, measure, and reward contributions. By aligning individual incentives with collective goals, we create a powerful flywheel for sustainable growth and innovation.</p>
        </div>
      </div>
    </Section>
  );
}

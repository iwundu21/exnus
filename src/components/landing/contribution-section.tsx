import { GitFork, PenSquare, Users } from "lucide-react";
import { Section } from "./section";

const contributions = [
  {
    icon: <GitFork className="w-8 h-8 text-white" />,
    title: "Protocol Design",
    description: "Participate in discussions, propose improvements, and help shape the future of the Exnus architecture.",
  },
  {
    icon: <Users className="w-8 h-8 text-white" />,
    title: "Community Growth",
    description: "Grow the Exnus ecosystem by onboarding new users, creating content, and fostering a positive community environment.",
  },
  {
    icon: <PenSquare className="w-8 h-8 text-white" />,
    title: "Content & Docs",
    description: "Create high-quality documentation, tutorials, and articles to make the protocol accessible to everyone.",
  },
];

export function ContributionSection() {
  return (
    <Section id="contribution">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 font-headline">Holistic Reward Framework</h2>
        <p className="max-w-3xl mx-auto text-lg text-primary-paragraph-text">
          Exnus values all forms of contribution. Our protocol is designed to recognize and reward a wide range of activities that create value for the network.
        </p>
      </div>
      <div className="grid md:grid-cols-3 gap-6">
        {contributions.map((item, index) => (
          <div key={index} className="bg-card p-6 rounded-2xl border border-border flex flex-col items-start gap-4 transition-all duration-300 hover:-translate-y-2 hover:border-purple-accent/40">
            <div className="bg-card-background p-3 rounded-full">
              {item.icon}
            </div>
            <h3 className="text-xl font-semibold text-white">{item.title}</h3>
            <p className="text-primary-paragraph-text">{item.description}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}

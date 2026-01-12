import { Code, GitFork, PenSquare, Users } from "lucide-react";
import { Section } from "./section";

const contributions = [
  {
    icon: <Code className="w-8 h-8 text-foreground" />,
    title: "Code Development",
    description: "Contribute to the core protocol, build tools, or develop integrations. All merged code is tracked and rewarded.",
  },
  {
    icon: <GitFork className="w-8 h-8 text-foreground" />,
    title: "Protocol Design",
    description: "Participate in discussions, propose improvements, and help shape the future of the Exnus architecture.",
  },
  {
    icon: <Users className="w-8 h-8 text-foreground" />,
    title: "Community Growth",
    description: "Grow the Exnus ecosystem by onboarding new users, creating content, and fostering a positive community environment.",
  },
  {
    icon: <PenSquare className="w-8 h-8 text-foreground" />,
    title: "Content & Docs",
    description: "Create high-quality documentation, tutorials, and articles to make the protocol accessible to everyone.",
  },
];

export function ContributionSection() {
  return (
    <Section id="contribution">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 font-headline">Holistic Reward Framework</h2>
        <p className="max-w-3xl mx-auto text-lg text-muted-foreground">
          Exnus values all forms of contribution. Our protocol is designed to recognize and reward a wide range of activities that create value for the network.
        </p>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {contributions.map((item, index) => (
          <div key={index} className="bg-card p-6 rounded-2xl border border-border flex flex-col items-start gap-4 transition-all duration-300 hover:-translate-y-2 hover:border-border/60">
            <div className="bg-[#1F2937] p-3 rounded-full">
              {item.icon}
            </div>
            <h3 className="text-xl font-semibold text-white">{item.title}</h3>
            <p className="text-muted-foreground">{item.description}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}

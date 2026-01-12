import { Section } from "./section";
import { Button } from "../ui/button";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function RoadmapSection() {
  return (
    <Section id="roadmap">
      <div className="text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4 font-headline">Roadmap</h2>
        <p className="max-w-3xl mx-auto text-lg text-foreground/80 mb-8">
          Our journey towards a fully decentralized and autonomous collaboration layer.
        </p>
        <Button size="lg" asChild className="rounded-full bg-primary/10 border border-primary text-primary hover:bg-primary hover:text-primary-foreground neon-glow">
          <Link href="/roadmap">
            View Full Roadmap
            <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </Button>
      </div>
    </Section>
  );
}

import { Section } from "./section";
import { Button } from "../ui/button";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function RoadmapSection() {
  return (
    <Section id="roadmap">
      <div className="text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 font-headline">Roadmap</h2>
        <p className="max-w-3xl mx-auto text-lg text-primary-paragraph-text mb-8">
          Our journey towards a fully decentralized and autonomous collaboration layer.
        </p>
        <Button size="lg" asChild className="gradient-border-button text-white hover:bg-background/80 px-0 h-auto">
          <Link href="/roadmap">
            <span className="button-content">
              View Full Roadmap
              <ArrowRight className="ml-2 h-5 w-5" />
            </span>
          </Link>
        </Button>
      </div>
    </Section>
  );
}

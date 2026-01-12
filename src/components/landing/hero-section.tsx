import { Button } from "@/components/ui/button";
import { ArrowRight, BookOpen, Map } from "lucide-react";
import Link from 'next/link';
import { WorldNetworkAnimation } from "./world-network-animation";

export function HeroSection() {
  return (
    <section id="home" className="relative flex items-center justify-center min-h-dvh text-center px-4 overflow-hidden pt-20">
      <WorldNetworkAnimation />
      <div className="z-10 flex flex-col items-center gap-6">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white font-headline">
          The Incentive Layer for a<br/>
          <span className="gradient-text bg-gradient-to-r from-teal-accent to-cyan-accent">Decentralized</span>{' '}
          <span className="gradient-text bg-gradient-to-r from-purple-accent to-lavender-accent">World</span>
        </h1>
        <p className="max-w-3xl text-base md:text-lg text-primary-paragraph-text">
          A new paradigm for decentralized collaboration, rewarding contribution and fostering collective intelligence on-chain.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 mt-4">
          <Button size="lg" asChild className="text-white bg-primary hover:bg-primary/90">
            <Link href="#about">
              Explore the Protocol
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
           <Button size="lg" variant="outline" asChild className="rounded-full border-border text-muted-secondary-text hover:bg-accent hover:text-foreground hover:border-border/60">
            <Link href="/roadmap">
              View Roadmap
              <Map className="ml-2 h-5 w-5" />
            </Link>
          </Button>
          <Button size="lg" variant="outline" asChild className="rounded-full border-border text-muted-secondary-text hover:bg-accent hover:text-foreground hover:border-border/60">
            <Link href="#architecture">
              Protocol Doc
              <BookOpen className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}


'use client';

import { Button } from "@/components/ui/button";
import { ArrowRight, BookOpen, Map, Circle } from "lucide-react";
import Link from 'next/link';
import { WorldNetworkAnimation } from "./world-network-animation";
import { useToast } from "@/hooks/use-toast";

export function HeroSection() {
  const { toast } = useToast();

  return (
    <section id="home" className="relative flex items-center justify-center pt-16 pb-24 text-center px-4 overflow-hidden">
      <WorldNetworkAnimation />
      <div className="z-10 flex flex-col items-center gap-4">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white font-headline">
          The Incentive Layer for a<br/>
          <span className="gradient-text bg-gradient-to-r from-teal-accent to-cyan-accent">Decentralized</span>{' '}
          <span className="gradient-text bg-gradient-to-r from-purple-accent to-lavender-accent">World</span>
        </h1>
        <p className="max-w-2xl text-sm md:text-base text-primary-paragraph-text">
          A new paradigm for decentralized collaboration, rewarding contribution and fostering collective intelligence on-chain.
        </p>
        <div className="flex flex-wrap justify-center gap-4 mt-2">
          <Button 
            size="lg" 
            className="text-white bg-primary hover:bg-primary/90"
            onClick={() => {
              toast({
                title: "Coming Soon!",
                description: "This feature is under development. Stay tuned!",
              })
            }}
          >
            Explore Protocol
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
           <Button size="lg" variant="outline" asChild className="rounded-full border-border text-muted-secondary-text hover:bg-accent hover:text-foreground hover:border-border/60">
            <Link href="/roadmap">
              View Roadmap
              <Map className="ml-2 h-5 w-5" />
            </Link>
          </Button>
          <Button size="lg" variant="outline" asChild className="rounded-full border-border text-muted-secondary-text hover:bg-accent hover:text-foreground hover:border-border/60">
            <Link href="/protocol-doc">
              Protocol Doc
              <BookOpen className="ml-2 h-5 w-5" />
            </Link>
          </Button>
           <Button size="lg" variant="outline" asChild className="rounded-full border-border text-muted-secondary-text hover:bg-accent hover:text-foreground hover:border-border/60">
            <Link href="/tokenomics">
              Tokenomics
              <Circle className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}


'use client';

import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { ArrowRight, BookOpen, Map, Circle, CandlestickChart } from "lucide-react";
import Link from 'next/link';
import { WorldNetworkAnimation } from "./world-network-animation";
import { ComingSoonDialog } from './coming-soon-dialog';

export function HeroSection() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);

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
            asChild
          >
            <a href="https://presale.exnus.xyz/">
              Join Presale
              <ArrowRight className="ml-2 h-5 w-5" />
            </a>
          </Button>
          <div className="flex flex-wrap justify-center gap-2 mt-4 sm:mt-0">
                <Button variant="outline" className="rounded-full border-border/60 bg-card-background/50 hover:bg-accent/50" asChild>
                    <Link href="/protocol-doc">
                        <BookOpen className="mr-2" />
                        Docs
                    </Link>
                </Button>
                <Button variant="outline" className="rounded-full border-border/60 bg-card-background/50 hover:bg-accent/50" asChild>
                    <Link href="/roadmap">
                        <Map className="mr-2" />
                        Roadmap
                    </Link>
                </Button>
                 <Button variant="outline" className="rounded-full border-border/60 bg-card-background/50 hover:bg-accent/50" asChild>
                    <Link href="/tokenomics">
                        <Circle className="mr-2" />
                        Tokenomics
                    </Link>
                </Button>
                 <Button variant="outline" className="rounded-full border-border/60 bg-card-background/50 hover:bg-accent/50" asChild>
                    <Link href="/market">
                        <CandlestickChart className="mr-2" />
                        Market
                    </Link>
                </Button>
            </div>
        </div>
      </div>
      <ComingSoonDialog open={isDialogOpen} onOpenChange={setIsDialogOpen} />
    </section>
  );
}

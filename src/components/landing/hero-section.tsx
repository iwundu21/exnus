
'use client';

import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { ArrowRight, BookOpen, Map, Circle, CandlestickChart } from "lucide-react";
import { ComingSoonDialog } from './coming-soon-dialog';
import Image from 'next/image';

export function HeroSection() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  return (
    <section id="home" className="relative flex items-center justify-center pt-0 text-center overflow-hidden min-h-[30vh] md:min-h-[40vh]">
      
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
        <div className="absolute inset-0 overflow-hidden">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="absolute top-1/2 left-1/2 w-auto min-w-full min-h-full max-w-none -translate-x-1/2 -translate-y-1/2 object-cover"
          >
            <source src="/world-7.mp4" type="video/mp4" />
          </video>
        </div>
      </div>
      
      <div className="z-10 flex flex-col items-center gap-4">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white font-headline" style={{textShadow: '0 2px 10px rgba(0,0,0,0.5)'}}>
          The Incentive Layer for a<br/>
          <span className="gradient-text bg-gradient-to-r from-teal-accent to-cyan-accent">Decentralized</span>{' '}
          <span className="gradient-text bg-gradient-to-r from-purple-accent to-lavender-accent">World</span>
        </h1>
        <p className="max-w-2xl text-sm md:text-base text-primary-paragraph-text" style={{textShadow: '0 1px 5px rgba(0,0,0,0.5)'}}>
          A new paradigm for decentralized collaboration, rewarding contribution and fostering collective intelligence on-chain.
        </p>
        <div className="flex flex-wrap justify-center gap-4 mt-2">
          
          <div className="flex flex-wrap justify-center gap-2 mt-4 sm:mt-0">
                <a href="/protocol-doc">
                    <Button variant="outline" className="rounded-full border-border/60 bg-card-background/50 hover:bg-accent/50">
                        <BookOpen className="mr-2" />
                        Docs
                    </Button>
                </a>
                <a href="/roadmap">
                    <Button variant="outline" className="rounded-full border-border/60 bg-card-background/50 hover:bg-accent/50">
                        <Map className="mr-2" />
                        Roadmap
                    </Button>
                </a>
                 <a href="/tokenomics">
                    <Button variant="outline" className="rounded-full border-border/60 bg-card-background/50 hover:bg-accent/50">
                        <Circle className="mr-2" />
                        Tokenomics
                    </Button>
                </a>
                 <a href="/market">
                    <Button variant="outline" className="rounded-full border-border/60 bg-card-background/50 hover:bg-accent/50">
                        <CandlestickChart className="mr-2" />
                        Market
                    </Button>
                </a>
            </div>
        </div>
      </div>
      <ComingSoonDialog open={isDialogOpen} onOpenChange={setIsDialogOpen} />
    </section>
  );
}

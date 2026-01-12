import { Button } from "@/components/ui/button";
import { ArrowRight, BookOpen } from "lucide-react";
import Link from 'next/link';

export function HeroSection() {
  return (
    <section id="home" className="relative flex items-center justify-center min-h-dvh text-center px-4 overflow-hidden pt-20">
      <div className="z-10 flex flex-col items-center gap-6">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tighter text-primary font-headline">
          Exnus Protocol
        </h1>
        <p className="max-w-3xl text-lg md:text-xl text-foreground/80">
          A new paradigm for decentralized collaboration, rewarding contribution and fostering collective intelligence on-chain.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 mt-4">
          <Button size="lg" asChild className="rounded-full bg-primary text-primary-foreground hover:bg-primary/90 neon-glow">
            <Link href="#about">
              Explore Protocol
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
          <Button size="lg" variant="outline" asChild className="rounded-full border-primary text-primary hover:bg-primary/10">
            <Link href="#architecture">
              Read Docs
              <BookOpen className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

import { RoadmapSection } from "@/components/landing/roadmap-section";
import { Header } from "@/components/landing/header";
import { Footer } from "@/components/landing/footer";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Section } from "@/components/landing/section";

export default function RoadmapPage() {
  return (
    <div className="flex flex-col min-h-dvh">
      <Header />
      <main className="flex-1 pt-20">
          <Section id="roadmap-page">
             <div className="container mx-auto px-4 max-w-7xl">
                <Button asChild variant="outline" className="mb-8 rounded-full border-border text-muted-secondary-text hover:bg-accent hover:text-foreground hover:border-border/60">
                    <Link href="/">
                        <ArrowLeft className="mr-2 h-4 w-4" />
                        Go Back
                    </Link>
                </Button>
                <RoadmapSection />
             </div>
          </Section>
      </main>
      <Footer />
    </div>
  );
}

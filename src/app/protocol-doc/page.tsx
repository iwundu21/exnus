import { Header } from "@/components/landing/header";
import { Footer } from "@/components/landing/footer";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Section } from "@/components/landing/section";

export default function ProtocolDocPage() {
  return (
    <div className="flex flex-col min-h-dvh">
      <Header />
      <main className="flex-1 pt-20">
        <Section id="protocol-doc-page">
          <div className="container mx-auto px-4 max-w-4xl">
            <Button
              asChild
              variant="outline"
              className="mb-8 rounded-full border-border text-muted-secondary-text hover:bg-accent hover:text-foreground hover:border-border/60"
            >
              <Link href="/">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Go Back
              </Link>
            </Button>
            <div className="prose prose-invert max-w-none">
                <h1 className="text-3xl md:text-4xl font-bold text-white mb-8 font-headline">Exnus Protocol Documentation</h1>
                
                <h2 className="text-2xl font-semibold text-white mt-8 mb-4">Introduction</h2>
                <p className="text-base text-primary-paragraph-text leading-relaxed">
                The rapid evolution of decentralized technologies has transformed the way communities and networks operate, placing greater emphasis on user participation and shared governance. Within this landscape, the Exnus protocol introduces an innovative reward system designed to actively incentivize users to contribute meaningfully to the growth and development of the ecosystem. Unlike traditional models that often prioritize passive engagement, Exnus fosters a culture of collaboration and continuous improvement by recognizing and rewarding the diverse efforts of its community members.
                </p>
                <p className="text-base text-primary-paragraph-text leading-relaxed">
                At its core, the Exnus protocol aims to cultivate a vibrant and inclusive environment where users feel a genuine sense of ownership and belonging. By aligning individual incentives with the collective success of the network, Exnus not only encourages sustained participation but also drives innovation that benefits all stakeholders. This white paper delves into the mechanisms, architecture, and strategic vision behind the protocol, outlining how Exnus stands poised to redefine user engagement within the Web3 space, leveraging the power and scalability of the Solana blockchain. Through this comprehensive exploration, presale investors, community members, and ecosystem participants will gain insight into the unique value proposition of Exnus, its technical foundations, and the roadmap that will guide its evolution into a cornerstone of the ecosystem’s future.
                </p>
            </div>
          </div>
        </Section>
      </main>
      <Footer />
    </div>
  );
}
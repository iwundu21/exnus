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

                <h2 className="text-2xl font-semibold text-white mt-8 mb-4">Market Analysis</h2>
                <p className="text-base text-primary-paragraph-text leading-relaxed">
                The blockchain and Web3 sectors are witnessing unprecedented growth, with decentralized applications (dApps) and ecosystems expanding rapidly. However, despite this growth, many projects face significant challenges in cultivating active and engaged user bases. User retention and meaningful participation remain critical hurdles, often limiting the potential for sustained network effects and long-term success.
                </p>

                <h3 className="text-xl font-semibold text-white mt-6 mb-3">Current Landscape</h3>
                <p className="text-base text-primary-paragraph-text leading-relaxed"><strong>User Engagement Deficit:</strong> Many decentralized platforms struggle to maintain high levels of user activity beyond initial onboarding phases. Passive users contribute little to network development, resulting in stagnation.</p>
                <p className="text-base text-primary-paragraph-text leading-relaxed"><strong>Inadequate Incentive Models:</strong> Existing reward systems frequently focus on token distribution without adequately tying incentives to impactful contributions. This can lead to reward dilution and diminished motivation.</p>
                <p className="text-base text-primary-paragraph-text leading-relaxed"><strong>Fragmented Ecosystems:</strong> The lack of integrated reward mechanisms that encompass development, governance, and community engagement leads to fragmented user experiences and limited cross-functional collaboration.</p>

                <h3 className="text-xl font-semibold text-white mt-6 mb-3">Opportunity for Exnus</h3>
                <p className="text-base text-primary-paragraph-text leading-relaxed">
                The Exnus protocol is positioned to address these challenges by introducing a comprehensive reward system that incentivizes active, quality contributions across multiple facets of the ecosystem. By leveraging Solana’s high-performance blockchain, Exnus can deliver fast, cost-effective transactions that support scalable reward distribution.
                </p>

                <h3 className="text-xl font-semibold text-white mt-6 mb-3">Competitive Advantage</h3>
                <p className="text-base text-primary-paragraph-text leading-relaxed"><strong>Holistic Reward Framework:</strong> Unlike many platforms that focus solely on staking or liquidity provision, Exnus rewards a broad spectrum of activities including development, governance, and community building.</p>
                <p className="text-base text-primary-paragraph-text leading-relaxed"><strong>User Ownership and Empowerment:</strong> By aligning incentives with user contributions, Exnus fosters a sense of ownership that encourages ongoing participation and loyalty.</p>
                <p className="text-base text-primary-paragraph-text leading-relaxed"><strong>Scalability and Security:</strong> Integration with Solana ensures that the protocol can support a growing user base without compromising security or transaction efficiency.</p>

                <h3 className="text-xl font-semibold text-white mt-6 mb-3">Market Potential</h3>
                <p className="text-base text-primary-paragraph-text leading-relaxed">
                As decentralized ecosystems continue to mature, protocols that effectively engage and reward their communities will capture significant market share. Exnus’s innovative approach positions it to become a leading model for sustainable network growth, driving value for presale investors and community members.
                </p>
            </div>
          </div>
        </Section>
      </main>
      <Footer />
    </div>
  );
}
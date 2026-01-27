
'use client'

import { Header } from "@/components/landing/header";
import { Footer } from "@/components/landing/footer";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Calendar, BarChart, Users } from "lucide-react";
import { Section } from "@/components/landing/section";
import { cn } from "@/lib/utils";
import { Pie, PieChart, ResponsiveContainer, Cell, Legend } from "recharts";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"

const allocations = [
    { name: 'Staking Rewards', percentage: 58.12, color: 'hsl(var(--primary))' },
    { name: 'Private Investors', percentage: 10, color: 'hsl(var(--cyan-accent))' },
    { name: 'Liquidity Provision', percentage: 10, color: 'hsl(var(--purple-accent))' },
    { name: 'Team', percentage: 6, color: 'hsl(var(--logo-gold))' },
    { name: 'Community Airdrop', percentage: 6, color: 'hsl(var(--teal-accent))' },
    { name: 'DAO Treasury', percentage: 4, color: 'hsl(var(--lavender-accent))' },
    { name: 'Ecosystem Grants', percentage: 3.28, color: 'hsl(var(--muted-foreground))' },
    { name: 'Presale', percentage: 1.8, color: 'hsl(var(--foreground))' },
    { name: 'Advisors', percentage: 0.8, color: 'hsl(var(--primary-paragraph-text))' },
];

const chartConfig = allocations.reduce((acc, item) => {
    acc[item.name] = { label: item.name, color: item.color };
    return acc;
}, {} as any);

export default function TokenomicsPage() {
  return (
    <div className="flex flex-col min-h-dvh">
      <Header />
      <main className="flex-1 pt-8 pb-12">
        <Section id="tokenomics-page">
          <div className="container mx-auto px-4 max-w-4xl">
            <Button
              asChild
              variant="outline"
              className="mb-8 rounded-full border-border text-muted-secondary-text hover:bg-accent hover:text-foreground hover:border-border/60"
            >
              <a href="/">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Go Back
              </a>
            </Button>
            <div className="prose prose-invert max-w-none">
                <h1 className="text-3xl md:text-4xl font-bold text-white mb-8 font-headline">Tokenomics</h1>
                <p className="text-sm text-primary-paragraph-text leading-relaxed">
                    Total Supply: 2,500,000,000 (2.5 Billion) EXNUS tokens.
                </p>
                <p className="text-sm text-primary-paragraph-text leading-relaxed">
                    The total supply of Exnus tokens is strategically allocated to ensure sustainability, community engagement, and rewards for stakeholders. Below is the detailed breakdown of the token allocation:
                </p>

                <h2 className="text-2xl font-semibold text-white mt-12 mb-4">Token Allocation Overview</h2>
                <div className="my-8 p-6 bg-card border border-border rounded-2xl not-prose">
                    <div className="grid md:grid-cols-2 gap-8 items-center">
                        <ChartContainer config={chartConfig} className="mx-auto aspect-square h-[250px]">
                            <ResponsiveContainer>
                                <PieChart>
                                <ChartTooltip content={<ChartTooltipContent nameKey="name" />} />
                                <Pie
                                    data={allocations}
                                    dataKey="percentage"
                                    nameKey="name"
                                    innerRadius={60}
                                    strokeWidth={5}
                                >
                                    {allocations.map((entry, index) => (
                                    <Cell
                                        key={`cell-${index}`}
                                        fill={entry.color}
                                        className="focus:outline-none"
                                    />
                                    ))}
                                </Pie>
                                </PieChart>
                            </ResponsiveContainer>
                        </ChartContainer>
                        <div className="grid grid-cols-1 gap-x-4 gap-y-2 text-xs">
                             {allocations.map((item, index) => (
                                <div key={index} className="flex items-center gap-2">
                                    <div className="w-2 h-2 rounded-full" style={{backgroundColor: item.color}}></div>
                                    <span className="text-white">{item.name}</span>
                                    <span className="text-muted-secondary-text">{item.percentage}%</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <h3 className="text-xl font-semibold text-white mt-10 mb-3">Allocation Breakdown</h3>
                <ul className="list-disc pl-5 space-y-2 text-primary-paragraph-text text-sm">
                    <li><strong>Staking Rewards (58.12%):</strong> 1,453,000,000 Tokens. The largest portion of tokens is set aside for staking rewards, encouraging token holders to participate in network validation and governance while earning additional tokens.</li>
                    <li><strong>Private Investors (10%):</strong> 250,000,000 Tokens. This allocation is for our early strategic partners who have provided foundational support.</li>
                    <li><strong>Liquidity Provision (10%):</strong> 250,000,000 Tokens. A substantial allocation to liquidity provision ensures that there will be sufficient tokens available in the market, enhancing trading efficiency and stability.</li>
                    <li><strong>Team (6%):</strong> 150,000,000 Tokens. A small allocation to the team ensures that the core development group is incentivized and aligned with the long-term success of Exnus Protocol.</li>
                    <li><strong>Community Airdrop (6%):</strong> 150,000,000 Tokens. A significant portion of tokens is reserved for community engagement through airdrops, incentivizing early adopters and community members.</li>
                    <li><strong>DAO Treasury (4%):</strong> 100,000,000 Tokens. The DAO treasury is designed to fund community-driven initiatives and governance proposals, fostering decentralization and community participation.</li>
                    <li><strong>Ecosystem Grants (3.28%):</strong> 82,000,000 Tokens. This allocation is designated for grants to support and expand the broader ecosystem, fostering innovation and growth.</li>
                    <li><strong>Presale (1.8%):</strong> 45,000,000 Tokens. This allocation is for early supporters of the project through a presale event.</li>
                    <li><strong>Advisors (0.8%):</strong> 20,000,000 Tokens. This allocation rewards strategic advisors for their guidance and expertise in the project's development and market strategy.</li>
                </ul>

                <h2 className="text-2xl font-semibold text-white mt-12 mb-4">Vesting Schedules</h2>
                
                <h3 className="text-xl font-semibold text-white mt-8 mb-3">Private Investors Vesting Schedule</h3>
                <p className="text-sm text-primary-paragraph-text leading-relaxed">To ensure alignment with the long-term vision of the protocol, tokens allocated to private investors are subject to a vesting schedule.</p>
                <ul className="list-disc pl-5 space-y-2 text-primary-paragraph-text text-sm mt-4">
                    <li><strong>Initial Unlock at TGE:</strong> 20% of the allocated tokens will be unlocked at the Token Generation Event (TGE).</li>
                    <li><strong>Linear Vesting:</strong> The remaining 80% will be released gradually on a monthly basis over the subsequent 18 months.</li>
                </ul>

                <h3 className="text-xl font-semibold text-white mt-8 mb-3">Team Allocation Vesting Schedule</h3>
                <p className="text-sm text-primary-paragraph-text leading-relaxed">To ensure long-term commitment and alignment with the project's success, the 150 million tokens allocated to the team are subject to a strategic vesting schedule.</p>
                <ul className="list-disc pl-5 space-y-2 text-primary-paragraph-text text-sm mt-4">
                    <li><strong>Initial Lock-up Period:</strong> 100% of the team's tokens will be locked for 12 months from the date of the Token Generation Event (TGE). No tokens can be sold or transferred during this time.</li>
                    <li><strong>Linear Vesting:</strong> Following the lock-up, the entire allocation will vest linearly on a monthly basis over the subsequent 19 months.</li>
                </ul>

                <h3 className="text-xl font-semibold text-white mt-8 mb-3">Community Airdrop Vesting Schedule</h3>
                <p className="text-sm text-primary-paragraph-text leading-relaxed">To ensure a fair and stable market entry, the 150 million tokens allocated for the community airdrop will be distributed with a structured vesting schedule.</p>
                <ul className="list-disc pl-5 space-y-2 text-primary-paragraph-text text-sm mt-4">
                    <li><strong>Initial Unlock at TGE:</strong> 50% of the airdrop allocation will be unlocked and available to claim at the Token Generation Event (TGE).</li>
                    <li><strong>Linear Vesting:</strong> The remaining 50% will vest linearly on a monthly basis over the subsequent 8 months.</li>
                </ul>
                
                <h3 className="text-xl font-semibold text-white mt-8 mb-3">Presale Vesting Schedule</h3>
                <p className="text-sm text-primary-paragraph-text leading-relaxed">Tokens for presale participants are vested to align with the project's initial growth phase.</p>
                <ul className="list-disc pl-5 space-y-2 text-primary-paragraph-text text-sm mt-4">
                    <li><strong>Initial Unlock at TGE:</strong> 50% of the presale tokens will be unlocked at the Token Generation Event (TGE).</li>
                    <li><strong>Linear Vesting:</strong> The remaining 50% will vest linearly on a monthly basis over the subsequent 4 months.</li>
                </ul>

                <h3 className="text-xl font-semibold text-white mt-8 mb-3">Advisors Vesting Schedule</h3>
                <p className="text-sm text-primary-paragraph-text leading-relaxed">To ensure continued strategic alignment, advisors' tokens are subject to a vesting period.</p>
                <ul className="list-disc pl-5 space-y-2 text-primary-paragraph-text text-sm mt-4">
                    <li><strong>Initial Lock-up Period:</strong> 100% of advisors' tokens will be locked for 6 months from the TGE.</li>
                    <li><strong>Linear Vesting:</strong> After the lock-up, the tokens will be released gradually on a monthly basis over the subsequent 18 months.</li>
                </ul>

                <h2 className="text-2xl font-semibold text-white mt-12 mb-4">Staking Reward & Ecosystem Grant Distribution</h2>
                <p className="text-sm text-primary-paragraph-text leading-relaxed">The 1,453,000,000 tokens for Staking Rewards and 82,000,000 tokens for Ecosystem Grants are subject to a long-term, linear release to ensure network health and sustainable growth.</p>
                
                <h4 className="text-lg font-semibold text-center text-white mt-8 mb-4">Staking Rewards Distribution Flow</h4>
                <div className="my-8 p-6 bg-card border border-border rounded-2xl not-prose">
                   <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center text-center">
                        <div className="flex flex-col items-center gap-2">
                           <div className="p-3 bg-card-background rounded-full border border-border"><BarChart className="w-6 h-6 text-purple-accent" /></div>
                           <h5 className="font-semibold text-white">Total Rewards Pool</h5>
                           <p className="text-xs text-muted-secondary-text">1.453 Billion Exnus Tokens allocated for staking.</p>
                        </div>
                        <div className="text-2xl text-muted-secondary-text hidden md:block">→</div>
                        <div className="flex flex-col items-center gap-2">
                           <div className="p-3 bg-card-background rounded-full border border-border"><Calendar className="w-6 h-6 text-purple-accent" /></div>
                           <h5 className="font-semibold text-white">Linear Vesting</h5>
                           <p className="text-xs text-muted-secondary-text">Distributed monthly over 10 years (120 months).</p>
                        </div>
                         <div className="text-2xl text-muted-secondary-text hidden md:block">→</div>
                        <div className="flex flex-col items-center gap-2">
                           <div className="p-3 bg-card-background rounded-full border border-border"><Users className="w-6 h-6 text-purple-accent" /></div>
                           <h5 className="font-semibold text-white">Active Stakers</h5>
                           <p className="text-xs text-muted-secondary-text">Rewards are distributed to users who stake their tokens.</p>
                        </div>
                   </div>
                   <p className="text-xs text-center text-primary-paragraph-text mt-8">This ensures long-term, sustainable rewards for community participation.</p>
                </div>
                <ul className="list-disc pl-5 space-y-2 text-primary-paragraph-text text-sm">
                    <li><strong>Total Vesting Period:</strong> 10 years (120 months) for both Staking Rewards and Ecosystem Grants.</li>
                    <li><strong>Distribution:</strong> Tokens will be released linearly over the vesting period to their respective pools.</li>
                </ul>
                <p className="text-sm text-primary-paragraph-text leading-relaxed mt-4">
                This linear distribution model is designed to create a predictable and sustainable rewards flow, preventing market inflation while consistently incentivizing long-term stakers and ecosystem developers.
                </p>

                 <h2 className="text-2xl font-semibold text-white mt-12 mb-4">Circulating Supply at TGE</h2>
                <p className="text-sm text-primary-paragraph-text leading-relaxed">
                The initial circulating supply at the Token Generation Event (TGE) is expected to be approximately 397.5 million tokens. This figure is composed of tokens unlocked for liquidity provision, private investors, presale participants, and initial airdrop claims, ensuring a healthy market launch while maintaining long-term stability.
                </p>
            </div>
          </div>
        </Section>
      </main>
      <Footer />
    </div>
  );
}

    
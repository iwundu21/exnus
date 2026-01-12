
'use client'

import { Header } from "@/components/landing/header";
import { Footer } from "@/components/landing/footer";
import { Button } from "@/components/ui/button";
import Link from "next/link";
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
    { name: 'Staking Rewards', percentage: 68.12, color: 'hsl(var(--primary))' },
    { name: 'Liquidity Provision', percentage: 10, color: 'hsl(var(--purple-accent))' },
    { name: 'Community Airdrop', percentage: 4, color: 'hsl(var(--teal-accent))' },
    { name: 'Team Allocation', percentage: 4, color: 'hsl(var(--logo-gold))' },
    { name: 'DAO Treasury', percentage: 4, color: 'hsl(var(--lavender-accent))' },
    { name: 'Launchpad Partnership', percentage: 4, color: 'hsl(var(--cyan-accent))' },
    { name: 'Broader Ecosystem Grant', percentage: 3.28, color: 'hsl(var(--muted-foreground))' },
    { name: 'Presale', percentage: 1.8, color: 'hsl(var(--foreground))' },
    { name: 'Advisors Allocation', percentage: 0.8, color: 'hsl(var(--primary-paragraph-text))' },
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
              <Link href="/">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Go Back
              </Link>
            </Button>
            <div className="prose prose-invert max-w-none">
                <h1 className="text-3xl md:text-4xl font-bold text-white mb-8 font-headline">Tokenomics</h1>
                <p className="text-sm text-primary-paragraph-text leading-relaxed">
                    Total Supply: 2.5 Billion Tokens.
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
                    <li><strong>Staking Rewards (68.12%):</strong> 1.703 Billion Tokens. The largest portion of tokens is set aside for staking rewards, encouraging token holders to participate in network validation and governance while earning additional tokens.</li>
                    <li><strong>Liquidity Provision (10%):</strong> 250 Million Tokens. A substantial allocation to liquidity provision ensures that there will be sufficient tokens available in the market, enhancing trading efficiency and stability.</li>
                    <li><strong>Community Airdrop (4%):</strong> 100 Million Tokens. A significant portion of tokens is reserved for community engagement through airdrops, incentivizing early adopters and community members.</li>
                    <li><strong>Team Allocation (4%):</strong> 100 Million Tokens. A small allocation to the team ensures that the core development group is incentivized and aligned with the long-term success of Exnus Protocol.</li>
                    <li><strong>DAO Treasury (4%):</strong> 100 Million Tokens. The DAO treasury is designed to fund community-driven initiatives and governance proposals, fostering decentralization and community participation.</li>
                    <li><strong>Launchpad Partnership (4%):</strong> 100 Million Tokens. This allocation is dedicated to fostering strategic partnerships with launchpads to enhance market reach and project visibility.</li>
                    <li><strong>Broader Ecosystem Grant (3.28%):</strong> 82 Million Tokens. This allocation is designated for grants to support and expand the broader ecosystem, fostering innovation and growth.</li>
                    <li><strong>Presale (1.8%):</strong> 45 Million Tokens. This allocation is for early supporters of the project through a presale event.</li>
                    <li><strong>Advisors Allocation (0.8%):</strong> 20 Million Tokens. This allocation rewards strategic advisors for their guidance and expertise in the project's development and market strategy.</li>
                </ul>

                <h2 className="text-2xl font-semibold text-white mt-12 mb-4">Staking Reward Distribution Schedule</h2>
                <p className="text-sm text-primary-paragraph-text leading-relaxed">The 1.703 billion tokens allocated for staking rewards are subject to a structured vesting schedule to ensure the long-term health and stability of the network. The rewards will be distributed linearly over a period of ten years (120 months) starting from the Token Generation Event (TGE).</p>
                
                <h4 className="text-lg font-semibold text-center text-white mt-8 mb-4">Staking Rewards Distribution Flow</h4>
                <div className="my-8 p-6 bg-card border border-border rounded-2xl not-prose">
                   <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center text-center">
                        <div className="flex flex-col items-center gap-2">
                           <div className="p-3 bg-card-background rounded-full border border-border"><BarChart className="w-6 h-6 text-purple-accent" /></div>
                           <h5 className="font-semibold text-white">Total Rewards Pool</h5>
                           <p className="text-xs text-muted-secondary-text">1.703 Billion Exnus Tokens allocated for staking.</p>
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
                    <li><strong>Total Vesting Period:</strong> 10 years (120 months).</li>
                    <li><strong>Monthly Distribution:</strong> Approximately 14.19 million tokens will be released to the staking rewards pool each month.</li>
                </ul>
                <p className="text-sm text-primary-paragraph-text leading-relaxed mt-4">
                This linear distribution model is designed to create a predictable and sustainable rewards flow, preventing market inflation while consistently incentivizing long-term stakers. By aligning rewards with the protocol's growth over an extended period, we ensure that our most committed community members are continuously recognized and compensated for their role in securing the network and participating in governance.
                </p>

                <h2 className="text-2xl font-semibold text-white mt-12 mb-4">Team Allocation Vesting Schedule</h2>
                <p className="text-sm text-primary-paragraph-text leading-relaxed">
                To ensure long-term commitment and alignment with the project's success, the 100 million tokens allocated to the team are subject to a strategic vesting schedule. This structure is designed to foster confidence among our community and stakeholders.
                </p>
                <ul className="list-disc pl-5 space-y-2 text-primary-paragraph-text text-sm mt-4">
                    <li><strong>Initial Lock-up Period:</strong> 100% of the team's tokens will be locked for 12 months from the date of the Token Generation Event (TGE). No tokens can be sold or transferred during this time.</li>
                    <li><strong>Initial Unlock:</strong> Following the 12-month lock-up, 50% of the team allocation (50 million tokens) will be unlocked immediately.</li>
                    <li><strong>Linear Vesting:</strong> The remaining 50% of the team allocation (50 million tokens) will vest linearly on a monthly basis over the subsequent 16 months.</li>
                </ul>
                 <p className="text-sm text-primary-paragraph-text leading-relaxed mt-4">
                This vesting schedule ensures that the team is incentivized to focus on the long-term growth and stability of the Exnus Protocol, aligning their interests with those of our entire community.
                </p>

                <h2 className="text-2xl font-semibold text-white mt-12 mb-4">Community Airdrop Vesting Schedule</h2>
                <p className="text-sm text-primary-paragraph-text leading-relaxed">
                To ensure a fair and stable market entry, the 100 million tokens allocated for the community airdrop will be distributed with a structured vesting schedule. This approach rewards early participants while promoting long-term ecosystem health.
                </p>
                <ul className="list-disc pl-5 space-y-2 text-primary-paragraph-text text-sm mt-4">
                    <li><strong>Initial Unlock at TGE:</strong> 50% of the airdrop allocation (50 million tokens) will be unlocked and available to claim at the Token Generation Event (TGE).</li>
                    <li><strong>Linear Vesting:</strong> The remaining 50% (50 million tokens) will vest linearly on a monthly basis over the subsequent 8 months. This means an additional 6.25 million tokens will become available to airdrop recipients each month.</li>
                </ul>
                 <p className="text-sm text-primary-paragraph-text leading-relaxed mt-4">
                This vesting schedule is designed to empower our community from day one while encouraging sustained engagement and mitigating initial market volatility.
                </p>

                 <h2 className="text-2xl font-semibold text-white mt-12 mb-4">Circulating Supply at TGE</h2>
                <p className="text-sm text-primary-paragraph-text leading-relaxed">
                The initial circulating supply at the Token Generation Event (TGE) is expected to be approximately 350 million tokens. This figure is composed of tokens unlocked for liquidity provision, presale participants, and initial airdrop claims, ensuring a healthy market launch while maintaining long-term stability.
                </p>
            </div>
          </div>
        </Section>
      </main>
      <Footer />
    </div>
  );
}

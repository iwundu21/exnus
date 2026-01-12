import { Section } from "./section";
import { Award, Coins, GitCommit } from "lucide-react";

export function RewardsSection() {
    return (
        <Section id="rewards" className="text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 font-headline">Rewarding Value Creation</h2>
            <p className="max-w-3xl mx-auto text-lg text-primary-paragraph-text mb-12">
                Our dynamic rewards system ensures that value is distributed fairly and effectively to those who build and maintain the protocol.
            </p>
            <div className="grid md:grid-cols-3 gap-8 text-left">
                <div className="bg-card p-8 rounded-2xl border border-border">
                    <div className="flex items-center gap-4 mb-4">
                        <div className="bg-card-background p-3 rounded-full">
                           <GitCommit className="w-7 h-7 text-lavender-accent" />
                        </div>
                        <h3 className="text-2xl font-semibold text-white">Contribution Mining</h3>
                    </div>
                    <p className="text-primary-paragraph-text">Protocol emissions are distributed algorithmically based on the measured impact of contributions, creating a direct incentive for value creation.</p>
                </div>
                <div className="bg-card p-8 rounded-2xl border border-border">
                     <div className="flex items-center gap-4 mb-4">
                        <div className="bg-card-background p-3 rounded-full">
                           <Award className="w-7 h-7 text-lavender-accent" />
                        </div>
                        <h3 className="text-2xl font-semibold text-white">Reputation Score</h3>
                    </div>
                    <p className="text-primary-paragraph-text">A non-transferable reputation score is awarded alongside tokens, granting increased governance weight and access to special roles within the ecosystem.</p>
                </div>
                <div className="bg-card p-8 rounded-2xl border border-border">
                    <div className="flex items-center gap-4 mb-4">
                        <div className="bg-card-background p-3 rounded-full">
                           <Coins className="w-7 h-7 text-lavender-accent" />
                        </div>
                        <h3 className="text-2xl font-semibold text-white">Treasury Bounties</h3>
                    </div>
                    <p className="text-primary-paragraph-text">The community-governed treasury funds specific initiatives, grants, and bounties for tasks critical to the protocol's growth and security.</p>
                </div>
            </div>
        </Section>
    );
}

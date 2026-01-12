import { Section } from "./section";
import { Award, Coins, GitCommit } from "lucide-react";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export function RewardsSection() {
    const rewardsImage = PlaceHolderImages.find(p => p.id === 'rewards-diagram');
    return (
        <Section id="rewards">
            <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 font-headline">Rewarding Value Creation</h2>
                <p className="max-w-3xl mx-auto text-lg text-primary-paragraph-text">
                    Our dynamic rewards system ensures that value is distributed fairly and effectively to those who build and maintain the protocol.
                </p>
            </div>
            <div className="grid md:grid-cols-2 gap-16 items-center">
                <div className="relative h-[500px]">
                    {rewardsImage && (
                        <Image
                            src={rewardsImage.imageUrl}
                            alt={rewardsImage.description}
                            fill
                            className="object-cover rounded-2xl"
                            data-ai-hint={rewardsImage.imageHint}
                        />
                    )}
                </div>
                <div className="flex flex-col gap-6 text-left">
                    <div className="bg-card p-6 rounded-2xl border border-border">
                        <div className="flex items-center gap-4 mb-3">
                            <div className="bg-card-background p-3 rounded-full">
                               <GitCommit className="w-7 h-7 text-lavender-accent" />
                            </div>
                            <h3 className="text-xl font-semibold text-white">Contribution Mining</h3>
                        </div>
                        <p className="text-primary-paragraph-text">Protocol emissions are distributed algorithmically based on the measured impact of contributions.</p>
                    </div>
                    <div className="bg-card p-6 rounded-2xl border border-border">
                         <div className="flex items-center gap-4 mb-3">
                            <div className="bg-card-background p-3 rounded-full">
                               <Award className="w-7 h-7 text-lavender-accent" />
                            </div>
                            <h3 className="text-xl font-semibold text-white">Reputation Score</h3>
                        </div>
                        <p className="text-primary-paragraph-text">A non-transferable reputation score grants increased governance weight and access to special roles.</p>
                    </div>
                    <div className="bg-card p-6 rounded-2xl border border-border">
                        <div className="flex items-center gap-4 mb-3">
                            <div className="bg-card-background p-3 rounded-full">
                               <Coins className="w-7 h-7 text-lavender-accent" />
                            </div>
                            <h3 className="text-xl font-semibold text-white">Treasury Bounties</h3>
                        </div>
                        <p className="text-primary-paragraph-text">The community-governed treasury funds specific initiatives, grants, and bounties for critical tasks.</p>
                    </div>
                </div>
            </div>
        </Section>
    );
}

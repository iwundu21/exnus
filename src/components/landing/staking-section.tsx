import { Section } from "./section";
import { Clock, Lock, Zap } from "lucide-react";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export function StakingSection() {
    const stakingImage = PlaceHolderImages.find(p => p.id === 'staking-diagram');
    return (
        <Section id="staking">
            <div className="grid md:grid-cols-2 gap-16 items-center">
                 <div className="flex flex-col gap-6 order-2 md:order-1">
                    <div className="flex items-start gap-4">
                        <div className="bg-card-background p-3 rounded-full mt-1">
                           <Lock className="w-7 h-7 text-lavender-accent" />
                        </div>
                        <div>
                            <h3 className="text-xl font-semibold text-white">Secure the Network</h3>
                            <p className="text-primary-paragraph-text">Stake your tokens to participate in validation and secure the Exnus network, earning a share of protocol fees.</p>
                        </div>
                    </div>
                     <div className="flex items-start gap-4">
                        <div className="bg-card-background p-3 rounded-full mt-1">
                           <Clock className="w-7 h-7 text-lavender-accent" />
                        </div>
                        <div>
                            <h3 className="text-xl font-semibold text-white">Time-lock for Multipliers</h3>
                            <p className="text-primary-paragraph-text">Lock your stake for longer periods to receive a multiplier on your rewards and governance power.</p>
                        </div>
                    </div>
                     <div className="flex items-start gap-4">
                        <div className="bg-card-background p-3 rounded-full mt-1">
                           <Zap className="w-7 h-7 text-lavender-accent" />
                        </div>
                        <div>
                            <h3 className="text-xl font-semibold text-white">Liquid Staking</h3>
                            <p className="text-primary-paragraph-text">Receive a liquid staking derivative token, allowing you to participate in DeFi while still securing the network.</p>
                        </div>
                    </div>
                </div>
                <div className="order-1 md:order-2">
                    <div className="flex flex-col gap-4 mb-8">
                        <h2 className="text-3xl md:text-4xl font-bold text-white font-headline">Staking & Yield</h2>
                        <p className="text-lg text-primary-paragraph-text">
                            Align your incentives with the long-term success of the protocol. Staking Exnus tokens not only provides yield but also amplifies your voice in governance.
                        </p>
                    </div>
                     <div className="relative h-[300px]">
                       {stakingImage && (
                         <Image 
                            src={stakingImage.imageUrl}
                            alt={stakingImage.description}
                            fill
                            className="object-cover rounded-2xl"
                            data-ai-hint={stakingImage.imageHint}
                          />
                       )}
                    </div>
                </div>
            </div>
        </Section>
    );
}

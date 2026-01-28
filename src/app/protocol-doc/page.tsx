
import { Header } from "@/components/landing/header";
import { Footer } from "@/components/landing/footer";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Check, Shield, Layers, Database, Network, Vote as VoteIcon, Lock, Award, BookOpen as DocsIcon, BrainCircuit } from "lucide-react";

export default function ProtocolDocPage() {
  return (
    <div className="flex flex-col min-h-dvh">
      <Header />
      <main className="flex-1 pb-12">
        <div id="protocol-doc-page">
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
                <h1 className="text-3xl md:text-4xl font-bold mb-8 font-headline gradient-text bg-gradient-to-r from-teal-accent to-purple-accent">Exnus Protocol Documentation</h1>
                
                <h2 className="text-2xl font-semibold text-white mt-8 mb-4">Introduction</h2>
                <p className="text-sm text-primary-paragraph-text leading-relaxed">
                Exnus Protocol is a Solana-based Web3 protocol focused on building a long-term sustainable reward and governance system designed to align incentives across participants within a decentralized ecosystem.
                </p>
                <p className="text-sm text-primary-paragraph-text leading-relaxed">
                The protocol is built around the idea that staking rewards and governance should function as a single, unified system, rather than as disconnected mechanisms. In many Web3 ecosystems, staking is treated primarily as a yield-generating activity, while governance participation is optional and often weakly incentivized. Exnus Protocol seeks to address this structural misalignment by ensuring that participants who receive rewards are also directly involved in decision-making and long-term protocol stewardship.
                </p>
                <p className="text-sm text-primary-paragraph-text leading-relaxed">
                At its core, Exnus Protocol introduces a framework where staking participation serves both as an economic commitment and a governance signal. Users who stake within the protocol are not only eligible for rewards, but also gain proportional influence over governance decisions, encouraging long-term engagement, accountability, and alignment between economic benefit and responsibility.
                </p>
                <p className="text-sm text-primary-paragraph-text leading-relaxed">
                Exnus Protocol is designed with sustainability as a foundational principle. Rather than relying on aggressive or inflationary token emissions, the protocol aims to implement controlled reward mechanisms that prioritize durability and ecosystem health. Governance decisions play a key role in adjusting parameters over time, allowing the protocol to adapt as usage and participation evolve.
                </p>
                <p className="text-sm text-primary-paragraph-text leading-relaxed">
                Built natively on Solana, Exnus Protocol leverages the network’s high throughput, low transaction costs, and scalability to support frequent on-chain interactions, governance participation, and future integrations. The protocol is designed to be modular and extensible, enabling potential collaboration with other Solana-native applications and infrastructure projects.
                </p>
                <p className="text-sm text-primary-paragraph-text leading-relaxed">
                Exnus Protocol is currently in the development phase, with work focused on protocol architecture, smart contract design, and governance structure. Future phases include smart contract deployment, security audits, and gradual ecosystem expansion. The long-term goal is to establish Exnus Protocol as a reliable incentive and governance layer that supports sustainable growth within the Solana ecosystem.
                </p>

                <h2 className="text-2xl font-semibold text-white mt-8 mb-4">Market Analysis</h2>
                <p className="text-sm text-primary-paragraph-text leading-relaxed">
                The blockchain and Web3 sectors are witnessing unprecedented growth, with decentralized applications (dApps) and ecosystems expanding rapidly. However, despite this growth, many projects face significant challenges in cultivating active and engaged user bases. User retention and meaningful participation remain critical hurdles, often limiting the potential for sustained network effects and long-term success.
                </p>

                <h3 className="text-xl font-semibold text-white mt-6 mb-3">Current Landscape</h3>
                <p className="text-sm text-primary-paragraph-text leading-relaxed"><strong>User Engagement Deficit:</strong> Many decentralized platforms struggle to maintain high levels of user activity beyond initial onboarding phases. Passive users contribute little to network development, resulting in stagnation.</p>
                <p className="text-sm text-primary-paragraph-text leading-relaxed"><strong>Inadequate Incentive Models:</strong> Existing reward systems frequently focus on token distribution without adequately tying incentives to impactful contributions. This can lead to reward dilution and diminished motivation.</p>
                <p className="text-sm text-primary-paragraph-text leading-relaxed"><strong>Fragmented Ecosystems:</strong> The lack of integrated reward mechanisms that encompass development, governance, and community engagement leads to fragmented user experiences and limited cross-functional collaboration.</p>

                <h3 className="text-xl font-semibold text-white mt-6 mb-3">Opportunity for Exnus</h3>
                <p className="text-sm text-primary-paragraph-text leading-relaxed">
                The Exnus protocol is positioned to address these challenges by introducing a comprehensive reward system that incentivizes active, quality contributions across multiple facets of the ecosystem. By leveraging Solana’s high-performance blockchain, Exnus can deliver fast, cost-effective transactions that support scalable reward distribution.
                </p>

                <h3 className="text-xl font-semibold text-white mt-6 mb-3">Competitive Advantage</h3>
                <p className="text-sm text-primary-paragraph-text leading-relaxed"><strong>Holistic Reward Framework:</strong> Unlike many platforms that focus solely on staking or liquidity provision, Exnus rewards a broad spectrum of activities including development, governance, and community building.</p>
                <p className="text-sm text-primary-paragraph-text leading-relaxed"><strong>User Ownership and Empowerment:</strong> By aligning incentives with user contributions, Exnus fosters a sense of ownership that encourages ongoing participation and loyalty.</p>
                <p className="text-sm text-primary-paragraph-text leading-relaxed"><strong>Scalability and Security:</strong> Integration with Solana ensures that the protocol can support a growing user base without compromising security or transaction efficiency.</p>

                <h3 className="text-xl font-semibold text-white mt-6 mb-3">Market Potential</h3>
                <p className="text-sm text-primary-paragraph-text leading-relaxed">
                As decentralized ecosystems continue to mature, protocols that effectively engage and reward their communities will capture significant market share. Exnus’s innovative approach positions it to become a leading model for sustainable network growth, driving value for presale investors and community members.
                </p>

                <h2 className="text-2xl font-semibold text-white mt-8 mb-4">Challenges & Solutions</h2>
                <p className="text-sm text-primary-paragraph-text leading-relaxed">The Web3 space, while brimming with potential, faces several inherent challenges that impede the growth and sustainability of decentralized ecosystems. The Exnus protocol is designed specifically to address these obstacles through innovative solutions that foster engagement, security, and scalability.</p>

                <h3 className="text-xl font-semibold text-white mt-6 mb-3">Challenge 1: Low User Engagement</h3>
                <p className="text-sm text-primary-paragraph-text leading-relaxed"><strong>Problem:</strong> Many decentralized platforms experience low active participation, with users often adopting a passive role. This limits the network’s ability to evolve and adapt dynamically.</p>
                <p className="text-sm text-primary-paragraph-text leading-relaxed"><strong>Exnus Solution:</strong> The Exnus protocol introduces a reward system that incentivizes active contributions such as development, governance participation, and community support. By directly linking rewards to user actions, Exnus motivates continuous involvement and fosters a vibrant ecosystem.</p>
                
                <h3 className="text-xl font-semibold text-white mt-6 mb-3">Challenge 2: Fragmented Incentive Models</h3>
                <p className="text-sm text-primary-paragraph-text leading-relaxed"><strong>Problem:</strong> Current incentive structures are often siloed, rewarding specific actions without integrating the broader spectrum of contributions, leading to user confusion and reduced motivation.</p>
                <p className="text-sm text-primary-paragraph-text leading-relaxed"><strong>Exnus Solution:</strong> Exnus unifies diverse contribution types under a comprehensive reward framework. Whether through code commits, voting, or community engagement, all meaningful efforts are recognized and rewarded, creating a cohesive incentive environment.</p>

                <h3 className="text-xl font-semibold text-white mt-6 mb-3">Challenge 3: Security Vulnerabilities</h3>
                <p className="text-sm text-primary-paragraph-text leading-relaxed"><strong>Problem:</strong> Reward mechanisms can be exploited through malicious activities such as sybil attacks or smart contract vulnerabilities, undermining trust and network integrity.</p>
                <p className="text-sm text-primary-paragraph-text leading-relaxed"><strong>Exnus Solution:</strong> Exnus employs robust smart contract designs with rigorous security audits and leverages Solana’s secure blockchain infrastructure. Permissioned functions, immutable logic, and fail-safe protocols ensure safe and reliable reward distribution.</p>

                <h3 className="text-xl font-semibold text-white mt-6 mb-3">Challenge 4: Scalability Constraints</h3>
                <p className="text-sm text-primary-paragraph-text leading-relaxed"><strong>Problem:</strong> As user bases grow, many protocols face performance bottlenecks, high transaction costs, and latency issues that degrade user experience.</p>
                <p className="text-sm text-primary-paragraph-text leading-relaxed"><strong>Exnus Solution:</strong> By integrating with Solana, known for its high throughput and low fees, Exnus ensures scalable operations that accommodate increasing network activity without compromising speed or cost-efficiency.</p>

                <h3 className="text-xl font-semibold text-white mt-6 mb-3">Challenge 5: Lack of User Ownership</h3>
                <p className="text-sm text-primary-paragraph-text leading-relaxed"><strong>Problem:</strong> Users often feel disconnected from the platforms they participate in, reducing their incentive to contribute meaningfully.</p>
                <p className="text-sm text-primary-paragraph-text leading-relaxed"><strong>Exnus Solution:</strong> Through token rewards and staking mechanisms, Exnus fosters a sense of ownership and alignment between individual contributions and the network’s success, promoting long-term commitment.</p>

                <h2 className="text-2xl font-semibold text-white mt-8 mb-4">Technical Architecture</h2>
                <p className="text-sm text-primary-paragraph-text leading-relaxed">
                The Exnus protocol is engineered with a modular and scalable architecture designed to efficiently manage user contributions, reward calculations, and secure token distribution. Its technical framework ensures high performance, security, and seamless integration with the Solana blockchain.
                </p>
                
                <div className="my-8 p-6 bg-card border border-border rounded-2xl not-prose">
                    <h4 className="font-semibold text-center text-white mb-6">Exnus Protocol Architecture</h4>
                    <div className="flex flex-col items-center gap-4 text-center">
                        <div className="flex items-center gap-2 text-sm">
                            <Layers className="w-5 h-5 text-lavender-accent" />
                            <span className="text-white font-medium">User Interaction Layer (dApps)</span>
                        </div>
                        <div className="text-2xl text-muted-secondary-text">↓</div>
                        <div className="flex items-center gap-2 text-sm">
                            <BrainCircuit className="w-5 h-5 text-lavender-accent" />
                            <span className="text-white font-medium">Contribution & Reward Engine</span>
                        </div>
                         <div className="text-2xl text-muted-secondary-text">↓</div>
                        <div className="w-full bg-card-background/50 border border-dashed border-border p-4 rounded-xl">
                            <div className="grid grid-cols-2 gap-4 text-sm">
                                <div className="flex flex-col items-center gap-2">
                                    <Network className="w-5 h-5 text-purple-accent" />
                                    <span className="text-white font-medium">Smart Contract Layer</span>
                                </div>
                                <div className="flex flex-col items-center gap-2">
                                     <VoteIcon className="w-5 h-5 text-purple-accent" />
                                    <span className="text-white font-medium">Governance (DAO)</span>
                                </div>
                            </div>
                        </div>
                         <div className="text-2xl text-muted-secondary-text">↓</div>
                         <div className="flex items-center gap-2 text-sm">
                            <Database className="w-5 h-5 text-teal-accent" />
                            <span className="text-white font-medium">Solana Blockchain (L1)</span>
                        </div>
                    </div>
                </div>


                <h3 className="text-xl font-semibold text-white mt-6 mb-3">Core Components</h3>
                <ul className="list-disc pl-5 space-y-2 text-primary-paragraph-text text-sm">
                  <li><strong>User Contribution Tracking Module:</strong> This module continuously monitors and validates user activities across multiple domains such as development commits, governance votes, and community engagement. It employs cryptographic verification and on-chain/off-chain data aggregation to ensure authenticity and prevent fraudulent claims.</li>
                  <li><strong>Reward Calculation Engine:</strong> The engine dynamically computes rewards based on predefined metrics that consider the type, frequency, and impact of contributions. It supports configurable parameters allowing the protocol to adapt reward models over time to align with evolving ecosystem goals.</li>
                  <li><strong>Smart Contract Layer:</strong> Deployed on Solana, the smart contracts automate the distribution of rewards, enforce protocol rules, and manage staking functionalities. The contracts are optimized for low latency and cost-efficiency, leveraging Solana’s Proof of History (PoH) and parallel processing capabilities.</li>
                  <li><strong>Governance Interface:</strong> A decentralized governance module enables token holders to propose and vote on protocol upgrades, reward adjustments, and ecosystem initiatives, ensuring community-driven development.</li>
                  <li><strong>Analytics and Reporting Dashboard:</strong> Provides real-time insights into user contributions, reward distributions, staking statistics, and overall network health. Transparency is maintained through accessible on-chain data and user-friendly interfaces.</li>
                </ul>

                <h3 className="text-xl font-semibold text-white mt-6 mb-3">Integration Layers</h3>
                <ul className="list-disc pl-5 space-y-2 text-primary-paragraph-text text-sm">
                    <li><strong>Blockchain Layer:</strong> Utilizes Solana’s high-throughput blockchain to ensure secure, fast, and low-cost transaction processing.</li>
                    <li><strong>Off-Chain Services:</strong> Includes APIs and oracles that facilitate data aggregation, off-chain computations, and integration with external platforms within the ecosystem.</li>
                    <li><strong>User Interface Layer:</strong> Web and mobile applications that allow users to interact with the protocol, track their contributions, claim rewards, and participate in governance.</li>
                </ul>

                <h3 className="text-xl font-semibold text-white mt-6 mb-3">Security Measures</h3>
                <ul className="list-disc pl-5 space-y-2 text-primary-paragraph-text text-sm">
                    <li><strong>Immutable Smart Contract Logic:</strong> Ensures that reward mechanisms cannot be tampered with post-deployment.</li>
                    <li><strong>Permissioned Access Controls:</strong> Restricts critical functions to authorized entities to prevent unauthorized manipulation.</li>
                    <li><strong>Automated Auditing Tools:</strong> Continuously monitor transactions and contract interactions to detect anomalies and potential exploits.</li>
                </ul>

                <h2 className="text-2xl font-semibold text-white mt-8 mb-4">Smart Contracts & Security</h2>
                <p className="text-sm text-primary-paragraph-text leading-relaxed">
                The Exnus protocol’s smart contract framework is central to its ability to securely and transparently manage user rewards, staking, and governance. Designed with a multi-layered security approach, the contracts ensure trustless interactions and immutable enforcement of protocol rules.
                </p>

                <div className="my-8 p-6 bg-card border border-border rounded-2xl not-prose">
                    <h4 className="font-semibold text-center text-white mb-6">Smart Contract Security Approach</h4>
                    <div className="grid grid-cols-2 gap-x-8 gap-y-6 sm:grid-cols-3 text-center text-xs">
                        <div className="sm:col-start-2">
                            <h5 className="font-semibold text-white">Formal Verification</h5>
                            <p className="text-muted-secondary-text">Mathematical proof of contract correctness.</p>
                        </div>
                        <div className="sm:col-start-1 text-center sm:text-right">
                             <h5 className="font-semibold text-white">Fail-Safe Controls</h5>
                            <p className="text-muted-secondary-text">Emergency pauses to mitigate active threats.</p>
                        </div>
                        <div className="row-start-2">
                             <div className="flex items-center justify-center my-4 sm:my-0">
                                <div className="relative z-10 flex flex-col items-center justify-center w-32 h-32 rounded-full bg-card border-2 border-primary shadow-lg shadow-primary/20">
                                    <Shield className="w-8 h-8 text-primary mb-2"/>
                                    <h5 className="font-bold text-white text-center">Secure Core</h5>
                                    <p className="text-xs text-primary-paragraph-text text-center">Exnus Smart Contracts</p>
                                </div>
                            </div>
                        </div>
                        <div className="sm:col-start-3 text-center sm:text-left">
                           <h5 className="font-semibold text-white">Sybil Attack Prevention</h5>
                            <p className="text-muted-secondary-text">Mechanisms to prevent fake identity exploits.</p>
                        </div>
                        <div className="sm:col-start-2">
                             <h5 className="font-semibold text-white">Third-Party Audits</h5>
                            <p className="text-muted-secondary-text">Identifying vulnerabilities before deployment.</p>
                        </div>
                    </div>
                </div>

                <h3 className="text-xl font-semibold text-white mt-6 mb-3">Smart Contract Design Principles</h3>
                <ul className="list-disc pl-5 space-y-2 text-primary-paragraph-text text-sm">
                    <li><strong>Modularity:</strong> The protocol is structured into discrete contract modules, each responsible for specific functions such as reward calculation, token distribution, staking management, and governance. This modularity facilitates easier upgrades, maintenance, and auditing.</li>
                    <li><strong>Transparency:</strong> All contract logic and transactions are publicly verifiable on the Solana blockchain, promoting trust and accountability among users and stakeholders.</li>
                    <li><strong>Efficiency:</strong> Contracts are optimized for Solana’s architecture, leveraging parallel processing and Proof of History (PoH) to minimize gas costs and latency.</li>
                </ul>

                <h3 className="text-xl font-semibold text-white mt-6 mb-3">Key Contract Modules</h3>
                <ul className="list-disc pl-5 space-y-2 text-primary-paragraph-text text-sm">
                    <li><strong>Reward Distribution Contract:</strong> Automates the calculation and transfer of native tokens to users based on validated contributions. It incorporates dynamic reward algorithms to fairly allocate tokens according to contribution type and impact.</li>
                    <li><strong>Staking Contract:</strong> Enables users to lock their tokens to earn additional rewards and governance rights. It manages staking periods, reward accrual, and withdrawal mechanisms with built-in safeguards against premature unlocking.</li>
                    <li><strong>Governance Contract:</strong> Facilitates decentralized decision-making by allowing token holders to submit proposals, vote, and implement changes to protocol parameters or upgrades. Our governance module is built upon the trusted and battle-tested Realms framework, ensuring a secure and feature-rich DAO experience.</li>
                    <li><strong>Access Control Contract:</strong> Implements role-based permissions to restrict administrative functions and protect against unauthorized contract interactions.</li>
                </ul>

                <h3 className="text-xl font-semibold text-white mt-6 mb-3">Security Measures</h3>
                <ul className="list-disc pl-5 space-y-2 text-primary-paragraph-text text-sm">
                    <li><strong>Comprehensive Audits:</strong> All smart contracts undergo multiple rounds of security audits by reputable third-party firms specializing in blockchain vulnerabilities.</li>
                    <li><strong>Formal Verification:</strong> Critical contract logic is subjected to formal verification processes to mathematically prove correctness and absence of common vulnerabilities.</li>
                    <li><strong>Fail-safe Mechanisms:</strong> Contracts include emergency pause functions and rollback capabilities to mitigate the impact of detected anomalies or attacks.</li>
                    <li><strong>Sybil Attack Prevention:</strong> The protocol incorporates identity verification and contribution validation techniques to prevent manipulation through fake accounts.</li>
                    <li><strong>Immutable Logic:</strong> Once deployed, core contract logic is immutable, ensuring consistent and tamper-proof enforcement of reward and governance rules.</li>
                </ul>

                <h2 className="text-2xl font-semibold text-white mt-8 mb-4">Rewarding System</h2>
                <p className="text-sm text-primary-paragraph-text leading-relaxed">
                The Exnus protocol’s rewarding system is a cornerstone of its strategy to drive active participation and sustained growth within the ecosystem. By recognizing and compensating diverse user contributions, Exnus fosters a vibrant, collaborative community where every effort is valued.
                </p>

                <div className="my-8 p-6 bg-card border border-border rounded-2xl not-prose">
                  <h4 className="font-semibold text-center text-white mb-6">Contribution Reward Types</h4>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
                    <div className="flex flex-col items-center gap-2 p-2 bg-card-background/50 rounded-lg border border-border/50">
                      <h5 className="font-semibold text-white text-xs">Development</h5>
                    </div>
                    <div className="flex flex-col items-center gap-2 p-2 bg-card-background/50 rounded-lg border border-border/50">
                      
                      <h5 className="font-semibold text-white text-xs">Community</h5>
                    </div>
                    <div className="flex flex-col items-center gap-2 p-2 bg-card-background/50 rounded-lg border border-border/50">
                      <VoteIcon className="w-5 h-5 text-purple-accent"/>
                      <h5 className="font-semibold text-white text-xs">Governance</h5>
                    </div>
                    <div className="flex flex-col items-center gap-2 p-2 bg-card-background/50 rounded-lg border border-border/50">
                      <DocsIcon className="w-5 h-5 text-purple-accent"/>
                      <h5 className="font-semibold text-white text-xs">Content</h5>
                    </div>
                  </div>
                </div>


                <h3 className="text-xl font-semibold text-white mt-6 mb-3">Core Principles of the Rewarding System</h3>
                <ul className="list-disc pl-5 space-y-2 text-primary-paragraph-text text-sm">
                    <li><strong>Inclusivity:</strong> Rewards are designed to encompass a wide range of contributions, from technical development to community engagement and governance participation.</li>
                    <li><strong>Fairness:</strong> The system employs transparent algorithms that assess the quality, frequency, and impact of user actions to allocate rewards equitably.</li>
                    <li><strong>Transparency:</strong> Users can track their contributions and corresponding rewards in real-time via the protocol’s analytics dashboard, ensuring clarity and trust.</li>
                </ul>

                <h3 className="text-xl font-semibold text-white mt-6 mb-3">Types of Rewarded Contributions</h3>
                <ul className="list-disc pl-5 space-y-2 text-primary-paragraph-text text-sm">
                    <li><strong>Development Contributions:</strong> Users who contribute code commits, bug fixes, feature proposals, and documentation improvements receive tokens proportional to the significance and impact of their work.</li>
                    <li><strong>Community Engagement:</strong> Activities such as moderating forums, creating educational content, organizing events, and supporting new users are rewarded to encourage a supportive ecosystem.</li>
                    <li><strong>Governance Participation:</strong> Voting on proposals, submitting governance initiatives, and active involvement in decision-making processes earn users additional rewards.</li>
                    <li><strong>Staking Participation:</strong> Users who stake their tokens to support network security and stability gain rewards that compound their holdings and enhance governance influence.</li>
                </ul>

                <h3 className="text-xl font-semibold text-white mt-6 mb-3">Reward Distribution Mechanism</h3>
                <ul className="list-disc pl-5 space-y-2 text-primary-paragraph-text text-sm">
                    <li><strong>Dynamic Reward Calculation:</strong> The protocol’s reward engine uses weighted algorithms that factor in contribution type, consistency, and community impact, enabling adaptive incentives aligned with evolving ecosystem priorities.</li>
                    <li><strong>Automated Payouts:</strong> Rewards are distributed automatically through smart contracts on the Solana blockchain, ensuring timely and secure token transfers without manual intervention.</li>
                    <li><strong>Bonus Incentives:</strong> Periodic reward multipliers and special grants are issued to recognize exceptional contributions or to incentivize participation during critical development phases.</li>
                </ul>
                
                <h4 className="text-lg font-semibold text-white mt-6 mb-3">Reward Calculation Formula</h4>
                <div className="my-6 p-6 bg-card border border-border rounded-2xl text-left font-mono text-sm text-primary-paragraph-text not-prose">
                    <p className="text-sm">UserReward = Σ (Contribution_i * Weight_i * ImpactFactor_i) * StakingMultiplier</p>
                    <div className="mt-4 pl-4 border-l-2 border-border space-y-2 text-xs text-muted-secondary-text">
                        <p><strong className="text-white">Contribution_i:</strong> A quantifiable measure of a single contribution (e.g., lines of code, number of posts).</p>
                        <p><strong className="text-white">Weight_i:</strong> A governance-defined weight for each contribution type (e.g., Development=1.5, Community=1.0).</p>
                        <p><strong className="text-white">ImpactFactor_i:</strong> A metric assessing the quality and impact, potentially derived from community reputation.</p>
                        <p><strong className="text-white">StakingMultiplier:</strong> A bonus multiplier based on the amount and duration of a user's staked tokens.</p>
                    </div>
                </div>

                <h3 className="text-xl font-semibold text-white mt-6 mb-3">Creating a Positive Feedback Loop</h3>
                <p className="text-sm text-primary-paragraph-text leading-relaxed">
                By rewarding meaningful participation, Exnus cultivates a self-reinforcing cycle where engaged users are motivated to contribute more, attracting new members and accelerating ecosystem growth. This approach not only benefits individual users through token earnings but also enhances the overall health and innovation capacity of the network.
                </p>

                <h2 className="text-2xl font-semibold text-white mt-8 mb-4">Solana Integration</h2>
                <p className="text-sm text-primary-paragraph-text leading-relaxed">
                The Exnus protocol’s integration with the Solana blockchain is a strategic choice that enhances its performance, a security, and scalability within the ecosystem. Solana’s cutting-edge technology provides the foundational infrastructure that enables Exnus to deliver a seamless and efficient user experience.
                </p>
                <h3 className="text-xl font-semibold text-white mt-6 mb-3">Benefits of Solana Integration</h3>
                <ul className="list-disc pl-5 space-y-2 text-primary-paragraph-text text-sm">
                  <li><strong>High Throughput and Low Latency:</strong> Solana’s architecture supports over 65,000 transactions per second (TPS) with sub-second finality, allowing Exnus to process reward distributions, staking operations, and governance votes rapidly and without bottlenecks.</li>
                  <li><strong>Low Transaction Costs:</strong> Minimal gas fees on Solana make frequent user interactions economically viable, encouraging active participation without prohibitive costs.</li>
                  <li><strong>Robust Security Model:</strong> Solana’s Proof of History (PoH) combined with Proof of Stake (PoS) consensus ensures a secure and decentralized environment that safeguards user assets and protocol integrity.</li>
                  <li><strong>Interoperability and Composability:</strong> By building on Solana, Exnus integrates with leading platforms like Realms for governance. This allows us to leverage Realms' secure, battle-tested, and feature-rich framework for DAO operations, providing our users with a trusted and powerful governance experience from day one.</li>
                </ul>
                <h3 className="text-xl font-semibold text-white mt-6 mb-3">Technical Integration Details</h3>
                <ul className="list-disc pl-5 space-y-2 text-primary-paragraph-text text-sm">
                  <li><strong>Smart Contract Deployment:</strong> Exnus smart contracts are written in Rust and deployed on Solana’s Sealevel runtime, which supports parallel transaction processing for enhanced scalability.</li>
                  <li><strong>Token Standards:</strong> The native Exnus token adheres to Solana’s SPL token standard, ensuring compatibility with wallets, exchanges, and DeFi platforms.</li>
                  <li><strong>Oracles and Off-Chain Data:</strong> Solana-compatible oracles facilitate secure off-chain data feeds, enabling accurate tracking of user contributions and external metrics essential for reward calculations.</li>
                  <li><strong>Cross-Program Invocations (CPI):</strong> Exnus utilizes Solana’s CPI feature to interact with other on-chain programs, such as the Realms governance contracts, enabling modular functionality and extensibility.</li>
                </ul>
                <h3 className="text-xl font-semibold text-white mt-6 mb-3">Impact on User Experience</h3>
                <p className="text-sm text-primary-paragraph-text leading-relaxed">
                By leveraging Solana, Exnus offers users fast, cost-effective, and reliable interactions with the protocol. This integration removes common barriers such as high fees and slow confirmations, making participation in rewarding, staking, and governance processes smooth and accessible.
                </p>

                <h2 className="text-2xl font-semibold text-white mt-8 mb-4">Conclusion</h2>
                <p className="text-sm text-primary-paragraph-text leading-relaxed">
                The Exnus protocol represents a forward-thinking model for decentralized ecosystem growth that prioritizes active user participation and equitable reward distribution. By integrating with Solana’s blockchain and implementing a secure, transparent smart contract infrastructure, Exnus fosters a collaborative community that drives continuous innovation and shared success within the ecosystem. This white paper outlines a comprehensive vision for sustainable network development powered by its users.
                </p>

            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
    

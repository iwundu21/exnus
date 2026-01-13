
'use client';

import { CandlestickChart, Gem, Send, BookOpen, Map, Circle, Mail } from "lucide-react";
import Link from "next/link";
import { Button } from "../ui/button";
import { Input } from "../ui/input";

// X logo SVG component
const XLogo = () => (
  <svg
    className="h-5 w-5"
    viewBox="0 0 24 24"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231L18.244 2.25zM16.91 19.63h1.96L7.034 4.28H4.92l11.99 15.35z" />
  </svg>
);

const DiscordLogo = () => (
    <svg 
        className="h-5 w-5" 
        viewBox="0 0 248 248" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
    >
        <path d="M209.737 38.2627C191.957 29.5847 172.502 23.3631 152.014 19.8291C151.294 21.2827 150.556 22.8099 149.836 24.3219C133.562 21.4119 116.892 21.4119 100.618 24.3219C99.8979 22.7947 99.1603 21.2827 98.4403 19.8291C77.9522 23.3631 58.4975 29.5847 40.7175 38.2779C6.61839 88.0247 -4.13361 135.766 1.40559 182.493C29.0839 203.743 56.2463 215.195 83.4239 222.184C85.4919 218.847 87.4123 215.378 89.1719 211.795C81.0831 209.309 73.3411 206.287 65.9463 202.775C67.6323 201.815 69.2815 200.824 70.8831 199.796C101.431 213.56 138.569 213.56 169.117 199.796C170.719 200.824 172.368 201.815 174.054 202.775C166.659 206.287 158.917 209.309 150.828 211.795C152.588 215.378 154.508 218.847 156.576 222.184C183.754 215.195 210.916 203.743 238.595 182.493C244.516 131.811 232.053 84.1487 209.737 38.2627ZM82.4575 163.64C74.8967 163.64 68.9663 157.252 68.9663 149.208C68.9663 141.148 74.9271 134.775 82.4575 134.775C89.9879 134.775 95.9335 141.163 95.8967 149.208C95.8967 157.252 89.9879 163.64 82.4575 163.64ZM157.542 163.64C149.982 163.64 144.051 157.252 144.051 149.208C144.051 141.148 150.012 134.775 157.542 134.775C165.073 134.775 171.018 141.163 170.982 149.208C170.982 157.252 165.073 163.64 157.542 163.64Z" fill="currentColor"/>
    </svg>
);

const TelegramLogo = () => (
  <svg
    className="h-5 w-5"
    viewBox="0 0 24 24"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M9.78 18.65l.28-4.23 7.68-6.92c.34-.31-.07-.46-.52-.19L7.74 13.3 3.64 12c-.88-.25-.89-1.37.2-1.64l16.4-6.2c.85-.32 1.63.24 1.38 1.43l-2.5 11.92c-.24 1.15-1.02 1.42-2.03.88l-4.96-3.6-2.28 2.2c-.28.27-.5.4-.88.4-.55 0-.73-.24-.83-.75z"/>
  </svg>
);


export function Footer() {

  return (
    <footer id="join" className="border-t border-border py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-12">
            <div className="lg:col-span-2">
                 <Link href="/#home" className="flex items-center gap-2 text-xl font-bold mb-4">
                    <Gem className="h-6 w-6 text-logo-gold" />
                    <span className="text-foreground">Exnus</span>
                </Link>
                <p className="text-muted-secondary-text">Decentralizing collaboration, together.</p>
            </div>
             <div>
                <h3 className="text-lg font-semibold text-white mb-4">Protocol</h3>
                <div className="flex flex-col gap-2 text-sm">
                    <Link href="/protocol-doc" className="text-muted-secondary-text hover:text-white transition-colors">Documentation</Link>
                    <Link href="/roadmap" className="text-muted-secondary-text hover:text-white transition-colors">Roadmap</Link>
                    <Link href="/tokenomics" className="text-muted-secondary-text hover:text-white transition-colors">Tokenomics</Link>
                </div>
            </div>
            <div>
                <h3 className="text-lg font-semibold text-white mb-4">Market</h3>
                <div className="flex flex-col gap-2 text-sm">
                    <Link href="/market" className="text-muted-secondary-text hover:text-white transition-colors flex items-center gap-2">
                        <CandlestickChart className="w-4 h-4" />
                        Live Market
                    </Link>
                </div>
            </div>
             <div>
                <h3 className="text-lg font-semibold text-white mb-4">Exnus (EXN) Price</h3>
                <div className="flex flex-col gap-2 text-sm">
                    <p className="text-muted-secondary-text">Coming Soon</p>
                </div>
            </div>
        </div>
        
        <div className="pt-12 border-t border-border">
             <h3 className="text-lg font-semibold text-white mb-4">Contact Us</h3>
             <p className="text-sm text-muted-secondary-text mb-6 max-w-2xl">For inquiries, please reach out to the appropriate team. We will get back to you as soon as possible.</p>
             <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
                <a href="mailto:contact@exnus.xyz" className="group flex items-center gap-3 p-4 bg-card rounded-xl border border-border hover:border-primary/50 transition-colors">
                    <Mail className="w-5 h-5 text-primary-paragraph-text group-hover:text-white transition-colors" />
                    <div className="flex flex-col">
                        <span className="text-white font-medium">General Queries</span>
                        <span className="text-muted-secondary-text group-hover:text-white transition-colors text-xs">contact@exnus.xyz</span>
                    </div>
                </a>
                 <a href="mailto:partnership@exnus.xyz" className="group flex items-center gap-3 p-4 bg-card rounded-xl border border-border hover:border-primary/50 transition-colors">
                    <Mail className="w-5 h-5 text-primary-paragraph-text group-hover:text-white transition-colors" />
                    <div className="flex flex-col">
                        <span className="text-white font-medium">Partnerships</span>
                        <span className="text-muted-secondary-text group-hover:text-white transition-colors text-xs">partnership@exnus.xyz</span>
                    </div>
                </a>
                 <a href="mailto:airdrop@exnus.xyz" className="group flex items-center gap-3 p-4 bg-card rounded-xl border border-border hover:border-primary/50 transition-colors">
                    <Mail className="w-5 h-5 text-primary-paragraph-text group-hover:text-white transition-colors" />
                    <div className="flex flex-col">
                        <span className="text-white font-medium">Airdrop Support</span>
                        <span className="text-muted-secondary-text group-hover:text-white transition-colors text-xs">airdrop@exnus.xyz</span>
                    </div>
                </a>
             </div>
        </div>

        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-12 mt-12 border-t border-border">
          <p className="text-sm text-muted-secondary-text">
            &copy; {new Date().getFullYear()} Exnus Protocol. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <a href="https://x.com/exnusprotocol" target="_blank" rel="noopener noreferrer" className="text-muted-secondary-text hover:text-white transition-colors">
              <XLogo />
            </a>
            <a href="https://discord.gg/v8MpYYFdP8" target="_blank" rel="noopener noreferrer" className="text-muted-secondary-text hover:text-white transition-colors">
                <DiscordLogo />
            </a>
            <a href="https://t.me/Exnusprotocol" target="_blank" rel="noopener noreferrer" className="text-muted-secondary-text hover:text-white transition-colors">
                <TelegramLogo />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

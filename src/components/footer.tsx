import { CandlestickChart, Gem, Github, Send } from "lucide-react";
import Link from "next/link";
import { Button } from "./ui/button";
import { Input } from "./ui/input";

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

export function Footer() {
  return (
    <footer id="join" className="border-t border-border py-16">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12 mb-12">
            <div>
                 <Link href="#home" className="flex items-center gap-2 text-xl font-bold mb-4">
                    <Gem className="h-6 w-6 text-logo-gold" />
                    <span className="text-foreground">Exnus</span>
                </Link>
                <p className="text-muted-secondary-text">Decentralizing collaboration, together.</p>
            </div>
             <div>
                <h3 className="text-lg font-semibold text-white mb-4">Protocol</h3>
                <div className="flex flex-col gap-2 text-sm">
                    <Link href="/#about" className="text-muted-secondary-text hover:text-white transition-colors">About</Link>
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
            <div>
                <h3 className="text-lg font-semibold text-white mb-4">Join the Protocol</h3>
                <p className="text-muted-secondary-text mb-4">Stay updated on the latest developments.</p>
                <form className="flex w-full max-w-md items-center space-x-2">
                    <Input type="email" placeholder="Email" className="bg-card-background border-border h-11" />
                    <Button type="submit" size="lg" className="rounded-lg bg-primary text-primary-foreground hover:bg-primary/90">
                        <Send className="w-5 h-5"/>
                    </Button>
                </form>
            </div>
        </div>

        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-8 border-t border-border">
          <p className="text-sm text-muted-secondary-text">
            &copy; {new Date().getFullYear()} Exnus Protocol. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <a href="https://x.com/exnusprotocol" target="_blank" rel="noopener noreferrer" className="text-muted-secondary-text hover:text-white transition-colors">
              <XLogo />
            </a>
            <a href="#" target="_blank" rel="noopener noreferrer" className="text-muted-secondary-text hover:text-white transition-colors">
              <Github className="h-5 w-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

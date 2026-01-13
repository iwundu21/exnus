'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Gem, Menu, X, BookOpen, Map, Circle, CandlestickChart } from 'lucide-react';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet"

const navLinks = [
  { href: "/#about", label: "Protocol" },
  { href: "/roadmap", label: "Roadmap" },
  { href: "/protocol-doc", label: "Docs" },
  { href: "/tokenomics", label: "Tokenomics" },
  { href: "/market", label: "Market" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  const toggleMobileMenu = () => setMobileMenuOpen(!mobileMenuOpen);

  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full transition-all duration-300',
        scrolled || mobileMenuOpen ? 'bg-background/80 backdrop-blur-lg border-b border-border' : 'bg-transparent'
      )}
    >
      <div className="container mx-auto flex h-20 items-center justify-between px-4">
        <a href="/#home" className="flex items-center gap-2 text-xl font-bold">
          <Gem className="h-6 w-6 text-logo-gold" />
          <span className='font-headline text-foreground'>Exnus</span>
        </a>

        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm font-medium text-muted-secondary-text hover:text-white transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className='hidden md:flex'>
             <Button asChild>
                <a href="https://presale.exnus.xyz/">
                    Join Presale
                </a>
            </Button>
        </div>


        <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
          <SheetTrigger asChild className="md:hidden">
            <Button variant="ghost" size="icon">
              <Menu className="h-6 w-6" />
              <span className="sr-only">Open menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-full max-w-xs bg-background/95 backdrop-blur-lg border-l-border">
              <div className="flex flex-col h-full p-4">
                 <a href="/#home" className="flex items-center gap-2 text-xl font-bold mb-8">
                    <Gem className="h-6 w-6 text-logo-gold" />
                    <span className='font-headline text-foreground'>Exnus</span>
                </a>
                <nav className="flex flex-col gap-4">
                    {navLinks.map((link) => (
                        <a
                            key={link.label}
                            href={link.href}
                            onClick={() => setMobileMenuOpen(false)}
                            className="text-lg font-medium text-muted-secondary-text hover:text-white transition-colors py-2"
                        >
                            {link.label}
                        </a>
                    ))}
                </nav>
                <div className="mt-auto">
                    <Button className="w-full" asChild>
                         <a href="https://presale.exnus.xyz/">
                            Join Presale
                        </a>
                    </Button>
                </div>
              </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}

'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Gem, Menu, X, BookOpen, Map, Circle } from 'lucide-react';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet"

const navLinks = [
  { href: "/#about", label: "Protocol", icon: <Gem className="w-4 h-4" /> },
  { href: "/roadmap", label: "Roadmap", icon: <Map className="w-4 h-4" /> },
  { href: "/protocol-doc", label: "Docs", icon: <BookOpen className="w-4 h-4" /> },
  { href: "/tokenomics", label: "Tokenomics", icon: <Circle className="w-4 h-4" /> },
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
        <Link href="/#home" className="flex items-center gap-2 text-xl font-bold">
          <Gem className="h-6 w-6 text-logo-gold" />
          <span className='font-headline text-foreground'>Exnus</span>
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="text-sm font-medium text-muted-secondary-text hover:text-white transition-colors">
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="md:hidden">
          <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Open menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[280px] bg-background/95 backdrop-blur-lg">
              <div className="flex flex-col h-full">
                <div className="border-b border-border p-4 -m-6 mb-6">
                   <Link href="/#home" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-2 text-xl font-bold">
                    <Gem className="h-6 w-6 text-logo-gold" />
                    <span className='font-headline text-foreground'>Exnus</span>
                  </Link>
                </div>
                <nav className="flex flex-col gap-4">
                  {navLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center gap-3 rounded-md p-3 text-base font-medium text-foreground hover:bg-accent"
                    >
                      {link.icon}
                      {link.label}
                    </Link>
                  ))}
                </nav>
                 <div className="mt-auto">
                  <Button asChild className="w-full bg-primary text-primary-foreground">
                    <Link href="#join">Join Community</Link>
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>

        <div className="hidden md:block">
           <Button asChild>
            <Link href="#join">Join Community</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}

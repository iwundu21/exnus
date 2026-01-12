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


        <div className="hidden md:block">
           <Button asChild>
            <Link href="#join">Join Community</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}

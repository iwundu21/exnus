'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Gem, Menu, X } from 'lucide-react';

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
        
        <div className='flex items-center gap-2'>
          <Button asChild className="hidden md:flex bg-primary text-white hover:bg-primary/90">
            <a href="/#join">Join</a>
          </Button>
          <Button onClick={toggleMobileMenu} variant="ghost" size="icon" className="md:hidden text-foreground">
            {mobileMenuOpen ? <X /> : <Menu />}
          </Button>
        </div>
      </div>
      {mobileMenuOpen && (
        <div className="md:hidden pb-4">
          <nav className="flex flex-col items-center space-y-2">
            <Button asChild className="bg-primary text-white w-4/5">
                <a href="/#join" onClick={() => setMobileMenuOpen(false)}>Join</a>
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
}

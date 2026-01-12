'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Gem, Menu, X } from 'lucide-react';

const navItems = [
  { name: 'Protocol', href: '/#about' },
  { name: 'Contribute', href: '/#contribution' },
  { name: 'Governance', href: '/#governance' },
  { name: 'Staking', href: '/#staking' },
  { name: 'Roadmap', href: '/roadmap' },
  { name: 'FAQ', href: '/#faq' },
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
        scrolled || mobileMenuOpen ? 'bg-background/80 backdrop-blur-lg border-b border-primary/10' : 'bg-transparent'
      )}
    >
      <div className="container mx-auto flex h-20 items-center justify-between px-4">
        <Link href="/#home" className="flex items-center gap-2 text-xl font-bold text-primary">
          <Gem className="h-6 w-6" />
          <span className='font-headline'>Exnus</span>
        </Link>
        <nav className="hidden md:flex items-center space-x-1">
          {navItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="px-4 py-2 text-sm font-medium text-foreground/80 hover:text-primary transition-colors rounded-full"
            >
              {item.name}
            </Link>
          ))}
        </nav>
        <div className='flex items-center gap-2'>
          <Button asChild className="hidden md:flex rounded-full border border-primary bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground neon-glow h-10 px-6">
            <a href="/#join">Join</a>
          </Button>
          <Button onClick={toggleMobileMenu} variant="ghost" size="icon" className="md:hidden text-primary">
            {mobileMenuOpen ? <X /> : <Menu />}
          </Button>
        </div>
      </div>
      {mobileMenuOpen && (
        <div className="md:hidden pb-4">
          <nav className="flex flex-col items-center space-y-2">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-2 text-md font-medium text-foreground/80 hover:text-primary transition-colors rounded-full"
              >
                {item.name}
              </Link>
            ))}
            <Button asChild className="rounded-full border border-primary bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground neon-glow w-4/5">
                <a href="/#join" onClick={() => setMobileMenuOpen(false)}>Join</a>
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
}

'use client';

import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Gem } from 'lucide-react';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet"

export function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full transition-all duration-300',
        scrolled ? 'bg-background/80 backdrop-blur-lg border-b border-border' : 'bg-transparent'
      )}
    >
      <div className="container mx-auto flex h-20 items-center justify-between px-4">
        <a href="/#home" className="flex items-center gap-2 text-xl font-bold">
          <Gem className="h-6 w-6 text-logo-gold" />
          <span className='font-headline text-foreground'>Exnus</span>
        </a>

        <div>
             <Button asChild>
                <a href="https://presale.exnus.xyz/">
                    Join Presale
                </a>
            </Button>
        </div>
      </div>
    </header>
  );
}


'use client';

import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';
import Image from 'next/image';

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
        'sticky top-0 z-50 w-full transition-all duration-300 px-4',
        scrolled ? 'bg-background/80 backdrop-blur-lg border-b border-border' : 'bg-transparent'
      )}
    >
      <div className="flex h-20 items-center justify-between">
        <a href="/#home" className="flex items-center text-xl font-bold">
          <Image src="/logo.png" alt="Exnus Protocol Logo" width={64} height={64} />
          <span className='font-headline text-foreground -ml-2'>Exnus Protocol</span>
        </a>

        <div>
           
        </div>
      </div>
    </header>
  );
}

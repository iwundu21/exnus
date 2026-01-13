'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { ArrowUp, ArrowDown } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Skeleton } from '@/components/ui/skeleton';

type CryptoData = {
  id: string;
  name: string;
  symbol: string;
  image: string;
  current_price: number;
  price_change_percentage_24h: number;
};

const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: value < 1 ? 6 : 2,
    }).format(value);
};


export function CoinMarquee() {
  const [coins, setCoins] = useState<CryptoData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCoins = async () => {
      try {
        setLoading(true);
        const response = await fetch('/api/coins?limit=50');
        if (!response.ok) {
          throw new Error('Failed to fetch coins');
        }
        const data: CryptoData[] = await response.json();
        // Duplicate the array to create a seamless loop
        setCoins([...data, ...data]); 
      } catch (error) {
        console.error("Failed to fetch coins for marquee:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCoins();
  }, []);

  const MarqueeItem = ({ coin }: { coin: CryptoData }) => (
    <div className="flex items-center gap-4 mx-4 flex-shrink-0">
      <Image src={coin.image} alt={coin.name} width={24} height={24} className="rounded-full" />
      <div className="flex items-baseline gap-2">
        <span className="font-semibold text-white text-sm">{coin.symbol.toUpperCase()}</span>
        <span className="font-mono text-muted-foreground text-sm">{formatCurrency(coin.current_price)}</span>
      </div>
      <div className={cn(
        "flex items-center text-xs",
        coin.price_change_percentage_24h >= 0 ? 'text-teal-accent' : 'text-destructive'
      )}>
        {coin.price_change_percentage_24h >= 0 ? <ArrowUp className="w-3 h-3" /> : <ArrowDown className="w-3 h-3" />}
        {Math.abs(coin.price_change_percentage_24h).toFixed(2)}%
      </div>
    </div>
  );
  
  const SkeletonItem = () => (
      <div className="flex items-center gap-4 mx-4 flex-shrink-0">
          <Skeleton className="w-6 h-6 rounded-full" />
          <div className="flex items-baseline gap-2">
              <Skeleton className="h-4 w-10" />
              <Skeleton className="h-4 w-16" />
          </div>
          <Skeleton className="h-4 w-12" />
      </div>
  )

  return (
    <div className="relative py-4 bg-background border-y border-border overflow-hidden">
        <style>{`
            @keyframes marquee {
                0% { transform: translateX(0%); }
                100% { transform: translateX(-50%); }
            }
        `}</style>
      <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-background to-transparent z-10"></div>
      <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-background to-transparent z-10"></div>
      <div 
        className="flex items-center"
        style={{ animation: `marquee 120s linear infinite`}}
      >
        {loading ? (
            Array.from({ length: 20 }).map((_, i) => <SkeletonItem key={i} />)
        ) : (
            coins.map((coin, index) => <MarqueeItem key={`${coin.id}-${index}`} coin={coin} />)
        )}
      </div>
    </div>
  );
}

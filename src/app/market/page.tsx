'use client';

import { useState, useMemo } from 'react';
import { Header } from "@/components/landing/header";
import { Footer } from "@/components/landing/footer";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowLeft, Search, Star, MoreHorizontal, ArrowUp, ArrowDown } from "lucide-react";
import { Section } from "@/components/landing/section";
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"
import { Area, AreaChart, CartesianGrid, XAxis, YAxis, ResponsiveContainer, Tooltip } from "recharts"
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';


type CryptoData = {
  id: string;
  name: string;
  symbol: string;
  price: number;
  change24h: number;
  volume24h: number;
  marketCap: number;
  chartData: { time: string; value: number }[];
};

const mockCryptoData: CryptoData[] = [
  {
    id: 'bitcoin',
    name: 'Bitcoin',
    symbol: 'BTC',
    price: 67890.12,
    change24h: 2.5,
    volume24h: 35000000000,
    marketCap: 1300000000000,
    chartData: Array.from({ length: 30 }, (_, i) => ({ time: `Day ${i + 1}`, value: 65000 + Math.random() * 5000 * (i/15) + Math.sin(i / 3) * 1000 })),
  },
  {
    id: 'ethereum',
    name: 'Ethereum',
    symbol: 'ETH',
    price: 3540.56,
    change24h: -1.2,
    volume24h: 22000000000,
    marketCap: 425000000000,
    chartData: Array.from({ length: 30 }, (_, i) => ({ time: `Day ${i + 1}`, value: 3400 + Math.random() * 300 * (i/15) + Math.sin(i / 5) * 150 })),
  },
  {
    id: 'solana',
    name: 'Solana',
    symbol: 'SOL',
    price: 150.78,
    change24h: 5.8,
    volume24h: 4500000000,
    marketCap: 69000000000,
    chartData: Array.from({ length: 30 }, (_, i) => ({ time: `Day ${i + 1}`, value: 140 + Math.random() * 20 * (i/15) + Math.sin(i / 2) * 5 })),
  },
    {
    id: 'ripple',
    name: 'XRP',
    symbol: 'XRP',
    price: 0.48,
    change24h: -0.5,
    volume24h: 1200000000,
    marketCap: 26000000000,
    chartData: Array.from({ length: 30 }, (_, i) => ({ time: `Day ${i + 1}`, value: 0.45 + Math.random() * 0.1 * (i/15) + Math.sin(i / 4) * 0.02 })),
  },
  {
    id: 'cardano',
    name: 'Cardano',
    symbol: 'ADA',
    price: 0.42,
    change24h: 1.1,
    volume24h: 800000000,
    marketCap: 15000000000,
    chartData: Array.from({ length: 30 }, (_, i) => ({ time: `Day ${i + 1}`, value: 0.40 + Math.random() * 0.05 * (i/15) + Math.sin(i / 6) * 0.01 })),
  },
  {
    id: 'dogecoin',
    name: 'Dogecoin',
    symbol: 'DOGE',
    price: 0.15,
    change24h: 8.2,
    volume24h: 2100000000,
    marketCap: 21000000000,
    chartData: Array.from({ length: 30 }, (_, i) => ({ time: `Day ${i + 1}`, value: 0.13 + Math.random() * 0.04 * (i/15) + Math.sin(i / 1) * 0.01 })),
  },
];


const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: value < 1 ? 6 : 2,
    }).format(value);
};

const formatLargeNumber = (value: number) => {
    return new Intl.NumberFormat('en-US', {
        notation: 'compact',
        compactDisplay: 'short',
    }).format(value);
}

export default function MarketPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCoin, setSelectedCoin] = useState<CryptoData>(mockCryptoData[0]);

  const filteredData = useMemo(() => {
    return mockCryptoData.filter(coin => 
        coin.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        coin.symbol.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  const chartConfig = {
    price: {
      label: selectedCoin.symbol,
      color: "hsl(var(--primary))",
    },
  }

  return (
    <div className="flex flex-col min-h-dvh">
      <Header />
      <main className="flex-1 py-12">
        <Section id="market-page">
          <div className="container mx-auto px-4 max-w-7xl">
            <Button
              asChild
              variant="outline"
              className="mb-8 rounded-full border-border text-muted-secondary-text hover:bg-accent hover:text-foreground hover:border-border/60"
            >
              <Link href="/">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Go Back
              </Link>
            </Button>
            
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-4 font-headline">Crypto Market</h1>
            <p className="text-primary-paragraph-text mb-8">Live prices and market data for top cryptocurrencies.</p>

            <div className="grid md:grid-cols-3 gap-8 mb-8">
                <div className="md:col-span-2 bg-card p-6 rounded-2xl border border-border h-[400px]">
                    <div className="flex justify-between items-center mb-4">
                        <div className="flex items-center gap-4">
                            <h2 className="text-2xl font-bold text-white">{selectedCoin.name} ({selectedCoin.symbol})</h2>
                            <Badge variant={selectedCoin.change24h >= 0 ? "secondary" : "destructive"}>
                                {selectedCoin.change24h >= 0 ? 'Up' : 'Down'} {Math.abs(selectedCoin.change24h)}%
                            </Badge>
                        </div>
                        <p className="text-2xl font-bold text-white">{formatCurrency(selectedCoin.price)}</p>
                    </div>
                     <ChartContainer config={chartConfig} className="w-full h-[300px]">
                        <ResponsiveContainer>
                            <AreaChart data={selectedCoin.chartData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                                <defs>
                                    <linearGradient id="chart-gradient" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.8}/>
                                    <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                                    </linearGradient>
                                </defs>
                                <CartesianGrid vertical={false} stroke="hsl(var(--border))" strokeDasharray="3 3"/>
                                <XAxis dataKey="time" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                                <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `$${value.toFixed(0)}`} />
                                <Tooltip
                                    content={({ active, payload, label }) =>
                                    active && payload && payload.length ? (
                                        <div className="rounded-lg border bg-card p-2 shadow-sm">
                                        <div className="grid grid-cols-1 gap-2">
                                            <div className="flex flex-col">
                                            <span className="text-[0.70rem] uppercase text-muted-foreground">{label}</span>
                                            <span className="font-bold text-foreground">
                                                {formatCurrency(payload[0].value as number)}
                                            </span>
                                            </div>
                                        </div>
                                        </div>
                                    ) : null
                                    }
                                />
                                <Area type="monotone" dataKey="value" stroke="hsl(var(--primary))" fillOpacity={1} fill="url(#chart-gradient)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </ChartContainer>
                </div>
                <div className="bg-card p-6 rounded-2xl border border-border flex flex-col justify-between">
                    <h3 className="text-xl font-semibold text-white mb-4">Market Stats</h3>
                    <div className="space-y-4 text-sm">
                        <div className="flex justify-between items-center">
                            <span className="text-muted-secondary-text">Market Cap</span>
                            <span className="font-medium text-white">{formatLargeNumber(selectedCoin.marketCap)}</span>
                        </div>
                         <div className="flex justify-between items-center">
                            <span className="text-muted-secondary-text">24h Volume</span>
                            <span className="font-medium text-white">{formatLargeNumber(selectedCoin.volume24h)}</span>
                        </div>
                        <div className="flex justify-between items-center">
                            <span className="text-muted-secondary-text">24h Change</span>
                             <span className={cn("font-medium", selectedCoin.change24h >= 0 ? 'text-teal-accent' : 'text-destructive')}>
                                {selectedCoin.change24h.toFixed(2)}%
                            </span>
                        </div>
                        <div className="flex justify-between items-center">
                            <span className="text-muted-secondary-text">Symbol</span>
                            <span className="font-medium text-white">{selectedCoin.symbol}</span>
                        </div>
                    </div>
                     <Button className="w-full mt-6 bg-primary/90 hover:bg-primary">Trade {selectedCoin.symbol}</Button>
                </div>
            </div>

            <div className="relative mb-4">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input 
                    type="text"
                    placeholder="Search for a coin..."
                    className="pl-10 bg-card border-border"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                />
            </div>

            <div className="bg-card rounded-2xl border border-border overflow-hidden">
                <Table>
                <TableHeader>
                    <TableRow className="border-b-border hover:bg-transparent">
                    <TableHead className="w-[50px]"></TableHead>
                    <TableHead>#</TableHead>
                    <TableHead>Coin</TableHead>
                    <TableHead className="text-right">Price</TableHead>
                    <TableHead className="text-right">24h %</TableHead>
                    <TableHead className="text-right hidden md:table-cell">24h Volume</TableHead>
                    <TableHead className="text-right hidden md:table-cell">Market Cap</TableHead>
                    <TableHead className="text-right w-[50px]"></TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {filteredData.map((coin, index) => (
                    <TableRow 
                        key={coin.id} 
                        className="cursor-pointer border-b-border/50"
                        onClick={() => setSelectedCoin(coin)}
                    >
                        <TableCell>
                            <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full">
                                <Star className="h-4 w-4 text-muted-foreground" />
                            </Button>
                        </TableCell>
                        <TableCell className="font-medium text-muted-secondary-text">{index + 1}</TableCell>
                        <TableCell>
                        <div className="flex items-center gap-3">
                            <div className="font-bold text-white">{coin.name}</div>
                            <div className="text-sm text-muted-secondary-text">{coin.symbol}</div>
                        </div>
                        </TableCell>
                        <TableCell className="text-right font-medium text-white">{formatCurrency(coin.price)}</TableCell>
                        <TableCell className="text-right">
                            <span className={cn(coin.change24h >= 0 ? 'text-teal-accent' : 'text-destructive', 'flex items-center justify-end gap-1')}>
                                {coin.change24h >= 0 ? <ArrowUp className="h-3 w-3" /> : <ArrowDown className="h-3 w-3" />}
                                {Math.abs(coin.change24h).toFixed(2)}%
                            </span>
                        </TableCell>
                        <TableCell className="text-right hidden md:table-cell text-white">{formatLargeNumber(coin.volume24h)}</TableCell>
                        <TableCell className="text-right hidden md:table-cell text-white">{formatLargeNumber(coin.marketCap)}</TableCell>
                         <TableCell>
                            <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full">
                                <MoreHorizontal className="h-4 w-4 text-muted-foreground" />
                            </Button>
                        </TableCell>
                    </TableRow>
                    ))}
                </TableBody>
                </Table>
            </div>

          </div>
        </Section>
      </main>
      <Footer />
    </div>
  );
}

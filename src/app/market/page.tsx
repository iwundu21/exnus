'use client';

import { useState, useEffect, useCallback } from 'react';
import { Header } from "@/components/landing/header";
import { Footer } from "@/components/landing/footer";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowLeft, Search, Star, MoreHorizontal, ArrowUp, ArrowDown, ChevronLeft, ChevronRight, Loader2 } from "lucide-react";
import { Section } from "@/components/landing/section";
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import {
  ChartContainer,
} from "@/components/ui/chart"
import { Area, AreaChart, CartesianGrid, XAxis, YAxis, ResponsiveContainer, Tooltip } from "recharts"
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import Image from 'next/image';


type CryptoData = {
  id: string;
  name: string;
  symbol: string;
  image: string;
  current_price: number;
  price_change_percentage_24h: number;
  total_volume: number;
  market_cap: number;
  market_cap_rank: number;
};

type ChartData = {
    prices: [number, number][];
}

type SearchResult = {
    id: string;
    name: string;
    api_symbol: string;
    symbol: string;
    market_cap_rank: number;
    thumb: string;
    large: string;
}

const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: value < 1 ? 8 : 2,
    }).format(value);
};

const formatLargeNumber = (value: number) => {
    if (!value) return '$0';
    return new Intl.NumberFormat('en-US', {
        notation: 'compact',
        compactDisplay: 'short',
    }).format(value);
}

export default function MarketPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [coins, setCoins] = useState<CryptoData[]>([]);
  const [selectedCoin, setSelectedCoin] = useState<CryptoData | null>(null);
  const [chartData, setChartData] = useState<{time: string, value: number}[]>([]);
  const [loading, setLoading] = useState(true);
  const [chartLoading, setChartLoading] = useState(false);
  const [page, setPage] = useState(1);
  const coinsPerPage = 20;

  useEffect(() => {
    const fetchMarketData = async () => {
        setLoading(true);
        try {
            const url = `https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&sparkline=false&per_page=${coinsPerPage}&page=${page}`;
            const response = await fetch(url);
            if (!response.ok) {
                throw new Error('Failed to fetch coin data');
            }
            const data: CryptoData[] = await response.json();
            setCoins(data);
            if (!selectedCoin && data.length > 0) {
                setSelectedCoin(data[0]);
            }
        } catch (error) {
            console.error(error);
            setCoins([]);
        } finally {
            setLoading(false);
        }
    };

    if (!searchQuery) {
        fetchMarketData();
    }
  }, [page, searchQuery]);

  useEffect(() => {
    const handleSearch = async () => {
        if (!searchQuery.trim()) {
            setPage(1); // Reset to first page when search is cleared
             // Trigger refetch of paginated data
            const event = new Event('searchCleared');
            window.dispatchEvent(event);
            return;
        }

        setLoading(true);
        try {
            const response = await fetch(`https://api.coingecko.com/api/v3/search?query=${searchQuery}`);
            if (!response.ok) {
                throw new Error('Failed to search coins');
            }
            const data: { coins: SearchResult[] } = await response.json();
            const coinIds = data.coins.map(c => c.id);

            if (coinIds.length === 0) {
              setCoins([]);
              setLoading(false);
              return;
            }
            
            const marketUrl = `https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&sparkline=false&ids=${coinIds.join(',')}`;
            const marketResponse = await fetch(marketUrl);
             if (!marketResponse.ok) {
                throw new Error('Failed to fetch market data for search results');
            }
            const marketData: CryptoData[] = await marketResponse.json();
            setCoins(marketData);
            if (marketData.length > 0) {
              if(!selectedCoin || !marketData.find(c => c.id === selectedCoin.id)) {
                setSelectedCoin(marketData[0]);
              }
            } else {
              setSelectedCoin(null);
            }

        } catch (error) {
            console.error(error);
            setCoins([]);
        } finally {
            setLoading(false);
        }
    };
    
    const debounce = setTimeout(() => {
        handleSearch();
    }, 500); // Increased debounce time

    const onSearchCleared = () => {
        if(!searchQuery) {
            setPage(1);
             const fetchMarketData = async () => {
                setLoading(true);
                try {
                    const url = `https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&sparkline=false&per_page=${coinsPerPage}&page=1`;
                    const response = await fetch(url);
                    if (!response.ok) {
                        throw new Error('Failed to fetch coin data');
                    }
                    const data: CryptoData[] = await response.json();
                    setCoins(data);
                    if (data.length > 0) {
                        setSelectedCoin(data[0]);
                    }
                } catch (error) {
                    console.error(error);
                    setCoins([]);
                } finally {
                    setLoading(false);
                }
            };
            fetchMarketData();
        }
    };

    window.addEventListener('searchCleared', onSearchCleared);

    return () => {
        clearTimeout(debounce);
        window.removeEventListener('searchCleared', onSearchCleared);
    };
  }, [searchQuery, selectedCoin]);


  useEffect(() => {
    if (selectedCoin) {
      const fetchChartData = async () => {
        setChartLoading(true);
        try {
          const response = await fetch(`https://api.coingecko.com/api/v3/coins/${selectedCoin.id}/market_chart?vs_currency=usd&days=30&interval=daily`);
           if (!response.ok) {
            throw new Error('Failed to fetch chart data');
          }
          const data: ChartData = await response.json();
          const formattedChartData = data.prices.map(price => ({
            time: new Date(price[0]).toLocaleDateString(),
            value: price[1]
          }));
          setChartData(formattedChartData);
        } catch (error) {
          console.error(error);
          setChartData([]);
        } finally {
          setChartLoading(false);
        }
      };
      fetchChartData();
    } else {
      setChartData([]);
    }
  }, [selectedCoin]);


  const chartConfig = selectedCoin ? {
    price: {
      label: selectedCoin.symbol.toUpperCase(),
      color: "hsl(var(--primary))",
    },
  } : {};
  
  const handleCoinSelect = (coin: CryptoData) => {
    setSelectedCoin(coin);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      setSearchQuery(e.target.value);
  };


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

            {selectedCoin || loading ? (
                <div className="grid md:grid-cols-3 gap-8 mb-8">
                    <div className="md:col-span-2 bg-card p-6 rounded-2xl border border-border min-h-[400px]">
                      {selectedCoin && (
                        <>
                          <div className="flex justify-between items-center mb-4">
                              <div className="flex items-center gap-4">
                                  <Image src={selectedCoin.image} alt={selectedCoin.name} width={32} height={32} />
                                  <h2 className="text-2xl font-bold text-white">{selectedCoin.name} ({selectedCoin.symbol.toUpperCase()})</h2>
                                  <Badge variant={selectedCoin.price_change_percentage_24h >= 0 ? "secondary" : "destructive"}>
                                      {selectedCoin.price_change_percentage_24h >= 0 ? 'Up' : 'Down'} {Math.abs(selectedCoin.price_change_percentage_24h).toFixed(2)}%
                                  </Badge>
                              </div>
                              <p className="text-2xl font-bold text-white">{formatCurrency(selectedCoin.current_price)}</p>
                          </div>
                        </>
                      )}
                        {chartLoading || (loading && !selectedCoin) ? (
                             <div className="w-full h-[300px] flex items-center justify-center">
                                <Loader2 className="h-8 w-8 animate-spin text-primary" />
                             </div>
                        ) : (
                            <ChartContainer config={chartConfig} className="w-full h-[300px]">
                                <ResponsiveContainer>
                                    <AreaChart data={chartData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                                        <defs>
                                            <linearGradient id="chart-gradient" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.8}/>
                                            <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                                            </linearGradient>
                                        </defs>
                                        <CartesianGrid vertical={false} stroke="hsl(var(--border))" strokeDasharray="3 3"/>
                                        <XAxis dataKey="time" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                                        <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `$${Number(value).toFixed(0)}`} domain={['dataMin', 'dataMax']} />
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
                        )}
                    </div>
                    <div className="bg-card p-6 rounded-2xl border border-border flex flex-col justify-between">
                      {selectedCoin ? (
                        <>
                          <h3 className="text-xl font-semibold text-white mb-4">Market Stats</h3>
                          <div className="space-y-4 text-sm">
                              <div className="flex justify-between items-center">
                                  <span className="text-muted-secondary-text">Market Cap</span>
                                  <span className="font-medium text-white">{formatLargeNumber(selectedCoin.market_cap)}</span>
                              </div>
                              <div className="flex justify-between items-center">
                                  <span className="text-muted-secondary-text">24h Volume</span>
                                  <span className="font-medium text-white">{formatLargeNumber(selectedCoin.total_volume)}</span>
                              </div>
                              <div className="flex justify-between items-center">
                                  <span className="text-muted-secondary-text">24h Change</span>
                                  <span className={cn("font-medium", selectedCoin.price_change_percentage_24h >= 0 ? 'text-teal-accent' : 'text-destructive')}>
                                      {selectedCoin.price_change_percentage_24h.toFixed(2)}%
                                  </span>
                              </div>
                              <div className="flex justify-between items-center">
                                  <span className="text-muted-secondary-text">Symbol</span>
                                  <span className="font-medium text-white">{selectedCoin.symbol.toUpperCase()}</span>
                              </div>
                          </div>
                          <Button className="w-full mt-6 bg-primary/90 hover:bg-primary">Trade {selectedCoin.symbol.toUpperCase()}</Button>
                        </>
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                           <Loader2 className="h-8 w-8 animate-spin text-primary" />
                        </div>
                      )}
                    </div>
                </div>
            ) : (
                 <div className="w-full h-[400px] flex items-center justify-center bg-card rounded-2xl border border-border mb-8">
                    <p>No coins found.</p>
                 </div>
            )}


            <div className="relative mb-4">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input 
                    type="text"
                    placeholder="Search for a coin..."
                    className="pl-10 bg-card border-border"
                    value={searchQuery}
                    onChange={handleSearchChange}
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
                    {loading ? (
                        Array.from({ length: 10 }).map((_, index) => (
                            <TableRow key={index} className="border-b-border/50">
                                <TableCell colSpan={8} className="h-16 text-center">
                                    {index === 4 && <Loader2 className="mx-auto h-6 w-6 animate-spin text-primary" />}
                                </TableCell>
                            </TableRow>
                        ))
                    ) : (
                    coins.length > 0 ? coins.map((coin, index) => (
                    <TableRow 
                        key={coin.id} 
                        className="cursor-pointer border-b-border/50"
                        onClick={() => handleCoinSelect(coin)}
                    >
                        <TableCell>
                            <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full">
                                <Star className="h-4 w-4 text-muted-foreground" />
                            </Button>
                        </TableCell>
                        <TableCell className="font-medium text-muted-secondary-text">{searchQuery ? coin.market_cap_rank || '-' : (page - 1) * coinsPerPage + index + 1}</TableCell>
                        <TableCell>
                        <div className="flex items-center gap-3">
                            <Image src={coin.image} alt={coin.name} width={24} height={24} />
                            <div className="font-bold text-white">{coin.name}</div>
                            <div className="text-sm text-muted-secondary-text">{coin.symbol.toUpperCase()}</div>
                        </div>
                        </TableCell>
                        <TableCell className="text-right font-medium text-white">{formatCurrency(coin.current_price)}</TableCell>
                        <TableCell className="text-right">
                            <span className={cn(coin.price_change_percentage_24h >= 0 ? 'text-teal-accent' : 'text-destructive', 'flex items-center justify-end gap-1')}>
                                {coin.price_change_percentage_24h >= 0 ? <ArrowUp className="h-3 w-3" /> : <ArrowDown className="h-3 w-3" />}
                                {Math.abs(coin.price_change_percentage_24h).toFixed(2)}%
                            </span>
                        </TableCell>
                        <TableCell className="text-right hidden md:table-cell text-white">{formatLargeNumber(coin.total_volume)}</TableCell>
                        <TableCell className="text-right hidden md:table-cell text-white">{formatLargeNumber(coin.market_cap)}</TableCell>
                         <TableCell>
                            <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full">
                                <MoreHorizontal className="h-4 w-4 text-muted-foreground" />
                            </Button>
                        </TableCell>
                    </TableRow>
                    )) : (
                        <TableRow>
                            <TableCell colSpan={8} className="text-center h-24 text-muted-foreground">
                                No coins found for your search.
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
                </Table>
            </div>
             <div className="flex justify-center items-center gap-4 mt-8">
                <Button variant="outline" onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1 || !!searchQuery}>
                    <ChevronLeft className="h-4 w-4 mr-2" />
                    Previous
                </Button>
                <span className="text-muted-foreground">Page {page}</span>
                <Button variant="outline" onClick={() => setPage(p => p + 1)} disabled={!!searchQuery}>
                    Next
                    <ChevronRight className="h-4 w-4 ml-2" />
                </Button>
            </div>
          </div>
        </Section>
      </main>
      <Footer />
    </div>
  );
}

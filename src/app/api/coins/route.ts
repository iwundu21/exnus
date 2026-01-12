import { NextResponse } from 'next/server';

type SearchResult = {
    id: string;
    name: string;
    api_symbol: string;
    symbol: string;
    market_cap_rank: number;
    thumb: string;
    large: string;
}

export const revalidate = 60; // Cache for 60 seconds

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const page = searchParams.get('page') || '1';
  const limit = searchParams.get('limit') || '20';
  const query = searchParams.get('query');

  try {
    let coinsData;

    if (query) {
      // --- Search Logic ---
      const searchResponse = await fetch(`https://api.coingecko.com/api/v3/search?query=${query}`);
      if (!searchResponse.ok) {
        const errorData = await searchResponse.json();
        throw new Error(errorData.error || 'Failed to search coins on CoinGecko');
      }
      const searchData: { coins: SearchResult[] } = await searchResponse.json();
      const coinIds = searchData.coins.slice(0, 50).map(c => c.id);

      if (coinIds.length > 0) {
        const marketUrl = `https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&sparkline=false&ids=${coinIds.join(',')}`;
        const marketResponse = await fetch(marketUrl);
        if (!marketResponse.ok) {
             const errorData = await marketResponse.json();
            throw new Error(errorData.error || 'Failed to fetch market data for search results from CoinGecko');
        }
        coinsData = await marketResponse.json();
      } else {
        coinsData = [];
      }
    } else {
      // --- Pagination Logic ---
      const url = `https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&sparkline=false&per_page=${limit}&page=${page}`;
      const response = await fetch(url);
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to fetch coin data from CoinGecko');
      }
      coinsData = await response.json();
    }

    return NextResponse.json(coinsData);
  } catch (error: any) {
    console.error('[COINS_API_ERROR]', error);
    return new NextResponse(JSON.stringify({ error: error.message || 'Internal Server Error' }), { status: 500 });
  }
}

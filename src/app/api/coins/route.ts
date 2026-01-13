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

export const revalidate = 300; // Cache for 5 minutes

const COINGECKO_API_KEY = process.env.COINGECKO_API_KEY; // It's better to use an environment variable for the API key

async function fetchFromCoinGecko(url: string) {
    const headers: HeadersInit = {
        'Accept': 'application/json',
    };
    if (COINGECKO_API_KEY) {
        headers['x-cg-demo-api-key'] = COINGECKO_API_KEY;
    }

    const response = await fetch(url, { headers });

    if (!response.ok) {
        let errorData;
        try {
             errorData = await response.json();
        } catch (e) {
            // If the body is not JSON or is empty
            throw new Error(`CoinGecko API request failed with status ${response.status}`);
        }
        // CoinGecko API errors are often in an 'error' property
        throw new Error(errorData.error || `Failed to fetch from CoinGecko: ${response.statusText}`);
    }
    return response.json();
}


export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const page = searchParams.get('page') || '1';
  const limit = searchParams.get('limit') || '20';
  const query = searchParams.get('query');

  try {
    let coinsData;

    if (query) {
      // --- Search Logic ---
      const searchData: { coins: SearchResult[] } = await fetchFromCoinGecko(`https://api.coingecko.com/api/v3/search?query=${query}`);
      const coinIds = searchData.coins.slice(0, 50).map(c => c.id);

      if (coinIds.length > 0) {
        const marketUrl = `https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&sparkline=false&ids=${coinIds.join(',')}`;
        coinsData = await fetchFromCoinGecko(marketUrl);
      } else {
        coinsData = [];
      }
    } else {
      // --- Pagination Logic ---
      const url = `https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&sparkline=false&per_page=${limit}&page=${page}`;
      coinsData = await fetchFromCoinGecko(url);
    }

    return NextResponse.json(coinsData);
  } catch (error: any) {
    console.error('[COINS_API_ERROR]', error);
    return new NextResponse(JSON.stringify({ error: error.message || 'Internal Server Error' }), { status: 500 });
  }
}

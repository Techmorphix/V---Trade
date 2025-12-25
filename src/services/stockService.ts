import type { StockData, NewsArticle } from '@/types/types';

// Mock stock data for demo purposes
const MOCK_STOCKS: Record<string, StockData> = {
  AAPL: {
    symbol: 'AAPL',
    name: 'Apple Inc.',
    price: 195.89,
    change: 2.45,
    changePercent: 1.27,
    volume: 52000000,
    marketCap: 3050000000000,
    high: 196.50,
    low: 193.20,
    open: 194.10,
    previousClose: 193.44
  },
  GOOGL: {
    symbol: 'GOOGL',
    name: 'Alphabet Inc.',
    price: 141.80,
    change: -0.50,
    changePercent: -0.35,
    volume: 25000000,
    marketCap: 1790000000000,
    high: 143.20,
    low: 140.80,
    open: 142.30,
    previousClose: 142.30
  },
  MSFT: {
    symbol: 'MSFT',
    name: 'Microsoft Corporation',
    price: 420.45,
    change: 5.20,
    changePercent: 1.25,
    volume: 28000000,
    marketCap: 3120000000000,
    high: 422.10,
    low: 417.30,
    open: 418.50,
    previousClose: 415.25
  },
  TSLA: {
    symbol: 'TSLA',
    name: 'Tesla Inc.',
    price: 248.50,
    change: -3.20,
    changePercent: -1.27,
    volume: 95000000,
    marketCap: 789000000000,
    high: 252.80,
    low: 246.10,
    open: 251.70,
    previousClose: 251.70
  },
  AMZN: {
    symbol: 'AMZN',
    name: 'Amazon.com Inc.',
    price: 178.35,
    change: 1.85,
    changePercent: 1.05,
    volume: 42000000,
    marketCap: 1850000000000,
    high: 179.20,
    low: 176.50,
    open: 177.10,
    previousClose: 176.50
  },
  NVDA: {
    symbol: 'NVDA',
    name: 'NVIDIA Corporation',
    price: 495.22,
    change: 8.75,
    changePercent: 1.80,
    volume: 38000000,
    marketCap: 1220000000000,
    high: 498.50,
    low: 490.10,
    open: 492.30,
    previousClose: 486.47
  },
  META: {
    symbol: 'META',
    name: 'Meta Platforms Inc.',
    price: 475.88,
    change: 6.32,
    changePercent: 1.35,
    volume: 18000000,
    marketCap: 1210000000000,
    high: 478.90,
    low: 472.10,
    open: 473.50,
    previousClose: 469.56
  },
  NFLX: {
    symbol: 'NFLX',
    name: 'Netflix Inc.',
    price: 612.50,
    change: -2.15,
    changePercent: -0.35,
    volume: 3200000,
    marketCap: 263000000000,
    high: 618.20,
    low: 610.30,
    open: 615.80,
    previousClose: 614.65
  }
};

// Mock news data
const MOCK_NEWS: NewsArticle[] = [
  {
    id: '1',
    title: 'Tech Stocks Rally as AI Innovation Drives Market Optimism',
    description: 'Major technology companies see significant gains as artificial intelligence developments continue to impress investors and analysts.',
    url: '#',
    source: 'Financial Times',
    publishedAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    category: 'Technology'
  },
  {
    id: '2',
    title: 'Federal Reserve Signals Potential Rate Cuts in 2024',
    description: 'The Federal Reserve hints at possible interest rate reductions next year, boosting market sentiment across sectors.',
    url: '#',
    source: 'Bloomberg',
    publishedAt: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
    category: 'Economy'
  },
  {
    id: '3',
    title: 'Electric Vehicle Sales Surge Despite Economic Headwinds',
    description: 'EV manufacturers report strong quarterly sales, defying broader economic concerns and supply chain challenges.',
    url: '#',
    source: 'Reuters',
    publishedAt: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString(),
    category: 'Automotive'
  },
  {
    id: '4',
    title: 'Semiconductor Shortage Eases as Production Ramps Up',
    description: 'Global chip manufacturers increase output, providing relief to industries affected by the prolonged shortage.',
    url: '#',
    source: 'Wall Street Journal',
    publishedAt: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(),
    category: 'Technology'
  },
  {
    id: '5',
    title: 'Renewable Energy Investments Hit Record High',
    description: 'Clean energy sector attracts unprecedented investment as companies and governments accelerate sustainability initiatives.',
    url: '#',
    source: 'CNBC',
    publishedAt: new Date(Date.now() - 18 * 60 * 60 * 1000).toISOString(),
    category: 'Energy'
  },
  {
    id: '6',
    title: 'Banking Sector Shows Resilience Amid Market Volatility',
    description: 'Major banks report strong earnings, demonstrating stability despite recent market fluctuations and economic uncertainty.',
    url: '#',
    source: 'Financial Times',
    publishedAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
    category: 'Finance'
  }
];

// Simulate API delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const stockService = {
  /**
   * Get stock data by symbol
   */
  async getStockPrice(symbol: string): Promise<StockData | null> {
    await delay(500); // Simulate API call
    const upperSymbol = symbol.toUpperCase();
    return MOCK_STOCKS[upperSymbol] || null;
  },

  /**
   * Get multiple stocks data
   */
  async getMultipleStocks(symbols: string[]): Promise<StockData[]> {
    await delay(700);
    return symbols
      .map(symbol => MOCK_STOCKS[symbol.toUpperCase()])
      .filter(Boolean) as StockData[];
  },

  /**
   * Search stocks by query
   */
  async searchStocks(query: string): Promise<StockData[]> {
    await delay(400);
    const lowerQuery = query.toLowerCase();
    return Object.values(MOCK_STOCKS).filter(
      stock =>
        stock.symbol.toLowerCase().includes(lowerQuery) ||
        stock.name?.toLowerCase().includes(lowerQuery)
    );
  },

  /**
   * Get trending stocks
   */
  async getTrendingStocks(): Promise<StockData[]> {
    await delay(600);
    // Return stocks with highest absolute change percent
    return Object.values(MOCK_STOCKS)
      .sort((a, b) => Math.abs(b.changePercent) - Math.abs(a.changePercent))
      .slice(0, 5);
  },

  /**
   * Get market indices
   */
  async getMarketIndices(): Promise<StockData[]> {
    await delay(500);
    return [
      {
        symbol: 'SPX',
        name: 'S&P 500',
        price: 4783.45,
        change: 28.50,
        changePercent: 0.60,
        volume: 0,
        previousClose: 4754.95
      },
      {
        symbol: 'DJI',
        name: 'Dow Jones',
        price: 37305.16,
        change: 157.06,
        changePercent: 0.42,
        volume: 0,
        previousClose: 37148.10
      },
      {
        symbol: 'IXIC',
        name: 'NASDAQ',
        price: 14813.92,
        change: 123.45,
        changePercent: 0.84,
        volume: 0,
        previousClose: 14690.47
      }
    ];
  },

  /**
   * Get market news
   */
  async getMarketNews(limit: number = 10): Promise<NewsArticle[]> {
    await delay(600);
    return MOCK_NEWS.slice(0, limit);
  },

  /**
   * Get news by category
   */
  async getNewsByCategory(category: string, limit: number = 10): Promise<NewsArticle[]> {
    await delay(500);
    return MOCK_NEWS
      .filter(news => news.category?.toLowerCase() === category.toLowerCase())
      .slice(0, limit);
  }
};

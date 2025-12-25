import { useEffect, useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { TrendingUp, TrendingDown, DollarSign, Activity, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { stockService } from '@/services/stockService';
import { portfolioApi } from '@/db/api';
import type { StockData, Holding, PortfolioSummary } from '@/types/types';

export default function DashboardPage() {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [marketIndices, setMarketIndices] = useState<StockData[]>([]);
  const [trendingStocks, setTrendingStocks] = useState<StockData[]>([]);
  const [holdings, setHoldings] = useState<Holding[]>([]);
  const [portfolioSummary, setPortfolioSummary] = useState<PortfolioSummary | null>(null);

  useEffect(() => {
    loadDashboardData();
  }, [user]);

  const loadDashboardData = async () => {
    setLoading(true);
    try {
      // Load market indices
      const indices = await stockService.getMarketIndices();
      setMarketIndices(indices);

      // Load trending stocks
      const trending = await stockService.getTrendingStocks();
      setTrendingStocks(trending);

      // Load user holdings if logged in
      if (user) {
        const userHoldings = await portfolioApi.getHoldings(user.id);
        setHoldings(userHoldings);

        // Calculate portfolio summary
        if (userHoldings.length > 0) {
          const symbols = userHoldings.map(h => h.symbol);
          const stocksData = await stockService.getMultipleStocks(symbols);
          
          let totalValue = 0;
          let totalCost = 0;

          userHoldings.forEach(holding => {
            const stockData = stocksData.find(s => s.symbol === holding.symbol);
            if (stockData) {
              totalValue += stockData.price * holding.quantity;
              totalCost += holding.average_price * holding.quantity;
            }
          });

          const totalProfitLoss = totalValue - totalCost;
          const totalProfitLossPercent = totalCost > 0 ? (totalProfitLoss / totalCost) * 100 : 0;

          setPortfolioSummary({
            totalValue,
            totalCost,
            totalProfitLoss,
            totalProfitLossPercent,
            todayChange: totalProfitLoss * 0.1, // Mock today's change
            todayChangePercent: totalProfitLossPercent * 0.1
          });
        }
      }
    } catch (error) {
      console.error('Error loading dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(value);
  };

  const formatNumber = (value: number) => {
    if (value >= 1e12) return `$${(value / 1e12).toFixed(2)}T`;
    if (value >= 1e9) return `$${(value / 1e9).toFixed(2)}B`;
    if (value >= 1e6) return `$${(value / 1e6).toFixed(2)}M`;
    return formatCurrency(value);
  };

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Dashboard</h1>
          <p className="text-muted-foreground">Welcome back! Here's your trading overview.</p>
        </div>

        {/* Portfolio Summary */}
        {user && portfolioSummary && (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
            <Card className="glass-card border-border/50">
              <CardHeader className="pb-2">
                <CardDescription>Total Portfolio Value</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-2xl font-bold">{formatCurrency(portfolioSummary.totalValue)}</p>
                    <p className={`text-sm flex items-center gap-1 ${portfolioSummary.totalProfitLoss >= 0 ? 'text-success' : 'text-destructive'}`}>
                      {portfolioSummary.totalProfitLoss >= 0 ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
                      {formatCurrency(Math.abs(portfolioSummary.totalProfitLoss))} ({portfolioSummary.totalProfitLossPercent.toFixed(2)}%)
                    </p>
                  </div>
                  <DollarSign className="w-8 h-8 text-primary" />
                </div>
              </CardContent>
            </Card>

            <Card className="glass-card border-border/50">
              <CardHeader className="pb-2">
                <CardDescription>Today's Change</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <div>
                    <p className={`text-2xl font-bold ${portfolioSummary.todayChange >= 0 ? 'text-success' : 'text-destructive'}`}>
                      {formatCurrency(Math.abs(portfolioSummary.todayChange))}
                    </p>
                    <p className={`text-sm ${portfolioSummary.todayChange >= 0 ? 'text-success' : 'text-destructive'}`}>
                      {portfolioSummary.todayChangePercent >= 0 ? '+' : ''}{portfolioSummary.todayChangePercent.toFixed(2)}%
                    </p>
                  </div>
                  <Activity className={`w-8 h-8 ${portfolioSummary.todayChange >= 0 ? 'text-success' : 'text-destructive'}`} />
                </div>
              </CardContent>
            </Card>

            <Card className="glass-card border-border/50">
              <CardHeader className="pb-2">
                <CardDescription>Total Holdings</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-2xl font-bold">{holdings.length}</p>
                    <p className="text-sm text-muted-foreground">Active positions</p>
                  </div>
                  <TrendingUp className="w-8 h-8 text-primary" />
                </div>
              </CardContent>
            </Card>

            <Card className="glass-card border-border/50">
              <CardHeader className="pb-2">
                <CardDescription>Total Investment</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-2xl font-bold">{formatCurrency(portfolioSummary.totalCost)}</p>
                    <p className="text-sm text-muted-foreground">Cost basis</p>
                  </div>
                  <DollarSign className="w-8 h-8 text-muted-foreground" />
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Market Indices */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-4">Market Overview</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {loading ? (
              <>
                {[1, 2, 3].map(i => (
                  <Card key={i} className="glass-card border-border/50">
                    <CardHeader>
                      <Skeleton className="h-4 w-24 bg-muted" />
                    </CardHeader>
                    <CardContent>
                      <Skeleton className="h-8 w-32 mb-2 bg-muted" />
                      <Skeleton className="h-4 w-20 bg-muted" />
                    </CardContent>
                  </Card>
                ))}
              </>
            ) : (
              marketIndices.map(index => (
                <Card key={index.symbol} className="glass-card border-border/50 transition-smooth hover:scale-105">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg">{index.name}</CardTitle>
                    <CardDescription>{index.symbol}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-2xl font-bold mb-1">{formatCurrency(index.price)}</p>
                    <p className={`text-sm flex items-center gap-1 ${index.change >= 0 ? 'text-success' : 'text-destructive'}`}>
                      {index.change >= 0 ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                      {index.change >= 0 ? '+' : ''}{index.change.toFixed(2)} ({index.changePercent >= 0 ? '+' : ''}{index.changePercent.toFixed(2)}%)
                    </p>
                  </CardContent>
                </Card>
              ))
            )}
          </div>
        </div>

        {/* Trending Stocks */}
        <div>
          <h2 className="text-2xl font-bold mb-4">Trending Stocks</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {loading ? (
              <>
                {[1, 2, 3, 4, 5, 6].map(i => (
                  <Card key={i} className="glass-card border-border/50">
                    <CardHeader>
                      <Skeleton className="h-5 w-32 mb-2 bg-muted" />
                      <Skeleton className="h-4 w-16 bg-muted" />
                    </CardHeader>
                    <CardContent>
                      <Skeleton className="h-8 w-24 mb-2 bg-muted" />
                      <Skeleton className="h-4 w-20 bg-muted" />
                    </CardContent>
                  </Card>
                ))}
              </>
            ) : (
              trendingStocks.map(stock => (
                <Card key={stock.symbol} className="glass-card border-border/50 transition-smooth hover:scale-105 hover:glow-primary cursor-pointer">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg">{stock.name}</CardTitle>
                    <CardDescription>{stock.symbol}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between mb-2">
                      <p className="text-2xl font-bold">{formatCurrency(stock.price)}</p>
                      {stock.change >= 0 ? (
                        <TrendingUp className="w-6 h-6 text-success" />
                      ) : (
                        <TrendingDown className="w-6 h-6 text-destructive" />
                      )}
                    </div>
                    <p className={`text-sm ${stock.change >= 0 ? 'text-success' : 'text-destructive'}`}>
                      {stock.change >= 0 ? '+' : ''}{stock.change.toFixed(2)} ({stock.changePercent >= 0 ? '+' : ''}{stock.changePercent.toFixed(2)}%)
                    </p>
                    {stock.marketCap && (
                      <p className="text-xs text-muted-foreground mt-2">
                        Market Cap: {formatNumber(stock.marketCap)}
                      </p>
                    )}
                  </CardContent>
                </Card>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

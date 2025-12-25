import { useEffect, useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Skeleton } from '@/components/ui/skeleton';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Plus, TrendingUp, TrendingDown, Trash2 } from 'lucide-react';
import { stockService } from '@/services/stockService';
import { portfolioApi } from '@/db/api';
import type { Holding, StockData } from '@/types/types';
import { useToast } from '@/hooks/use-toast';

interface HoldingWithPrice extends Holding {
  currentPrice?: number;
  currentValue?: number;
  profitLoss?: number;
  profitLossPercent?: number;
}

export default function PortfolioPage() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [loading, setLoading] = useState(true);
  const [holdings, setHoldings] = useState<HoldingWithPrice[]>([]);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [formData, setFormData] = useState({
    symbol: '',
    quantity: '',
    averagePrice: ''
  });

  useEffect(() => {
    if (user) {
      loadHoldings();
    }
  }, [user]);

  const loadHoldings = async () => {
    if (!user) return;

    setLoading(true);
    try {
      const userHoldings = await portfolioApi.getHoldings(user.id);
      
      if (userHoldings.length > 0) {
        const symbols = userHoldings.map(h => h.symbol);
        const stocksData = await stockService.getMultipleStocks(symbols);
        
        const holdingsWithPrices: HoldingWithPrice[] = userHoldings.map(holding => {
          const stockData = stocksData.find(s => s.symbol === holding.symbol);
          if (stockData) {
            const currentValue = stockData.price * holding.quantity;
            const costBasis = holding.average_price * holding.quantity;
            const profitLoss = currentValue - costBasis;
            const profitLossPercent = (profitLoss / costBasis) * 100;

            return {
              ...holding,
              currentPrice: stockData.price,
              currentValue,
              profitLoss,
              profitLossPercent
            };
          }
          return holding;
        });

        setHoldings(holdingsWithPrices);
      } else {
        setHoldings([]);
      }
    } catch (error) {
      console.error('Error loading holdings:', error);
      toast({
        title: 'Error',
        description: 'Failed to load portfolio holdings',
        variant: 'destructive'
      });
    } finally {
      setLoading(false);
    }
  };

  const handleAddHolding = async () => {
    if (!user) return;

    const { symbol, quantity, averagePrice } = formData;

    if (!symbol || !quantity || !averagePrice) {
      toast({
        title: 'Validation Error',
        description: 'Please fill in all fields',
        variant: 'destructive'
      });
      return;
    }

    const qty = parseInt(quantity);
    const price = parseFloat(averagePrice);

    if (qty <= 0 || price <= 0) {
      toast({
        title: 'Validation Error',
        description: 'Quantity and price must be positive numbers',
        variant: 'destructive'
      });
      return;
    }

    try {
      await portfolioApi.upsertHolding(user.id, symbol.toUpperCase(), qty, price);
      
      toast({
        title: 'Success',
        description: 'Holding added successfully'
      });

      setDialogOpen(false);
      setFormData({ symbol: '', quantity: '', averagePrice: '' });
      loadHoldings();
    } catch (error) {
      console.error('Error adding holding:', error);
      toast({
        title: 'Error',
        description: 'Failed to add holding',
        variant: 'destructive'
      });
    }
  };

  const handleDeleteHolding = async (holdingId: string) => {
    try {
      await portfolioApi.deleteHolding(holdingId);
      
      toast({
        title: 'Success',
        description: 'Holding removed successfully'
      });

      loadHoldings();
    } catch (error) {
      console.error('Error deleting holding:', error);
      toast({
        title: 'Error',
        description: 'Failed to remove holding',
        variant: 'destructive'
      });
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

  const totalValue = holdings.reduce((sum, h) => sum + (h.currentValue || 0), 0);
  const totalCost = holdings.reduce((sum, h) => sum + (h.average_price * h.quantity), 0);
  const totalProfitLoss = totalValue - totalCost;
  const totalProfitLossPercent = totalCost > 0 ? (totalProfitLoss / totalCost) * 100 : 0;

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">My Portfolio</h1>
            <p className="text-muted-foreground">Track your holdings and performance</p>
          </div>
          <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogTrigger asChild>
              <Button className="glow-primary">
                <Plus className="w-4 h-4 mr-2" />
                Add Holding
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add New Holding</DialogTitle>
                <DialogDescription>
                  Enter the details of your stock holding
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="symbol">Stock Symbol</Label>
                  <Input
                    id="symbol"
                    placeholder="e.g., AAPL"
                    value={formData.symbol}
                    onChange={(e) => setFormData({ ...formData, symbol: e.target.value.toUpperCase() })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="quantity">Quantity</Label>
                  <Input
                    id="quantity"
                    type="number"
                    placeholder="e.g., 10"
                    value={formData.quantity}
                    onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="averagePrice">Average Price ($)</Label>
                  <Input
                    id="averagePrice"
                    type="number"
                    step="0.01"
                    placeholder="e.g., 150.50"
                    value={formData.averagePrice}
                    onChange={(e) => setFormData({ ...formData, averagePrice: e.target.value })}
                  />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setDialogOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={handleAddHolding}>Add Holding</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>

        {/* Portfolio Summary */}
        {holdings.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <Card className="glass-card border-border/50">
              <CardHeader className="pb-2">
                <CardDescription>Total Value</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold">{formatCurrency(totalValue)}</p>
              </CardContent>
            </Card>

            <Card className="glass-card border-border/50">
              <CardHeader className="pb-2">
                <CardDescription>Total Cost</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold">{formatCurrency(totalCost)}</p>
              </CardContent>
            </Card>

            <Card className="glass-card border-border/50">
              <CardHeader className="pb-2">
                <CardDescription>Total P&L</CardDescription>
              </CardHeader>
              <CardContent>
                <p className={`text-2xl font-bold ${totalProfitLoss >= 0 ? 'text-success' : 'text-destructive'}`}>
                  {formatCurrency(Math.abs(totalProfitLoss))}
                </p>
                <p className={`text-sm ${totalProfitLoss >= 0 ? 'text-success' : 'text-destructive'}`}>
                  {totalProfitLoss >= 0 ? '+' : ''}{totalProfitLossPercent.toFixed(2)}%
                </p>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Holdings List */}
        <div>
          <h2 className="text-2xl font-bold mb-4">Holdings</h2>
          {loading ? (
            <div className="space-y-4">
              {[1, 2, 3].map(i => (
                <Card key={i} className="glass-card border-border/50">
                  <CardContent className="p-6">
                    <Skeleton className="h-6 w-32 mb-2 bg-muted" />
                    <Skeleton className="h-4 w-48 bg-muted" />
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : holdings.length === 0 ? (
            <Card className="glass-card border-border/50">
              <CardContent className="p-12 text-center">
                <p className="text-muted-foreground mb-4">No holdings yet</p>
                <Button onClick={() => setDialogOpen(true)} className="glow-primary">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Your First Holding
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-4">
              {holdings.map(holding => (
                <Card key={holding.id} className="glass-card border-border/50 transition-smooth hover:scale-[1.02]">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-xl font-bold">{holding.symbol}</h3>
                          {holding.profitLoss !== undefined && (
                            <div className={`flex items-center gap-1 ${holding.profitLoss >= 0 ? 'text-success' : 'text-destructive'}`}>
                              {holding.profitLoss >= 0 ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                              <span className="text-sm font-semibold">
                                {holding.profitLoss >= 0 ? '+' : ''}{holding.profitLossPercent?.toFixed(2)}%
                              </span>
                            </div>
                          )}
                        </div>
                        
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                          <div>
                            <p className="text-muted-foreground">Quantity</p>
                            <p className="font-semibold">{holding.quantity}</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">Avg Price</p>
                            <p className="font-semibold">{formatCurrency(holding.average_price)}</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">Current Price</p>
                            <p className="font-semibold">{holding.currentPrice ? formatCurrency(holding.currentPrice) : '-'}</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">Current Value</p>
                            <p className="font-semibold">{holding.currentValue ? formatCurrency(holding.currentValue) : '-'}</p>
                          </div>
                        </div>

                        {holding.profitLoss !== undefined && (
                          <div className="mt-4 pt-4 border-t border-border/50">
                            <div className="flex items-center justify-between">
                              <span className="text-sm text-muted-foreground">Profit/Loss</span>
                              <span className={`text-lg font-bold ${holding.profitLoss >= 0 ? 'text-success' : 'text-destructive'}`}>
                                {holding.profitLoss >= 0 ? '+' : ''}{formatCurrency(Math.abs(holding.profitLoss))}
                              </span>
                            </div>
                          </div>
                        )}
                      </div>

                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleDeleteHolding(holding.id)}
                        className="text-destructive hover:text-destructive hover:bg-destructive/10"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

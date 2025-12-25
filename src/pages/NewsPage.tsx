import { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { Newspaper, Clock, ExternalLink } from 'lucide-react';
import { stockService } from '@/services/stockService';
import type { NewsArticle } from '@/types/types';

export default function NewsPage() {
  const [loading, setLoading] = useState(true);
  const [news, setNews] = useState<NewsArticle[]>([]);

  useEffect(() => {
    loadNews();
  }, []);

  const loadNews = async () => {
    setLoading(true);
    try {
      const newsData = await stockService.getMarketNews(20);
      setNews(newsData);
    } catch (error) {
      console.error('Error loading news:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatTimeAgo = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInMs = now.getTime() - date.getTime();
    const diffInHours = Math.floor(diffInMs / (1000 * 60 * 60));
    const diffInDays = Math.floor(diffInHours / 24);

    if (diffInHours < 1) {
      const diffInMinutes = Math.floor(diffInMs / (1000 * 60));
      return `${diffInMinutes} minute${diffInMinutes !== 1 ? 's' : ''} ago`;
    } else if (diffInHours < 24) {
      return `${diffInHours} hour${diffInHours !== 1 ? 's' : ''} ago`;
    } else if (diffInDays < 7) {
      return `${diffInDays} day${diffInDays !== 1 ? 's' : ''} ago`;
    } else {
      return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    }
  };

  const getCategoryColor = (category?: string) => {
    switch (category?.toLowerCase()) {
      case 'technology':
        return 'bg-primary/20 text-primary';
      case 'economy':
        return 'bg-success/20 text-success';
      case 'finance':
        return 'bg-chart-4/20 text-chart-4';
      case 'automotive':
        return 'bg-chart-5/20 text-chart-5';
      case 'energy':
        return 'bg-chart-2/20 text-chart-2';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <Newspaper className="w-8 h-8 text-primary" />
            <h1 className="text-3xl font-bold">Market News</h1>
          </div>
          <p className="text-muted-foreground">Stay updated with the latest financial news and market insights</p>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          {loading ? (
            <>
              {[1, 2, 3, 4, 5, 6].map(i => (
                <Card key={i} className="glass-card border-border/50">
                  <CardHeader>
                    <Skeleton className="h-6 w-3/4 mb-2 bg-muted" />
                    <Skeleton className="h-4 w-1/2 bg-muted" />
                  </CardHeader>
                  <CardContent>
                    <Skeleton className="h-4 w-full mb-2 bg-muted" />
                    <Skeleton className="h-4 w-5/6 bg-muted" />
                  </CardContent>
                </Card>
              ))}
            </>
          ) : news.length === 0 ? (
            <Card className="glass-card border-border/50 col-span-full">
              <CardContent className="p-12 text-center">
                <Newspaper className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">No news available at the moment</p>
              </CardContent>
            </Card>
          ) : (
            news.map(article => (
              <Card 
                key={article.id} 
                className="glass-card border-border/50 transition-smooth hover:scale-[1.02] hover:glow-primary cursor-pointer group"
                onClick={() => article.url !== '#' && window.open(article.url, '_blank')}
              >
                <CardHeader>
                  <div className="flex items-start justify-between gap-4 mb-2">
                    <CardTitle className="text-lg group-hover:text-primary transition-colors">
                      {article.title}
                    </CardTitle>
                    {article.url !== '#' && (
                      <ExternalLink className="w-4 h-4 text-muted-foreground flex-shrink-0 mt-1" />
                    )}
                  </div>
                  <div className="flex items-center gap-2 flex-wrap">
                    {article.category && (
                      <Badge variant="secondary" className={getCategoryColor(article.category)}>
                        {article.category}
                      </Badge>
                    )}
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Clock className="w-3 h-3" />
                      {formatTimeAgo(article.publishedAt)}
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base mb-3">
                    {article.description}
                  </CardDescription>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground font-medium">{article.source}</span>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Mic, TrendingUp, Zap, Shield, BarChart3, Newspaper } from 'lucide-react';

export default function LandingPage() {
  const features = [
    {
      icon: Mic,
      title: 'Voice Control',
      description: 'Navigate and trade using natural voice commands. Hands-free trading made simple.'
    },
    {
      icon: TrendingUp,
      title: 'Real-Time Data',
      description: 'Access live stock prices and market data with instant updates.'
    },
    {
      icon: BarChart3,
      title: 'Portfolio Management',
      description: 'Track your holdings with detailed profit/loss analysis and performance metrics.'
    },
    {
      icon: Newspaper,
      title: 'Market Intelligence',
      description: 'Stay informed with curated market news and financial insights.'
    },
    {
      icon: Zap,
      title: 'Lightning Fast',
      description: 'Execute commands and get responses in milliseconds with optimized performance.'
    },
    {
      icon: Shield,
      title: 'Secure & Private',
      description: 'Your data is protected with enterprise-grade security and encryption.'
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-success/5" />
        <div className="container mx-auto px-4 py-20 relative">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex items-center justify-center gap-3 mb-6">
              <div className="p-4 rounded-2xl bg-primary/10 glow-primary animate-fade-in">
                <Mic className="w-12 h-12 text-primary" />
              </div>
              <TrendingUp className="w-12 h-12 text-success animate-fade-in" />
            </div>
            
            <h1 className="text-5xl xl:text-6xl font-bold mb-6 animate-fade-in">
              <span className="gradient-text">Voice Enabled</span>
              <br />
              Smart Trading Platform
            </h1>
            
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto animate-fade-in">
              Experience the future of trading with V-Trade. Control your portfolio, 
              access market data, and execute trades using simple voice commands.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in">
              <Button asChild size="lg" className="glow-primary text-lg px-8">
                <Link to="/signup">
                  Start Trading with Voice
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="text-lg px-8">
                <Link to="/login">
                  Sign In
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-card/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl xl:text-4xl font-bold mb-4">
              Powerful Features for Modern Traders
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Everything you need to trade smarter, faster, and more efficiently
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {features.map((feature, index) => (
              <Card 
                key={index} 
                className="glass-card border-border/50 transition-smooth hover:scale-105 hover:glow-primary"
              >
                <CardHeader>
                  <div className="p-3 rounded-lg bg-primary/10 w-fit mb-4">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle>{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Voice Commands Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl xl:text-4xl font-bold mb-4">
                Simple Voice Commands
              </h2>
              <p className="text-muted-foreground text-lg">
                Just speak naturally to control your trading experience
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { command: 'Open portfolio', description: 'View your holdings and performance' },
                { command: 'Show market news', description: 'Get latest financial news' },
                { command: 'Price of Apple', description: 'Check current stock price' },
                { command: 'My holdings', description: 'See your portfolio summary' }
              ].map((item, index) => (
                <div 
                  key={index}
                  className="p-6 rounded-xl glass border border-border/50 transition-smooth hover:border-primary/50"
                >
                  <div className="flex items-start gap-3">
                    <Mic className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-lg mb-1">"{item.command}"</p>
                      <p className="text-sm text-muted-foreground">{item.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-card/30">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl xl:text-4xl font-bold mb-6">
              Ready to Transform Your Trading?
            </h2>
            <p className="text-muted-foreground text-lg mb-8">
              Join V-Trade today and experience the power of voice-controlled trading
            </p>
            <Button asChild size="lg" className="glow-primary text-lg px-8">
              <Link to="/signup">
                Get Started Now
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-border/50">
        <div className="container mx-auto px-4">
          <div className="text-center text-muted-foreground">
            <p>&copy; 2025 V-Trade. Voice Enabled Smart Trading Platform.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

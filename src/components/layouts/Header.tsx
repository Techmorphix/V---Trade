import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Mic, MicOff, TrendingUp, LogOut, User, LayoutDashboard, Briefcase, Newspaper } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useVoiceControl } from '@/hooks/use-voice-control';
import { useVoiceResponse } from '@/hooks/use-voice-response';
import { useEffect } from 'react';

export default function Header() {
  const { user, profile, signOut } = useAuth();
  const navigate = useNavigate();
  const { speak } = useVoiceResponse();

  const handleVoiceCommand = (command: string) => {
    console.log('Voice command:', command);

    // Parse and execute voice commands
    if (command.includes('open portfolio') || command.includes('show portfolio') || command.includes('my portfolio')) {
      speak('Opening your portfolio');
      navigate('/portfolio');
    } else if (command.includes('open dashboard') || command.includes('show dashboard') || command.includes('go to dashboard')) {
      speak('Opening dashboard');
      navigate('/dashboard');
    } else if (command.includes('show news') || command.includes('market news') || command.includes('open news')) {
      speak('Opening market news');
      navigate('/news');
    } else if (command.includes('my holdings') || command.includes('show holdings')) {
      speak('Opening your holdings');
      navigate('/portfolio');
    } else if (command.includes('price of') || command.includes('stock price')) {
      const symbolMatch = command.match(/price of (\w+)/i);
      if (symbolMatch) {
        const symbol = symbolMatch[1];
        speak(`Checking price of ${symbol}`);
        navigate(`/dashboard?search=${symbol}`);
      } else {
        speak('Please specify a stock symbol');
      }
    } else if (command.includes('log out') || command.includes('sign out') || command.includes('logout')) {
      speak('Logging out');
      signOut();
      navigate('/');
    } else {
      speak('Command not recognized. Try saying open portfolio, show market news, or price of a stock');
    }
  };

  const { isListening, transcript, isSupported, toggleListening } = useVoiceControl({
    onCommand: handleVoiceCommand,
    onError: (error) => {
      console.error('Voice control error:', error);
    }
  });

  useEffect(() => {
    if (transcript) {
      console.log('Transcript:', transcript);
    }
  }, [transcript]);

  const handleSignOut = async () => {
    await signOut();
    navigate('/');
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link to={user ? '/dashboard' : '/'} className="flex items-center gap-2 transition-smooth hover:opacity-80">
            <div className="p-2 rounded-lg bg-primary/10">
              <Mic className="w-5 h-5 text-primary" />
            </div>
            <TrendingUp className="w-5 h-5 text-success" />
            <span className="font-bold text-xl gradient-text">V-Trade</span>
          </Link>

          {/* Navigation and Actions */}
          <div className="flex items-center gap-4">
            {user ? (
              <>
                {/* Voice Control Button */}
                {isSupported && (
                  <Button
                    onClick={toggleListening}
                    variant={isListening ? 'default' : 'outline'}
                    size="sm"
                    className={isListening ? 'glow-primary animate-pulse' : ''}
                  >
                    {isListening ? (
                      <>
                        <MicOff className="w-4 h-4 mr-2" />
                        Listening...
                      </>
                    ) : (
                      <>
                        <Mic className="w-4 h-4 mr-2" />
                        Speak Now
                      </>
                    )}
                  </Button>
                )}

                {/* Navigation Links */}
                <nav className="hidden md:flex items-center gap-2">
                  <Button asChild variant="ghost" size="sm">
                    <Link to="/dashboard">
                      <LayoutDashboard className="w-4 h-4 mr-2" />
                      Dashboard
                    </Link>
                  </Button>
                  <Button asChild variant="ghost" size="sm">
                    <Link to="/portfolio">
                      <Briefcase className="w-4 h-4 mr-2" />
                      Portfolio
                    </Link>
                  </Button>
                  <Button asChild variant="ghost" size="sm">
                    <Link to="/news">
                      <Newspaper className="w-4 h-4 mr-2" />
                      News
                    </Link>
                  </Button>
                </nav>

                {/* User Menu */}
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="sm" className="gap-2">
                      <User className="w-4 h-4" />
                      <span className="hidden sm:inline">{user.email?.split('@')[0]}</span>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-56">
                    <DropdownMenuLabel>
                      <div className="flex flex-col space-y-1">
                        <p className="text-sm font-medium">{user.email?.split('@')[0]}</p>
                        <p className="text-xs text-muted-foreground capitalize">{profile?.role || 'user'}</p>
                      </div>
                    </DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem asChild className="md:hidden">
                      <Link to="/dashboard">
                        <LayoutDashboard className="w-4 h-4 mr-2" />
                        Dashboard
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild className="md:hidden">
                      <Link to="/portfolio">
                        <Briefcase className="w-4 h-4 mr-2" />
                        Portfolio
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild className="md:hidden">
                      <Link to="/news">
                        <Newspaper className="w-4 h-4 mr-2" />
                        News
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator className="md:hidden" />
                    <DropdownMenuItem onClick={handleSignOut}>
                      <LogOut className="w-4 h-4 mr-2" />
                      Sign Out
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </>
            ) : (
              <div className="flex items-center gap-2">
                <Button asChild variant="ghost" size="sm">
                  <Link to="/login">Sign In</Link>
                </Button>
                <Button asChild size="sm" className="glow-primary">
                  <Link to="/signup">Get Started</Link>
                </Button>
              </div>
            )}
          </div>
        </div>

        {/* Voice Transcript Display */}
        {isListening && transcript && (
          <div className="py-2 px-4 mb-2 rounded-lg bg-primary/10 border border-primary/20 animate-fade-in">
            <p className="text-sm text-muted-foreground">
              <span className="font-semibold text-foreground">Listening:</span> {transcript}
            </p>
          </div>
        )}
      </div>
    </header>
  );
}

import { useState } from 'react';
import { Link, useLocation } from 'react-router';
import { Menu, X, ChevronDown } from 'lucide-react';
import { Button } from './ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Categories', path: '/categories' },
    { name: 'Contestants', path: '/contestants' },
    { name: 'Events', path: '/events' },
    { name: 'News', path: '/news' },
    { name: 'Judges', path: '/judges' },
    { name: 'Contact', path: '/contact' }
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-3 py-2 rounded-lg">
              <span className="font-bold text-lg">MTS</span>
            </div>
            <div className="hidden sm:block">
              <div className="text-sm font-semibold">Mitunguu Talent Show</div>
              <div className="text-xs text-muted-foreground">Discover. Perform. Shine.</div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm transition-colors hover:text-primary ${
                  isActive(link.path) ? 'text-primary font-medium' : 'text-muted-foreground'
                }`}
              >
                {link.name}
              </Link>
            ))}
            
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="text-sm">
                  More <ChevronDown className="ml-1 h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem asChild>
                  <Link to="/leaderboard">Leaderboard</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link to="/sponsors">Sponsors</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link to="/admin">Admin Portal</Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </nav>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center space-x-3">
            <Button variant="outline" size="sm" asChild>
              <Link to="/vote">Vote Now</Link>
            </Button>
            <Button size="sm" asChild className="bg-gradient-to-r from-purple-600 to-pink-600">
              <Link to="/submit">Submit Talent</Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 space-y-2 border-t">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className={`block px-4 py-2 rounded-md text-sm ${
                  isActive(link.path)
                    ? 'bg-primary/10 text-primary font-medium'
                    : 'text-muted-foreground hover:bg-muted'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/leaderboard"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-4 py-2 rounded-md text-sm text-muted-foreground hover:bg-muted"
            >
              Leaderboard
            </Link>
            <Link
              to="/sponsors"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-4 py-2 rounded-md text-sm text-muted-foreground hover:bg-muted"
            >
              Sponsors
            </Link>
            <div className="px-4 pt-4 space-y-2">
              <Button variant="outline" size="sm" asChild className="w-full">
                <Link to="/vote" onClick={() => setMobileMenuOpen(false)}>Vote Now</Link>
              </Button>
              <Button size="sm" asChild className="w-full bg-gradient-to-r from-purple-600 to-pink-600">
                <Link to="/submit" onClick={() => setMobileMenuOpen(false)}>Submit Talent</Link>
              </Button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}

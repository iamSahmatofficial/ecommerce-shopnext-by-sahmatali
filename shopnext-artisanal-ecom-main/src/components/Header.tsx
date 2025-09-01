import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { 
  ShoppingCart, 
  Search, 
  User, 
  Heart, 
  Menu,
  X 
} from 'lucide-react';

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [cartCount] = useState(3);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        {/* Logo */}
        <div className="flex items-center space-x-2">
          <div className="gradient-primary p-2 rounded-lg">
            <div className="w-6 h-6 bg-primary-foreground rounded-sm"></div>
          </div>
          <h1 className="text-2xl font-serif font-semibold text-shimmer">ShopNext</h1>
        </div>

        {/* Search Bar - Desktop */}
        <div className="hidden md:flex items-center space-x-2 flex-1 max-w-md mx-8">
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input 
              placeholder="Search artisanal products..." 
              className="pl-10 transition-smooth focus:shadow-glow"
            />
          </div>
        </div>

        {/* Navigation - Desktop */}
        <nav className="hidden md:flex items-center space-x-6">
          <a href="#" className="text-foreground/80 hover:text-primary transition-smooth font-medium">
            Collections
          </a>
          <a href="#" className="text-foreground/80 hover:text-primary transition-smooth font-medium">
            Artisans
          </a>
          <a href="#" className="text-foreground/80 hover:text-primary transition-smooth font-medium">
            About
          </a>
        </nav>

        {/* Actions */}
        <div className="flex items-center space-x-2">
          {/* Search Icon - Mobile */}
          <Button variant="ghost" size="icon" className="md:hidden">
            <Search className="h-5 w-5" />
          </Button>

          {/* User Account */}
          <Button variant="ghost" size="icon" className="hidden sm:flex">
            <User className="h-5 w-5" />
          </Button>

          {/* Wishlist */}
          <Button variant="ghost" size="icon" className="hidden sm:flex">
            <Heart className="h-5 w-5" />
          </Button>

          {/* Cart */}
          <Button variant="ghost" size="icon" className="relative">
            <ShoppingCart className="h-5 w-5" />
            {cartCount > 0 && (
              <Badge 
                variant="destructive" 
                className="absolute -top-2 -right-2 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs"
              >
                {cartCount}
              </Badge>
            )}
          </Button>

          {/* Mobile Menu Toggle */}
          <Button 
            variant="ghost" 
            size="icon" 
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden border-t bg-background/95 backdrop-blur">
          <div className="container py-4 space-y-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input placeholder="Search artisanal products..." className="pl-10" />
            </div>
            <nav className="flex flex-col space-y-2">
              <a href="#" className="text-foreground/80 hover:text-primary transition-smooth font-medium py-2">
                Collections
              </a>
              <a href="#" className="text-foreground/80 hover:text-primary transition-smooth font-medium py-2">
                Artisans
              </a>
              <a href="#" className="text-foreground/80 hover:text-primary transition-smooth font-medium py-2">
                About
              </a>
              <hr className="border-border" />
              <a href="#" className="text-foreground/80 hover:text-primary transition-smooth font-medium py-2">
                My Account
              </a>
              <a href="#" className="text-foreground/80 hover:text-primary transition-smooth font-medium py-2">
                Wishlist
              </a>
            </nav>
          </div>
        </div>
      )}
    </header>
  );
};
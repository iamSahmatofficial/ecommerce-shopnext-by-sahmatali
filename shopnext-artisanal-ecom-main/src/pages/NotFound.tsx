import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Button } from '@/components/ui/button';
import { Home, Search } from 'lucide-react';

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-hero">
      <div className="text-center space-y-8 max-w-md mx-auto px-4">
        <div className="space-y-4">
          <div className="text-8xl">🎨</div>
          <h1 className="text-4xl font-serif font-bold text-foreground">Page Not Found</h1>
          <p className="text-lg text-muted-foreground">
            Looks like this artisan piece has wandered off. Let's get you back to discovering beautiful craftsmanship.
          </p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button 
            asChild
            className="gradient-primary text-primary-foreground shadow-medium hover:shadow-glow btn-bounce"
          >
            <a href="/">
              <Home className="w-4 h-4 mr-2" />
              Back to Home
            </a>
          </Button>
          <Button 
            variant="outline" 
            asChild
            className="border-primary/30 hover:bg-primary/5 btn-bounce"
          >
            <a href="/#products">
              <Search className="w-4 h-4 mr-2" />
              Browse Collection
            </a>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default NotFound;

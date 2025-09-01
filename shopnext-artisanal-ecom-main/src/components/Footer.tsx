import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { 
  Instagram, 
  Twitter, 
  Facebook, 
  Mail,
  MapPin,
  Phone,
  Heart
} from 'lucide-react';

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-muted/30 border-t">
      <div className="container">
        {/* Newsletter Section */}
        <div className="py-12 text-center">
          <h3 className="text-2xl font-serif font-semibold mb-4">
            Stay Connected with Artisan Stories
          </h3>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Get first access to new collections, artisan spotlights, and exclusive behind-the-scenes content.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <Input 
              placeholder="Enter your email" 
              className="flex-1"
            />
            <Button className="gradient-primary text-primary-foreground btn-bounce">
              Subscribe
            </Button>
          </div>
        </div>

        <Separator />

        {/* Main Footer Content */}
        <div className="py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand & Mission */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="gradient-primary p-2 rounded-lg">
                <div className="w-6 h-6 bg-primary-foreground rounded-sm"></div>
              </div>
              <h3 className="text-xl font-serif font-semibold">ShopNext</h3>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Celebrating the artistry of human hands. We connect you directly with master craftspeople 
              who pour their passion into every piece.
            </p>
            <div className="flex space-x-2">
              <Button variant="ghost" size="icon">
                <Instagram className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon">
                <Twitter className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon">
                <Facebook className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-semibold text-foreground">Explore</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-primary transition-smooth">Featured Collections</a></li>
              <li><a href="#" className="hover:text-primary transition-smooth">New Arrivals</a></li>
              <li><a href="#" className="hover:text-primary transition-smooth">Artisan Profiles</a></li>
              <li><a href="#" className="hover:text-primary transition-smooth">Gift Cards</a></li>
              <li><a href="#" className="hover:text-primary transition-smooth">Custom Orders</a></li>
            </ul>
          </div>

        {/* Categories */}
        <div className="space-y-4">
          <h4 className="font-semibold text-foreground">Categories</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><a href="#" className="hover:text-primary transition-smooth">Ceramics & Pottery</a></li>
            <li><a href="#" className="hover:text-primary transition-smooth">Woodwork & Furniture</a></li>
            <li><a href="#" className="hover:text-primary transition-smooth">Textiles & Fabrics</a></li>
            <li><a href="#" className="hover:text-primary transition-smooth">Brassware & Metalwork</a></li>
            <li><a href="#" className="hover:text-primary transition-smooth">Leather & Handicrafts</a></li>
          </ul>
        </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="font-semibold text-foreground">Get in Touch</h4>
            <div className="space-y-3 text-sm text-muted-foreground">
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4" />
                <span>sahmatjnujaipur@gmail.com</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4" />
                <span>+91 6367234061</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="h-4 w-4" />
                <span>New Delhi, India</span>
              </div>
            </div>
          </div>
        </div>

        <Separator />

        {/* Bottom Bar */}
        <div className="py-6 flex flex-col sm:flex-row items-center justify-between text-sm text-muted-foreground">
          <div className="flex items-center space-x-1 mb-4 sm:mb-0">
            <span>© {currentYear} ShopNext | Built with</span>
            <Heart className="h-4 w-4 text-destructive fill-destructive" />
            <span>by Md Sahmat Ali</span>
          </div>
          <div className="flex items-center space-x-6">
            <a href="#" className="hover:text-primary transition-smooth">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition-smooth">Terms of Service</a>
            <a href="#" className="hover:text-primary transition-smooth">Returns</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
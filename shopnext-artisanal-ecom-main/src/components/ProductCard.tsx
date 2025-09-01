import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Heart, ShoppingCart, Star } from 'lucide-react';
import { useState } from 'react';

interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  artisan: string;
  rating: number;
  reviewCount: number;
  category: string;
  isFeatured?: boolean;
  isNew?: boolean;
}

export const ProductCard = ({ 
  id, 
  name, 
  price, 
  originalPrice, 
  image, 
  artisan, 
  rating, 
  reviewCount, 
  category,
  isFeatured = false,
  isNew = false 
}: ProductCardProps) => {
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleAddToCart = async () => {
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      // Could add toast notification here
    }, 1000);
  };

  const handleWishlistToggle = () => {
    setIsWishlisted(!isWishlisted);
  };

  const discountPercentage = originalPrice 
    ? Math.round(((originalPrice - price) / originalPrice) * 100)
    : 0;

  return (
    <div className="product-card group relative overflow-hidden">
      {/* Product Image */}
      <div className="relative aspect-square overflow-hidden rounded-t-xl">
        <img 
          src={image} 
          alt={name}
          className="product-image w-full h-full object-cover transition-smooth"
        />
        
        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {isNew && (
            <Badge className="bg-accent text-accent-foreground shadow-soft">
              New
            </Badge>
          )}
          {isFeatured && (
            <Badge className="gradient-primary text-primary-foreground shadow-soft">
              Featured
            </Badge>
          )}
          {discountPercentage > 0 && (
            <Badge variant="destructive" className="shadow-soft">
              -{discountPercentage}%
            </Badge>
          )}
        </div>

        {/* Wishlist Button */}
        <Button
          variant="ghost"
          size="icon"
          className="absolute top-3 right-3 bg-background/80 backdrop-blur-sm hover:bg-background/90 shadow-soft opacity-0 group-hover:opacity-100 transition-smooth"
          onClick={handleWishlistToggle}
        >
          <Heart 
            className={`h-4 w-4 transition-smooth ${
              isWishlisted 
                ? 'fill-destructive text-destructive' 
                : 'text-muted-foreground'
            }`} 
          />
        </Button>

        {/* Quick Add Button */}
        <div className="absolute inset-x-3 bottom-3 opacity-0 group-hover:opacity-100 transition-smooth">
          <Button 
            className="w-full gradient-primary text-primary-foreground shadow-medium hover:shadow-glow btn-bounce"
            onClick={handleAddToCart}
            disabled={isLoading}
          >
            {isLoading ? (
              <div className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
            ) : (
              <>
                <ShoppingCart className="w-4 h-4 mr-2" />
                Quick Add
              </>
            )}
          </Button>
        </div>
      </div>

      {/* Product Info */}
      <div className="p-4 space-y-3">
        {/* Category & Rating */}
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground font-medium">{category}</span>
          <div className="flex items-center space-x-1">
            <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
            <span className="font-medium text-foreground">{rating}</span>
            <span className="text-muted-foreground">({reviewCount})</span>
          </div>
        </div>

        {/* Product Name */}
        <h3 className="font-serif font-semibold text-lg text-foreground line-clamp-2 group-hover:text-primary transition-smooth">
          {name}
        </h3>

        {/* Artisan */}
        <p className="text-sm text-muted-foreground">
          by <span className="font-medium text-foreground">{artisan}</span>
        </p>

        {/* Price */}
        <div className="flex items-center space-x-2">
          <span className="text-xl font-bold text-primary">
            ₹{price.toFixed(2)}
          </span>
          {originalPrice && (
            <span className="text-sm text-muted-foreground line-through">
              ₹{originalPrice.toFixed(2)}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};
import { ProductCard } from './ProductCard';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { products } from '@/data/products';
import { useState } from 'react';
import { Filter, Grid, List } from 'lucide-react';

interface ProductGridProps {
  title?: string;
  subtitle?: string;
  showFilters?: boolean;
  limit?: number;
  featured?: boolean;
  category?: string;
}

export const ProductGrid = ({ 
  title = "Artisan Collection", 
  subtitle = "Discover handcrafted treasures from talented makers across India",
  showFilters = true,
  limit,
  featured = false,
  category
}: ProductGridProps) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [sortBy, setSortBy] = useState<string>('featured');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  // Filter products based on props and state
  let filteredProducts = [...products];
  
  if (featured) {
    filteredProducts = filteredProducts.filter(p => p.isFeatured);
  }
  
  if (category) {
    filteredProducts = filteredProducts.filter(p => 
      p.category.toLowerCase() === category.toLowerCase()
    );
  }
  
  if (selectedCategory !== 'all') {
    filteredProducts = filteredProducts.filter(p => 
      p.category.toLowerCase() === selectedCategory.toLowerCase()
    );
  }

  // Sort products
  switch (sortBy) {
    case 'price-low':
      filteredProducts.sort((a, b) => a.price - b.price);
      break;
    case 'price-high':
      filteredProducts.sort((a, b) => b.price - a.price);
      break;
    case 'rating':
      filteredProducts.sort((a, b) => b.rating - a.rating);
      break;
    case 'newest':
      filteredProducts.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
      break;
    default:
      // Keep original order for featured
      break;
  }

  // Apply limit
  if (limit) {
    filteredProducts = filteredProducts.slice(0, limit);
  }

  const categories = ['all', ...Array.from(new Set(products.map(p => p.category.toLowerCase())))];

  return (
    <section className="py-16">
      <div className="container">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">
            {title}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {subtitle}
          </p>
        </div>

        {/* Filters & Controls */}
        {showFilters && (
          <div className="flex flex-col lg:flex-row items-center justify-between gap-4 mb-8 p-4 bg-muted/30 rounded-xl border">
            {/* Category Filters */}
            <div className="flex flex-wrap items-center gap-2">
              <Filter className="h-4 w-4 text-muted-foreground mr-2" />
              {categories.map((cat) => (
                <Badge
                  key={cat}
                  variant={selectedCategory === cat ? "default" : "outline"}
                  className={`cursor-pointer transition-smooth capitalize ${
                    selectedCategory === cat 
                      ? 'gradient-primary text-primary-foreground' 
                      : 'hover:bg-primary/10'
                  }`}
                  onClick={() => setSelectedCategory(cat)}
                >
                  {cat === 'all' ? 'All Products' : cat}
                </Badge>
              ))}
            </div>

            {/* Sort & View Controls */}
            <div className="flex items-center gap-4">
              <select 
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-3 py-2 bg-background border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
              >
                <option value="featured">Featured</option>
                <option value="newest">Newest</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>

              <div className="flex border border-border rounded-lg">
                <Button
                  variant={viewMode === 'grid' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setViewMode('grid')}
                  className="rounded-r-none"
                >
                  <Grid className="h-4 w-4" />
                </Button>
                <Button
                  variant={viewMode === 'list' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setViewMode('list')}
                  className="rounded-l-none"
                >
                  <List className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Product Grid */}
        <div className={`grid gap-6 ${
          viewMode === 'grid' 
            ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' 
            : 'grid-cols-1'
        }`}>
          {filteredProducts.map((product) => (
            <div key={product.id} className="fade-in-up">
              <ProductCard {...product} />
            </div>
          ))}
        </div>

        {/* Load More Button */}
        {!limit && filteredProducts.length >= 8 && (
          <div className="text-center mt-12">
            <Button 
              variant="outline" 
              size="lg"
              className="btn-bounce border-primary/30 hover:bg-primary/5"
            >
              Load More Products
            </Button>
          </div>
        )}

        {/* Empty State */}
        {filteredProducts.length === 0 && (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">🎨</div>
            <h3 className="text-xl font-serif font-semibold mb-2">No products found</h3>
            <p className="text-muted-foreground mb-6">
              Try adjusting your filters or browse our full collection
            </p>
            <Button 
              onClick={() => {
                setSelectedCategory('all');
                setSortBy('featured');
              }}
              className="gradient-primary text-primary-foreground"
            >
              Reset Filters
            </Button>
          </div>
        )}
      </div>
    </section>
  );
};

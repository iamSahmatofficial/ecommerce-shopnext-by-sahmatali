import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { ProductGrid } from '@/components/ProductGrid';
import { FeaturedSection } from '@/components/FeaturedSection';
import { Footer } from '@/components/Footer';
import { Toaster } from "@/components/ui/toaster";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <ProductGrid 
          title="Featured Collection" 
          subtitle="Handpicked masterpieces from India&apos;s most talented artisans"
          featured={true}
          limit={8}
          showFilters={false}
        />
        <FeaturedSection />
        <ProductGrid 
          title="Complete Artisan Collection"
          subtitle="Explore our full range of handcrafted treasures"
          showFilters={true}
        />
      </main>
      <Footer />
      <Toaster />
    </div>
  );
};

export default Index;

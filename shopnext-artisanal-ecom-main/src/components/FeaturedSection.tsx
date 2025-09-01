import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, Award, Users, Sparkles } from 'lucide-react';

export const FeaturedSection = () => {
  const features = [
    {
      icon: Award,
      title: "Master Craftspeople",
      description: "Every artisan is personally vetted for exceptional skill and authentic techniques passed down through generations."
    },
    {
      icon: Sparkles,
      title: "Unique Pieces",
      description: "Each item is individually crafted, ensuring you own something truly one-of-a-kind with its own character and story."
    },
    {
      icon: Users,
      title: "Direct Support",
      description: "Your purchase directly supports independent artisans and their communities, preserving traditional crafts for future generations."
    }
  ];

  const stats = [
    { value: "500+", label: "Handpicked Products" },
    { value: "50+", label: "Talented Artisans" },
    { value: "15k+", label: "Happy Customers" },
    { value: "25+", label: "Countries Represented" }
  ];

  return (
    <section className="py-20 gradient-hero">
      <div className="container">
        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <Badge className="gradient-primary text-primary-foreground w-fit">
                Why Choose ShopNext
              </Badge>
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground leading-tight">
                Where Tradition Meets
                <span className="block text-shimmer">Modern Living</span>
              </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              We believe in the power of human creativity and the beauty of imperfection. 
              Every piece in our collection represents hours of dedicated craftsmanship, 
              cultural heritage from across India, and the artisan&apos;s personal touch that machines simply cannot replicate.
            </p>
            </div>

            {/* Features */}
            <div className="space-y-6">
              {features.map((feature, index) => (
                <div key={index} className="flex items-start space-x-4 group">
                  <div className="gradient-primary p-3 rounded-xl shadow-soft group-hover:shadow-glow transition-smooth">
                    <feature.icon className="h-6 w-6 text-primary-foreground" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-semibold text-foreground text-lg">
                      {feature.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <Button 
              size="lg" 
              className="gradient-primary text-primary-foreground shadow-medium hover:shadow-glow btn-bounce group"
            >
              Meet Our Artisans
              <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Button>
          </div>

          {/* Right Content - Stats Grid */}
          <div className="grid grid-cols-2 gap-6">
            {stats.map((stat, index) => (
              <div 
                key={index} 
                className="gradient-card p-6 rounded-xl border shadow-soft hover:shadow-medium transition-smooth text-center group"
              >
                <div className="text-3xl md:text-4xl font-bold text-primary mb-2 group-hover:text-shimmer transition-smooth">
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Testimonial */}
        <div className="bg-card/50 backdrop-blur-sm border rounded-2xl p-8 md:p-12 shadow-soft text-center">
          <div className="max-w-4xl mx-auto">
            <div className="text-4xl mb-6">✨</div>
            <blockquote className="text-xl md:text-2xl font-serif text-foreground leading-relaxed mb-6">
              "ShopNext has completely transformed how I think about home decor. Every piece I've purchased 
              tells a story and brings such warmth to my space. Knowing that I'm supporting talented artisans 
              makes each item even more special."
            </blockquote>
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-2 sm:space-y-0 sm:space-x-4">
              <div className="w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center">
                <span className="text-primary-foreground font-semibold">SJ</span>
              </div>
              <div className="text-center sm:text-left">
                <div className="font-semibold text-foreground">Md Sahmat Ali</div>
                <div className="text-sm text-muted-foreground">Interior Designer</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
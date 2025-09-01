export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  artisan: string;
  rating: number;
  reviewCount: number;
  category: string;
  description: string;
  materials: string[];
  dimensions: string;
  isFeatured?: boolean;
  isNew?: boolean;
}

// Realistic product data that feels human-crafted
export const products: Product[] = [
  {
    id: "ceramic-kulhad-001",
    name: "Traditional Clay Kulhad Set",
    price: 450.00,
    originalPrice: 650.00,
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=500&h=500&fit=crop&crop=center",
    artisan: "Rajesh Kumar",
    rating: 4.8,
    reviewCount: 23,
    category: "Ceramics",
    description: "Handcrafted traditional kulhads made from natural clay, perfect for serving tea and enhancing the authentic Indian chai experience. Each piece reflects centuries-old pottery traditions.",
    materials: ["Natural red clay", "Food-safe finish"],
    dimensions: "3.5\" H x 3\" W (Set of 6)",
    isFeatured: true,
    isNew: false
  },
  {
    id: "wooden-chakla-002",
    name: "Sheesham Wood Chakla Belan Set",
    price: 890.00,
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=500&h=500&fit=crop&crop=center",
    artisan: "Mohan Singh",
    rating: 4.9,
    reviewCount: 41,
    category: "Woodwork",
    description: "Hand-turned chakla and belan crafted from premium Sheesham wood. Essential for making perfect rotis, this set combines functionality with the natural beauty of Indian rosewood.",
    materials: ["Solid Sheesham wood", "Food-safe mineral oil finish"],
    dimensions: "12\" diameter chakla + 16\" belan",
    isFeatured: true,
    isNew: true
  },
  {
    id: "textile-dupatta-003",
    name: "Handwoven Banarasi Silk Dupatta",
    price: 3200.00,
    originalPrice: 4500.00,
    image: "https://images.unsplash.com/photo-1586430404938-4cb7820ec988?w=500&h=500&fit=crop&crop=center",
    artisan: "Meera Devi",
    rating: 4.7,
    reviewCount: 18,
    category: "Textiles",
    description: "Exquisite handwoven Banarasi silk dupatta featuring traditional motifs and gold zari work. Each piece represents the rich textile heritage of Varanasi's master weavers.",
    materials: ["Pure silk", "Gold zari thread", "Natural dyes"],
    dimensions: "90\" x 36\"",
    isFeatured: false,
    isNew: true
  },
  {
    id: "brass-diya-004",
    name: "Handcrafted Brass Diya Collection",
    price: 680.00,
    image: "https://images.unsplash.com/photo-1524484485831-a92ffc0de03f?w=500&h=500&fit=crop&crop=center",
    artisan: "Suresh Agarwal",
    rating: 4.9,
    reviewCount: 12,
    category: "Brassware",
    description: "Traditional brass diyas handcrafted by skilled artisans from Moradabad. Perfect for festivals, prayers, and creating a warm ambiance in your home.",
    materials: ["Pure brass", "Hand-engraved designs"],
    dimensions: "Various sizes (Set of 12)",
    isFeatured: true,
    isNew: false
  },
  {
    id: "leather-journal-005",
    name: "Hand-Stitched Leather Journal",
    price: 1250.00,
    image: "https://images.unsplash.com/photo-1544816155-12df9643f363?w=500&h=500&fit=crop&crop=center",
    artisan: "Arjun Sharma",
    rating: 4.8,
    reviewCount: 67,
    category: "Leather Goods",
    description: "Premium leather journal with hand-stitched binding, made using traditional techniques. Features handmade paper and will develop a beautiful patina over time.",
    materials: ["Buffalo leather", "Handmade cotton paper"],
    dimensions: "8.5\" x 6\" x 1\"",
    isFeatured: false,
    isNew: false
  },
  {
    id: "metal-tiffin-006",
    name: "Stainless Steel Tiffin Set",
    price: 1800.00,
    originalPrice: 2200.00,
    image: "https://images.unsplash.com/photo-1578321272176-b7bbc0679853?w=500&h=500&fit=crop&crop=center",
    artisan: "Ramesh Patel",
    rating: 4.6,
    reviewCount: 8,
    category: "Metalwork",
    description: "Traditional multi-tier tiffin dabba crafted from food-grade stainless steel. Perfect for carrying homemade meals while maintaining their freshness and flavor.",
    materials: ["Food-grade stainless steel", "Rust-resistant coating"],
    dimensions: "5\" diameter x 8\" H (4-tier)",
    isFeatured: true,
    isNew: false
  },
  {
    id: "ceramic-masala-007",
    name: "Terracotta Spice Jar Set",
    price: 750.00,
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=500&h=500&fit=crop&crop=center",
    artisan: "Priya Kumari",
    rating: 4.9,
    reviewCount: 34,
    category: "Ceramics",
    description: "Handmade terracotta spice containers that keep your masalas fresh and aromatic. Each jar features traditional Indian designs and air-tight wooden lids.",
    materials: ["Natural terracotta", "Teak wood lids"],
    dimensions: "4\" H x 3\" W (Set of 8)",
    isFeatured: false,
    isNew: true
  },
  {
    id: "cane-basket-008",
    name: "Bamboo Storage Basket",
    price: 420.00,
    originalPrice: 580.00,
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=500&h=500&fit=crop&crop=center",
    artisan: "Lakshmi Das",
    rating: 4.5,
    reviewCount: 29,
    category: "Basketry",
    description: "Eco-friendly storage basket woven from sustainable bamboo using traditional techniques from Northeast India. Perfect for organizing your home naturally.",
    materials: ["Sustainable bamboo", "Natural fiber binding"],
    dimensions: "14\" diameter x 10\" H",
    isFeatured: false,
    isNew: false
  }
];

// Helper functions for filtering and sorting
export const getFeaturedProducts = () => products.filter(p => p.isFeatured);
export const getNewProducts = () => products.filter(p => p.isNew);
export const getProductsByCategory = (category: string) => 
  products.filter(p => p.category.toLowerCase() === category.toLowerCase());
export const getProductById = (id: string) => products.find(p => p.id === id);
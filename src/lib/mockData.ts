import { Product } from "@/types/chat";

export const MOCK_PRODUCTS: Product[] = [
  {
    id: "1",
    name: "Cozy Winter Jacket",
    price: 89.99,
    image: "https://picsum.photos/500/600?random=1",
    category: "Jackets",
    description: "Warm and stylish winter jacket perfect for cold weather",
    stock: 15,
    rating: 4.5,
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    colors: ["Black", "Navy Blue", "Gray"],
  },
  {
    id: "2",
    name: "Premium Wool Coat",
    price: 179.99,
    image: "https://picsum.photos/500/600?random=2",
    category: "Coats",
    description: "Elegant wool coat made from premium materials",
    stock: 8,
    rating: 4.8,
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Camel", "Black", "Charcoal"],
  },
  {
    id: "3",
    name: "Lightweight Spring Jacket",
    price: 59.99,
    image: "https://picsum.photos/500/600?random=3",
    category: "Jackets",
    description: "Perfect for spring and fall weather",
    stock: 22,
    rating: 4.3,
    sizes: ["S", "M", "L", "XL"],
    colors: ["Cream", "Khaki", "Light Green"],
  },
  {
    id: "4",
    name: "Trendy Denim Jacket",
    price: 69.99,
    image: "https://picsum.photos/500/600?random=4",
    category: "Jackets",
    description: "Classic denim jacket for casual style",
    stock: 30,
    rating: 4.6,
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    colors: ["Light Blue", "Dark Blue", "Black"],
  },
  {
    id: "5",
    name: "Leather Motorcycle Jacket",
    price: 249.99,
    image: "https://picsum.photos/500/600?random=5",
    category: "Jackets",
    description: "Premium genuine leather motorcycle jacket",
    stock: 5,
    rating: 4.9,
    sizes: ["S", "M", "L", "XL"],
    colors: ["Black", "Brown"],
  },
  {
    id: "6",
    name: "Puffy Down Jacket",
    price: 119.99,
    image: "https://picsum.photos/500/600?random=6",
    category: "Jackets",
    description: "Ultra-warm puffy down jacket for extreme winters",
    stock: 12,
    rating: 4.7,
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Red", "Blue", "Black", "White"],
  },
  {
    id: "7",
    name: "Athletic Windbreaker",
    price: 49.99,
    image: "https://picsum.photos/500/600?random=7",
    category: "Jackets",
    description: "Lightweight windbreaker for sports and outdoor activities",
    stock: 40,
    rating: 4.4,
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["Black", "Navy", "Gray"],
  },
  {
    id: "8",
    name: "Elegant Blazer",
    price: 139.99,
    image: "https://picsum.photos/500/600?random=8",
    category: "Blazers",
    description: "Professional blazer for office and formal occasions",
    stock: 18,
    rating: 4.5,
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Black", "Navy", "Burgundy", "Gray"],
  },
];

export function filterProducts(
  query: string,
  maxPrice?: number,
  category?: string
): Product[] {
  return MOCK_PRODUCTS.filter((product) => {
    const matchesQuery =
      product.name.toLowerCase().includes(query.toLowerCase()) ||
      product.description.toLowerCase().includes(query.toLowerCase()) ||
      product.category.toLowerCase().includes(query.toLowerCase());

    const matchesPrice = !maxPrice || product.price <= maxPrice;
    const matchesCategory = !category || product.category === category;

    return matchesQuery && matchesPrice && matchesCategory;
  });
}

export function getProductById(id: string): Product | undefined {
  return MOCK_PRODUCTS.find((p) => p.id === id);
}

export function compareProducts(
  product1Id: string,
  product2Id: string
): { product1: Product; product2: Product } | null {
  const product1 = getProductById(product1Id);
  const product2 = getProductById(product2Id);

  if (!product1 || !product2) return null;

  return { product1, product2 };
}

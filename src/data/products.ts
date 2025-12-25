export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  originalPrice?: number;
  image: string;
  description: string;
  isNew?: boolean;
  isFeatured?: boolean;
}

export interface Category {
  id: string;
  name: string;
  description: string;
  image: string;
  productCount: number;
}

export const categories: Category[] = [
  {
    id: "office-furniture",
    name: "Office Furniture",
    description: "Elevate your workspace with ergonomic excellence",
    image: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=800&q=80",
    productCount: 48,
  },
  {
    id: "home-furniture",
    name: "Home Furniture",
    description: "Transform your living spaces with timeless elegance",
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80",
    productCount: 72,
  },
  {
    id: "seating",
    name: "Seating",
    description: "Comfort meets contemporary design",
    image: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=800&q=80",
    productCount: 36,
  },
  {
    id: "tables-desks",
    name: "Tables & Desks",
    description: "Functional artistry for every room",
    image: "https://images.unsplash.com/photo-1611269154421-4e27233ac5c7?w=800&q=80",
    productCount: 54,
  },
  {
    id: "storage",
    name: "Storage Units",
    description: "Organize with style and sophistication",
    image: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=800&q=80",
    productCount: 28,
  },
];

export const products: Product[] = [
  {
    id: "1",
    name: "Aria Executive Chair",
    category: "seating",
    price: 1299,
    originalPrice: 1599,
    image: "https://images.unsplash.com/photo-1580480055273-228ff5388ef8?w=800&q=80",
    description: "Premium leather executive chair with adjustable lumbar support",
    isNew: true,
    isFeatured: true,
  },
  {
    id: "2",
    name: "Oslo Minimalist Sofa",
    category: "home-furniture",
    price: 2499,
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80",
    description: "Scandinavian-inspired 3-seater sofa in premium bouclé fabric",
    isFeatured: true,
  },
  {
    id: "3",
    name: "Nova Standing Desk",
    category: "tables-desks",
    price: 899,
    originalPrice: 1099,
    image: "https://images.unsplash.com/photo-1611269154421-4e27233ac5c7?w=800&q=80",
    description: "Electric height-adjustable desk with walnut finish",
    isNew: true,
    isFeatured: true,
  },
  {
    id: "4",
    name: "Zenith Lounge Chair",
    category: "seating",
    price: 1899,
    image: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=800&q=80",
    description: "Mid-century modern lounge chair with ottoman",
    isFeatured: true,
  },
  {
    id: "5",
    name: "Milano Console Table",
    category: "home-furniture",
    price: 649,
    image: "https://images.unsplash.com/photo-1532372320572-cda25653a26d?w=800&q=80",
    description: "Sleek marble-top console table with brass accents",
  },
  {
    id: "6",
    name: "Vertex Modular Shelving",
    category: "storage",
    price: 1199,
    originalPrice: 1399,
    image: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=800&q=80",
    description: "Customizable wall-mounted shelving system",
    isNew: true,
  },
  {
    id: "7",
    name: "Aurora Dining Table",
    category: "tables-desks",
    price: 2299,
    image: "https://images.unsplash.com/photo-1617806118233-18e1de247200?w=800&q=80",
    description: "Solid oak dining table with live edge finish",
  },
  {
    id: "8",
    name: "Cascade Office Cabinet",
    category: "office-furniture",
    price: 799,
    image: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=800&q=80",
    description: "Modern filing cabinet with integrated cable management",
  },
];

export const featuredProducts = products.filter(p => p.isFeatured);

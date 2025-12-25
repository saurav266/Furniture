import { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

/* =======================
   TYPES
======================= */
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

/* =======================
   DATA
======================= */
export const categories: Category[] = [
  { id: "all", name: "All", description: "", image: "", productCount: 0 },
  {
    id: "office-furniture",
    name: "Office Furniture",
    description: "Ergonomic excellence",
    image: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=800&q=80",
    productCount: 48,
  },
  {
    id: "home-furniture",
    name: "Home Furniture",
    description: "Timeless elegance",
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80",
    productCount: 72,
  },
  {
    id: "seating",
    name: "Seating",
    description: "Comfort meets design",
    image: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=800&q=80",
    productCount: 36,
  },
  {
    id: "tables-desks",
    name: "Tables & Desks",
    description: "Functional artistry",
    image: "https://images.unsplash.com/photo-1611269154421-4e27233ac5c7?w=800&q=80",
    productCount: 54,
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
    description: "Premium leather executive chair",
    isNew: true,
  },
  {
    id: "2",
    name: "Oslo Minimalist Sofa",
    category: "home-furniture",
    price: 2499,
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80",
    description: "Scandinavian-inspired sofa",
  },
  {
    id: "3",
    name: "Nova Standing Desk",
    category: "tables-desks",
    price: 899,
    originalPrice: 1099,
    image: "https://images.unsplash.com/photo-1611269154421-4e27233ac5c7?w=800&q=80",
    description: "Electric height adjustable desk",
    isNew: true,
  },
  {
    id: "4",
    name: "Zenith Lounge Chair",
    category: "seating",
    price: 1899,
    image: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=800&q=80",
    description: "Mid-century modern lounge chair",
  },
  {
    id: "5",
    name: "Cascade Office Cabinet",
    category: "office-furniture",
    price: 799,
    image: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=800&q=80",
    description: "Modern filing cabinet",
  },
];

/* =======================
   PRODUCT CARD
======================= */
const ProductCard = ({
  product,
  index,
  onClick,
}: {
  product: Product;
  index: number;
  onClick: () => void;
}) => (
  <motion.div
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ delay: index * 0.08 }}
    viewport={{ once: true }}
    whileHover={{ y: -10 }}
    onClick={onClick}
    className="bg-white rounded-2xl shadow-lg cursor-pointer overflow-hidden relative"
  >
    {product.isNew && (
      <span className="absolute top-4 left-4 bg-black text-white text-xs px-3 py-1 rounded-full">
        NEW
      </span>
    )}

    <motion.img
      src={product.image}
      alt={product.name}
      className="h-56 w-full object-cover"
      whileHover={{ scale: 1.06 }}
    />

    <div className="p-5">
      <h3 className="font-semibold text-lg">{product.name}</h3>
      <p className="text-gray-500 text-sm mb-2">{product.category}</p>
      <div className="flex gap-2 items-center">
        <span className="font-bold text-xl">₹{product.price}</span>
        {product.originalPrice && (
          <span className="line-through text-gray-400 text-sm">
            ₹{product.originalPrice}
          </span>
        )}
      </div>
    </div>
  </motion.div>
);

/* =======================
   MAIN PAGE
======================= */
export default function LuxuryProductsPage() {
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState("all");
  const [cartCount] = useState(0);

  const filteredProducts =
    activeCategory === "all"
      ? products
      : products.filter(p => p.category === activeCategory);

  return (
    <>
      <Navbar cartCount={cartCount} onCartClick={() => {}} />

      {/* HERO */}
      <section className="py-28 bg-gradient-to-b from-gray-100 to-white text-center">
        <h1 className="text-5xl font-serif mb-6">
          Luxury Furniture Collection
        </h1>
        <p className="text-gray-600 max-w-xl mx-auto">
          Crafted elegance for modern living & workspaces.
        </p>
      </section>

      {/* CATEGORY FILTER */}
      <section className="py-12">
        <div className="flex flex-wrap justify-center gap-4">
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-6 py-2 rounded-full transition ${
                activeCategory === cat.id
                  ? "bg-black text-white"
                  : "bg-gray-100 hover:bg-gray-200"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </section>

      {/* PRODUCTS */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {filteredProducts.map((p, i) => (
            <ProductCard
              key={p.id}
              product={p}
              index={i}
              onClick={() => navigate(`/product/${p.id}`)}
            />
          ))}
        </div>
      </section>

      <Footer />
    </>
  );
}

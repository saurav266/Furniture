import { useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { products } from "@/data/products";

/* =======================
   PRODUCT PAGE
======================= */
export default function ProductPage() {
  const { id } = useParams();
  const product = products.find(p => p.id === id);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Product not found
      </div>
    );
  }

  return (
    <>
      <Navbar cartCount={0} onCartClick={function (): void {
              throw new Error("Function not implemented.");
          } } />

      {/* ================= HERO PRODUCT SECTION ================= */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">

          {/* IMAGE */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="rounded-3xl overflow-hidden shadow-xl"
          >
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-[500px] object-cover"
            />
          </motion.div>

          {/* DETAILS */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <p className="uppercase tracking-wide text-sm text-gray-500 mb-2">
              {product.category}
            </p>

            <h1 className="text-4xl font-serif mb-4">
              {product.name}
            </h1>

            <p className="text-gray-600 mb-6">
              {product.description}
            </p>

            <div className="flex items-center gap-4 mb-6">
              <span className="text-3xl font-bold">
                ₹{product.price}
              </span>

              {product.originalPrice && (
                <span className="line-through text-gray-400 text-lg">
                  ₹{product.originalPrice}
                </span>
              )}
            </div>

            <div className="flex gap-4">
              <button className="bg-black text-white px-8 py-3 rounded-full hover:scale-105 transition">
                Add to Cart
              </button>
              <button className="border px-8 py-3 rounded-full hover:bg-gray-100 transition">
                Buy Now
              </button>
            </div>

            {/* BADGES */}
            <div className="flex gap-4 mt-8">
              {product.isNew && (
                <span className="bg-black text-white text-xs px-4 py-2 rounded-full">
                  New Arrival
                </span>
              )}
              {product.isFeatured && (
                <span className="bg-gray-100 text-sm px-4 py-2 rounded-full">
                  Featured Product
                </span>
              )}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ================= PRODUCT FEATURES ================= */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-10 text-center">
          {[
            { title: "Premium Materials", desc: "Built with long-lasting high quality materials." },
            { title: "Ergonomic Design", desc: "Designed for comfort and everyday use." },
            { title: "Easy Assembly", desc: "Simple setup with included instructions." },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl p-8 shadow"
            >
              <h3 className="font-semibold text-xl mb-3">
                {item.title}
              </h3>
              <p className="text-gray-600">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ================= PRODUCT DESCRIPTION ================= */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-serif mb-6">
            Product Description
          </h2>
          <p className="text-gray-600 leading-relaxed">
            This product is crafted with attention to detail and superior
            craftsmanship. Ideal for modern homes and professional workspaces,
            it blends functionality with elegant aesthetics, ensuring long-term
            durability and visual appeal.
          </p>
        </div>
      </section>

      {/* ================= TRUST SECTION ================= */}
      <section className="py-20 bg-black text-white">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-4 gap-8 text-center">
          {[
            "Free Delivery",
            "7-Day Easy Returns",
            "Secure Payments",
            "1-Year Warranty",
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <p className="text-lg font-medium">{item}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ================= RELATED PRODUCTS ================= */}
      <section className="py-24">
        <h2 className="text-3xl font-serif text-center mb-12">
          You May Also Like
        </h2>

        <div className="max-w-7xl mx-auto px-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products
            .filter(p => p.id !== product.id)
            .slice(0, 4)
            .map((p, i) => (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl shadow overflow-hidden"
              >
                <img src={p.image} className="h-48 w-full object-cover" />
                <div className="p-4">
                  <h3 className="font-medium">{p.name}</h3>
                  <p className="text-gray-500 text-sm">₹{p.price}</p>
                </div>
              </motion.div>
            ))}
        </div>
      </section>

      <Footer />
    </>
  );
}

import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { ProductGrid } from "@/components/ProductGrid";
import { Footer } from "@/components/Footer";
import { motion } from "framer-motion";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      
      {/* Products Section */}
      <section id="productos" className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-display text-4xl md:text-5xl mb-4">
              <span className="text-gradient-sakura">Nuestros</span>{" "}
              <span className="text-gradient-neon">Productos</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Descubre nuestra colección exclusiva de productos de anime. 
              Figuras de colección, ropa, accesorios y mucho más.
            </p>
          </motion.div>

          <ProductGrid />
        </div>
      </section>

      {/* Categories Section */}
      <section id="categorias" className="py-20 bg-gradient-card">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-display text-4xl md:text-5xl mb-4">
              <span className="text-gradient-neon">Categorías</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { name: "Figuras", emoji: "🎭", color: "from-pink-500/20 to-purple-500/20" },
              { name: "Ropa", emoji: "👕", color: "from-cyan-500/20 to-blue-500/20" },
              { name: "Posters", emoji: "🖼️", color: "from-yellow-500/20 to-orange-500/20" },
              { name: "Accesorios", emoji: "💎", color: "from-green-500/20 to-emerald-500/20" },
            ].map((category, index) => (
              <motion.div
                key={category.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className={`p-8 rounded-2xl bg-gradient-to-br ${category.color} border border-border hover:border-primary/50 transition-all cursor-pointer text-center`}
              >
                <span className="text-5xl mb-4 block">{category.emoji}</span>
                <h3 className="font-semibold text-lg">{category.name}</h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;

import { CartDrawer } from "./CartDrawer";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

export const Navbar = () => {
  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 glass border-b border-primary/20"
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a href="/" className="flex items-center gap-2 group">
            <motion.div
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
            >
              <Sparkles className="h-7 w-7 text-primary" />
            </motion.div>
            <span className="font-display text-xl text-gradient-neon">
              AnimeShop
            </span>
          </a>

          {/* Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <a href="/" className="text-sm font-medium hover:text-primary transition-colors">
              Inicio
            </a>
            <a href="#productos" className="text-sm font-medium hover:text-primary transition-colors">
              Productos
            </a>
            <a href="#categorias" className="text-sm font-medium hover:text-primary transition-colors">
              Categorías
            </a>
          </div>

          {/* Cart */}
          <CartDrawer />
        </div>
      </div>
    </motion.nav>
  );
};

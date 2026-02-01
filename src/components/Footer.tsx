import { Sparkles } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="border-t border-border bg-card/50">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Sparkles className="h-6 w-6 text-primary" />
              <span className="font-display text-xl text-gradient-neon">AnimeShop</span>
            </div>
            <p className="text-muted-foreground text-sm">
              Tu tienda de confianza para productos de anime. 
              Calidad garantizada y envíos a todo el país.
            </p>
          </div>

          {/* Links */}
          <div className="space-y-4">
            <h4 className="font-semibold">Enlaces</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="/" className="hover:text-primary transition-colors">Inicio</a></li>
              <li><a href="#productos" className="hover:text-primary transition-colors">Productos</a></li>
              <li><a href="#categorias" className="hover:text-primary transition-colors">Categorías</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="font-semibold">Contacto</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>📧 contacto@animeshop.com</li>
              <li>📱 WhatsApp disponible</li>
              <li>🚚 Envíos a todo el país</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 text-center text-sm text-muted-foreground">
          <p>© 2024 AnimeShop. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

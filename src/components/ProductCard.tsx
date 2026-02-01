import { ShopifyProduct } from "@/lib/shopify";
import { useCartStore } from "@/stores/cartStore";
import { Button } from "@/components/ui/button";
import { ShoppingCart, Loader2 } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { toast } from "sonner";

interface ProductCardProps {
  product: ShopifyProduct;
  index: number;
}

export const ProductCard = ({ product, index }: ProductCardProps) => {
  const addItem = useCartStore(state => state.addItem);
  const isLoading = useCartStore(state => state.isLoading);
  const { node } = product;
  const firstVariant = node.variants.edges[0]?.node;
  const image = node.images.edges[0]?.node;
  const price = node.priceRange.minVariantPrice;

  const handleAddToCart = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (!firstVariant) return;
    
    await addItem({
      product,
      variantId: firstVariant.id,
      variantTitle: firstVariant.title,
      price: firstVariant.price,
      quantity: 1,
      selectedOptions: firstVariant.selectedOptions || []
    });
    
    toast.success("¡Agregado al carrito!", {
      description: node.title,
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
    >
      <Link to={`/product/${node.handle}`}>
        <div className="group relative bg-gradient-card rounded-xl overflow-hidden border border-border hover:border-primary/50 transition-all duration-300 hover:glow-primary">
          {/* Image */}
          <div className="aspect-square overflow-hidden bg-muted">
            {image ? (
              <img
                src={image.url}
                alt={image.altText || node.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <span className="text-muted-foreground text-4xl">🎌</span>
              </div>
            )}
          </div>

          {/* Overlay gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

          {/* Content */}
          <div className="p-4 space-y-2">
            <h3 className="font-semibold text-lg truncate group-hover:text-primary transition-colors">
              {node.title}
            </h3>
            <p className="text-sm text-muted-foreground line-clamp-2">
              {node.description || "Producto de anime exclusivo"}
            </p>
            <div className="flex items-center justify-between pt-2">
              <span className="text-xl font-bold text-gradient-sakura">
                {price.currencyCode} {parseFloat(price.amount).toLocaleString()}
              </span>
              <Button
                size="sm"
                onClick={handleAddToCart}
                disabled={isLoading || !firstVariant?.availableForSale}
                className="bg-primary hover:bg-primary/90 glow-primary"
              >
                {isLoading ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <ShoppingCart className="h-4 w-4" />
                )}
              </Button>
            </div>
          </div>

          {/* Out of stock badge */}
          {firstVariant && !firstVariant.availableForSale && (
            <div className="absolute top-3 right-3 bg-destructive/90 text-destructive-foreground text-xs px-2 py-1 rounded-full">
              Agotado
            </div>
          )}
        </div>
      </Link>
    </motion.div>
  );
};

import { ShoppingCart, Heart } from "lucide-react";
import { motion } from "motion/react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  character: string;
  suitableFor: string;
  nuance: string;
  size: number;
  description: string;
}

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  onToggleWishlist: (productId: string) => void;
  isInWishlist: boolean;
}

export function ProductCard({ product, onAddToCart, onToggleWishlist, isInWishlist }: ProductCardProps) {
  // Define specific image background styles for each variant
  const getImageBackgroundStyle = () => {
    switch (product.name) {
      case "Élixir d'Ambre":
        // Variant 1: warm amber, brown, and gold tones ONLY
        return "bg-gradient-to-br from-amber-900 via-amber-800 to-yellow-900";
      case "ÉCLAT DE NUIT":
        // Variant 2: dark navy, black, and midnight blue tones ONLY
        return "bg-gradient-to-br from-slate-950 via-blue-950 to-black";
      case "LUMIÈRE BLOOM":
        // Variant 3: soft white, blush pink, and pastel floral tones ONLY
        return "bg-gradient-to-br from-pink-50 via-rose-50 to-white";
      default:
        return "bg-black";
    }
  };

  const imageBgStyle = getImageBackgroundStyle();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="group relative bg-zinc-900 border border-yellow-600/20 rounded-2xl overflow-hidden hover:shadow-2xl hover:shadow-yellow-600/20 hover:border-yellow-600/50 transition-all duration-300"
    >
      {/* Wishlist Button */}
      <button
        onClick={() => onToggleWishlist(product.id)}
        className="absolute top-4 right-4 z-10 p-2 bg-black/80 backdrop-blur-sm rounded-full hover:bg-yellow-600/20 transition-colors shadow-lg"
      >
        <Heart
          className={`w-5 h-5 ${isInWishlist ? "fill-yellow-500 text-yellow-500" : "text-white/50"}`}
        />
      </button>

      {/* Image with specific background */}
      <div className={`relative h-80 overflow-hidden ${imageBgStyle}`}>
        <ImageWithFallback
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="font-serif text-2xl text-white mb-2">{product.name}</h3>
        <p className="text-white/60 text-sm mb-4">{product.description}</p>

        {/* Details */}
        <div className="mb-4 space-y-2 text-sm">
          <div>
            <span className="text-yellow-500/80">Karakter:</span> <span className="text-white/80">{product.character}</span>
          </div>
          <div>
            <span className="text-yellow-500/80">Cocok untuk:</span> <span className="text-white/80">{product.suitableFor}</span>
          </div>
          <div>
            <span className="text-yellow-500/80">Nuansa:</span> <span className="text-white/80">{product.nuance}</span>
          </div>
        </div>

        {/* Price & Add to Cart */}
        <div className="flex items-center justify-between pt-4 border-t border-yellow-600/20">
          <div>
            <p className="text-yellow-500 text-xl">Rp {product.price.toLocaleString("id-ID")}</p>
            <p className="text-white/50 text-xs">{product.size}ml</p>
          </div>
          <button
            onClick={() => onAddToCart(product)}
            className="bg-gradient-to-r from-yellow-600 to-yellow-500 hover:from-yellow-700 hover:to-yellow-600 text-black px-6 py-2.5 rounded-full flex items-center gap-2 transition-all shadow-lg hover:shadow-yellow-600/50"
          >
            <ShoppingCart className="w-4 h-4" />
            <span className="font-medium">Add</span>
          </button>
        </div>
      </div>
    </motion.div>
  );
}
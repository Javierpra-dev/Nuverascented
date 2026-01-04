import { X, ShoppingCart } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { ImageWithFallback } from "./media/ImageWithFallback";
import { Product } from "./ProductCard";

interface WishlistDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: Product[];
  onRemoveFromWishlist: (productId: string) => void;
  onAddToCart: (product: Product) => void;
}

export function WishlistDrawer({ isOpen, onClose, items, onRemoveFromWishlist, onAddToCart }: WishlistDrawerProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 bottom-0 w-full sm:w-[400px] bg-zinc-900 border-l border-yellow-600/20 z-50 flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-yellow-600/20 bg-black/50 backdrop-blur-sm">
              <h2 className="text-xl text-white font-serif">Wishlist</h2>
              <button onClick={onClose} className="text-white/60 hover:text-yellow-500 transition-colors">
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto p-6">
              {items.length === 0 ? (
                <div className="text-center text-white/50 py-12">
                  <p>Your wishlist is empty</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {items.map((item) => (
                    <div key={item.id} className="bg-black/50 backdrop-blur-sm border border-yellow-600/20 rounded-xl p-4 shadow-lg">
                      <div className="flex gap-4 mb-3">
                        <ImageWithFallback
                          src={item.image}
                          alt={item.name}
                          className="w-20 h-20 object-cover rounded-lg"
                        />
                        <div className="flex-1">
                          <h3 className="text-white mb-1 font-serif">{item.name}</h3>
                          <p className="text-yellow-500">Rp {item.price.toLocaleString("id-ID")}</p>
                          <p className="text-white/50 text-xs">{item.size}ml</p>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => {
                            onAddToCart(item);
                            onRemoveFromWishlist(item.id);
                          }}
                          className="flex-1 bg-gradient-to-r from-yellow-600 to-yellow-500 hover:from-yellow-700 hover:to-yellow-600 text-black font-medium py-2 rounded-full flex items-center justify-center gap-2 transition-all shadow-lg"
                        >
                          <ShoppingCart className="w-4 h-4" />
                          <span>Add to Cart</span>
                        </button>
                        <button
                          onClick={() => onRemoveFromWishlist(item.id)}
                          className="px-4 bg-yellow-600/20 hover:bg-yellow-600/30 text-yellow-500 rounded-full transition-colors"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
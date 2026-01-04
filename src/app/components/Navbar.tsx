import { ShoppingBag, Heart, Menu, X } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

interface NavbarProps {
  onCartClick: () => void;
  onWishlistClick: () => void;
  cartItemsCount: number;
  wishlistCount: number;
}

export function Navbar({ onCartClick, onWishlistClick, cartItemsCount, wishlistCount }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setMobileMenuOpen(false);
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/95 backdrop-blur-md border-b border-yellow-600/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="cursor-pointer"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            <h1 className="text-2xl font-serif text-white tracking-wider">
              Nuvera <span className="text-yellow-500">Scented</span>
            </h1>
          </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <button onClick={() => scrollToSection("home")} className="text-white/70 hover:text-yellow-500 transition-colors">
              Home
            </button>
            <button onClick={() => scrollToSection("about")} className="text-white/70 hover:text-yellow-500 transition-colors">
              About
            </button>
            <button onClick={() => scrollToSection("products")} className="text-white/70 hover:text-yellow-500 transition-colors">
              Our Scents
            </button>
            <button onClick={() => scrollToSection("why")} className="text-white/70 hover:text-yellow-500 transition-colors">
              Why Nuvera
            </button>
            <button onClick={() => scrollToSection("testimonials")} className="text-white/70 hover:text-yellow-500 transition-colors">
              Testimonials
            </button>
            <button onClick={() => scrollToSection("contact")} className="text-white/70 hover:text-yellow-500 transition-colors">
              Contact
            </button>
          </div>

          {/* Icons */}
          <div className="flex items-center space-x-4">
            <button
              onClick={onWishlistClick}
              className="relative text-white/70 hover:text-yellow-500 transition-colors p-2"
            >
              <Heart className="w-6 h-6" />
              {wishlistCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-yellow-500 text-black text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                  {wishlistCount}
                </span>
              )}
            </button>
            <button
              onClick={onCartClick}
              className="relative text-white/70 hover:text-yellow-500 transition-colors p-2"
            >
              <ShoppingBag className="w-6 h-6" />
              {cartItemsCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-yellow-500 text-black text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                  {cartItemsCount}
                </span>
              )}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden text-white p-2"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-black/95 border-t border-yellow-600/20"
          >
            <div className="px-4 py-6 space-y-4">
              <button onClick={() => scrollToSection("home")} className="block text-white/70 hover:text-yellow-500 transition-colors w-full text-left">
                Home
              </button>
              <button onClick={() => scrollToSection("about")} className="block text-white/70 hover:text-yellow-500 transition-colors w-full text-left">
                About
              </button>
              <button onClick={() => scrollToSection("products")} className="block text-white/70 hover:text-yellow-500 transition-colors w-full text-left">
                Our Scents
              </button>
              <button onClick={() => scrollToSection("why")} className="block text-white/70 hover:text-yellow-500 transition-colors w-full text-left">
                Why Nuvera
              </button>
              <button onClick={() => scrollToSection("testimonials")} className="block text-white/70 hover:text-yellow-500 transition-colors w-full text-left">
                Testimonials
              </button>
              <button onClick={() => scrollToSection("contact")} className="block text-white/70 hover:text-yellow-500 transition-colors w-full text-left">
                Contact
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
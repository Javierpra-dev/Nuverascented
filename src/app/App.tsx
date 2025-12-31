import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Sparkles, Clock, Heart as HeartIcon, Star, Mail, Instagram, Phone } from "lucide-react";
import { Navbar } from "./components/Navbar";
import { ProductCard, Product } from "./components/ProductCard";
import { TestimonialCard, Testimonial } from "./components/TestimonialCard";
import { CartDrawer, CartItem } from "./components/CartDrawer";
import { WishlistDrawer } from "./components/WishlistDrawer";
import { Footer } from "./components/Footer";
import { ImageWithFallback } from "./components/figma/ImageWithFallback";
import perfumeBottle from "figma:asset/196fc146a89cd4bc39be89f4fb7d81414677c6b2.png";
import eclatDeNuitBottle from "figma:asset/6d69e9183884f4a9a21361a66a52995f8fddd20e.png";
import elixirDAmbreBottle from "figma:asset/215b1d5b8afec64c88eadb695767d697c7e4bde2.png";
import lumiereBloomBottle from "figma:asset/5a0b0b12f95818f1e5664be41775688505637cff.png";

// Products Data - 3 Varian Khusus Wanita
const products: Product[] = [
  {
    id: "1",
    name: "ÉCLAT DE NUIT",
    price: 85000,
    image: eclatDeNuitBottle,
    character: "Sensual, misterius, elegan",
    suitableFor: "Malam hari & acara spesial",
    nuance: "Soft floral dengan sentuhan manis dan hangat",
    size: 30,
    description: "Aroma sensual yang memikat, sempurna untuk momen istimewa di malam hari."
  },
  {
    id: "2",
    name: "Élixir d'Ambre",
    price: 85000,
    image: elixirDAmbreBottle,
    character: "Hangat, classy, dewasa",
    suitableFor: "Wanita elegan & confident",
    nuance: "Amber lembut dengan sentuhan manis",
    size: 30,
    description: "Kehangatan amber yang berkelas, mencerminkan kepercayaan diri wanita modern."
  },
  {
    id: "3",
    name: "LUMIÈRE BLOOM",
    price: 85000,
    image: lumiereBloomBottle,
    character: "Fresh, feminin, ceria",
    suitableFor: "Daily use",
    nuance: "Floral bersih dengan sentuhan lembut",
    size: 30,
    description: "Kesegaran floral yang ringan dan menyegarkan, dirancang untuk menemani aktivitas sehari-hari dengan kesan berkelas."
  }
];

// Testimonials Data
const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Dinda Putri",
    rating: 5,
    comment: "ÉCLAT DE NUIT benar-benar aroma favorit saya! Aromanya tahan lama dan sangat elegan untuk acara malam.",
    product: "ÉCLAT DE NUIT"
  },
  {
    id: "2",
    name: "Alya Rahma",
    rating: 5,
    comment: "Élixir d'Ambre membuat saya merasa lebih percaya diri. Aromanya hangat dan classy, suka banget!",
    product: "Élixir d'Ambre"
  },
  {
    id: "3",
    name: "Zahra Amelia",
    rating: 5,
    comment: "LUMIÈRE BLOOM perfect untuk daily! Fresh dan gak bikin eneg. Harganya juga affordable.",
    product: "LUMIÈRE BLOOM"
  }
];

export default function App() {
  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);

  // Load cart and wishlist from localStorage
  useEffect(() => {
    const savedCart = localStorage.getItem("nuvera-cart");
    const savedWishlist = localStorage.getItem("nuvera-wishlist");
    
    if (savedCart) {
      setCartItems(JSON.parse(savedCart));
    }
    if (savedWishlist) {
      setWishlist(JSON.parse(savedWishlist));
    }
  }, []);

  // Save cart to localStorage
  useEffect(() => {
    localStorage.setItem("nuvera-cart", JSON.stringify(cartItems));
  }, [cartItems]);

  // Save wishlist to localStorage
  useEffect(() => {
    localStorage.setItem("nuvera-wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  const handleAddToCart = (product: Product) => {
    const itemId = product.id;
    const existingItem = cartItems.find(item => item.id === itemId);

    if (existingItem) {
      setCartItems(cartItems.map(item =>
        item.id === itemId ? { ...item, quantity: item.quantity + 1 } : item
      ));
    } else {
      const newItem: CartItem = {
        id: itemId,
        productId: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        size: product.size,
        quantity: 1
      };
      setCartItems([...cartItems, newItem]);
    }
  };

  const handleUpdateQuantity = (id: string, quantity: number) => {
    setCartItems(cartItems.map(item =>
      item.id === id ? { ...item, quantity } : item
    ));
  };

  const handleRemoveItem = (id: string) => {
    setCartItems(cartItems.filter(item => item.id !== id));
  };

  const handleToggleWishlist = (productId: string) => {
    if (wishlist.includes(productId)) {
      setWishlist(wishlist.filter(id => id !== productId));
    } else {
      setWishlist([...wishlist, productId]);
    }
  };

  const wishlistProducts = products.filter(p => wishlist.includes(p.id));
  const totalCartItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar
        onCartClick={() => setCartOpen(true)}
        onWishlistClick={() => setWishlistOpen(true)}
        cartItemsCount={totalCartItems}
        wishlistCount={wishlist.length}
      />

      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
      />

      <WishlistDrawer
        isOpen={wishlistOpen}
        onClose={() => setWishlistOpen(false)}
        items={wishlistProducts}
        onRemoveFromWishlist={handleToggleWishlist}
        onAddToCart={handleAddToCart}
      />

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        {/* Background Image */}
        <div className="absolute inset-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1760113559708-84e7a148ec68?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBwZXJmdW1lJTIwd29tYW4lMjBlbGVnYW50fGVufDF8fHx8MTc2NzAxNzQwOHww&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Hero Background"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/60 to-black" />
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl mb-6 text-white">
              Nuvera <span className="text-yellow-500">Scented</span>
            </h1>
            <p className="text-2xl sm:text-3xl text-yellow-500 mb-4">
              Your Feminine Signature
            </p>
            <p className="text-white/70 max-w-2xl mx-auto mb-12 leading-relaxed">
              Dirancang sebagai ekspresi keanggunan dan karakter, keharuman ini hadir untuk menemani setiap momen.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => document.getElementById("products")?.scrollIntoView({ behavior: "smooth" })}
                className="bg-gradient-to-r from-yellow-600 to-yellow-500 hover:from-yellow-700 hover:to-yellow-600 text-black font-medium px-8 py-4 rounded-full transition-all shadow-lg hover:shadow-yellow-600/50"
              >
                Shop Now
              </button>
              <button
                onClick={() => document.getElementById("products")?.scrollIntoView({ behavior: "smooth" })}
                className="border-2 border-yellow-600/50 hover:border-yellow-500 text-white px-8 py-4 rounded-full transition-all bg-white/5 backdrop-blur-sm hover:bg-white/10"
              >
                Explore Our Scents
              </button>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-6 h-10 border-2 border-yellow-600/50 rounded-full flex items-start justify-center p-2"
          >
            <div className="w-1.5 h-1.5 bg-yellow-500 rounded-full" />
          </motion.div>
        </motion.div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-gradient-to-b from-black to-zinc-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1618264741690-aa782d80f996?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmbG93ZXJzJTIwcGluayUyMGZlbWluaW5lfGVufDF8fHx8MTc2NzAxNzQwOHww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Nuvera Scented"
                className="w-full h-[500px] object-cover rounded-2xl shadow-2xl shadow-yellow-600/10"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <h2 className="font-serif text-4xl sm:text-5xl mb-6 text-white">
                About <span className="text-yellow-500">Nuvera</span>
              </h2>
              <p className="text-white/70 mb-6 leading-relaxed">
                Nuvera Scented hadir sebagai parfum wanita yang mencerminkan keanggunan, 
                kepercayaan diri, dan keunikan setiap perempuan. Kami percaya bahwa setiap 
                wanita memiliki aroma signature yang mendefinisikan dirinya.
              </p>
              <p className="text-white/70 mb-6 leading-relaxed">
                Dengan koleksi parfum yang dirancang khusus untuk wanita, Nuvera Scented 
                menghadirkan aroma feminin yang elegan dan tahan lama. Setiap varian parfum 
                kami diciptakan untuk menemani berbagai momen dalam hidupmu.
              </p>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-yellow-500 rounded-full" />
                  <span className="text-white/80">Feminine scent yang elegan</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-yellow-500 rounded-full" />
                  <span className="text-white/80">Simple luxury yang terjangkau</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-yellow-500 rounded-full" />
                  <span className="text-white/80">Cocok untuk daily & special moment</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="py-24 bg-zinc-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-serif text-4xl sm:text-5xl mb-4 text-white">
              Our <span className="text-yellow-500">Scents</span>
            </h2>
            <p className="text-white/70 max-w-2xl mx-auto">
              Tiga varian parfum wanita pilihan dengan harga terjangkau. 
              Temukan aroma yang paling sesuai dengan kepribadianmu.
            </p>
          </motion.div>

          {/* Products Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={handleAddToCart}
                onToggleWishlist={handleToggleWishlist}
                isInWishlist={wishlist.includes(product.id)}
              />
            ))}
          </div>

          {/* Price Note */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-12 text-center"
          >
            <div className="inline-block bg-gradient-to-r from-yellow-600/20 to-yellow-500/20 border border-yellow-600/30 rounded-2xl px-8 py-4 shadow-xl backdrop-blur-sm">
              <p className="text-white">
                <span className="font-serif text-2xl text-yellow-500">Rp 85.000</span> / 30ml
              </p>
              <p className="text-white/60 text-sm mt-1">Harga spesial untuk semua varian</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Why Nuvera Section */}
      <section id="why" className="py-24 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-serif text-4xl sm:text-5xl mb-4 text-white">
              Why Choose <span className="text-yellow-500">Nuvera Scented</span>
            </h2>
            <p className="text-white/70 max-w-2xl mx-auto">
              Alasan kenapa Nuvera Scented adalah pilihan parfum yang tepat untukmu
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Clock,
                title: "Long Lasting Scent",
                description: "Aroma yang tahan lama menemani aktivitasmu seharian"
              },
              {
                icon: HeartIcon,
                title: "Khusus Parfum Wanita",
                description: "Dirancang khusus dengan aroma feminin yang elegan"
              },
              {
                icon: Sparkles,
                title: "Aroma Feminin & Elegan",
                description: "Keharuman yang mencerminkan keanggunan wanita modern"
              },
              {
                icon: Star,
                title: "Affordable Luxury",
                description: "Kualitas premium dengan harga yang terjangkau"
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-zinc-900 border border-yellow-600/20 rounded-2xl p-8 text-center hover:shadow-2xl hover:shadow-yellow-600/20 hover:border-yellow-600/50 transition-all"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-yellow-600/20 to-yellow-500/20 rounded-full mb-6">
                  <item.icon className="w-8 h-8 text-yellow-500" />
                </div>
                <h3 className="text-xl text-white mb-3">{item.title}</h3>
                <p className="text-white/60 text-sm">{item.description}</p>
              </motion.div>
            ))}
          </div>

          {/* Additional Benefits */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-16 text-center"
          >
            <div className="inline-block bg-gradient-to-r from-yellow-600/10 to-yellow-500/10 border border-yellow-600/30 rounded-2xl px-8 py-6 backdrop-blur-sm">
              <p className="text-white">
                ✨ Cocok untuk segala momen — dari daily use hingga acara spesial
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-24 bg-gradient-to-b from-black to-zinc-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-serif text-4xl sm:text-5xl mb-4 text-white">
              What Our <span className="text-yellow-500">Customers Say</span>
            </h2>
            <p className="text-white/70 max-w-2xl mx-auto">
              Dengarkan pengalaman wanita lain yang telah menemukan signature scent mereka
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <TestimonialCard key={testimonial.id} testimonial={testimonial} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-zinc-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-serif text-4xl sm:text-5xl mb-4 text-white">
              Get In <span className="text-yellow-500">Touch</span>
            </h2>
            <p className="text-white/70">
              Ada pertanyaan? Kami siap membantu kamu menemukan parfum yang sempurna
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="bg-black border border-yellow-600/20 rounded-2xl p-8 shadow-2xl"
          >
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-white/80 mb-2 text-sm">Nama</label>
                  <input
                    type="text"
                    className="w-full bg-zinc-900 border border-yellow-600/20 rounded-xl px-4 py-3 text-white placeholder-white/40 focus:outline-none focus:border-yellow-600/50 transition-colors"
                    placeholder="Nama kamu"
                  />
                </div>
                <div>
                  <label className="block text-white/80 mb-2 text-sm">Email</label>
                  <input
                    type="email"
                    className="w-full bg-zinc-900 border border-yellow-600/20 rounded-xl px-4 py-3 text-white placeholder-white/40 focus:outline-none focus:border-yellow-600/50 transition-colors"
                    placeholder="email@example.com"
                  />
                </div>
              </div>
              <div>
                <label className="block text-white/80 mb-2 text-sm">Pesan</label>
                <textarea
                  rows={6}
                  className="w-full bg-zinc-900 border border-yellow-600/20 rounded-xl px-4 py-3 text-white placeholder-white/40 focus:outline-none focus:border-yellow-600/50 transition-colors resize-none"
                  placeholder="Tulis pesan kamu..."
                />
              </div>
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-yellow-600 to-yellow-500 hover:from-yellow-700 hover:to-yellow-600 text-black font-medium py-3 rounded-full transition-all shadow-lg hover:shadow-yellow-600/50"
              >
                Kirim Pesan
              </button>
            </form>

            {/* Contact Info */}
            <div className="mt-8 pt-8 border-t border-yellow-600/20">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-yellow-600/20 to-yellow-500/20 rounded-full flex items-center justify-center">
                    <Mail className="w-5 h-5 text-yellow-500" />
                  </div>
                  <div>
                    <p className="text-white/50 text-xs">Email</p>
                    <p className="text-white text-sm">nuveeracented@gmail.com</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-yellow-600/20 to-yellow-500/20 rounded-full flex items-center justify-center">
                    <Phone className="w-5 h-5 text-yellow-500" />
                  </div>
                  <div>
                    <p className="text-white/50 text-xs">Phone</p>
                    <p className="text-white text-sm">+62 814-1225-7190</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-yellow-600/20 to-yellow-500/20 rounded-full flex items-center justify-center">
                    <Instagram className="w-5 h-5 text-yellow-500" />
                  </div>
                  <div>
                    <p className="text-white/50 text-xs">Instagram</p>
                    <p className="text-white text-sm">nuvera.scented</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
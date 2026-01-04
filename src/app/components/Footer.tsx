import { Instagram, Mail, Phone } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-black border-t border-yellow-600/20 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Logo & Description */}
          <div>
            <h2 className="text-2xl font-serif text-white tracking-wider mb-4">
              Nuvera <span className="text-yellow-500">Scented</span>
            </h2>
            <p className="text-white/60 text-sm">
              Luxury Scent for Timeless Femininity
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <a href="#about" className="text-white/60 hover:text-yellow-500 transition-colors text-sm">
                  About Us
                </a>
              </li>
              <li>
                <a href="#products" className="text-white/60 hover:text-yellow-500 transition-colors text-sm">
                  Our Scents
                </a>
              </li>
              <li>
                <a href="#why" className="text-white/60 hover:text-yellow-500 transition-colors text-sm">
                  Why Nuvera
                </a>
              </li>
              <li>
                <a href="#contact" className="text-white/60 hover:text-yellow-500 transition-colors text-sm">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-white/60 text-sm">
                <Mail className="w-4 h-4 text-yellow-500" />
                <span>nuveeracented@gmail.com</span>
              </li>
              <li className="flex items-center gap-2 text-white/60 text-sm">
                <Phone className="w-4 h-4 text-yellow-500" />
                <span>+62 814-1225-7190</span>
              </li>
              <li className="flex items-center gap-2 text-white/60 text-sm">
                <Instagram className="w-4 h-4 text-yellow-500" />
                <a href="https://instagram.com/nuvera.scented" target="_blank" rel="noopener noreferrer" className="hover:text-yellow-500 transition-colors">
                  @nuvera.scented
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-yellow-600/20 pt-8 text-center">
          <p className="text-white/50 text-sm">
            © {new Date().getFullYear()} Nuvera Scented. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
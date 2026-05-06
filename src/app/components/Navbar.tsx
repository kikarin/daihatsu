import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router';
import { Menu, X, Phone } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  const whatsappNumber = '6281297000660';
  const whatsappMessage = 'Halo, saya tertarik dengan produk Daihatsu';
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white shadow-md' : 'bg-white/95 backdrop-blur-sm'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 lg:h-20">
          <Link to="/" className="flex items-center gap-2">
            <img src="/LOGO.png" alt="Logo" className="w-48 h-40 -ml-4" />
          </Link>

          <div className="hidden lg:flex items-center gap-8">
            <Link
              to="/"
              className="text-foreground hover:text-primary transition-colors font-medium"
            >
              Beranda
            </Link>

            <Link
              to="/cars"
              className="text-foreground hover:text-primary transition-colors font-medium"
            >
              Mobil
            </Link>

            <Link
              to="/sales"
              className="text-foreground hover:text-primary transition-colors font-medium"
            >
              Penjualan
            </Link>

            <Link
              to="/contact"
              className="text-foreground hover:text-primary transition-colors font-medium"
            >
              Kontak
            </Link>
          </div>

          <div className="hidden lg:flex items-center gap-3">
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 bg-accent text-white rounded-lg hover:bg-accent/90 transition-colors font-medium"
            >
              <FaWhatsapp className="w-5 h-5" />
              <span>Chat via WhatsApp</span>
            </a>
          </div>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-foreground"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-border">
          <div className="px-4 py-4 space-y-4">
            <Link to="/" className="block py-2 text-foreground hover:text-primary font-medium">
              Beranda
            </Link>

            <Link to="/cars" className="block py-2 text-foreground hover:text-primary font-medium">
              Mobil
            </Link>

            <Link
              to="/sales"
              className="block py-2 text-foreground hover:text-primary font-medium"
            >
              Penjualan
            </Link>

            <Link
              to="/contact"
              className="block py-2 text-foreground hover:text-primary font-medium"
            >
              Kontak
            </Link>

            <div className="pt-4 border-t border-border space-y-3">
              <a
                href="tel:+6281297000660"
                className="flex items-center gap-2 px-4 py-3 rounded-lg border border-border hover:border-primary transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span>Call: +62 812-9700-0660</span>
              </a>
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-3 bg-accent text-white rounded-lg hover:bg-accent/90 transition-colors font-medium justify-center"
              >
                <FaWhatsapp className="w-5 h-5" />
                <span>Chat Sekarang</span>
              </a>
            </div>
          </div>
        </div>
      )}

    </nav>
  );
}

import React from 'react';
import { Link } from 'react-router';
import { FaWhatsapp, FaInstagram, FaFacebook, FaYoutube } from 'react-icons/fa';
import { MapPin, Phone, Mail } from 'lucide-react';
import { vehicleCategories } from '../data/cars';

export default function Footer() {
  const whatsappNumber = '62812-9700-0660';
  const whatsappMessage = 'Halo, saya tertarik dengan produk Daihatsu';
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <footer className="bg-secondary text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          <div>
            <img src="/LOGO.png" alt="Logo" className="w-48 h-40 -ml-4" />
            <p className="text-gray-300 mb-4">
              Dealer resmi Daihatsu terpercaya di Indonesia. Melayani penjualan, servis, dan spare parts dengan pelayanan terbaik.
            </p>
            <div className="flex gap-3">
              <a href="https://www.facebook.com/share/1Dn9o9Kptn/" className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-primary transition-colors">
                <FaFacebook className="w-5 h-5" />
              </a>
              <a href="https://www.instagram.com/rieval_daihatsu_bogor/" className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-primary transition-colors">
                <FaInstagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Produk</h3>
            <ul className="space-y-2">
              {vehicleCategories.map((category) => (
                <li key={category.value}>
                  <Link to={category.path} className="text-gray-300 hover:text-white transition-colors">
                    {category.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Perusahaan</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-gray-300 hover:text-white transition-colors">
                  Beranda
                </Link>
              </li>
              <li>
                <Link to="/cars" className="text-gray-300 hover:text-white transition-colors">
                  Mobil
                </Link>
              </li>
              <li>
                <Link to="/sales" className="text-gray-300 hover:text-white transition-colors">
                  Sales
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-300 hover:text-white transition-colors">
                  Kontak
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Hubungi Kami</h3>
            <ul className="space-y-3">
              <li className="flex gap-3 text-gray-300">
                <MapPin className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <span>Jl. Sudirman No. 123, Jakarta Pusat, DKI Jakarta 10220</span>
              </li>
              <li className="flex gap-3 text-gray-300">
                <Phone className="w-5 h-5 flex-shrink-0" />
                <a href="tel:+6281297000660" className="hover:text-white transition-colors">
                  +62 812-9700-0660
                </a>
              </li>
              <li className="flex gap-3 text-gray-300">
                <Mail className="w-5 h-5 flex-shrink-0" />
                <a href="mailto:reivalyovanny12@gmail.com" className="hover:text-white transition-colors">
                  reivalyovanny12@gmail.com
                </a>
              </li>
            </ul>
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 flex items-center gap-2 px-4 py-2 bg-accent rounded-lg hover:bg-accent/90 transition-colors font-medium inline-flex"
            >
              <FaWhatsapp className="w-5 h-5" />
              <span>Chat via WhatsApp</span>
            </a>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-8 text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} Rival Yovanny. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

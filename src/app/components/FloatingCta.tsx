import React from 'react';
import { X } from 'lucide-react';

export default function FloatingCta() {
  const [isVisible, setIsVisible] = React.useState(true);
  const whatsappNumber = '6281297000660';
  const whatsappMessage = 'Halo, saya ingin konsultasi dan penawaran Daihatsu';
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-4 right-4 z-[60] sm:bottom-6 sm:right-6">
      <button
        type="button"
        onClick={() => setIsVisible(false)}
        className="absolute -top-2 -right-2 z-10 w-8 h-8 rounded-full bg-black text-white flex items-center justify-center shadow-lg hover:scale-105 transition-transform"
        aria-label="Tutup CTA"
      >
        <X className="w-5 h-5" />
      </button>

      <a
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        className="group block"
        aria-label="Hubungi sales via WhatsApp"
      >
        <div className="relative">
          <img
            src="/cta/cta.png"
            alt="Hubungi Sales"
            className="w-[180px] sm:w-[220px] h-auto drop-shadow-xl transition-transform group-hover:scale-105"
          />
          <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-accent text-white px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold shadow-md border border-white/40">
            Hubungi
          </div>
        </div>
      </a>
    </div>
  );
}

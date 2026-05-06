import React from 'react';
import { Link } from 'react-router';
import { ChevronLeft } from 'lucide-react';
import { certificateGalleryImages } from '../data/certificateGallery';

export default function SalesCertificates() {
  const [activePhotoIndex, setActivePhotoIndex] = React.useState<number | null>(null);

  const closePhotoModal = () => setActivePhotoIndex(null);

  const showPrevPhoto = () => {
    if (activePhotoIndex === null) return;
    setActivePhotoIndex(
      (activePhotoIndex - 1 + certificateGalleryImages.length) % certificateGalleryImages.length
    );
  };

  const showNextPhoto = () => {
    if (activePhotoIndex === null) return;
    setActivePhotoIndex((activePhotoIndex + 1) % certificateGalleryImages.length);
  };

  React.useEffect(() => {
    if (activePhotoIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        setActivePhotoIndex(
          (prev) =>
            prev === null ? prev : (prev - 1 + certificateGalleryImages.length) % certificateGalleryImages.length
        );
      }

      if (event.key === 'ArrowRight') {
        event.preventDefault();
        setActivePhotoIndex((prev) => (prev === null ? prev : (prev + 1) % certificateGalleryImages.length));
      }

      if (event.key === 'Escape') {
        event.preventDefault();
        closePhotoModal();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activePhotoIndex]);

  return (
    <div className="min-h-screen bg-white pt-20 lg:pt-24">
      <div className="bg-secondary text-white py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            to="/sales"
            className="inline-flex items-center gap-2 mb-4 text-gray-200 hover:text-white"
          >
            <ChevronLeft className="w-4 h-4" />
            Kembali ke Penjualan
          </Link>
          <h1 className="text-3xl lg:text-5xl font-bold mb-4">Galeri Sertifikat Prestasi</h1>
          <p className="text-lg text-gray-200">
            Dokumentasi sertifikat dan penghargaan sales consultant
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {certificateGalleryImages.map((image, index) => (
            <button
              type="button"
              key={image}
              onClick={() => setActivePhotoIndex(index)}
              className="rounded-lg overflow-hidden border border-border bg-muted text-left"
            >
              <img
                src={image}
                alt={`Sertifikat ${index + 1}`}
                loading="lazy"
                decoding="async"
                className="w-full aspect-[4/3] object-cover"
              />
            </button>
          ))}
        </div>
      </div>

      {activePhotoIndex !== null && (
        <div
          className="fixed inset-0 z-[80] bg-black/80 flex items-center justify-center p-4"
          onClick={closePhotoModal}
        >
          <div className="relative w-full max-w-6xl" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              onClick={closePhotoModal}
              className="absolute top-3 right-3 z-10 bg-white/90 text-foreground rounded-full w-10 h-10 flex items-center justify-center font-bold"
            >
              x
            </button>
            <button
              type="button"
              onClick={showPrevPhoto}
              className="absolute left-3 top-1/2 -translate-y-1/2 z-10 bg-white/90 text-foreground rounded-full w-10 h-10 flex items-center justify-center font-bold"
            >
              ‹
            </button>
            <img
              src={certificateGalleryImages[activePhotoIndex]}
              alt={`Sertifikat ${activePhotoIndex + 1}`}
              className="w-full max-h-[85vh] object-contain rounded-xl"
            />
            <button
              type="button"
              onClick={showNextPhoto}
              className="absolute right-3 top-1/2 -translate-y-1/2 z-10 bg-white/90 text-foreground rounded-full w-10 h-10 flex items-center justify-center font-bold"
            >
              ›
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

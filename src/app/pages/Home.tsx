import React, { useState, useEffect } from 'react';
import { Link } from 'react-router';
import { FaWhatsapp } from 'react-icons/fa';
import { ChevronRight, ChevronLeft } from 'lucide-react';
import CarCard from '../components/CarCard';
import { cars, vehicleCategories, CarCategory } from '../data/cars';
import { salesGalleryImages } from '../data/salesGallery';

const categoryContent: Record<CarCategory, { description: string; image: string }> = {
  Hatchback: {
    description: 'Compact and fuel-efficient',
    image: 'https://medias.astra-daihatsu.id/sys-master-media/h32/h37/8802025504798'
  },
  Commercial: {
    description: 'For your business needs',
    image: 'https://daihatsubatamkepri.com/wp-content/uploads/2019/05/granmax-pickup.jpg'
  },
  MPV: {
    description: 'Family cars with spacious interior',
    image: 'https://imgcdn.oto.com/large/gallery/exterior/7/65/daihatsu-luxio-front-angle-high-view-661232.jpg'
  },
  SUV: {
    description: 'Powerful and adventurous vehicles',
    image: 'https://medias.astra-daihatsu.id/sys-master-media/hcf/h28/8849270931486'
  }
};

const heroSlides = [
  {
    image: 'https://medias.astra-daihatsu.id/sys-master-media/hcf/h28/8849270931486',
    title: 'Wujudkan Impian Berkendara Anda Bersama Daihatsu',
    subtitle: 'Dealer resmi Daihatsu dengan koleksi lengkap, harga terbaik, dan pelayanan profesional.'
  },
  {
    image: 'https://www.daihatsulampungpusat.com/file/xenia2021-s-01.jpg',
    title: 'MPV Terbaik Untuk Keluarga Indonesia',
    subtitle: 'Xenia dan Sigra - Kenyamanan maksimal dengan harga terjangkau.'
  },
  {
    image: 'https://medias.astra-daihatsu.id/sys-master-media/h32/h37/8802025504798',
    title: 'Hatchback Stylish untuk Mobilitas Kota',
    subtitle: 'Ayla dan Sirion hadir dengan desain modern dan fitur kekinian.'
  },
  {
    image: 'https://daihatsubatamkepri.com/wp-content/uploads/2019/05/granmax-pickup.jpg',
    title: 'Partner Andal untuk Kebutuhan Komersial',
    subtitle: 'Granmax Pick Up dan Blindvan siap dukung operasional bisnis Anda.'
  }
];

const salesGalleryPreview = salesGalleryImages.slice(0, 6);

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const featuredCars = cars.slice(0, 6);
  const whatsappNumber = '62812';
  const whatsappMessage = 'Halo, saya tertarik dengan produk Daihatsu';
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  };

  return (
    <div className="min-h-screen bg-white">
      <section className="relative h-[600px] lg:h-[700px] bg-gradient-to-r from-secondary to-secondary/90 overflow-hidden">
        {heroSlides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentSlide ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <img
              src={slide.image}
              alt={slide.title}
              className="w-full h-full object-cover opacity-20"
            />
          </div>
        ))}

        <div className="absolute inset-0 bg-gradient-to-r from-secondary/80 to-secondary/40"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
          <div className="max-w-2xl text-white">
            <h1 className="text-4xl lg:text-6xl font-bold mb-6 transition-all duration-500">
              {heroSlides[currentSlide].title}
            </h1>
            <p className="text-lg lg:text-xl mb-8 text-gray-200 transition-all duration-500">
              {heroSlides[currentSlide].subtitle}
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/cars"
                className="px-8 py-4 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors font-medium text-center inline-flex items-center justify-center gap-2"
              >
                Lihat Semua Mobil
                <ChevronRight className="w-5 h-5" />
              </Link>
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 bg-accent text-white rounded-lg hover:bg-accent/90 transition-colors font-medium text-center inline-flex items-center justify-center gap-2"
              >
                <FaWhatsapp className="w-5 h-5" />
                Konsultasi Gratis
              </a>
            </div>
          </div>
        </div>

        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full flex items-center justify-center transition-colors text-white"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full flex items-center justify-center transition-colors text-white"
        >
          <ChevronRight className="w-6 h-6" />
        </button>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2">
          {heroSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-2 h-2 rounded-full transition-all ${
                index === currentSlide ? 'bg-white w-8' : 'bg-white/50'
              }`}
            />
          ))}
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Kategori Kendaraan
            </h2>
            <p className="text-muted-foreground text-lg">
              Pilih kategori sesuai kebutuhan Anda
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {vehicleCategories.map((category) => (
              <Link
                key={category.value}
                to={category.path}
                className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-border hover:border-primary"
              >
                <div className="aspect-[4/3] overflow-hidden bg-muted relative">
                  <img
                    src={categoryContent[category.value].image}
                    alt={category.label}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-xl font-semibold text-white mb-1">
                      {category.label}
                    </h3>
                    <p className="text-white/80 text-sm">{categoryContent[category.value].description}</p>
                  </div>
                </div>
                <div className="p-4 bg-white border-t border-border">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">
                      View Models
                    </span>
                    <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
                Mobil Pilihan
              </h2>
              <p className="text-muted-foreground text-lg">
                Koleksi terbaru dengan fitur terlengkap
              </p>
            </div>
            <Link
              to="/cars"
              className="hidden md:flex items-center gap-2 text-primary hover:gap-3 transition-all font-medium"
            >
              View All
              <ChevronRight className="w-5 h-5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {featuredCars.map((car) => (
              <CarCard key={car.id} car={car} />
            ))}
          </div>

          <div className="mt-8 text-center md:hidden">
            <Link
              to="/cars"
              className="inline-flex items-center gap-2 text-primary hover:gap-3 transition-all font-medium"
            >
              View All Cars
              <ChevronRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold mb-6">
                Promo Spesial Bulan Ini
              </h2>
              <ul className="space-y-4 mb-8">
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                  </div>
                  <div>
                    <div className="font-semibold">DP Ringan Mulai 10 Juta</div>
                    <div className="text-white/80">Untuk semua tipe kendaraan</div>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                  </div>
                  <div>
                    <div className="font-semibold">Bunga 0% untuk 1 Tahun</div>
                    <div className="text-white/80">Syarat dan ketentuan berlaku</div>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                  </div>
                  <div>
                    <div className="font-semibold">Gratis Aksesoris</div>
                    <div className="text-white/80">Senilai jutaan rupiah</div>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                  </div>
                  <div>
                    <div className="font-semibold">Trade-In Harga Terbaik</div>
                    <div className="text-white/80">Tukar tambah mobil lama Anda</div>
                  </div>
                </li>
              </ul>
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-4 bg-white text-primary rounded-lg hover:bg-gray-100 transition-colors font-medium"
              >
                <FaWhatsapp className="w-5 h-5" />
                Tanya Promo Sekarang
              </a>
            </div>
            <div className="hidden md:block">
              <img
                src="https://daihatsu-palopo.com/wp-content/uploads/2024/02/rocky.jpg"
                alt="Special Offers"
                className="rounded-xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Dokumentasi Penjualan
            </h2>
            <p className="text-muted-foreground text-lg">
              Momen serah terima dan penjualan unit Daihatsu kepada pelanggan
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mb-10">
            {salesGalleryPreview.map((image, index) => (
              <div
                key={image}
                className="bg-white rounded-xl p-2 shadow-sm border border-border"
              >
                <img
                  src={image}
                  alt={`Dokumentasi penjualan ${index + 1}`}
                  className="w-full aspect-[4/3] object-cover rounded-lg"
                />
              </div>
            ))}
          </div>
          <div className="text-center">
            <Link
              to="/sales/gallery"
              className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors font-medium"
            >
              Lihat Semua Foto Penjualan
              <ChevronRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-secondary text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6">
            Siap Untuk Memiliki Daihatsu Impian Anda?
          </h2>
          <p className="text-lg text-gray-200 mb-8">
            Hubungi sales kami sekarang untuk konsultasi gratis dan penawaran terbaik
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/sales"
              className="px-8 py-4 bg-white text-secondary rounded-lg hover:bg-gray-100 transition-colors font-medium inline-flex items-center justify-center gap-2"
            >
              Hubungi Sales
            </Link>
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 bg-accent text-white rounded-lg hover:bg-accent/90 transition-colors font-medium inline-flex items-center justify-center gap-2"
            >
              <FaWhatsapp className="w-5 h-5" />
              Chat WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router';
import { FaWhatsapp } from 'react-icons/fa';
import { ChevronLeft, Phone } from 'lucide-react';
import CarCard from '../components/CarCard';
import { getCar, getRelatedCars } from '../data/cars';

export default function CarDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const car = getCar(id || '');

  const [selectedImage, setSelectedImage] = useState(0);
  const [isImageModalOpen, setIsImageModalOpen] = useState(false);
  const [downPayment, setDownPayment] = useState(Math.round(car ? car.priceNumeric * 0.2 : 0));
  const [tenorMonths, setTenorMonths] = useState(60);
  const [interestRate, setInterestRate] = useState(6.5);

  if (!car) {
    return (
      <div className="min-h-screen bg-muted pt-20 flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">🚗</div>
          <h2 className="text-2xl font-bold text-foreground mb-4">Car Not Found</h2>
          <p className="text-muted-foreground mb-6">
            The car you're looking for doesn't exist
          </p>
          <Link
            to="/cars"
            className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors font-medium"
          >
            <ChevronLeft className="w-5 h-5" />
            Back to Cars
          </Link>
        </div>
      </div>
    );
  }

  const images = car.images && car.images.length > 0 ? car.images : [car.image];
  const showPrevImage = () => {
    setSelectedImage((prev) => (prev - 1 + images.length) % images.length);
  };
  const showNextImage = () => {
    setSelectedImage((prev) => (prev + 1) % images.length);
  };

  useEffect(() => {
    if (!isImageModalOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        showPrevImage();
      }

      if (event.key === 'ArrowRight') {
        event.preventDefault();
        showNextImage();
      }

      if (event.key === 'Escape') {
        event.preventDefault();
        setIsImageModalOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isImageModalOpen, images.length]);

  const relatedCars = getRelatedCars(car.id, car.category);
  const loanAmount = Math.max(car.priceNumeric - downPayment, 0);
  const monthlyInterestRate = interestRate / 100 / 12;
  const estimatedInstallment = monthlyInterestRate > 0
    ? (loanAmount * monthlyInterestRate) / (1 - Math.pow(1 + monthlyInterestRate, -tenorMonths))
    : loanAmount / Math.max(tenorMonths, 1);

  const whatsappNumber = '6281297000660';
  const whatsappMessage = `Halo, saya tertarik dengan ${car.name}. Bisa minta informasi lebih lanjut?`;
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;
  const offerMessage = `Halo, saya ingin minta penawaran ${car.name}.
OTR: ${car.price}
DP: Rp${downPayment.toLocaleString('id-ID')}
Tenor: ${tenorMonths} bulan
Estimasi cicilan: Rp${Math.round(estimatedInstallment).toLocaleString('id-ID')}/bulan`;
  const offerLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(offerMessage)}`;

  return (
    <div className="min-h-screen bg-white pt-20 lg:pt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-6 font-medium"
        >
          <ChevronLeft className="w-5 h-5" />
          Back
        </button>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 mb-12">
          <div>
            <button
              type="button"
              onClick={() => setIsImageModalOpen(true)}
              className="bg-muted rounded-xl overflow-hidden mb-4 block w-full"
            >
              <img
                src={images[selectedImage]}
                alt={car.name}
                className="w-full aspect-[4/3] object-cover"
              />
            </button>
            <div className="grid grid-cols-4 gap-3">
              {images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`rounded-lg overflow-hidden border-2 transition-colors ${
                    selectedImage === index ? 'border-primary' : 'border-border'
                  }`}
                >
                  <img
                    src={image}
                    alt={`${car.name} ${index + 1}`}
                    className="w-full aspect-square object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="mb-4">
              <span className="inline-block px-3 py-1 bg-primary/10 text-primary rounded-full font-medium">
                {car.categoryLabel || car.category}
              </span>
            </div>

            <h1 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              {car.name}
            </h1>

            <p className="text-muted-foreground text-lg mb-6">{car.description}</p>

            <div className="bg-primary/5 rounded-xl p-6 mb-8">
              <div className="text-sm text-muted-foreground mb-1">Starting from</div>
              <div className="text-4xl font-bold text-primary mb-4">{car.price}</div>
              <div className="text-sm text-muted-foreground">
                *Harga dapat berubah sewaktu-waktu
              </div>
            </div>

            <div className="space-y-3 mb-8">
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full px-6 py-4 bg-accent text-white rounded-lg hover:bg-accent/90 transition-colors font-medium"
              >
                <FaWhatsapp className="w-5 h-5" />
                Chat via WhatsApp
              </a>
              <a
                href="tel:+6281297000660"
                className="flex items-center justify-center gap-2 w-full px-6 py-4 border-2 border-secondary text-secondary rounded-lg hover:bg-secondary hover:text-white transition-colors font-medium"
              >
                <Phone className="w-5 h-5" />
                Call: +62 812-9700-0660
              </a>
            </div>

            <div className="bg-muted rounded-xl p-6">
              <h3 className="font-semibold text-foreground mb-4">Spesifikasi Cepat</h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <div className="text-sm text-muted-foreground mb-1">Mesin</div>
                  <div className="font-medium text-foreground">{car.specs.engine}</div>
                </div>
                <div>
                  <div className="text-sm text-muted-foreground mb-1">Transmisi</div>
                  <div className="font-medium text-foreground">{car.specs.transmission}</div>
                </div>
                <div>
                  <div className="text-sm text-muted-foreground mb-1">Kursi</div>
                  <div className="font-medium text-foreground">{car.specs.seats}</div>
                </div>
                <div>
                  <div className="text-sm text-muted-foreground mb-1">Jenis Bahan Bakar</div>
                  <div className="font-medium text-foreground">{car.specs.fuel}</div>
                </div>
                <div>
                  <div className="text-sm text-muted-foreground mb-1">Daya</div>
                  <div className="font-medium text-foreground">{car.specs.power}</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-border p-6 lg:p-8 mb-12">
          <h2 className="text-2xl font-bold text-foreground mb-6">Spesifikasi</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold text-foreground mb-4">Mesin & Performansi</h3>
              <div className="space-y-3">
                <div className="flex justify-between py-2 border-b border-border">
                  <span className="text-muted-foreground">Jenis Mesin</span>
                  <span className="font-medium text-foreground">{car.specs.engine}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-border">
                  <span className="text-muted-foreground">Transmisi</span>
                  <span className="font-medium text-foreground">{car.specs.transmission}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-border">
                  <span className="text-muted-foreground">Daya Output</span>
                  <span className="font-medium text-foreground">{car.specs.power}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-border">
                  <span className="text-muted-foreground">Jenis Bahan Bakar</span>
                  <span className="font-medium text-foreground">{car.specs.fuel}</span>
                </div>
              </div>
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-4">Kapasitas</h3>
              <div className="space-y-3">
                <div className="flex justify-between py-2 border-b border-border">
                  <span className="text-muted-foreground">Kapasitas Kursi</span>
                  <span className="font-medium text-foreground">{car.specs.seats}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-border p-6 lg:p-8 mb-12">
          <h2 className="text-2xl font-bold text-foreground mb-6">Simulasi Kredit</h2>
          <div className="grid lg:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <label className="text-sm text-muted-foreground mb-1 block">Harga OTR</label>
                <div className="font-semibold text-foreground">{car.price}</div>
              </div>
              <div>
                <label className="text-sm text-muted-foreground mb-1 block">Down Payment (DP)</label>
                <input
                  type="number"
                  min={0}
                  max={car.priceNumeric}
                  value={downPayment}
                  onChange={(e) => setDownPayment(Number(e.target.value) || 0)}
                  className="w-full px-4 py-2 bg-muted border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <div>
                <label className="text-sm text-muted-foreground mb-1 block">Tenor (bulan)</label>
                <select
                  value={tenorMonths}
                  onChange={(e) => setTenorMonths(Number(e.target.value))}
                  className="w-full px-4 py-2 bg-muted border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  {[12, 24, 36, 48, 60].map((month) => (
                    <option key={month} value={month}>{month} bulan</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-sm text-muted-foreground mb-1 block">Bunga per tahun (%)</label>
                <input
                  type="number"
                  min={0}
                  step={0.1}
                  value={interestRate}
                  onChange={(e) => setInterestRate(Number(e.target.value) || 0)}
                  className="w-full px-4 py-2 bg-muted border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
            </div>

            <div className="bg-muted rounded-xl p-5 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Plafon kredit</span>
                  <span className="font-medium text-foreground">Rp{loanAmount.toLocaleString('id-ID')}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Tenor</span>
                  <span className="font-medium text-foreground">{tenorMonths} bulan</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Bunga</span>
                  <span className="font-medium text-foreground">{interestRate}% / tahun</span>
                </div>
                <div className="pt-3 border-t border-border">
                  <div className="text-sm text-muted-foreground mb-1">Estimasi cicilan per bulan</div>
                  <div className="text-2xl font-bold text-primary">
                    Rp{Math.round(estimatedInstallment).toLocaleString('id-ID')}
                  </div>
                </div>
              </div>
              <a
                href={offerLink}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center justify-center gap-2 w-full px-5 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors font-medium"
              >
                <FaWhatsapp className="w-5 h-5" />
                Minta Penawaran
              </a>
            </div>
          </div>
        </div>

        {car.detailedSpecs?.dimensions && car.detailedSpecs.dimensions.length > 0 && (
          <div className="bg-white rounded-xl border border-border p-6 lg:p-8 mb-12">
            <h2 className="text-2xl font-bold text-foreground mb-6">Dimensi</h2>
            <div className="grid md:grid-cols-2 gap-4">
              {car.detailedSpecs.dimensions.map((item) => (
                <div key={item.label} className="flex justify-between py-2 border-b border-border">
                  <span className="text-muted-foreground">{item.label}</span>
                  <span className="font-medium text-foreground">{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {car.detailedSpecs?.chassis && car.detailedSpecs.chassis.length > 0 && (
          <div className="bg-white rounded-xl border border-border p-6 lg:p-8 mb-12">
            <h2 className="text-2xl font-bold text-foreground mb-6">Chassis</h2>
            <div className="grid md:grid-cols-2 gap-4">
              {car.detailedSpecs.chassis.map((item) => (
                <div key={item.label} className="flex justify-between py-2 border-b border-border">
                  <span className="text-muted-foreground">{item.label}</span>
                  <span className="font-medium text-foreground">{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {car.detailedSpecs?.engineDetails && car.detailedSpecs.engineDetails.length > 0 && (
          <div className="bg-white rounded-xl border border-border p-6 lg:p-8 mb-12">
            <h2 className="text-2xl font-bold text-foreground mb-6">Mesin</h2>
            <div className="grid md:grid-cols-2 gap-4">
              {car.detailedSpecs.engineDetails.map((item) => (
                <div key={item.label} className="flex justify-between py-2 border-b border-border">
                  <span className="text-muted-foreground">{item.label}</span>
                  <span className="font-medium text-foreground">{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {relatedCars.length > 0 && (
          <div>
            <h2 className="text-2xl lg:text-3xl font-bold text-foreground mb-8">
              Lebih Banyak Model {car.category} Lainnya
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {relatedCars.map((relatedCar) => (
                <CarCard key={relatedCar.id} car={relatedCar} />
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="sticky bottom-0 lg:hidden bg-white border-t border-border p-4 shadow-lg">
        <a
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 w-full px-6 py-4 bg-accent text-white rounded-lg hover:bg-accent/90 transition-colors font-medium"
        >
          <FaWhatsapp className="w-5 h-5" />
          Chat via WhatsApp
        </a>
      </div>

      {isImageModalOpen && (
        <div
          className="fixed inset-0 z-[70] bg-black/80 flex items-center justify-center p-4"
          onClick={() => setIsImageModalOpen(false)}
        >
          <div className="relative w-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              onClick={() => setIsImageModalOpen(false)}
              className="absolute top-3 right-3 bg-white/90 text-foreground rounded-full w-10 h-10 flex items-center justify-center font-bold"
            >
              ×
            </button>
            <img
              src={images[selectedImage]}
              alt={`${car.name} preview`}
              className="w-full max-h-[85vh] object-contain rounded-xl"
            />
          </div>
        </div>
      )}
    </div>
  );
}

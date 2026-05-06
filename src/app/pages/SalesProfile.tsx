import React from 'react';
import { Link } from 'react-router';
import { FaWhatsapp } from 'react-icons/fa';
import { Phone, Mail, Award, Users, Calendar } from 'lucide-react';
import { salesGalleryImages } from '../data/salesGallery';
import { certificateGalleryImages } from '../data/certificateGallery';

const salesPerson = {
  name: 'Muhammad Rieval Yovanny',
  role: 'Senior Sales Consultant',
  experience: '9 Tahun Penjualan',
  image: 'public/profile.png',
  phone: '+62 812-9700-0660',
  email: 'rievalyovanny12@gmail.com',
  whatsapp: '6281297000660',
  bio: 'Berpengalaman lebih dari 9 tahun di industri otomotif, khususnya penjualan Daihatsu. Siap membantu Anda menemukan mobil impian dengan pelayanan terbaik dan profesional.',
  specializations: [
    'Konsultasi Pemilihan Mobil',
    'Perhitungan Kredit & Leasing',
    'Trade-In & Tukar Tambah',
    'After-Sales Service',
    'Promo & Special Offers',
    'Test Drive Arrangement'
  ],
  testimonials: []
};

export default function SalesProfile() {
  const whatsappMessage = `Halo Pak ${salesPerson.name}, saya ingin konsultasi mengenai produk Daihatsu`;
  const whatsappLink = `https://wa.me/${salesPerson.whatsapp}?text=${encodeURIComponent(whatsappMessage)}`;
  const previewLimit = 6;
  const displayedPhotos = salesGalleryImages.slice(0, previewLimit);
  const displayedCertificates = certificateGalleryImages.slice(0, previewLimit);

  return (
    <div className="min-h-screen bg-white pt-20 lg:pt-24">
      <div className="bg-secondary text-white py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl lg:text-5xl font-bold mb-4">Temui Sales Consultant Anda</h1>
          <p className="text-lg text-gray-200">
            Konsultasi ekspert untuk perjalanan pembelian mobil Anda
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-lg border border-border overflow-hidden sticky top-24">
              <div className="aspect-[3/4] bg-muted">
                <img
                  src={salesPerson.image}
                  alt={salesPerson.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-6">
                <h2 className="text-2xl font-bold text-foreground mb-1">
                  {salesPerson.name}
                </h2>
                <p className="text-primary font-medium mb-2">{salesPerson.role}</p>
                <div className="flex items-center gap-2 text-muted-foreground mb-6">
                  <Calendar className="w-4 h-4" />
                  <span>{salesPerson.experience} Pengalaman</span>
                </div>

                <div className="space-y-3 mb-6">
                  <a
                    href={whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 w-full px-4 py-3 bg-accent text-white rounded-lg hover:bg-accent/90 transition-colors font-medium"
                  >
                    <FaWhatsapp className="w-5 h-5" />
                    Chat Sekarang
                  </a>

                  <a
                    href={`mailto:${salesPerson.email}`}
                    className="flex items-center justify-center gap-2 w-full px-4 py-3 border-2 border-border text-foreground rounded-lg hover:bg-muted transition-colors font-medium"
                  >
                    <Mail className="w-5 h-5" />
                    Email
                  </a>
                </div>

                <div className="pt-6 border-t border-border">
                  <h3 className="font-semibold text-foreground mb-3">Info Kontak</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Phone className="w-4 h-4 flex-shrink-0" />
                      <span>{salesPerson.phone}</span>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Mail className="w-4 h-4 flex-shrink-0" />
                      <span className="break-all">{salesPerson.email}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white rounded-xl shadow-sm border border-border p-6 lg:p-8">
              <h2 className="text-2xl font-bold text-foreground mb-4">Tentang Saya</h2>
              <p className="text-muted-foreground leading-relaxed">{salesPerson.bio}</p>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-border p-6 lg:p-8">
              <div className="flex items-center gap-2 mb-6">
                <Award className="w-6 h-6 text-primary" />
                <h2 className="text-2xl font-bold text-foreground">Prestasi</h2>
              </div>
              <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4">
                {displayedCertificates.map((image, index) => (
                  <div
                    key={image}
                    className="rounded-lg overflow-hidden border border-border bg-muted text-left"
                  >
                    <img
                      src={image}
                      alt={`Sertifikat ${index + 1}`}
                      loading="lazy"
                      decoding="async"
                      className="w-full aspect-[4/3] object-cover"
                    />
                  </div>
                ))}
              </div>
              <div className="mt-6 text-center">
                <Link
                  to="/sales/certificates"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors font-medium"
                >
                  View All Sertifikat
                </Link>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-border p-6 lg:p-8">
              <div className="flex items-center gap-2 mb-6">
                <Users className="w-6 h-6 text-primary" />
                <h2 className="text-2xl font-bold text-foreground">Layanan</h2>
              </div>
              <div className="grid md:grid-cols-2 gap-3">
                {salesPerson.specializations.map((spec, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <div className="w-2 h-2 bg-primary rounded-full"></div>
                    </div>
                    <span className="text-foreground">{spec}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-border p-6 lg:p-8">
              <h2 className="text-2xl font-bold text-foreground mb-6">
                Foto Penjualan Mobil
              </h2>
              <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4">
                {displayedPhotos.map((image, index) => (
                  <div
                    key={image}
                    className="rounded-lg overflow-hidden border border-border bg-muted text-left"
                  >
                    <img
                      src={image}
                      alt={`Foto penjualan ${index + 1}`}
                      loading="lazy"
                      decoding="async"
                      className="w-full aspect-[4/3] object-cover"
                    />
                  </div>
                ))}
              </div>
              <div className="mt-6 text-center">
                <Link
                  to="/sales/gallery"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors font-medium"
                >
                  View All
                </Link>
              </div>
            </div>

            <div className="bg-primary text-white rounded-xl p-6 lg:p-8 text-center">
              <h2 className="text-2xl lg:text-3xl font-bold mb-4">
                Siap Menemukan Mobil Impian Anda?
              </h2>
              <p className="text-lg text-white/90 mb-6">
                Hubungi saya sekarang untuk konsultasi gratis dan penawaran terbaik
              </p>
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-4 bg-white text-primary rounded-lg hover:bg-gray-100 transition-colors font-medium"
              >
                <FaWhatsapp className="w-5 h-5" />
                Chat Sekarang
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

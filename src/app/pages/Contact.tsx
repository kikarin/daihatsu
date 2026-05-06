import { useState } from 'react';
import { FaWhatsapp } from 'react-icons/fa';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const whatsappNumber = '6281297000660';
  const whatsappMessage = 'Halo, saya ingin bertanya mengenai produk Daihatsu';
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = `Halo, saya ${formData.name}.\n\nSubjek: ${formData.subject}\n\n${formData.message}\n\nKontak:\nEmail: ${formData.email}\nPhone: ${formData.phone}`;
    const link = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(link, '_blank');
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="min-h-screen bg-white pt-20 lg:pt-24">
      <div className="bg-secondary text-white py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl lg:text-5xl font-bold mb-4">Hubungi Kami</h1>
          <p className="text-lg text-gray-200">
            Kami ada di sini untuk membantu Anda. Hubungi kami sekarang.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-sm border border-border p-6 lg:p-8">
              <h2 className="text-2xl font-bold text-foreground mb-6">Kirimkan Pesan ke Kami</h2>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block mb-2 text-foreground">
                      Nama Lengkap <span className="text-primary">*</span>
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="John Doe"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block mb-2 text-foreground">
                      Alamat Email <span className="text-primary">*</span>
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="phone" className="block mb-2 text-foreground">
                      Nomor Telepon <span className="text-primary">*</span>
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="+62 812-3456-7890"
                    />
                  </div>

                  <div>
                    <label htmlFor="subject" className="block mb-2 text-foreground">
                      Subjek <span className="text-primary">*</span>
                    </label>
                    <select
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    >
                      <option value="">Pilih Subjek</option>
                      <option value="Product Inquiry">Permintaan Produk</option>
                      <option value="Test Drive">Permintaan Test Drive</option>
                      <option value="Price Quote">Penawaran Harga</option>
                      <option value="Service">Layanan & Perawatan</option>
                      <option value="Trade-In">Permintaan Trade-In</option>
                      <option value="Other">Lainnya</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block mb-2 text-foreground">
                    Pesan <span className="text-primary">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="w-full px-4 py-3 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                    placeholder="Berikan tahu kami bagaimana kami dapat membantu Anda..."
                  />
                </div>

                <button
                  type="submit"
                  className="flex items-center gap-2 px-8 py-4 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors font-medium"
                >
                  <Send className="w-5 h-5" />
                  Kirim via WhatsApp
                </button>
              </form>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-sm border border-border p-6">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-2">Kunjungi Showroom Kami</h3>
                  <p className="text-muted-foreground">
                    Jl. Raya Cikarang No. 123<br />
                    Cikarang<br />
                    Bekasi 17530<br />
                    Indonesia
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-2">Hubungi Kami</h3>
                  <a
                    href="tel:+6281297000660"
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    +62 812-9700-0660
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Mail className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-2">Email Kami</h3>
                  <a
                    href="mailto:reivalyovanny12@gmail.com"
                    className="text-muted-foreground hover:text-primary transition-colors break-all"
                  >
                    reivalyovanny12@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Clock className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-2">Jam Operasional</h3>
                  <div className="text-muted-foreground space-y-1">
                    <p>24 jam setiap hari</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-accent text-white rounded-xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                  <FaWhatsapp className="w-7 h-7" />
                </div>
                <div>
                  <h3 className="font-semibold">Respon Cepat via WhatsApp</h3>
                  <p className="text-sm text-white/80">Tersedia 24/7</p>
                </div>
              </div>
              <p className="mb-4 text-white/90">
                Butuh bantuan segera? Chat dengan kami via WhatsApp untuk respon lebih cepat!
              </p>
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full px-4 py-3 bg-white text-accent rounded-lg hover:bg-gray-100 transition-colors font-medium"
              >
                <FaWhatsapp className="w-5 h-5" />
                Chat via WhatsApp
              </a>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-border overflow-hidden">
              <div className="aspect-video bg-muted">
                <img
                  src="https://images.unsplash.com/photo-1524813686514-a57563d77965?w=600&q=80"
                  alt="Map"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-4">
                <a
                  href="https://maps.google.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:text-primary/80 font-medium flex items-center gap-2"
                >
                  <MapPin className="w-4 h-4" />
                  Dapatkan Rute Ke Showroom Kami
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

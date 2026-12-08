import React, { useState } from "react";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageCircle,
  ExternalLink,
  Send,
  CheckCircle2,
} from "lucide-react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    service: "Sewa Forklift / Reach Truck",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const waText = `Halo, saya ${formData.name}${
      formData.company ? ` dari ${formData.company}` : ""
    }.\nLayanan: ${formData.service}\nEmail: ${formData.email}\nNo. HP: ${
      formData.phone
    }\nPesan: ${formData.message}`;

    const waUrl = `https://wa.me/628118501708?text=${encodeURIComponent(
      waText,
    )}`;
    window.open(waUrl, "_blank", "noopener,noreferrer");
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header Section */}
      <section className="bg-[#0B192C] text-white py-14 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <span className="inline-block py-1 px-3 rounded-full bg-blue-500/20 text-blue-300 text-sm font-semibold tracking-wider uppercase mb-3">
            Hubungi Kami
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
            Contact Us
          </h1>
          <p className="mt-3 text-slate-300 max-w-2xl text-base sm:text-lg">
            Konsultasikan kebutuhan sewa forklift, sewa reach truck, maupun
            layanan perawatan armada Anda bersama tim kami.
          </p>
        </div>
      </section>

      {/* Main Content: Map (Kiri) + Company Info (Kanan) */}
      <section className="max-w-7xl mx-auto py-14 px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl shadow-md border border-slate-100 overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            {/* Kolom Kiri: Google Maps Embed */}
            <div className="w-full min-h-[360px] lg:min-h-[460px] bg-slate-200 relative">
              <iframe
                title="Lokasi Kantor & Gudang"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.711303060812!2d106.7336!3d-6.1694!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNsKwMTAnMDkuOCJTIDEwNsKwNDQnMDEuMCJF!5e0!3m2!1sid!2sid!4v1700000000000"
                className="w-full h-full border-0 absolute inset-0"
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>

            {/* Kolom Kanan: Detail Kontak Perusahaan */}
            <div className="p-8 sm:p-10 lg:p-12 flex flex-col justify-center">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B192C] uppercase tracking-wide mb-2">
                ZOWELL FORKLIFT INDONESIA
              </h2>
              <p className="text-sm text-slate-500 mb-6">
                Pusat Sewa Forklift, Reach Truck & Material Handling Equipment
              </p>

              <hr className="border-slate-200 mb-6" />

              <div className="space-y-4 text-slate-700">
                <div>
                  <p className="font-bold text-lg text-slate-900">
                    Olan Hermawan
                  </p>
                  <p className="text-sm text-slate-500">
                    Sales & Rental Representative
                  </p>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold">Phone : </span>
                    <a
                      href="tel:08159327170"
                      className="hover:text-blue-600 transition-colors"
                    >
                      08159327170
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MessageCircle className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold">Whatsapp 24 jam : </span>
                    <a
                      href="https://wa.me/628118501708"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-green-700 font-medium hover:underline"
                    >
                      08118501708
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold">Email : </span>
                    <a
                      href="mailto:info@zowellforkliftindonesia.com"
                      className="text-blue-600 hover:underline break-all"
                    >
                      info@zowellforkliftindonesia.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                  <div>
                    <a
                      href="https://maps.google.com/?q=Kasana+Gudang+Puri+Cengkareng+Jakarta+Barat"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-blue-600 font-semibold hover:underline"
                    >
                      Buka di Google Maps
                      <ExternalLink className="w-4 h-4" />
                    </a>
                    <p className="text-sm text-slate-500 mt-0.5">
                      Jl. Raya Pondok Randu, Rw. Buaya, Kec. Cengkareng, Kota
                      Jakarta Barat, DKI Jakarta 11740
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 pt-1">
                  <Clock className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-slate-900">
                      Jam Operasional :
                    </p>
                    <p className="text-slate-600">
                      Senin s/d Jumat jam 08.30 s/d 17.30
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Form Permintaan Penawaran / Inquiry */}
        <div className="mt-12 bg-white rounded-2xl shadow-md border border-slate-100 p-8 sm:p-10">
          <div className="max-w-3xl">
            <h3 className="text-2xl font-bold text-slate-900 mb-2">
              Kirim Permintaan Penawaran
            </h3>
            <p className="text-slate-600 mb-8">
              Isi formulir di bawah ini untuk mendapatkan estimasi harga sewa
              atau pembelian unit forklift sesuai kebutuhan proyek Anda.
            </p>
          </div>

          {submitted && (
            <div className="mb-6 p-4 rounded-xl bg-green-50 border border-green-200 text-green-800 flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0" />
              <span>
                Pesan Anda telah diteruskan ke WhatsApp tim kami. Kami akan
                segera menghubungi Anda kembali.
              </span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-sm font-semibold text-slate-700 mb-2"
                >
                  Nama Lengkap *
                </label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Masukkan nama Anda"
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-company"
                  className="block text-sm font-semibold text-slate-700 mb-2"
                >
                  Nama Perusahaan
                </label>
                <input
                  id="contact-company"
                  type="text"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  placeholder="PT / CV Anda"
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-sm font-semibold text-slate-700 mb-2"
                >
                  Email *
                </label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="nama@perusahaan.com"
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-phone"
                  className="block text-sm font-semibold text-slate-700 mb-2"
                >
                  Nomor Telepon / WhatsApp *
                </label>
                <input
                  id="contact-phone"
                  type="tel"
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="0812xxxxxxxx"
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-service"
                className="block text-sm font-semibold text-slate-700 mb-2"
              >
                Jenis Layanan / Unit yang Dibutuhkan
              </label>
              <select
                id="contact-service"
                name="service"
                value={formData.service}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="Sewa Forklift / Reach Truck">
                  Sewa Forklift / Reach Truck
                </option>
                <option value="Penjualan Forklift Baru">
                  Penjualan Forklift Baru
                </option>
                <option value="Service Berkala & Kontrak Service">
                  Service Berkala & Kontrak Service
                </option>
                <option value="Spare Part Original">Spare Part Original</option>
                <option value="Trade In Unit">Trade In Unit</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-sm font-semibold text-slate-700 mb-2"
              >
                Detail Kebutuhan *
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows="4"
                required
                value={formData.message}
                onChange={handleChange}
                placeholder="Tuliskan kapasitas tonase, tinggi angkat, durasi sewa, atau lokasi proyek..."
                className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              ></textarea>
            </div>

            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-3.5 rounded-xl transition-colors shadow-sm cursor-pointer"
            >
              <Send className="w-4 h-4" />
              Kirim Pesan via WhatsApp
            </button>
          </form>
        </div>
      </section>
    </div>
  );
};

export default Contact;

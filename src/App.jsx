import React, { useEffect, useState } from "react";
import Header from "./components/layout/Header";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import Home from "./pages/Home";
import Product from "./pages/Product";
import ProductDetailPage from "./pages/ProductDetailPage";
import OurServicesPage from "./pages/OurServices";
import Contact from "./pages/Contact";
import {
  Truck,
  Wrench,
  Settings,
  RefreshCw,
  FileCheck,
  ShoppingCart,
  ArrowRight,
  PhoneCall,
} from "lucide-react";

const servicesData = [
  {
    id: 1,
    title: "Penjualan Forklift Baru",
    description:
      "Menyediakan berbagai tipe forklift elektrik Zowell (Reach Truck, Stacker, Pallet Mover, VNA, Towing Tractor) dengan garansi resmi.",
    image: `${import.meta.env.BASE_URL}images/products/Zowell Reach Truck FRA - 1.jpg`,
    icon: ShoppingCart,
    isDark: false,
  },
  {
    id: 2,
    title: "Rental Forklift",
    description:
      "Layanan sewa forklift & reach truck harian, bulanan, hingga kontrak tahunan dengan unit prima siap operasional untuk kebutuhan gudang dan industri.",
    image: `${import.meta.env.BASE_URL}images/products/Zowell Electric Stacker XE Series - 1.jpg`,
    icon: Truck,
    isDark: true,
  },
  {
    id: 3,
    title: "Service Berkala",
    description:
      "Perawatan rutin dan inspeksi menyeluruh oleh teknisi berpengalaman untuk menjaga performa baterai lithium-ion dan sistem hidrolik tetap optimal.",
    image: `${import.meta.env.BASE_URL}images/products/Zowell Man Down VNA - 1.jpg`,
    icon: Wrench,
    isDark: false,
  },
  {
    id: 4,
    title: "Spare Part Original",
    description:
      "Ketersediaan suku cadang asli dan komponen elektrikal Zowell yang terjamin kualitasnya untuk meminimalkan downtime operasional.",
    image: `${import.meta.env.BASE_URL}images/products/Zowell Reach Truck Pantograph RRE 115 - 1.png`,
    icon: Settings,
    isDark: true,
  },
  {
    id: 5,
    title: "Trade In",
    description:
      "Program tukar tambah unit forklift lama Anda dengan unit forklift elektrik terbaru dengan penawaran harga terbaik dan proses cepat.",
    image: `${import.meta.env.BASE_URL}images/products/Zowell Electric Towing Tractor - 1.jpg`,
    icon: RefreshCw,
    isDark: false,
  },
  {
    id: 6,
    title: "Kontrak Service",
    description:
      "Solusi pemeliharaan terencana jangka panjang dengan prioritas kunjungan teknisi, laporan berkala, dan efisiensi biaya perawatan armada.",
    image: `${import.meta.env.BASE_URL}images/products/pallet-mover - 1.jpg`,
    icon: FileCheck,
    isDark: true,
  },
];

const OurServices = ({ onNavigateContact, onNavigateProduct }) => {
  const goToContact = () => {
    if (onNavigateContact) {
      onNavigateContact();
    } else {
      window.location.hash = "#/contact";
    }
  };

  const goToProduct = () => {
    if (onNavigateProduct) {
      onNavigateProduct();
    } else {
      window.location.hash = "#/products";
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header / Banner Section */}
      <section className="bg-[#0B192C] text-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <span className="inline-block py-1 px-3 rounded-full bg-blue-500/20 text-blue-300 text-sm font-semibold tracking-wider uppercase mb-3">
            Layanan Kami
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4">
            Our Services
          </h1>
          <p className="max-w-2xl mx-auto text-slate-300 text-base sm:text-lg">
            Solusi lengkap sewa forklift, sewa reach truck, penjualan unit baru,
            hingga perawatan dan suku cadang resmi untuk mendukung kelancaran
            logistik Anda.
          </p>
        </div>
      </section>

      {/* 6 Services Alternating Grid */}
      <section className="max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicesData.map((service) => {
            const IconComponent = service.icon;
            return (
              <div
                key={service.id}
                className={`rounded-2xl p-8 shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl flex flex-col justify-between ${
                  service.isDark
                    ? "bg-[#0B192C] text-white border border-slate-800"
                    : "bg-white text-slate-900 border border-slate-100"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-bold leading-snug">
                      {service.title}
                    </h2>
                    <div
                      className={`p-3 rounded-xl shrink-0 ${
                        service.isDark
                          ? "bg-white/10 text-blue-400"
                          : "bg-blue-50 text-blue-600"
                      }`}
                    >
                      <IconComponent className="w-6 h-6" />
                    </div>
                  </div>

                  {/* Thumbnail Image */}
                  <div className="w-full h-48 mb-6 overflow-hidden rounded-xl bg-slate-200">
                    <img
                      src={encodeURI(service.image)}
                      alt={service.title}
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                      loading="lazy"
                    />
                  </div>

                  <p
                    className={`text-sm sm:text-base leading-relaxed mb-6 ${
                      service.isDark ? "text-slate-300" : "text-slate-600"
                    }`}
                  >
                    {service.description}
                  </p>
                </div>

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={goToContact}
                    className={`inline-flex items-center gap-2 text-sm font-semibold transition-colors cursor-pointer bg-transparent border-0 p-0 ${
                      service.isDark
                        ? "text-blue-400 hover:text-blue-300"
                        : "text-blue-600 hover:text-blue-700"
                    }`}
                  >
                    <span>Konsultasi Layanan</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto pb-20 px-4 sm:px-6 lg:px-8">
        <div className="bg-blue-600 rounded-2xl p-8 sm:p-12 text-white flex flex-col lg:flex-row items-center justify-between gap-8 shadow-lg">
          <div className="text-center lg:text-left">
            <h3 className="text-2xl sm:text-3xl font-bold mb-2">
              Butuh Penawaran Sewa Forklift atau Reach Truck?
            </h3>
            <p className="text-blue-100 text-base max-w-2xl">
              Hubungi tim spesialis kami untuk mendapatkan rekomendasi unit yang
              sesuai dengan kapasitas beban dan ketinggian rak gudang Anda.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-4 shrink-0">
            <button
              type="button"
              onClick={goToContact}
              className="inline-flex items-center gap-2 bg-white text-blue-700 hover:bg-blue-50 font-semibold px-6 py-3.5 rounded-xl transition-colors shadow-sm cursor-pointer"
            >
              <PhoneCall className="w-5 h-5" />
              <span>Hubungi Kami</span>
            </button>
            <button
              type="button"
              onClick={goToProduct}
              className="inline-flex items-center gap-2 bg-blue-700 hover:bg-blue-800 text-white border border-blue-400/40 font-semibold px-6 py-3.5 rounded-xl transition-colors cursor-pointer"
            >
              <span>Lihat Katalog Unit</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default function App() {
  const getPageFromHash = () => {
    const hash = window.location.hash.toLowerCase();

    if (hash.startsWith("#/product/")) return "product-detail";
    if (hash.startsWith("#/products") || hash.startsWith("#/product"))
      return "product";
    if (hash.startsWith("#/services")) return "services";
    if (hash.startsWith("#/contact")) return "contact";
    return "home";
  };

  const [currentPage, setCurrentPage] = useState(getPageFromHash);
  const [selectedProductSlug, setSelectedProductSlug] = useState("");

  useEffect(() => {
    if (!window.location.hash) {
      window.history.replaceState(null, "", "#/");
    }

    const handleHashChange = () => {
      const nextPage = getPageFromHash();
      setCurrentPage(nextPage);

      if (nextPage === "product-detail") {
        setSelectedProductSlug(
          decodeURIComponent(window.location.hash.split("/").pop() || ""),
        );
      }

      window.scrollTo({ top: 0, behavior: "smooth" });
    };

    handleHashChange();
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  const handleNavigate = (page, sectionId = null) => {
    const routes = {
      home: "#/",
      product: "#/products",
      "product-detail": "#/product",
      services: "#/services",
      contact: "#/contact",
    };

    if (page === "home" && sectionId) {
      window.location.hash = `#/${sectionId}`;
    } else {
      window.location.hash = routes[page] || "#/";
    }
  };

  const handleNavigateDetail = (product) => {
    setSelectedProductSlug(product.slug);
    window.location.hash = `#/product/${encodeURIComponent(product.slug)}`;
  };

  const renderPage = () => {
    if (currentPage === "product-detail") {
      return (
        <ProductDetailPage
          productIdentifier={selectedProductSlug}
          onBackToCatalog={(category) => handleNavigate("product", category)}
          onNavigateHome={() => handleNavigate("home")}
          onGoToContact={() => handleNavigate("contact")}
        />
      );
    }

    if (currentPage === "product") {
      return (
        <Product
          onNavigateDetail={handleNavigateDetail}
          onNavigateHome={() => handleNavigate("home")}
        />
      );
    }

    if (currentPage === "services") return <OurServicesPage />;
    if (currentPage === "contact") return <Contact />;
    return <Home />;
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <Navbar currentPage={currentPage} onNavigate={handleNavigate} />
      {renderPage()}
      <Footer />
    </div>
  );
}
```[cite: 2]

Tinggal *copy-paste* dan timpa isi `App.jsx` kamu dengan kode di atas, lalu *commit* dan *push* ke GitHub.

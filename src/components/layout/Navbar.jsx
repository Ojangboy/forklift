import { useState } from "react";

/**
 * Main Navbar from Stitch Template
 */
export default function Navbar({ currentPage = "home", onNavigate }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isProductSection =
    currentPage === "product" || currentPage === "product-detail";

  const handleNavClick = (page, sectionId = null) => {
    setMobileMenuOpen(false);
    onNavigate?.(page, sectionId);
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-sm w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        <button
          type="button"
          className="flex items-center gap-3 group cursor-pointer"
          onClick={() => handleNavClick("home")}
        >
          <img
            alt="SewaForklift Logo"
            className="h-11 w-auto object-contain rounded"
            src="https://lh3.googleusercontent.com/aida/AEtjO1WruDBx3B-OYCikInvG3lLNwEHXwB31ipW60oAUYZ2lVl1Otu37GxJxY6PqHsMq8RW-2Yfkmfx2j1-qJ1fEdMXvdWOKSG5mPPXHmX7vqXz9O1aXsS_O8CGZGYJ12hflxbtXsGkGR3sSqLqpiRj1yCNZi0bcA9a8hxl8M_b2cMDEfPCi7pi6XBqWzXshATBqLKxl0NpU-R3kz-d-duiWvwxz19I7mnNFMjQB9Q-5H__KaWPJ3IQrKkLrrWY"
          />
          <span className="font-display font-bold text-xl tracking-tight text-[#0b152d] leading-none group-hover:text-[#f97316] transition-colors">
            Sewa<span className="text-[#f97316]">Forklift</span>
          </span>
        </button>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-[#0b152d]">
          <button
            type="button"
            className={`transition-colors hover:text-[#f97316] cursor-pointer ${
              currentPage === "home" ? "text-[#f97316]" : ""
            }`}
            onClick={() => handleNavClick("home")}
          >
            Home
          </button>
          <button
            type="button"
            className={`transition-colors hover:text-[#f97316] cursor-pointer ${
              isProductSection ? "text-[#f97316]" : ""
            }`}
            onClick={() => handleNavClick("product")}
          >
            Product
          </button>
          <button
            type="button"
            className={`transition-colors hover:text-[#f97316] cursor-pointer ${
              currentPage === "services" ? "text-[#f97316]" : ""
            }`}
            onClick={() => handleNavClick("services")}
          >
            Our Services
          </button>
          <button
            type="button"
            className={`transition-colors hover:text-[#f97316] cursor-pointer ${
              currentPage === "contact" ? "text-[#f97316]" : ""
            }`}
            onClick={() => handleNavClick("contact")}
          >
            Contact
          </button>
        </nav>

        {/* Action Button */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            className="inline-flex items-center gap-2 bg-[#f97316] hover:bg-[#ea580c] text-white text-sm font-semibold px-5 py-2.5 rounded-lg shadow-sm hover:shadow transition-all duration-150 active:scale-[0.99] cursor-pointer"
            onClick={() => handleNavClick("contact")}
          >
            <span className="material-symbols-outlined text-[18px]">chat</span>
            <span>Hubungi Kami</span>
          </button>

          {/* Mobile Hamburger */}
          <button
            type="button"
            className="md:hidden p-2 rounded-lg text-[#0b152d] hover:bg-slate-100"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <span className="material-symbols-outlined text-2xl">
              {mobileMenuOpen ? "close" : "menu"}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 px-4 pt-2 pb-6 space-y-3 shadow-lg">
          <button
            type="button"
            className={`block w-full text-left text-sm font-semibold hover:text-[#f97316] py-2 cursor-pointer ${
              currentPage === "home" ? "text-[#f97316]" : "text-[#0b152d]"
            }`}
            onClick={() => handleNavClick("home")}
          >
            Home
          </button>
          <button
            type="button"
            className={`block w-full text-left text-sm font-semibold hover:text-[#f97316] py-2 cursor-pointer ${
              isProductSection ? "text-[#f97316]" : "text-[#0b152d]"
            }`}
            onClick={() => handleNavClick("product")}
          >
            Product
          </button>
          <button
            type="button"
            className={`block w-full text-left text-sm font-semibold hover:text-[#f97316] py-2 cursor-pointer ${
              currentPage === "services" ? "text-[#f97316]" : "text-[#0b152d]"
            }`}
            onClick={() => handleNavClick("services")}
          >
            Our Services
          </button>
          <button
            type="button"
            className={`block w-full text-left text-sm font-semibold hover:text-[#f97316] py-2 cursor-pointer ${
              currentPage === "contact" ? "text-[#f97316]" : "text-[#0b152d]"
            }`}
            onClick={() => handleNavClick("contact")}
          >
            Contact
          </button>
        </div>
      )}
    </header>
  );
}

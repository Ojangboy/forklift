import { useMemo, useState } from 'react';
import ProductCategory from '../components/product/ProductCategory';
import ProductGrid from '../components/product/ProductGrid';
import { CATEGORIES, PRODUCTS } from '../data/products';

export default function Product({
  initialCategory = 'all',
  onNavigateDetail,
  onNavigateHome
}) {
  const [activeCategory, setActiveCategory] = useState(initialCategory);
  const [searchQuery, setSearchQuery] = useState('');

  // Hitung jumlah produk per kategori secara otomatis untuk badge di sidebar
  const productCounts = useMemo(() => {
    const counts = { all: PRODUCTS.length };
    PRODUCTS.forEach((item) => {
      counts[item.category] = (counts[item.category] || 0) + 1;
    });
    return counts;
  }, []);

  const currentCategory =
    CATEGORIES.find((cat) => cat.id === activeCategory) || CATEGORIES[0];

  const handleResetFilter = () => {
    setActiveCategory('all');
    setSearchQuery('');
  };

  // Siap dihubungkan ke halaman detail produk nantinya
  const handleViewDetail = (product) => {
    if (onNavigateDetail) {
      onNavigateDetail(product);
      return;
    }

    // Persiapan navigasi berbasis URL hash jika belum memakai React Router
    window.location.hash = `#/product/${product.slug}`;
  };

  return (
    <main className="flex-1 w-full bg-white pb-16">
      {/* Header Judul & Breadcrumb */}
      <section className="bg-[#f1f5fa] border-b border-slate-200 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-display text-3xl sm:text-4xl font-bold uppercase tracking-tight text-[#0b152d]">
            Products
          </h1>
          <nav
            aria-label="Breadcrumb"
            className="mt-2 flex items-center justify-center gap-1.5 text-xs sm:text-sm text-slate-500"
          >
            <a
              href="#"
              onClick={(e) => {
                if (onNavigateHome) {
                  e.preventDefault();
                  onNavigateHome();
                }
              }}
              className="hover:text-[#f97316] transition-colors"
            >
              Home
            </a>
            <span className="material-symbols-outlined text-[16px]">
              chevron_right
            </span>
            <span className="text-[#0b152d] font-medium">
              {currentCategory.label}
            </span>
          </nav>
        </div>
      </section>

      {/* Konten Utama: Sidebar Kiri + Grid Produk Kanan */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Sidebar Kiri */}
          <div className="lg:col-span-3 space-y-6">
            <ProductCategory
              categories={CATEGORIES}
              activeCategory={activeCategory}
              onChangeCategory={setActiveCategory}
              productCounts={productCounts}
            />

            {/* Kartu Info Konsultasi di bawah sidebar (senada dengan tema Navy project) */}
            <div className="hidden lg:block bg-[#0b152d] text-white rounded-xl p-5 border border-[#132042] shadow-sm">
              <div className="w-10 h-10 rounded-full bg-[#f97316]/20 text-[#f97316] flex items-center justify-center mb-3">
                <span className="material-symbols-outlined text-[22px]">
                  support_agent
                </span>
              </div>
              <h2 className="font-display font-bold text-base mb-1.5">
                Butuh Rekomendasi Unit?
              </h2>
              <p className="text-xs text-slate-300 leading-relaxed mb-4">
                Konsultasikan tinggi rak, lebar lorong, dan kapasitas beban gudang Anda dengan tim ahli kami.
              </p>
              <a
                href="https://wa.me/6281199887722"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center w-full gap-2 bg-[#f97316] hover:bg-[#ea580c] text-white text-xs font-bold py-2.5 px-4 rounded-lg transition-colors"
              >
                <span>Hubungi Spesialis</span>
                <span className="material-symbols-outlined text-[16px]">
                  arrow_forward
                </span>
              </a>
            </div>
          </div>

          {/* Area Kanan: Deskripsi Kategori + Filter Bar + Grid 3 Kolom */}
          <div className="lg:col-span-9 space-y-6">
            {/* Kotak Deskripsi Kategori */}
            <div className="bg-[#f1f5fa] border border-slate-200 rounded-xl p-5">
              <h2 className="font-display font-bold text-lg text-[#0b152d] mb-1">
                {currentCategory.label}
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                {currentCategory.description}
              </p>
            </div>

            {/* Toolbar Filter & Pencarian */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2 border-b border-slate-200">
              <div className="flex items-center gap-2 text-sm text-slate-600">
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#f97316] text-white">
                  <span className="material-symbols-outlined text-[18px]">
                    grid_view
                  </span>
                </span>
                <span>
                  Menampilkan kategori:{' '}
                  <strong className="text-[#0b152d]">
                    {currentCategory.label}
                  </strong>
                </span>
                {(activeCategory !== 'all' || searchQuery) && (
                  <button
                    type="button"
                    onClick={handleResetFilter}
                    className="ml-2 text-xs font-semibold text-[#f97316] hover:underline"
                  >
                    Reset
                  </button>
                )}
              </div>

              {/* Pencarian Produk */}
              <div className="relative w-full sm:w-64">
                <span className="material-symbols-outlined text-[18px] text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none">
                  search
                </span>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Cari unit forklift..."
                  className="w-full pl-9 pr-8 py-2 text-sm bg-white border border-slate-300 rounded-lg text-[#0b152d] placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#f97316] focus:border-[#f97316]"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Hapus pencarian"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                  >
                    <span className="material-symbols-outlined text-[16px]">
                      close
                    </span>
                  </button>
                )}
              </div>
            </div>

            {/* Grid Produk 3 Kolom */}
            <ProductGrid
              products={PRODUCTS}
              activeCategory={activeCategory}
              searchQuery={searchQuery}
              onViewDetail={handleViewDetail}
              onResetFilter={handleResetFilter}
            />
          </div>
        </div>
      </section>
    </main>
  );
}

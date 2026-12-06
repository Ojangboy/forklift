import ProductDetail from '../components/product/ProductDetail';
import { getProductByIdentifier } from '../data/products';

/**
 * Halaman Product Detail.
 * Menampilkan detail produk secara dinamis berdasarkan ID atau slug yang dipilih dari Product Catalog.
 */
export default function ProductDetailPage({
  productIdentifier,
  onBackToCatalog,
  onNavigateHome,
  onGoToContact
}) {
  const product = getProductByIdentifier(productIdentifier);

  return (
    <main className="flex-1 w-full bg-white pb-16">
      {/* Header Banner & Breadcrumb */}
      <section className="bg-[#f1f5fa] border-b border-slate-200 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-display text-3xl sm:text-4xl font-bold uppercase tracking-tight text-[#0b152d]">
            Products
          </h1>
          <nav
            aria-label="Breadcrumb"
            className="mt-2 flex flex-wrap items-center justify-center gap-1.5 text-xs sm:text-sm text-slate-500"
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

            {product && (
              <>
                <span className="material-symbols-outlined text-[16px]">
                  chevron_right
                </span>
                <button
                  type="button"
                  onClick={() => onBackToCatalog && onBackToCatalog(product.category)}
                  className="hover:text-[#f97316] transition-colors cursor-pointer"
                >
                  {product.categoryLabel}
                </button>
              </>
            )}

            <span className="material-symbols-outlined text-[16px]">
              chevron_right
            </span>
            <span className="text-[#0b152d] font-medium">
              {product ? product.name : 'Produk Tidak Ditemukan'}
            </span>
          </nav>
        </div>
      </section>

      {/* Konten Detail Produk */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {/* Tombol Kembali ke Katalog */}
        <div className="mb-6">
          <button
            type="button"
            onClick={() => onBackToCatalog && onBackToCatalog('all')}
            className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-[#f97316] transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]">
              arrow_back
            </span>
            <span>Kembali ke Katalog Produk</span>
          </button>
        </div>

        {product ? (
          <ProductDetail
            key={product.id}
            product={product}
            onGoToContact={onGoToContact}
          />
        ) : (
          <div className="bg-white border border-dashed border-slate-300 rounded-xl py-16 px-6 text-center">
            <span className="material-symbols-outlined text-4xl text-slate-400 mb-3 block">
              search_off
            </span>
            <h2 className="font-display text-xl font-bold text-[#0b152d] mb-2">
              Produk Tidak Ditemukan
            </h2>
            <p className="text-sm text-slate-600 mb-6">
              Data produk yang Anda pilih tidak tersedia atau telah dipindahkan.
            </p>
            <button
              type="button"
              onClick={() => onBackToCatalog && onBackToCatalog('all')}
              className="inline-flex items-center gap-2 bg-[#f97316] hover:bg-[#ea580c] text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition-colors cursor-pointer"
            >
              <span>Lihat Semua Produk</span>
              <span className="material-symbols-outlined text-[18px]">
                arrow_forward
              </span>
            </button>
          </div>
        )}
      </section>
    </main>
  );
}

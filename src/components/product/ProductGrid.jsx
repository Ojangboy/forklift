import ProductCard from './ProductCard';

/**
 * Grid 3 kolom responsif (1 kolom mobile, 2 kolom tablet, 3 kolom desktop).
 */
export default function ProductGrid({
  products = [],
  activeCategory = 'all',
  searchQuery = '',
  onViewDetail,
  onResetFilter
}) {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredProducts = products.filter((product) => {
    const matchCategory =
      activeCategory === 'all' || product.category === activeCategory;

    const matchSearch =
      !normalizedQuery ||
      product.name.toLowerCase().includes(normalizedQuery) ||
      product.shortDesc.toLowerCase().includes(normalizedQuery);

    return matchCategory && matchSearch;
  });

  if (filteredProducts.length === 0) {
    return (
      <div className="bg-white border border-dashed border-slate-300 rounded-xl py-16 px-6 text-center">
        <span className="material-symbols-outlined text-4xl text-slate-400 mb-3 block">
          inventory_2
        </span>
        <h3 className="font-display text-lg font-bold text-[#0b152d] mb-1">
          Produk Tidak Ditemukan
        </h3>
        <p className="text-sm text-slate-600 mb-5">
          Tidak ada unit forklift yang sesuai dengan kategori atau kata kunci pencarian saat ini.
        </p>
        {onResetFilter && (
          <button
            type="button"
            onClick={onResetFilter}
            className="inline-flex items-center gap-2 bg-[#0b152d] hover:bg-[#132042] text-white text-xs font-semibold px-4 py-2.5 rounded-lg transition-colors"
          >
            <span className="material-symbols-outlined text-[16px]">refresh</span>
            <span>Tampilkan Semua Produk</span>
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {filteredProducts.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onViewDetail={onViewDetail}
        />
      ))}
    </div>
  );
}
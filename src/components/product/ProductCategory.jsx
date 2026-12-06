import { useState } from 'react';

/**
 * Sidebar kategori produk di sisi kiri halaman katalog.
 * Di mobile dapat di-collapse/expand, di desktop selalu tampil penuh.
 */
export default function ProductCategory({
  categories = [],
  activeCategory = 'all',
  onChangeCategory,
  productCounts = {}
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <aside className="w-full">
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
        {/* Header Sidebar Oranye seperti desain referensi */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="w-full bg-[#f97316] text-white px-5 py-3.5 flex items-center justify-between text-left lg:cursor-default"
        >
          <span className="font-display font-bold text-sm uppercase tracking-wider">
            Categories
          </span>
          <span className="material-symbols-outlined text-[20px]">
            <span className="lg:hidden">{mobileOpen ? 'expand_less' : 'expand_more'}</span>
            <span className="hidden lg:inline">tune</span>
          </span>
        </button>

        {/* Daftar Kategori */}
        <ul
          className={`divide-y divide-slate-200 ${
            mobileOpen ? 'block' : 'hidden lg:block'
          }`}
        >
          {categories.map((cat) => {
            const isActive = activeCategory === cat.id;
            const count = productCounts[cat.id];

            return (
              <li key={cat.id}>
                <button
                  type="button"
                  onClick={() => {
                    onChangeCategory(cat.id);
                    setMobileOpen(false);
                  }}
                  className={`w-full px-5 py-3.5 text-sm text-left flex items-center justify-between transition-colors ${
                    isActive
                      ? 'bg-orange-50/80 text-[#f97316] font-semibold border-l-4 border-[#f97316]'
                      : 'text-[#0b152d] hover:bg-slate-50 hover:text-[#f97316] border-l-4 border-transparent'
                  }`}
                >
                  <span>{cat.label}</span>
                  {typeof count === 'number' && (
                    <span
                      className={`text-xs px-2 py-0.5 rounded-full ${
                        isActive
                          ? 'bg-[#f97316] text-white'
                          : 'bg-slate-100 text-slate-500'
                      }`}
                    >
                      {count}
                    </span>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </aside>
  );
}
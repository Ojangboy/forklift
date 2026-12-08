import { useState } from 'react';

/**
 * Card produk forklift dengan tampilan bersih:
 * gambar, nama produk, deskripsi singkat, dan tombol View Detail.
 */
export default function ProductCard({ product, onViewDetail }) {
  const [imgError, setImgError] = useState(false);

  const { name, image, shortDesc, categoryLabel } = product;

  // Fallback ilustrasi jika image belum diisi atau gagal dimuat
  const renderPlaceholder = () => (
    <div className="flex flex-col items-center justify-center text-slate-400">
      <svg
        width="88"
        height="88"
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <rect x="75" y="15" width="4" height="60" fill="#475569" />
        <rect x="70" y="15" width="2" height="60" fill="#94a3b8" />
        <rect x="79" y="45" width="16" height="4" fill="#334155" />
        <rect x="77" y="49" width="3" height="15" fill="#334155" />
        <path
          d="M15 65C15 50 25 45 60 45C68 45 74 52 74 65L74 75L15 75L15 65Z"
          fill="#f97316"
        />
        <path
          d="M15 65C15 55 22 50 35 50L35 75L15 75Z"
          fill="#ea580c"
        />
        <path
          d="M38 45L48 22L65 22L68 45Z"
          stroke="#0b152d"
          strokeWidth="3"
          fill="none"
        />
        <circle cx="32" cy="75" r="11" fill="#0b152d" />
        <circle cx="32" cy="75" r="5" fill="#e2e8f0" />
        <circle cx="66" cy="75" r="11" fill="#0b152d" />
        <circle cx="66" cy="75" r="5" fill="#e2e8f0" />
      </svg>
    </div>
  );

  return (
    <article className="group bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col shadow-sm hover:shadow-lg hover:border-[#f97316]/50 transition-all duration-200">
      {/* Gambar Produk */}
      <div className="relative h-52 bg-slate-50 border-b border-slate-100 flex items-center justify-center p-4 overflow-hidden">
        {image && !imgError ? (
          <img
            src={image}
            alt={name}
            onError={() => setImgError(true)}
            className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          renderPlaceholder()
        )}

        {categoryLabel && (
          <span className="absolute top-3 left-3 bg-white/95 border border-slate-200 text-[#0b152d] text-[11px] font-semibold px-2.5 py-1 rounded-md shadow-sm">
            {categoryLabel}
          </span>
        )}
      </div>

      {/* Konten Card */}
      <div className="p-5 flex flex-col flex-1 text-center">
        <h3 className="font-display text-base font-bold text-[#0b152d] group-hover:text-[#f97316] transition-colors leading-snug mb-2">
          {name}
        </h3>

        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-3 mb-5">
          {shortDesc}
        </p>

        {/* Tombol View Detail */}
        <div className="mt-auto pt-2">
          <button
            type="button"
            onClick={() => onViewDetail && onViewDetail(product)}
            className="w-full inline-flex items-center justify-center gap-2 bg-[#f97316] hover:bg-[#ea580c] active:bg-[#c2410c] text-white text-xs font-bold uppercase tracking-wider py-2.5 px-5 rounded-full shadow-sm hover:shadow transition-all cursor-pointer"
          >
            <span>View Detail</span>
            <span className="material-symbols-outlined text-[16px]">
              arrow_forward
            </span>
          </button>
        </div>
      </div>
    </article>
  );
}
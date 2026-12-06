import { useState } from 'react';

/**
 * Ilustrasi fallback per sudut pandang saat foto asli produk belum diisi.
 */
function GalleryIllustration({ variant = 'side', label, large = false }) {
  const iconSize = large ? 150 : 48;

  return (
    <div className="flex flex-col items-center justify-center w-full h-full bg-slate-50 text-slate-500 p-3 select-none">
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {variant === 'front' && (
          <>
            <rect x="28" y="16" width="6" height="82" rx="2" fill="#334155" />
            <rect x="86" y="16" width="6" height="82" rx="2" fill="#334155" />
            <rect x="34" y="34" width="52" height="5" fill="#475569" />
            <rect x="34" y="64" width="52" height="7" fill="#0b152d" />
            <rect x="38" y="71" width="10" height="24" rx="2" fill="#475569" />
            <rect x="72" y="71" width="10" height="24" rx="2" fill="#475569" />
            <rect x="36" y="54" width="48" height="32" rx="6" fill="#f97316" />
            <rect x="42" y="24" width="36" height="30" rx="4" stroke="#0b152d" strokeWidth="3.5" fill="none" />
            <circle cx="32" cy="98" r="10" fill="#0b152d" />
            <circle cx="88" cy="98" r="10" fill="#0b152d" />
          </>
        )}

        {variant === 'cabin' && (
          <>
            <rect x="22" y="22" width="76" height="72" rx="10" stroke="#0b152d" strokeWidth="4" fill="#fff7ed" />
            <path d="M40 82 L40 50 C40 42 46 38 56 38 L70 38 C76 38 80 42 80 50 L80 82" stroke="#f97316" strokeWidth="5" strokeLinecap="round" fill="none" />
            <circle cx="48" cy="56" r="10" stroke="#0b152d" strokeWidth="4" fill="#ffffff" />
            <line x1="48" y1="56" x2="56" y2="62" stroke="#0b152d" strokeWidth="3" strokeLinecap="round" />
            <rect x="64" y="48" width="10" height="22" rx="3" fill="#0b152d" />
            <circle cx="69" cy="45" r="4" fill="#f97316" />
          </>
        )}

        {variant === 'spec' && (
          <>
            <rect x="20" y="20" width="80" height="80" rx="8" stroke="#cbd5e1" strokeWidth="2.5" strokeDasharray="5 4" fill="#ffffff" />
            <line x1="30" y1="36" x2="90" y2="36" stroke="#f97316" strokeWidth="3" strokeLinecap="round" />
            <line x1="30" y1="52" x2="78" y2="52" stroke="#0b152d" strokeWidth="3" strokeLinecap="round" />
            <line x1="30" y1="68" x2="84" y2="68" stroke="#64748b" strokeWidth="3" strokeLinecap="round" />
            <line x1="30" y1="84" x2="64" y2="84" stroke="#94a3b8" strokeWidth="3" strokeLinecap="round" />
            <circle cx="84" cy="82" r="9" fill="#f97316" />
          </>
        )}

        {variant === 'side' && (
          <>
            <rect x="86" y="18" width="5" height="74" rx="1.5" fill="#475569" />
            <rect x="80" y="18" width="3" height="74" rx="1" fill="#94a3b8" />
            <rect x="91" y="58" width="18" height="5" rx="1" fill="#334155" />
            <rect x="89" y="63" width="4" height="18" rx="1" fill="#334155" />
            <path d="M18 78 C18 60 30 54 70 54 C79 54 85 62 85 78 L85 90 L18 90 Z" fill="#f97316" />
            <path d="M18 78 C18 66 26 60 42 60 L42 90 L18 90 Z" fill="#ea580c" />
            <path d="M44 54 L56 26 L75 26 L79 54 Z" stroke="#0b152d" strokeWidth="3.5" fill="none" />
            <line x1="61" y1="26" x2="61" y2="54" stroke="#0b152d" strokeWidth="2.5" />
            <circle cx="38" cy="90" r="13" fill="#0b152d" />
            <circle cx="38" cy="90" r="6" fill="#e2e8f0" />
            <circle cx="76" cy="90" r="13" fill="#0b152d" />
            <circle cx="76" cy="90" r="6" fill="#e2e8f0" />
          </>
        )}
      </svg>

      {large && label && (
        <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 bg-white border border-slate-200 px-3 py-1 rounded-full shadow-xs">
          <span className="w-2 h-2 rounded-full bg-[#f97316]" />
          {label}
        </span>
      )}
    </div>
  );
}

/**
 * Komponen Detail Produk 2 kolom:
 * - Kiri: Gambar utama ukuran besar + galeri thumbnail yang dapat diklik.
 * - Kanan: Nama produk, deskripsi lengkap, tabel spesifikasi, & tombol INQUIRY NOW.
 */
export default function ProductDetail({ product, onGoToContact }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [failedImages, setFailedImages] = useState({});

  if (!product) return null;

  const { name, fullDesc, shortDesc, specs = {}, images, image, catalogUrl } = product;

  // Normalisasi daftar galeri gambar (minimal 1 item)
  const gallery =
    Array.isArray(images) && images.length > 0
      ? images.map((item, idx) =>
          typeof item === 'string'
            ? {
                id: `img-${idx}`,
                src: item,
                alt: `${name} - Gambar ${idx + 1}`,
                label: `Tampilan ${idx + 1}`,
                variant: 'side'
              }
            : item
        )
      : [
          {
            id: 'main',
            src: image || '',
            alt: name,
            label: 'Tampak Utama',
            variant: 'side'
          }
        ];

  const activeItem = gallery[activeIndex] || gallery[0];
  const hasValidMainImage = activeItem.src && !failedImages[activeIndex];

  const specRows = [
    { label: 'BRAND', value: specs.brand || '-' },
    { label: 'ITEM NUMBER', value: specs.itemNumber || '-' },
    { label: 'ORDER (MOQ)', value: specs.orderMoq || '1 Unit' },
    { label: 'PRODUCT ORIGIN', value: specs.productOrigin || '-' },
    { label: 'COLOR', value: specs.color || '-' },
    { label: 'SHIPPING PORT', value: specs.shippingPort || '-' }
  ];

  const handleImageError = (idx) => {
    setFailedImages((prev) => ({ ...prev, [idx]: true }));
  };

  const handleInquiryNow = () => {
    const message = encodeURIComponent(
      `Halo Admin SewaForklift, saya ingin mengajukan inquiry untuk produk:\n- Produk: ${name}\n- Item Number: ${specs.itemNumber || '-'}\n- Brand: ${specs.brand || '-'}\nMohon informasi ketersediaan unit dan penawaran harga.`
    );
    window.open(`https://wa.me/6281199887722?text=${message}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* KOLOM KIRI: Gambar Utama + Galeri Thumbnail */}
        <div className="lg:col-span-6">
          {/* Gambar Utama Ukuran Besar */}
          <div className="w-full h-72 sm:h-[400px] lg:h-[440px] bg-white border border-slate-200 rounded-xl overflow-hidden flex items-center justify-center shadow-sm">
            {hasValidMainImage ? (
              <img
                src={activeItem.src}
                alt={activeItem.alt || name}
                onError={() => handleImageError(activeIndex)}
                className="w-full h-full object-contain p-4"
              />
            ) : (
              <GalleryIllustration
                variant={activeItem.variant}
                label={activeItem.label}
                large
              />
            )}
          </div>

          {/* Galeri Thumbnail */}
          <div className="grid grid-cols-4 gap-3 mt-4">
            {gallery.map((item, idx) => {
              const isSelected = idx === activeIndex;
              const hasThumbImg = item.src && !failedImages[idx];

              return (
                <button
                  key={item.id || idx}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Lihat ${item.label || `gambar ${idx + 1}`}`}
                  aria-pressed={isSelected}
                  className={`group relative h-20 sm:h-24 rounded-lg overflow-hidden bg-white transition-all cursor-pointer ${
                    isSelected
                      ? 'border-2 border-[#f97316] ring-2 ring-[#f97316]/20 shadow-sm'
                      : 'border border-slate-200 hover:border-slate-400'
                  }`}
                >
                  {hasThumbImg ? (
                    <img
                      src={item.src}
                      alt={item.alt || `${name} thumbnail ${idx + 1}`}
                      onError={() => handleImageError(idx)}
                      className="w-full h-full object-contain p-1.5"
                    />
                  ) : (
                    <GalleryIllustration variant={item.variant} />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* KOLOM KANAN: Nama Produk, Deskripsi Lengkap, Tabel Spesifikasi, Tombol Inquiry */}
        <div className="lg:col-span-6">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0b152d] tracking-tight mb-3">
            {name}
          </h2>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-6">
            {fullDesc || shortDesc}
          </p>

          {/* Tabel Informasi Spesifikasi Produk */}
          <div className="border border-slate-200 rounded-xl overflow-hidden mb-7 shadow-xs">
            <table className="w-full text-left border-collapse text-sm">
              <tbody className="divide-y divide-slate-200">
                {specRows.map((row, index) => (
                  <tr
                    key={row.label}
                    className={index % 2 === 0 ? 'bg-slate-50/90' : 'bg-white'}
                  >
                    <th
                      scope="row"
                      className="w-2/5 sm:w-[38%] px-4 py-3.5 font-display text-xs sm:text-sm font-bold uppercase tracking-wide text-[#0b152d]"
                    >
                      {row.label}:
                    </th>
                    <td className="px-4 py-3.5 text-slate-700 font-medium">
                      {row.value}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Tombol Aksi */}
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={handleInquiryNow}
              className="inline-flex items-center gap-3 bg-[#f97316] hover:bg-[#ea580c] active:bg-[#c2410c] text-white font-display font-bold text-sm uppercase tracking-wider px-7 py-3.5 rounded-full shadow-md hover:shadow-lg transition-all active:scale-[0.99] cursor-pointer"
            >
              <span>INQUIRY NOW</span>
              <span className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center">
                <span className="material-symbols-outlined text-[16px]">
                  chevron_right
                </span>
              </span>
            </button>

            {onGoToContact && (
              <button
                type="button"
                onClick={onGoToContact}
                className="inline-flex items-center gap-2 border border-slate-300 hover:border-[#0b152d] text-[#0b152d] font-semibold text-sm px-5 py-3 rounded-full transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]">
                  description
                </span>
                <span>Form Penawaran</span>
              </button>
            )}

            {catalogUrl && catalogUrl !== '#' && (
              <a
                href={catalogUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-slate-300 hover:border-[#0b152d] text-[#0b152d] font-semibold text-sm px-5 py-3 rounded-full transition-colors"
              >
                <span className="material-symbols-outlined text-[18px]">
                  download
                </span>
                <span>Download Katalog</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

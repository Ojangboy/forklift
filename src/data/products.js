/**
 * Helper otomatis untuk menambahkan base path (e.g. "/forklift/")
 * dari vite.config.js dan meng-encode spasi pada nama file.
 */
const asset = (path) => {
  if (!path) return "";
  const cleanPath = path.replace(/^\/+/, "");
  return encodeURI(`${import.meta.env.BASE_URL}${cleanPath}`);
};

/**
 * Daftar kategori terstruktur untuk sidebar dan deskripsi banner pada Product Catalog.
 */
export const CATEGORIES = [
  {
    id: "all",
    label: "Semua Produk",
    description:
      "Jelajahi rangkaian lengkap unit material handling dan baterai lithium ion bersertifikasi untuk kebutuhan gudang, logistik, dan manufaktur Anda.",
  },
  {
    id: "reach-truck",
    label: "Reach Truck",
    description:
      "Solusi forklift gudang bertingkat untuk lorong sempit dengan kemampuan angkat tinggi, manuver presisi, dan efisiensi operasional maksimal.",
  },
  {
    id: "pallet-mover",
    label: "Pallet Mover",
    description:
      "Unit pengangkut palet elektrik yang lincah dan bertenaga untuk mempercepat perpindahan barang di area loading dock maupun lantai produksi.",
  },
  {
    id: "vna",
    label: "Very Narrow Aisle (VNA)",
    description:
      "Forklift lorong sangat sempit yang dirancang untuk memaksimalkan kapasitas rak gudang hingga ketinggian ekstrem tanpa mengorbankan stabilitas.",
  },
  {
    id: "stacker",
    label: "Stacker",
    description:
      "Alat angkut dan susun palet kompak yang ideal untuk gudang skala menengah, area penyimpanan bertingkat, dan ruang kerja terbatas.",
  },
  {
    id: "towing-tractor",
    label: "Towing Tractor",
    description:
      "Traktor penarik elektrik berdaya tarik kuat untuk memindahkan rangkaian troli logistik, komponen pabrik, dan kargo jarak menengah.",
  },
  {
    id: "battery",
    label: "Baterai Forklift Lithium Ion",
    description:
      "Paket baterai Lithium Ion berumur panjang dengan pengisian daya cepat, bebas perawatan air aki, dan ramah lingkungan untuk forklift elektrik.",
  },
];

/**
 * Helper untuk membuat galeri gambar awal yang terstruktur per produk.
 * Saat file gambar asli sudah tersedia, cukup isi `src` dengan path/URL gambar.
 */
const buildDefaultGallery = (productName) => [
  {
    id: "main",
    src: "",
    alt: `${productName} - Tampak Utama`,
    label: "Tampak Utama",
    variant: "side",
  },
  {
    id: "front",
    src: "",
    alt: `${productName} - Tampak Depan`,
    label: "Tampak Depan",
    variant: "front",
  },
  {
    id: "cabin",
    src: "",
    alt: `${productName} - Area Operator`,
    label: "Area Operator",
    variant: "cabin",
  },
  {
    id: "spec",
    src: "",
    alt: `${productName} - Dimensi & Teknis`,
    label: "Dimensi & Teknis",
    variant: "spec",
  },
];

/**
 * Data produk dinamis dan terstruktur (Single Source of Truth)
 * digunakan oleh halaman Product Catalog dan Product Detail.
 */
export const PRODUCTS = [
  {
    id: "sewa-reach-truck",
    slug: "sewa-reach-truck",
    name: "Sewa Reach Truck",
    category: "reach-truck",
    categoryLabel: "Reach Truck",
    image: asset("images/products/Zowell Reach Truck FRA - 1.jpg"),
    images: [
      {
        id: "main",
        src: asset("images/products/Zowell Reach Truck FRA - 1.jpg"),
        alt: "Sewa Reach Truck - Tampak Utama",
        label: "Tampak Utama",
        variant: "side",
      },
      {
        id: "front",
        src: asset("images/products/Zowell Reach Truck FRA - 2.jpg"),
        alt: "Sewa Reach Truck - Tampak Depan",
        label: "Tampak Depan",
        variant: "front",
      },
      {
        id: "cabin",
        src: asset("images/products/Zowell Reach Truck FRA - 3.jpg"),
        alt: "Sewa Reach Truck - Area Operator",
        label: "Area Operator",
        variant: "cabin",
      },
      {
        id: "spec",
        src: asset("images/products/Zowell Reach Truck FRA - 4.jpg"),
        alt: "Sewa Reach Truck - Dimensi & Teknis",
        label: "Dimensi & Teknis",
        variant: "spec",
      },
    ],
    shortDesc:
      "Unit reach truck elektrik dengan jangkauan angkat tinggi untuk rak gudang modern dan manuver stabil di lorong kerja sempit.",
    fullDesc:
      "Sewa Reach Truck merupakan solusi material handling elektrik yang dirancang khusus untuk operasional gudang ber-rak tinggi (high-rack warehouse) dengan lebar lorong terbatas. Dilengkapi sistem kemudi elektrik EPS yang responsif, kontrol mast hidrolik presisi, serta indikator ketinggian digital untuk menjamin keamanan penempatan palet hingga ketinggian optimal.",
    specs: {
      brand: "Zowell / Nichiyu / Toyota",
      itemNumber: "SF-RT-1600",
      orderMoq: "1 Unit (Harian / Bulanan / Tahunan)",
      productOrigin: "China / Japan (Sertifikasi SILO Depnaker)",
      color: "Safety Orange (Custom Fleet Tersedia)",
      shippingPort: "Depo Cikarang, Jakarta, Surabaya & Medan",
    },
    techSpecImage: "",
    catalogUrl: "#",
  },
  {
    id: "sewa-reach-truck-pantograph",
    slug: "sewa-reach-truck-pantograph",
    name: "Sewa Reach Truck Pantograph",
    category: "reach-truck",
    categoryLabel: "Reach Truck",
    image: asset(
      "images/products/Zowell Reach Truck Pantograph RRE 115 - 1.png"
    ),
    images: [
      {
        id: "main",
        src: asset(
          "images/products/Zowell Reach Truck Pantograph RRE 115 - 1.png"
        ),
        alt: "Sewa Reach Truck Pantograph - Tampak Utama",
        label: "Tampak Utama",
        variant: "side",
      },
      {
        id: "front",
        src: asset(
          "images/products/Zowell Reach Truck Pantograph RRE 115 - 2.png"
        ),
        alt: "Sewa Reach Truck Pantograph - Tampak Depan",
        label: "Tampak Depan",
        variant: "front",
      },
      {
        id: "cabin",
        src: asset(
          "images/products/Zowell Reach Truck Pantograph RRE 115 - 3.jpg"
        ),
        alt: "Sewa Reach Truck Pantograph - Area Operator",
        label: "Area Operator",
        variant: "cabin",
      },
      {
        id: "spec",
        src: asset(
          "images/products/Zowell Reach Truck Pantograph RRE 115 - 4.png"
        ),
        alt: "Sewa Reach Truck Pantograph - Dimensi & Teknis",
        label: "Dimensi & Teknis",
        variant: "spec",
      },
    ],
    shortDesc:
      "Reach truck dengan mekanisme garpu pantograph (double-deep capable) untuk menjangkau palet lebih dalam secara efisien.",
    fullDesc:
      "Sewa Reach Truck Pantograph hadir dengan mekanisme gunting (pantograph) yang memungkinkan garpu menjulur maju secara independen untuk konfigurasi rak single-deep maupun double-deep. Sangat ideal untuk meningkatkan densitas penyimpanan gudang logistik, cold storage, dan pusat distribusi berkapasitas besar.",
    specs: {
      brand: "Zowell / Raymond / Crown",
      itemNumber: "SF-RTP-1500",
      orderMoq: "1 Unit (Harian / Bulanan / Tahunan)",
      productOrigin: "China / USA (Sertifikasi SILO Depnaker)",
      color: "Safety Orange / Navy",
      shippingPort: "Depo Cikarang, Jakarta, Surabaya & Medan",
    },
    techSpecImage: "",
    catalogUrl: "#",
  },
  {
    id: "sewa-pallet-mover",
    slug: "sewa-pallet-mover",
    name: "Sewa Pallet Mover",
    category: "pallet-mover",
    categoryLabel: "Pallet Mover",
    image: asset("images/products/pallet-mover - 1.jpg"),
    images: [
      {
        id: "main",
        src: asset("images/products/pallet-mover - 1.jpg"),
        alt: "Sewa Pallet Mover - Tampak Utama",
        label: "Tampak Utama",
        variant: "side",
      },
      {
        id: "front",
        src: asset("images/products/Zowell Pallet Mover - 2.jpg"),
        alt: "Sewa Pallet Mover - Tampak Depan",
        label: "Tampak Depan",
        variant: "front",
      },
      {
        id: "cabin",
        src: asset("images/products/Zowell Pallet Mover - 3.jpg"),
        alt: "Sewa Pallet Mover - Area Operator",
        label: "Area Operator",
        variant: "cabin",
      },
      {
        id: "spec",
        src: asset("images/products/Zowell Pallet Mover - 4.jpg"),
        alt: "Sewa Pallet Mover - Dimensi & Teknis",
        label: "Dimensi & Teknis",
        variant: "spec",
      },
    ],
    shortDesc:
      "Electric pallet mover praktis untuk mobilisasi muatan berat jarak dekat hingga menengah di gudang distribusi dan pabrik.",
    fullDesc:
      "Sewa Pallet Mover (Electric Pallet Truck) dirancang untuk memindahkan palet bermuatan berat secara cepat, ergonomis, dan bebas kelelahan operator. Dengan radius putar ringkas, sistem pengereman regeneratif, serta opsi platform berdiri yang dapat dilipat, unit ini sangat andal di area loading dock, kontainer, dan jalur produksi.",
    specs: {
      brand: "Zowell / Hangcha / Linde",
      itemNumber: "SF-PM-2000",
      orderMoq: "1 Unit (Harian / Bulanan / Tahunan)",
      productOrigin: "China / Germany (Sertifikasi SILO Depnaker)",
      color: "Safety Orange",
      shippingPort: "Depo Cikarang, Jakarta, Surabaya & Medan",
    },
    techSpecImage: "",
    catalogUrl: "#",
  },
  {
    id: "sewa-very-narrow-aisle",
    slug: "sewa-very-narrow-aisle",
    name: "Sewa Very Narrow Aisle",
    category: "vna",
    categoryLabel: "Very Narrow Aisle",
    image: asset("images/products/Zowell Man Down VNA - 1.jpg"),
    images: [
      {
        id: "main",
        src: asset("images/products/Zowell Man Down VNA - 1.jpg"),
        alt: "Sewa Very Narrow Aisle - Tampak Utama",
        label: "Tampak Utama",
        variant: "side",
      },
      {
        id: "front",
        src: asset("images/products/Zowell Man Down VNA - 2.jpg"),
        alt: "Sewa Very Narrow Aisle - Tampak Depan",
        label: "Tampak Depan",
        variant: "front",
      },
      {
        id: "cabin",
        src: asset("images/products/Zowell Man Down VNA - 3.jpg"),
        alt: "Sewa Very Narrow Aisle - Area Operator",
        label: "Area Operator",
        variant: "cabin",
      },
      {
        id: "spec",
        src: asset("images/products/Zowell Man Down VNA - 4.jpg"),
        alt: "Sewa Very Narrow Aisle - Dimensi & Teknis",
        label: "Dimensi & Teknis",
        variant: "spec",
      },
    ],
    shortDesc:
      "Unit VNA khusus lorong sangat sempit untuk penumpukan dan pengambilan palet di rak tinggi dengan efisiensi ruang gudang maksimal.",
    fullDesc:
      "Sewa Very Narrow Aisle (VNA) / Turret Forklift memaksimalkan kapasitas ruang gudang dengan kemampuan beroperasi di lorong yang sangat sempit. Garpu tri-lateral yang dapat berputar 180 derajat dan bergeser ke kiri-kanan memungkinkan pengambilan palet dari kedua sisi rak tanpa perlu memutar badan forklift.",
    specs: {
      brand: "Zowell (VDSE Series)",
      itemNumber: "SF-VNA-1600",
      orderMoq: "1 Unit (Kontrak Bulanan / Tahunan FML)",
      productOrigin: "China (Sertifikasi SILO Depnaker)",
      color: "Orange (Customized is Available)",
      shippingPort: "Depo Cikarang, Jakarta, Surabaya & Medan",
    },
    techSpecImage: "",
    catalogUrl: "#",
  },
  {
    id: "sewa-stacker",
    slug: "sewa-stacker",
    name: "Sewa Stacker",
    category: "stacker",
    categoryLabel: "Stacker",
    image: asset("images/products/Zowell Electric Stacker XE Series - 1.jpg"),
    images: [
      {
        id: "main",
        src: asset("images/products/Zowell Electric Stacker XE Series - 1.jpg"),
        alt: "Sewa Stacker - Tampak Utama",
        label: "Tampak Utama",
        variant: "side",
      },
      {
        id: "front",
        src: asset("images/products/Zowell Electric Stacker XE Series -  2.jpg"),
        alt: "Sewa Stacker - Tampak Depan",
        label: "Tampak Depan",
        variant: "front",
      },
      {
        id: "cabin",
        src: asset("images/products/Zowell Electric Stacker XE Series - 3.png"),
        alt: "Sewa Stacker - Area Operator",
        label: "Area Operator",
        variant: "cabin",
      },
      {
        id: "spec",
        src: asset("images/products/Zowell Electric Stacker XE Series - 4.jpg"),
        alt: "Sewa Stacker - Dimensi & Teknis",
        label: "Dimensi & Teknis",
        variant: "spec",
      },
    ],
    shortDesc:
      "Electric stacker ringkas yang mudah dioperasikan untuk menaikkan dan menyusun palet ke rak bertingkat pada ruang terbatas.",
    fullDesc:
      "Sewa Stacker elektrik menawarkan kombinasi sempurna antara ukuran bodi yang kompak dan daya angkat vertikal yang stabil. Cocok untuk gudang ritel, manufaktur ringan, hingga farmasi yang membutuhkan alat susun palet bebas emisi dengan biaya sewa yang sangat efisien.",
    specs: {
      brand: "Zowell / Noblelift",
      itemNumber: "SF-STK-1500",
      orderMoq: "1 Unit (Harian / Bulanan / Tahunan)",
      productOrigin: "China (Sertifikasi SILO Depnaker)",
      color: "Safety Orange / Slate",
      shippingPort: "Depo Cikarang, Jakarta, Surabaya & Medan",
    },
    techSpecImage: "",
    catalogUrl: "#",
  },
  {
    id: "sewa-towing-tractor",
    slug: "sewa-towing-tractor",
    name: "Sewa Towing Tractor",
    category: "towing-tractor",
    categoryLabel: "Towing Tractor",
    image: asset("images/products/Zowell Electric Towing Tractor - 1.jpg"),
    images: [
      {
        id: "main",
        src: asset("images/products/Zowell Electric Towing Tractor - 1.jpg"),
        alt: "Sewa Towing Tractor - Tampak Utama",
        label: "Tampak Utama",
        variant: "side",
      },
      {
        id: "front",
        src: asset("images/products/Zowell Electric Towing Tractor - 2 .jpg"),
        alt: "Sewa Towing Tractor - Tampak Depan",
        label: "Tampak Depan",
        variant: "front",
      },
      {
        id: "cabin",
        src: asset("images/products/Zowell Electric Towing Tractor - 3.jpg"),
        alt: "Sewa Towing Tractor - Area Operator",
        label: "Area Operator",
        variant: "cabin",
      },
      {
        id: "spec",
        src: asset("images/products/Zowell Electric Towing Tractor - 4.jpg"),
        alt: "Sewa Towing Tractor - Dimensi & Teknis",
        label: "Dimensi & Teknis",
        variant: "spec",
      },
    ],
    shortDesc:
      "Towing tractor bertenaga elektrik dengan torsi tinggi untuk menarik beberapa kereta logistik sekaligus secara aman dan senyap.",
    fullDesc:
      "Sewa Towing Tractor elektrik didesain untuk kebutuhan tugger train di pabrik otomotif, bandara, dan fasilitas logistik skala besar. Memiliki torsi awal yang kuat, sistem pengait cepat yang aman, serta operasi senyap tanpa asap sehingga aman digunakan di dalam maupun luar ruangan.",
    specs: {
      brand: "Zowell / Toyota",
      itemNumber: "SF-TT-3000",
      orderMoq: "1 Unit (Harian / Bulanan / Tahunan)",
      productOrigin: "China / Japan (Sertifikasi SILO Depnaker)",
      color: "Safety Orange",
      shippingPort: "Depo Cikarang, Jakarta, Surabaya & Medan",
    },
    techSpecImage: "",
    catalogUrl: "#",
  },
  {
    id: "baterai-forklift-lithium-ion",
    slug: "baterai-forklift-lithium-ion",
    name: "Baterai Forklift Lithium Ion",
    category: "battery",
    categoryLabel: "Baterai & Daya",
    image: "",
    images: buildDefaultGallery("Baterai Forklift Lithium Ion"),
    shortDesc:
      "Baterai forklift Lithium Ion dengan fast charging, siklus pakai panjang, dan efisiensi energi tinggi untuk operasional multi-shift.",
    fullDesc:
      "Paket Baterai Forklift Lithium Ion (LiFePO4) dilengkapi Battery Management System (BMS) cerdas untuk memantau suhu, tegangan, dan arus secara real-time. Mendukung opportunity charging saat jam istirahat tanpa efek memori, bebas pengisian air aki, serta garansi performa stabil untuk operasi gudang 2 hingga 3 shift.",
    specs: {
      brand: "CATL / SewaForklift Power",
      itemNumber: "SF-LI-48V400",
      orderMoq: "1 Pack Unit (Beli / Sewa Bundling)",
      productOrigin: "China (Standard Industri CE & UN38.3)",
      color: "Industrial Steel / Orange",
      shippingPort: "Depo Cikarang, Jakarta, Surabaya & Medan",
    },
    techSpecImage: "",
    catalogUrl: "#",
  },
];

/**
 * Mencari produk berdasarkan slug atau ID secara dinamis.
 */
export function getProductByIdentifier(identifier) {
  if (!identifier) return null;
  const normalized = String(identifier).trim().toLowerCase();
  return (
    PRODUCTS.find(
      (item) =>
        item.slug.toLowerCase() === normalized ||
        item.id.toLowerCase() === normalized
    ) || null
  );
}

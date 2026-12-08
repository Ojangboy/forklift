<div align="center">

# 🚜 SewaForklift — Zowell Forklift Indonesia

**Website Resmi Layanan Sewa Forklift, Reach Truck, Penjualan Unit & Material Handling Equipment**

[![React](https://img.shields.io/badge/React-19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-Build-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Lucide Icons](https://img.shields.io/badge/Lucide_Icons-F56565?style=for-the-badge&logo=lucide&logoColor=white)](https://lucide.dev/)

</div>

---

## 📋 Overview

**SewaForklift** adalah aplikasi web perusahaan penyedia jasa rental dan penjualan forklift industri (**Zowell Forklift Indonesia**). Dibangun menggunakan **React**, **Vite**, dan **Tailwind CSS** dengan struktur navigasi cepat dan tampilan responsif untuk kebutuhan B2B pergudangan, manufaktur, dan logistik.

### ✨ Fitur Utama
- **Beranda Interaktif (`Home`)** — *Hero banner* berizin resmi SILO Depnaker, *continuous loop carousel* unit forklift, serta form pemesanan sewa cepat.
- **Katalog Produk & Spesifikasi (`Product`)** — Filter kategori lengkap (*Reach Truck, Reach Truck Pantograph, Pallet Mover, Very Narrow Aisle, Stacker, Towing Tractor, Lithium-ion Battery*) beserta halaman detail teknis & unduh katalog.
- **Layanan Purnajual (`Our Services`)** — Informasi 6 pilar layanan utama (*Penjualan Forklift Baru, Rental Forklift, Service Berkala, Spare Part Original, Trade In, Kontrak Service*).
- **Kontak & WhatsApp Inquiry (`Contact`)** — Integrasi peta lokasi Google Maps, info kontak PIC & jam operasional, form penawaran yang langsung terhubung ke WhatsApp, serta widget *Live Chat* Tawk.to.

---

## 🗂️ Struktur Project

```text
forklift-main/
├── public/
│   └── images/products/        # Foto unit produk Zowell
├── src/
│   ├── components/
│   │   ├── chat/               # TawkChat & tombol WhatsApp
│   │   ├── contact/            # Komponen form, info, & peta
│   │   ├── layout/             # Header, Navbar, Footer, FloatingSidebar
│   │   ├── product/            # Grid, Card, Category, & ProductDetail
│   │   ├── service/            # Komponen layanan
│   │   └── ui/                 # Button, Input, Select, Modal, Toast
│   ├── data/
│   │   └── products.js         # Data katalog unit & spesifikasi
│   ├── pages/
│   │   ├── Home.jsx            # Halaman utama
│   │   ├── Product.jsx         # Katalog produk
│   │   ├── ProductDetailPage.jsx # Detail spesifikasi unit
│   │   ├── OurServices.jsx     # Halaman layanan
│   │   └── Contact.jsx         # Halaman kontak
│   ├── App.jsx                 # Hash routing & layout utama
│   └── main.jsx                # Entry point
├── index.html
├── package.json
└── vite.config.js

# Dashboard Analisis Penjualan Retail E-Commerce 2024

Aplikasi web statis yang menampilkan performa penjualan retail e-commerce periode Januari – Desember 2024 dalam bentuk kartu ringkasan KPI dan tiga grafik interaktif. Dibuat menggunakan HTML, CSS, JavaScript (Vanilla), dan Chart.js, serta di-deploy ke Vercel melalui GitHub.

## Link Deployment Aplikasi

- **Aplikasi Dashboard (Vercel):** [https://dashboard-penjualan-ecommerce.vercel.app](https://dashboard-penjualan-ecommerce.vercel.app)
- **Repository GitHub:** [https://github.com/urohmansyur/dashboard-penjualan-ecommerce](https://github.com/urohmansyur/dashboard-penjualan-ecommerce)

## Tujuan Dashboard

Dashboard ini dibuat untuk menyajikan data performa penjualan retail e-commerce tahun 2024 secara visual, ringkas, dan interaktif guna menjawab tiga pertanyaan utama:

1. Kategori produk apa yang menghasilkan penjualan terbesar sepanjang 2024?
2. Bagaimana tren dan perubahan nilai penjualan dari bulan ke bulan?
3. Segmen pelanggan mana yang memberikan kontribusi penjualan terbesar?

## Sumber dan Deskripsi Dataset

- **Nama dataset:** Superstore Sales Dataset
- **Portal data:** Kaggle (diunggah oleh Rohit Sahoo)
- **Link sumber:** <https://www.kaggle.com/datasets/rohitsahoo/sales-forecasting>
- **Deskripsi dataset asli:** Berisi data transaksi penjualan retail sebuah superstore selama empat tahun (2015–2018), terdiri dari 9.800 baris transaksi dan 18 kolom, antara lain tanggal pesanan, segmen pelanggan, wilayah/kota, kategori produk, dan nilai penjualan.

### Catatan Adaptasi

Dashboard ini menggunakan data ringkasan yang diadaptasi dari dataset tersebut untuk keperluan tugas pembelajaran visualisasi data. Periode, kategori produk, dan nominal disesuaikan ke skenario retail e-commerce tahun 2024, sementara struktur segmen pelanggan (*Consumer*, *Corporate*, *Home Office*) dipertahankan dan diterjemahkan ke dalam konteks Indonesia.

### Ringkasan Metrik Utama (KPI)

| Metrik | Nilai |
| --- | --- |
| Total Penjualan | $1,250,000 |
| Total Pesanan | 8,420 |
| Rata-Rata Pesanan | $148.46 |
| Pertumbuhan YoY | +18.5% |

Total penjualan per kategori, per bulan, dan per segmen pelanggan seluruhnya konsisten berjumlah $1,250,000. Seluruh dataset disimpan secara terstruktur di `data.js` sehingga aplikasi berjalan stabil di hosting statis Vercel tanpa kendala CORS.

## Penjelasan Visualisasi

### 1. Bar Chart — Penjualan per Kategori Produk

Membandingkan total nilai penjualan dari lima kategori produk sepanjang tahun 2024. Grafik dibuat dalam bentuk batang mendatar (*horizontal bar chart*) agar label nama kategori tetap terbaca jelas baik di layar desktop maupun smartphone, lengkap dengan nilai di ujung batang dan tooltip persentase.

| Kategori | Penjualan | Porsi |
| --- | ---: | ---: |
| Elektronik & Gadget | $420,000 | 33.6% |
| Fashion & Aksesoris | $310,000 | 24.8% |
| Rumah Tangga & Furnitur | $245,000 | 19.6% |
| Kesehatan & Kecantikan | $165,000 | 13.2% |
| Olahraga & Hobi | $110,000 | 8.8% |

**Insight utama:** Elektronik & Gadget memimpin dengan penjualan $420,000 (33.6% dari total), sekitar 3.8 kali lipat dari kategori Olahraga & Hobi ($110,000). Bersama Fashion & Aksesoris, dua kategori teratas menyumbang 58.4% dari total penjualan.

### 2. Line Chart — Tren Penjualan Bulanan 2024

Menampilkan pergerakan dan tren nilai penjualan setiap bulan dari Januari hingga Desember 2024. Dilengkapi penanda titik terendah dan tertinggi, garis pemandu vertikal saat disorot, serta tooltip interaktif yang menampilkan nilai penjualan sekaligus persentase perubahan dibandingkan bulan sebelumnya (*month-over-month*).

**Insight utama:** Penjualan tumbuh 84.6% dari $78,000 pada Januari menjadi $144,000 pada Desember, dengan penurunan tipis hanya terjadi pada April ($88,000) dan Juli ($99,000). Kuartal keempat (Oktober–Desember) menyumbang 31.5% dari total penjualan tahunan.

### 3. Pie Chart — Proporsi Penjualan per Segmen Pelanggan

Menunjukkan komposisi dan porsi kontribusi penjualan berdasarkan tiga segmen pembeli. Dilengkapi label persentase langsung di dalam tiap irisan, legend yang jelas di bagian bawah, serta tooltip yang menampilkan nominal USD dan persentase secara bersamaan.

| Segmen | Penjualan | Porsi |
| --- | ---: | ---: |
| Konsumen Individu (B2C) | $650,000 | 52% |
| Korporasi (B2B) | $375,000 | 30% |
| UMKM / Home Office | $225,000 | 18% |

**Insight utama:** Konsumen Individu (B2C) menjadi kontributor terbesar dengan porsi 52% ($650,000), lebih dari setengah total penjualan. Sementara itu, dua segmen bisnis—Korporasi (B2B) dan UMKM / Home Office—secara gabungan menyumbang 48% ($600,000).

## Fitur Utama

- Empat kartu ringkasan KPI yang dirender dinamis dari `dashboardData.kpi`
- Tiga grafik interaktif Chart.js (Bar Chart, Line Chart, dan Pie Chart) dengan judul, label sumbu, legend, dan tooltip berformat USD
- Ringkasan *key insight* di bawah setiap grafik yang dihitung langsung dari dataset
- Tabel data yang dapat dibuka/tutup (`Lihat data dalam tabel`) di bawah setiap grafik
- Tata letak responsif yang telah diuji pada browser desktop dan smartphone (`768px` dan `1024px`)

## Struktur File

```text
dashboard-penjualan-ecommerce/
├── index.html   Struktur halaman dashboard dan pemanggilan Chart.js via CDN
├── style.css    Styling modern dan pengaturan tata letak responsif
├── data.js      Dataset terstruktur dan metadata sumber
├── script.js    Render KPI, insight, tabel data, dan konfigurasi Chart.js
└── README.md    Dokumentasi proyek
```

## Teknologi yang Digunakan

- HTML5, CSS3 (Grid, Flexbox, Media Queries), dan JavaScript (Vanilla)
- [Chart.js 4.6.4](https://www.chartjs.org/) melalui CDN jsDelivr
- Google Fonts (*Plus Jakarta Sans*)
- GitHub & Vercel untuk manajemen kode dan deployment

## Cara Menjalankan Secara Lokal

1. Clone atau unduh repository ini.
2. Buka file `index.html` langsung di browser (tidak memerlukan instalasi atau proses build).
3. Pastikan perangkat terhubung ke internet untuk memuat library Chart.js dan font dari CDN.

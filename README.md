# Dashboard Analisis Penjualan Retail E-Commerce 2024

Aplikasi web statis yang menampilkan performa penjualan retail e-commerce periode Januari – Desember 2024 dalam bentuk kartu ringkasan dan tiga grafik interaktif. Dibuat dengan HTML, CSS, JavaScript (Vanilla), dan Chart.js.

## Link Deployment Aplikasi (Vercel)

> **https://GANTI-DENGAN-LINK-ANDA.vercel.app**

## Screenshot Tampilan Dashboard

### Desktop

![Tampilan dashboard di desktop](screenshots/desktop.png)

### Smartphone

<img src="screenshots/mobile.png" alt="Tampilan dashboard di smartphone" width="320">

## Tujuan Dashboard

Dashboard ini dibuat untuk menjawab tiga pertanyaan tentang penjualan tahun 2024:

1. Kategori produk apa yang menghasilkan penjualan terbesar?
2. Bagaimana perubahan penjualan dari bulan ke bulan?
3. Segmen pelanggan mana yang paling banyak menyumbang penjualan?

## Sumber dan Deskripsi Dataset

- **Nama dataset:** Superstore Sales Dataset
- **Portal data:** Kaggle, diunggah oleh Rohit Sahoo
- **Link:** <https://www.kaggle.com/datasets/rohitsahoo/sales-forecasting>
- **Isi dataset asli:** data transaksi sebuah superstore selama empat tahun (2015–2018), terdiri dari 9.800 baris dan 18 kolom, antara lain tanggal pesanan, segmen pelanggan, kota, kategori produk, dan nilai penjualan.

### Catatan adaptasi

Dashboard ini memakai data ringkasan yang diadaptasi dari dataset tersebut, bukan hasil penjumlahan langsung dari berkas aslinya. Periode, kategori produk, dan nominal disesuaikan menjadi skenario retail e-commerce tahun 2024 untuk keperluan pembelajaran. Struktur segmen pelanggan (Consumer, Corporate, Home Office) dipertahankan dan diterjemahkan ke dalam konteks Indonesia.

### Ringkasan data pada dashboard

| Metrik | Nilai |
| --- | --- |
| Total penjualan | $1,250,000 |
| Total pesanan | 8,420 |
| Rata-rata pesanan | $148.46 |
| Pertumbuhan YoY | +18.5% |

Total penjualan per kategori, per bulan, dan per segmen sama-sama berjumlah $1,250,000. Seluruh data tersimpan di `data.js`, sehingga aplikasi tidak perlu mengambil data dari server lain dan bebas dari masalah CORS.

## Penjelasan Visualisasi

### 1. Bar Chart: Penjualan per Kategori Produk

Membandingkan total penjualan lima kategori produk. Batang dibuat mendatar supaya nama kategori yang panjang tetap terbaca di layar smartphone.

| Kategori | Penjualan | Porsi |
| --- | ---: | ---: |
| Elektronik & Gadget | $420,000 | 33.6% |
| Fashion & Aksesoris | $310,000 | 24.8% |
| Rumah Tangga & Furnitur | $245,000 | 19.6% |
| Kesehatan & Kecantikan | $165,000 | 13.2% |
| Olahraga & Hobi | $110,000 | 8.8% |

**Insight utama:** Elektronik & Gadget memimpin dengan $420,000 atau 33.6% dari total penjualan, sekitar 3.8 kali Olahraga & Hobi. Bersama Fashion & Aksesoris, dua kategori teratas menghasilkan 58.4% penjualan.

### 2. Line Chart: Tren Penjualan Bulanan 2024

Menampilkan perubahan nilai penjualan setiap bulan dari Januari hingga Desember 2024. Tooltip juga menampilkan persentase kenaikan atau penurunan dibandingkan bulan sebelumnya.

**Insight utama:** Penjualan naik 84.6% dari $78,000 di Januari menjadi $144,000 di Desember, dengan penurunan tipis hanya pada April dan Juli. Oktober sampai Desember saja menyumbang 31.5% dari total penjualan setahun.

### 3. Pie Chart: Proporsi Penjualan per Segmen Pelanggan

Menunjukkan komposisi total penjualan menurut jenis pembeli. Tooltip menampilkan nominal USD sekaligus persentasenya. Pie chart tidak memiliki sumbu, sehingga keterangannya diberikan lewat legend dan persentase di dalam setiap irisan.

| Segmen | Penjualan | Porsi |
| --- | ---: | ---: |
| Konsumen Individu (B2C) | $650,000 | 52% |
| Korporasi (B2B) | $375,000 | 30% |
| UMKM / Home Office | $225,000 | 18% |

**Insight utama:** Konsumen Individu (B2C) menyumbang 52% penjualan, lebih dari setengah total. Dua segmen bisnis, Korporasi (B2B) dan UMKM / Home Office, bersama-sama mencapai 48% ($600,000).

## Fitur

- Empat kartu KPI yang diisi otomatis dari `dashboardData.kpi`
- Tiga grafik interaktif dengan judul, legend, dan tooltip berformat USD, serta label sumbu pada bar chart dan line chart
- Insight singkat di bawah setiap grafik, dihitung langsung dari dataset
- Tabel data yang dapat dibuka di bawah setiap grafik
- Tampilan responsif untuk smartphone, tablet (768px), dan desktop (1024px)

## Struktur File

```text
dashboard-penjualan-ecommerce/
├── index.html        Struktur halaman dan pemanggilan Chart.js melalui CDN
├── style.css         Desain dan pengaturan responsif
├── data.js           Dataset dan metadata sumber
├── script.js         KPI, insight, tabel, dan konfigurasi grafik
├── README.md         Dokumentasi
└── screenshots/      Gambar tampilan dashboard
```

## Teknologi

- HTML5, CSS3 (Grid, Flexbox, media queries), dan JavaScript tanpa framework
- [Chart.js 4.6.4](https://www.chartjs.org/) melalui CDN jsDelivr
- Font Plus Jakarta Sans melalui Google Fonts
- GitHub dan Vercel untuk penyimpanan kode dan deployment

## Cara Menjalankan Secara Lokal

1. Unduh atau clone repository ini.
2. Buka `index.html` di browser. Tidak ada instalasi maupun proses build.

Koneksi internet diperlukan untuk memuat Chart.js dan font dari CDN.

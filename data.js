// Dataset dashboard. Semua angka pada kartu KPI, grafik, insight, dan tabel dibaca dari sini.
// Total penjualan per kategori, per bulan, dan per segmen sama-sama berjumlah $1,250,000.
const dashboardData = {
  metadata: {
    judul: "Dashboard Analisis Penjualan Retail E-Commerce 2024",
    sumber: "Adaptasi Superstore Sales Dataset (Kaggle)",
    periode: "Januari – Desember 2024",
    mataUang: "USD ($)"
  },
  kpi: {
    totalPenjualan: 1250000,
    totalPesanan: 8420,
    rataRataPesanan: 148.46,
    pertumbuhanYoY: "+18.5%"
  },
  penjualanPerKategori: {
    labels: [
      "Elektronik & Gadget",
      "Fashion & Aksesoris",
      "Rumah Tangga & Furnitur",
      "Kesehatan & Kecantikan",
      "Olahraga & Hobi"
    ],
    values: [420000, 310000, 245000, 165000, 110000]
  },
  trenBulanan: {
    labels: [
      "Jan", "Feb", "Mar", "Apr", "Mei", "Jun",
      "Jul", "Agu", "Sep", "Okt", "Nov", "Des"
    ],
    values: [
      78000, 82000, 91000, 88000, 96000, 102000,
      99000, 108000, 112000, 118000, 132000, 144000
    ]
  },
  proporsiSegmen: {
    labels: [
      "Konsumen Individu (B2C)",
      "Korporasi (B2B)",
      "UMKM / Home Office"
    ],
    persentase: [52, 30, 18],
    values: [650000, 375000, 225000]
  }
};

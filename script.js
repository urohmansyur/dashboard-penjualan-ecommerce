/* =========================================================
   1. Format angka
   Memakai format en-US agar penulisan USD konsisten: $1,250,000
   ========================================================= */
const formatUsdBulat = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0
});

const formatUsdDesimal = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 2
});

const formatUsdRingkas = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  notation: "compact",
  maximumFractionDigits: 1
});

const formatBilangan = new Intl.NumberFormat("en-US");

const usd = (nilai) => formatUsdBulat.format(nilai);
const usdRingkas = (nilai) => formatUsdRingkas.format(nilai);
const jumlahkan = (daftar) => daftar.reduce((total, nilai) => total + nilai, 0);
const persen = (bagian, total) => `${((bagian / total) * 100).toFixed(1)}%`;

const NAMA_BULAN = {
  Jan: "Januari", Feb: "Februari", Mar: "Maret", Apr: "April",
  Mei: "Mei", Jun: "Juni", Jul: "Juli", Agu: "Agustus",
  Sep: "September", Okt: "Oktober", Nov: "November", Des: "Desember"
};


/* =========================================================
   2. Header dan kartu KPI
   ========================================================= */
function tampilkanMetadata() {
  document.title = dashboardData.metadata.judul;
  document.querySelectorAll("[data-meta]").forEach((elemen) => {
    elemen.textContent = dashboardData.metadata[elemen.dataset.meta];
  });

  // Karakter tak terlihat setelah tanda hubung mencegah "E-Commerce" terpotong dua baris di HP
  const judul = document.querySelector("h1");
  judul.textContent = judul.textContent.replaceAll("-", "-\u2060");
}

function buatElemen(tag, kelas, teks) {
  const elemen = document.createElement(tag);
  if (kelas) elemen.className = kelas;
  if (teks !== undefined) elemen.textContent = teks;
  return elemen;
}

function tampilkanKpi() {
  const { totalPenjualan, totalPesanan, rataRataPesanan, pertumbuhanYoY } = dashboardData.kpi;

  const kartu = [
    { nama: "Total Penjualan", nilai: usd(totalPenjualan), catatan: "Nilai seluruh transaksi 2024", utama: true },
    { nama: "Total Pesanan", nilai: formatBilangan.format(totalPesanan), catatan: "Jumlah pesanan sepanjang 2024" },
    { nama: "Rata-Rata Pesanan", nilai: formatUsdDesimal.format(rataRataPesanan), catatan: "Total penjualan dibagi total pesanan" },
    { nama: "Pertumbuhan YoY", nilai: pertumbuhanYoY, catatan: "Dibandingkan dengan tahun 2023" }
  ];

  const daftar = document.getElementById("daftar-kpi");
  kartu.forEach((item) => {
    const butir = buatElemen("li", "kpi__butir");
    const label = buatElemen("div", item.utama ? "label-harga label-harga--utama" : "label-harga");
    label.append(
      buatElemen("p", "label-harga__nama", item.nama),
      buatElemen("p", "label-harga__nilai", item.nilai),
      buatElemen("p", "label-harga__catatan", item.catatan)
    );
    butir.append(label);
    daftar.append(butir);
  });
}


/* =========================================================
   3. Insight
   Kalimat disusun dari dataset, sehingga ikut berubah bila data.js diubah.
   ========================================================= */
function tampilkanInsight() {
  const isi = (id, teks) => {
    document.getElementById(id).textContent = teks;
  };

  // Tren bulanan
  const tren = dashboardData.trenBulanan;
  const totalTren = jumlahkan(tren.values);
  const awal = tren.values[0];
  const akhir = tren.values[tren.values.length - 1];
  const kuartalAkhir = jumlahkan(tren.values.slice(-3));
  const bulanTurun = tren.labels
    .filter((_, i) => i > 0 && tren.values[i] < tren.values[i - 1])
    .map((bulan) => NAMA_BULAN[bulan]);
  isi(
    "insight-tren",
    `Penjualan naik ${persen(akhir - awal, awal)} dari ${usd(awal)} di Januari menjadi ${usd(akhir)} di Desember, ` +
    `dengan penurunan tipis hanya pada ${bulanTurun.join(" dan ")}. ` +
    `Oktober sampai Desember saja menyumbang ${persen(kuartalAkhir, totalTren)} dari total penjualan setahun.`
  );

  // Kategori produk, diurutkan dari yang terbesar
  const kategori = dashboardData.penjualanPerKategori;
  const totalKategori = jumlahkan(kategori.values);
  const urut = kategori.labels
    .map((nama, i) => ({ nama, nilai: kategori.values[i] }))
    .sort((a, b) => b.nilai - a.nilai);
  const teratas = urut[0];
  const kedua = urut[1];
  const terbawah = urut[urut.length - 1];
  isi(
    "insight-kategori",
    `${teratas.nama} memimpin dengan ${usd(teratas.nilai)} atau ${persen(teratas.nilai, totalKategori)} dari total penjualan, ` +
    `sekitar ${(teratas.nilai / terbawah.nilai).toFixed(1)} kali ${terbawah.nama}. ` +
    `Bersama ${kedua.nama}, dua kategori teratas menghasilkan ${persen(teratas.nilai + kedua.nilai, totalKategori)} penjualan.`
  );

  // Segmen pelanggan
  const segmen = dashboardData.proporsiSegmen;
  isi(
    "insight-segmen",
    `${segmen.labels[0]} menyumbang ${segmen.persentase[0]}% penjualan (${usd(segmen.values[0])}), lebih dari setengah total. ` +
    `Dua segmen bisnis, ${segmen.labels[1]} dan ${segmen.labels[2]}, bersama-sama mencapai ` +
    `${segmen.persentase[1] + segmen.persentase[2]}% (${usd(segmen.values[1] + segmen.values[2])}).`
  );
}


/* =========================================================
   4. Tabel data di bawah setiap grafik
   ========================================================= */
function buatTabel(id, judulKolom, baris, barisTotal) {
  const buatBaris = (sel, tagPertama, tagLain) => {
    const tr = document.createElement("tr");
    sel.forEach((teks, i) => {
      const elemen = buatElemen(i === 0 ? tagPertama : tagLain, "", teks);
      if (elemen.tagName === "TH") elemen.scope = tagLain === "th" ? "col" : "row";
      tr.append(elemen);
    });
    return tr;
  };

  const thead = document.createElement("thead");
  const tbody = document.createElement("tbody");
  const tfoot = document.createElement("tfoot");
  thead.append(buatBaris(judulKolom, "th", "th"));
  baris.forEach((sel) => tbody.append(buatBaris(sel, "th", "td")));
  tfoot.append(buatBaris(barisTotal, "th", "td"));
  document.getElementById(id).append(thead, tbody, tfoot);
}

function tampilkanTabel() {
  const { trenBulanan, penjualanPerKategori, proporsiSegmen } = dashboardData;

  const totalTren = jumlahkan(trenBulanan.values);
  buatTabel(
    "tabel-tren",
    ["Bulan", "Penjualan", "Porsi"],
    trenBulanan.labels.map((bulan, i) => [
      NAMA_BULAN[bulan], usd(trenBulanan.values[i]), persen(trenBulanan.values[i], totalTren)
    ]),
    ["Total", usd(totalTren), "100%"]
  );

  const totalKategori = jumlahkan(penjualanPerKategori.values);
  buatTabel(
    "tabel-kategori",
    ["Kategori", "Penjualan", "Porsi"],
    penjualanPerKategori.labels.map((nama, i) => [
      nama, usd(penjualanPerKategori.values[i]), persen(penjualanPerKategori.values[i], totalKategori)
    ]),
    ["Total", usd(totalKategori), "100%"]
  );

  buatTabel(
    "tabel-segmen",
    ["Segmen", "Penjualan", "Porsi"],
    proporsiSegmen.labels.map((nama, i) => [
      nama, usd(proporsiSegmen.values[i]), `${proporsiSegmen.persentase[i]}%`
    ]),
    ["Total", usd(jumlahkan(proporsiSegmen.values)), `${jumlahkan(proporsiSegmen.persentase)}%`]
  );
}


/* =========================================================
   5. Pengaturan umum Chart.js
   ========================================================= */
const gayaRoot = getComputedStyle(document.documentElement);
const ambilWarna = (nama) => gayaRoot.getPropertyValue(nama).trim();

const WARNA = {
  tinta: ambilWarna("--tinta"),
  tintaLembut: ambilWarna("--tinta-lembut"),
  garis: ambilWarna("--garis"),
  kertas: ambilWarna("--kertas"),
  penjualan: ambilWarna("--data-1"),
  segmen: [ambilWarna("--data-1"), ambilWarna("--data-2"), ambilWarna("--data-3")]
};

const FONT = '"Plus Jakarta Sans", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';

function aturBawaanChart() {
  Chart.defaults.font.family = FONT;
  Chart.defaults.font.size = 13;
  Chart.defaults.color = WARNA.tintaLembut;

  // Hormati pengguna yang mematikan animasi di perangkatnya
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    Chart.defaults.animation = false;
  }

  // Klik legend dimatikan supaya grafik tidak kosong saat legend tersentuh di HP
  Chart.defaults.plugins.legend.onClick = null;
  Object.assign(Chart.defaults.plugins.legend.labels, {
    color: WARNA.tinta,
    usePointStyle: true,
    pointStyle: "rectRounded",
    boxWidth: 10,
    boxHeight: 10,
    padding: 16
  });

  Object.assign(Chart.defaults.plugins.tooltip, {
    backgroundColor: WARNA.tinta,
    titleColor: "#ffffff",
    bodyColor: "#ffffff",
    padding: 12,
    cornerRadius: 4,
    bodySpacing: 4,
    displayColors: false
  });
  Chart.defaults.plugins.tooltip.titleFont = { size: 14, weight: 700 };
  Chart.defaults.plugins.tooltip.bodyFont = { size: 13 };
}

const judulSumbu = (teks) => ({
  display: true,
  text: teks,
  color: WARNA.tinta,
  font: { size: 13, weight: 600 }
});


/* =========================================================
   6. Plugin kecil untuk menulis nilai langsung di atas grafik
   ========================================================= */
function tulisTeks(ctx, teks, x, y, { warna, ukuran, rata = "center", dasar = "middle" }) {
  ctx.save();
  ctx.font = `700 ${ukuran}px ${FONT}`;
  ctx.fillStyle = warna;
  ctx.textAlign = rata;
  ctx.textBaseline = dasar;
  ctx.fillText(teks, x, y);
  ctx.restore();
}

// Bar chart: nilai di ujung setiap batang
const labelBatang = {
  id: "labelBatang",
  afterDatasetsDraw(chart) {
    chart.getDatasetMeta(0).data.forEach((batang, i) => {
      const teks = usdRingkas(chart.data.datasets[0].data[i]);
      tulisTeks(chart.ctx, teks, batang.x + 8, batang.y, { warna: WARNA.tinta, ukuran: 13, rata: "left" });
    });
  }
};

// Line chart: nilai pada bulan terendah (di bawah titik) dan tertinggi (di atas titik)
const labelTitikEkstrem = {
  id: "labelTitikEkstrem",
  afterDatasetsDraw(chart) {
    const nilai = chart.data.datasets[0].data;
    const titik = chart.getDatasetMeta(0).data;
    const tulisLabel = (target, geser, dasar) => {
      const i = nilai.indexOf(target);
      const rata = i === 0 ? "left" : i === nilai.length - 1 ? "right" : "center";
      const x = i === 0 ? titik[i].x + 4 : titik[i].x;
      tulisTeks(chart.ctx, usdRingkas(target), x, titik[i].y + geser, {
        warna: WARNA.tinta, ukuran: 13, rata, dasar
      });
    };
    tulisLabel(Math.min(...nilai), 10, "top");
    tulisLabel(Math.max(...nilai), -10, "bottom");
  }
};

// Line chart: garis tegak pada bulan yang sedang disorot
const garisPemandu = {
  id: "garisPemandu",
  beforeDatasetsDraw(chart) {
    const aktif = chart.tooltip ? chart.tooltip.getActiveElements() : [];
    if (aktif.length === 0) return;
    const { ctx, chartArea } = chart;
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(aktif[0].element.x, chartArea.top);
    ctx.lineTo(aktif[0].element.x, chartArea.bottom);
    ctx.lineWidth = 1;
    ctx.strokeStyle = WARNA.tintaLembut;
    ctx.stroke();
    ctx.restore();
  }
};

// Pie chart: persentase di dalam setiap irisan
const labelIrisan = {
  id: "labelIrisan",
  afterDatasetsDraw(chart) {
    chart.getDatasetMeta(0).data.forEach((irisan, i) => {
      const { x, y } = irisan.getCenterPoint();
      const teks = `${dashboardData.proporsiSegmen.persentase[i]}%`;
      tulisTeks(chart.ctx, teks, x, y, { warna: "#ffffff", ukuran: 20 });
    });
  }
};


/* =========================================================
   7. Line chart: tren penjualan bulanan
   ========================================================= */
function buatGrafikTren() {
  const { labels, values } = dashboardData.trenBulanan;

  return new Chart(document.getElementById("grafik-tren"), {
    type: "line",
    data: {
      labels,
      datasets: [{
        label: "Penjualan per bulan (USD)",
        data: values,
        borderColor: WARNA.penjualan,
        backgroundColor: `${WARNA.penjualan}1a`,
        borderWidth: 2.5,
        borderJoinStyle: "round",
        fill: true,
        pointRadius: 4,
        pointHoverRadius: 7,
        pointBackgroundColor: WARNA.penjualan,
        pointBorderColor: WARNA.kertas,
        pointBorderWidth: 2,
        pointHoverBackgroundColor: WARNA.penjualan,
        pointHoverBorderColor: WARNA.kertas,
        pointHoverBorderWidth: 2
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      interaction: { mode: "index", intersect: false },
      layout: { padding: { right: 8 } },
      plugins: {
        legend: {
          position: "top",
          align: "end",
          labels: {
            // Simbol legend dibuat berupa garis, sesuai bentuk datanya
            generateLabels: (chart) => [{
              text: chart.data.datasets[0].label,
              fontColor: WARNA.tinta,
              strokeStyle: WARNA.penjualan,
              lineWidth: 3,
              pointStyle: "line",
              datasetIndex: 0
            }]
          }
        },
        tooltip: {
          callbacks: {
            title: (item) => `${NAMA_BULAN[item[0].label]} 2024`,
            label: (item) => `Penjualan: ${usd(item.raw)}`,
            afterLabel: (item) => {
              if (item.dataIndex === 0) return "";
              const sebelumnya = values[item.dataIndex - 1];
              const selisih = item.raw - sebelumnya;
              const tanda = selisih >= 0 ? "+" : "-";
              const bulanLalu = NAMA_BULAN[labels[item.dataIndex - 1]];
              return `${tanda}${persen(Math.abs(selisih), sebelumnya)} dari ${bulanLalu}`;
            }
          }
        }
      },
      scales: {
        x: {
          title: judulSumbu("Bulan (2024)"),
          grid: { display: false },
          border: { color: WARNA.garis },
          ticks: { maxRotation: 0 }
        },
        y: {
          title: judulSumbu("Nilai penjualan (USD)"),
          beginAtZero: true,
          suggestedMax: 180000,
          grid: { color: WARNA.garis },
          border: { display: false },
          ticks: { callback: (nilai) => usdRingkas(nilai), stepSize: 30000 }
        }
      }
    },
    plugins: [garisPemandu, labelTitikEkstrem]
  });
}


/* =========================================================
   8. Bar chart: penjualan per kategori
   Batang dibuat mendatar supaya nama kategori yang panjang tetap terbaca di HP
   ========================================================= */
function pecahBaris(teks, maksimum) {
  const baris = [""];
  teks.split(" ").forEach((kata) => {
    const terakhir = baris.length - 1;
    const calon = `${baris[terakhir]} ${kata}`.trim();
    if (calon.length <= maksimum || baris[terakhir] === "") {
      baris[terakhir] = calon;
    } else {
      baris.push(kata);
    }
  });
  return baris;
}

function buatGrafikKategori() {
  const { labels, values } = dashboardData.penjualanPerKategori;
  const total = jumlahkan(values);

  return new Chart(document.getElementById("grafik-kategori"), {
    type: "bar",
    data: {
      labels,
      datasets: [{
        label: "Total penjualan 2024 (USD)",
        data: values,
        backgroundColor: WARNA.penjualan,
        hoverBackgroundColor: ambilWarna("--biru-tua"),
        borderRadius: 4,
        maxBarThickness: 28
      }]
    },
    options: {
      indexAxis: "y",
      responsive: true,
      maintainAspectRatio: false,
      interaction: { mode: "index", axis: "y", intersect: false },
      layout: { padding: { right: 32 } }, // ruang untuk label nilai di ujung batang
      plugins: {
        legend: { position: "top", align: "end" },
        tooltip: {
          callbacks: {
            label: (item) => `Penjualan: ${usd(item.raw)}`,
            afterLabel: (item) => `Porsi: ${persen(item.raw, total)} dari total`
          }
        }
      },
      scales: {
        x: {
          title: judulSumbu("Nilai penjualan (USD)"),
          beginAtZero: true,
          suggestedMax: 500000,
          grid: { color: WARNA.garis },
          border: { display: false },
          ticks: { callback: (nilai) => usdRingkas(nilai), maxTicksLimit: 6, maxRotation: 0 }
        },
        y: {
          title: judulSumbu("Kategori produk"),
          grid: { display: false },
          border: { color: WARNA.garis },
          ticks: {
            color: WARNA.tinta,
            autoSkip: false,
            callback(indeks) {
              const nama = this.getLabelForValue(indeks);
              if (this.chart.width >= 520) return nama;
              return pecahBaris(nama, this.chart.width < 300 ? 10 : 13);
            }
          }
        }
      }
    },
    plugins: [labelBatang]
  });
}


/* =========================================================
   9. Pie chart: proporsi segmen pelanggan
   ========================================================= */
function buatGrafikSegmen() {
  const { labels, values, persentase } = dashboardData.proporsiSegmen;

  return new Chart(document.getElementById("grafik-segmen"), {
    type: "pie",
    data: {
      labels,
      datasets: [{
        label: "Penjualan per segmen (USD)",
        data: values,
        backgroundColor: WARNA.segmen,
        hoverBackgroundColor: WARNA.segmen,
        borderColor: WARNA.kertas,
        borderWidth: 2,
        hoverOffset: 10
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      layout: { padding: 8 },
      plugins: {
        legend: { position: "bottom" },
        tooltip: {
          callbacks: {
            title: (item) => item[0].label,
            label: (item) => `Penjualan: ${usd(item.raw)}`,
            afterLabel: (item) => `Porsi: ${persentase[item.dataIndex]}% dari total`
          }
        }
      }
    },
    plugins: [labelIrisan]
  });
}


/* =========================================================
   10. Jalankan dashboard
   ========================================================= */
function tampilkanPesanGagal() {
  document.querySelectorAll(".grafik").forEach((wadah) => {
    const pesan = "Grafik gagal dimuat karena Chart.js tidak dapat diunduh. Periksa koneksi internet, lalu muat ulang halaman. Data tetap tersedia pada tabel di bawah.";
    wadah.replaceWith(buatElemen("p", "pesan", pesan));
  });
}

tampilkanMetadata();
tampilkanKpi();
tampilkanInsight();
tampilkanTabel();

if (typeof Chart === "undefined") {
  tampilkanPesanGagal();
} else {
  aturBawaanChart();
  const semuaGrafik = [buatGrafikTren(), buatGrafikKategori(), buatGrafikSegmen()];

  // Teks pada canvas digambar ulang setelah web font selesai dimuat
  document.fonts.ready.then(() => {
    semuaGrafik.forEach((grafik) => grafik.update("none"));
  });
}

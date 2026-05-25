const upbjjList = ["Jakarta", "Surabaya", "Makassar", "Padang", "Denpasar"];

const kategoriList = ["MK Wajib", "MK Pilihan", "Praktikum", "Problem-Based"];

const pengirimanList = [
  { kode: "REG", nama: "JNE Regular" },
  { kode: "EXP", nama: "JNE Express" }
];

const paketList = [
  { kode: "PAKET-UT-001", nama: "PAKET IPS Dasar",  isi: ["EKMA4116", "EKMA4115"], harga: 120000 },
  { kode: "PAKET-UT-002", nama: "PAKET IPA Dasar",  isi: ["BIOL4201", "FISIP4001"], harga: 140000 }
];

const stokList = [
  {
    kode: "EKMA4116",
    judul: "Pengantar Manajemen",
    kategori: "MK Wajib",
    upbjj: "Jakarta",
    lokasiRak: "R1-A3",
    harga: 65000,
    qty: 28,
    safety: 20,
    catatanHTML: "<em>Edisi 2024, cetak ulang</em>"
  },
  {
    kode: "EKMA4115",
    judul: "Pengantar Akuntansi",
    kategori: "MK Wajib",
    upbjj: "Jakarta",
    lokasiRak: "R1-A4",
    harga: 60000,
    qty: 7,
    safety: 15,
    catatanHTML: "<strong>Cover baru</strong>"
  },
  {
    kode: "BIOL4201",
    judul: "Biologi Umum (Praktikum)",
    kategori: "Praktikum",
    upbjj: "Surabaya",
    lokasiRak: "R3-B2",
    harga: 80000,
    qty: 12,
    safety: 10,
    catatanHTML: "Butuh <u>pendingin</u> untuk kit basah"
  },
  {
    kode: "FISIP4001",
    judul: "Dasar-Dasar Sosiologi",
    kategori: "MK Pilihan",
    upbjj: "Makassar",
    lokasiRak: "R2-C1",
    harga: 55000,
    qty: 2,
    safety: 8,
    catatanHTML: "Stok <i>menipis</i>, prioritaskan reorder"
  },
  {
    kode: "MKDU4110",
    judul: "Bahasa Indonesia",
    kategori: "MK Wajib",
    upbjj: "Denpasar",
    lokasiRak: "R1-B1",
    harga: 45000,
    qty: 0,
    safety: 10,
    catatanHTML: "Stok <strong>habis</strong> — segera reorder"
  },
  {
    kode: "SOSI4201",
    judul: "Metode Penelitian Sosial",
    kategori: "Problem-Based",
    upbjj: "Padang",
    lokasiRak: "R4-D3",
    harga: 70000,
    qty: 35,
    safety: 15,
    catatanHTML: "Edisi revisi <em>2023</em>"
  },
  {
    kode: "ADBI4430",
    judul: "Manajemen Pemasaran",
    kategori: "MK Pilihan",
    upbjj: "Surabaya",
    lokasiRak: "R2-A1",
    harga: 68000,
    qty: 18,
    safety: 12,
    catatanHTML: "Stok stabil untuk periode registrasi <strong>2026.1</strong>"
  },
  {
    kode: "BMPA4210",
    judul: "Statistika Pendidikan",
    kategori: "Problem-Based",
    upbjj: "Makassar",
    lokasiRak: "R5-C2",
    harga: 72000,
    qty: 6,
    safety: 10,
    catatanHTML: "Perlu <i>monitoring</i> distribusi minggu ini"
  },
  {
    kode: "PKOP4207",
    judul: "Kimia Dasar",
    kategori: "Praktikum",
    upbjj: "Denpasar",
    lokasiRak: "R3-D1",
    harga: 90000,
    qty: 4,
    safety: 6,
    catatanHTML: "Simpan bersama kit laboratorium <u>kering</u>"
  },
  {
    kode: "MKWU4108",
    judul: "Pendidikan Kewarganegaraan",
    kategori: "MK Wajib",
    upbjj: "Padang",
    lokasiRak: "R1-C4",
    harga: 50000,
    qty: 22,
    safety: 20,
    catatanHTML: "Batch baru masuk pada awal Mei 2026"
  }
];

const trackingData = {
  "DO2026-001": {
    nim: "123456789",
    nama: "Rina Wulandari",
    status: "Dalam Perjalanan",
    ekspedisi: "JNE Regular",
    pengiriman: "REG",
    tanggalKirim: "2026-05-23",
    paket: "PAKET-UT-001",
    total: 120000,
    perjalanan: [
      { waktu: "2026-05-23 10:12:20", keterangan: "Penerimaan di Loket: TANGSEL" },
      { waktu: "2026-05-23 14:07:56", keterangan: "Tiba di Hub: JAKSEL" },
      { waktu: "2026-05-24 08:44:01", keterangan: "Diteruskan ke Kantor Tujuan" }
    ]
  },
  "DO2026-002": {
    nim: "230411234",
    nama: "Bagus Pratama",
    status: "Terkirim",
    ekspedisi: "JNE Express",
    pengiriman: "EXP",
    tanggalKirim: "2026-05-20",
    paket: "PAKET-UT-002",
    total: 140000,
    perjalanan: [
      { waktu: "2026-05-20 09:15:10", keterangan: "Paket diterima di loket pengiriman" },
      { waktu: "2026-05-20 13:40:22", keterangan: "Paket diproses di hub Surabaya" },
      { waktu: "2026-05-21 07:55:03", keterangan: "Paket sedang diantar kurir" },
      { waktu: "2026-05-21 11:18:45", keterangan: "Paket diterima oleh mahasiswa" }
    ]
  },
  "DO2026-003": {
    nim: "230411235",
    nama: "Dewi Lestari",
    status: "Dalam Perjalanan",
    ekspedisi: "JNE Regular",
    pengiriman: "REG",
    tanggalKirim: "2026-05-24",
    paket: "PAKET-UT-001",
    total: 120000,
    perjalanan: [
      { waktu: "2026-05-24 08:05:31", keterangan: "Paket diterima di loket pengiriman" },
      { waktu: "2026-05-24 12:22:48", keterangan: "Paket menuju hub utama Jakarta" },
      { waktu: "2026-05-25 06:49:10", keterangan: "Paket diteruskan ke kantor tujuan" }
    ]
  },
  "DO2026-004": {
    nim: "230411236",
    nama: "Siti Rahma",
    status: "Terkirim",
    ekspedisi: "JNE Regular",
    pengiriman: "REG",
    tanggalKirim: "2026-05-18",
    paket: "PAKET-UT-002",
    total: 140000,
    perjalanan: [
      { waktu: "2026-05-18 10:02:14", keterangan: "Paket diterima di loket pengiriman" },
      { waktu: "2026-05-18 16:35:27", keterangan: "Paket masuk ke hub Makassar" },
      { waktu: "2026-05-19 09:10:41", keterangan: "Paket dibawa ke kantor cabang tujuan" },
      { waktu: "2026-05-19 15:28:19", keterangan: "Paket diterima oleh mahasiswa" }
    ]
  }
};

# SITTA UT — Tugas Praktik 2 Vue.js
**STSI4209 · Pengembangan Aplikasi Web**

---

## Struktur Proyek

```
tugas2-vue-ut/
├── index.html          ← Halaman utama / navigasi
├── stok.html           ← Halaman 1: Stok Bahan Ajar
├── tracking.html       ← Halaman 2: Tracking DO
├── css/
│   └── style.css       ← Stylesheet terpusat
└── js/
    ├── dataBahanAjar.js ← Data dummy (shared)
    ├── stok-app.js      ← Vue instance untuk stok.html
    └── tracking-app.js  ← Vue instance untuk tracking.html
```

---

## Cara Menjalankan

**Gunakan Live Server** di VS Code (klik kanan file index.html → Open with Live Server)

---

## Ringkasan Fitur per Indikator Capaian

| No | Indikator | Implementasi |
|----|-----------|-------------|
| 1 | Arsitektur & Struktur Proyek | Pemisahan file: `stok-app.js`, `tracking-app.js`, `dataBahanAjar.js` (data), `style.css` |
| 2 | Data Binding & List Rendering | `v-text`, `v-html`, `v-bind (:class, :style)`, `v-model`, `v-for` di tabel & list DO |
| 3 | Conditional | `v-if`, `v-else-if`, `v-else` untuk badge status; `v-show` untuk detail paket & filter kategori |
| 4 | Computed & Methods | `filteredStok`, `availableKategori`, `totalHarga`, `noDOBerikutnya`, `isiBahanAjar`, dll. |
| 5 | Watchers | ≥2 watcher di masing-masing file — pantau filter, stok, paket, pengiriman |
| 6 | Formulir & Validasi | Modal tambah/edit stok + form DO dengan validasi per field & pesan error |
| 7 | UI/UX | Design akademik-utilitarian, responsive, toast notifikasi, timeline perjalanan |

---

## Detail Teknis Penting

### Computed Property (Cached)
`filteredStok` dan properti lain di `computed` **tidak akan dihitung ulang** kecuali data dependensinya berubah. Ini adalah keunggulan `computed` atas `methods` untuk filtering dan sorting.

### Dependent Options
Filter Kategori **hanya muncul** setelah UT-Daerah dipilih (`v-if="filterUpbjj"`), dan pilihannya hanya menampilkan kategori yang tersedia di daerah tersebut (`availableKategori` computed).

### Watchers yang Diimplementasikan

**`stok-app.js`:**
- `filterUpbjj` → reset `filterKategori` + toast notifikasi
- `stok` (deep) → deteksi stok kosong, kirim toast peringatan
- `filterReorder` → toast notifikasi mode kritis

**`tracking-app.js`:**
- `formDO.paketKode` → tampilkan info paket + harga ke toast
- `doList` → notifikasi total DO terkini
- `formDO.pengiriman` → notifikasi ekspedisi dipilih

### `Vue.set()` untuk Reactivity
Pada update array of objects (edit stok, update perjalanan DO), digunakan `Vue.set(array, index, value)` agar perubahan terdeteksi Vue secara reaktif.

---


## Referensi
- Sufandi, U. U., Aprijani, D. A., & Pandiangan, P. (2021). Evaluasi dan hasil review desain user interface prototype aplikasi mobile SITTA Universitas Terbuka. *JANAPATI, 10*(3), 147–156.
- Sufandi, U. U. (2022). Analisis Kebutuhan dan Dokumentasi Sistem Informasi Tiras dan Transaksi Bahan Ajar Universitas Terbuka. *JANAPATI, 11*(2), 112–122.
- Vue.js 2 Documentation: https://v2.vuejs.org/

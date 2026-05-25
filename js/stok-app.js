const stokApp = new Vue({
  el: '#app',
  data: {
    upbjjList: upbjjList,
    kategoriList: kategoriList,
    stok: JSON.parse(JSON.stringify(stokList)),
    filterUpbjj: '',
    filterKategori: '',
    filterReorder: false,
    sortField: '',
    sortAsc: true,
    showModalTambah: false,
    formTambah: {
      kode: '',
      judul: '',
      kategori: '',
      upbjj: '',
      lokasiRak: '',
      harga: '',
      qty: '',
      safety: '',
      catatanHTML: ''
    },
    errorsTambah: {},
    showModalEdit: false,
    formEdit: {},
    editIndex: null,
    errorsEdit: {},
    toasts: [],
    filterLog: []
  },
  computed: {
    filteredStok: function () {
      const self = this;
      let result = self.stok.slice();
      if (self.filterUpbjj) {
        result = result.filter(function (item) {
          return item.upbjj === self.filterUpbjj;
        });
      }
      if (self.filterUpbjj && self.filterKategori) {
        result = result.filter(function (item) {
          return item.kategori === self.filterKategori;
        });
      }
      if (self.filterReorder) {
        result = result.filter(function (item) {
          return item.qty < item.safety || item.qty === 0;
        });
      }
      if (self.sortField) {
        result.sort(function (a, b) {
          let va = a[self.sortField];
          let vb = b[self.sortField];
          if (typeof va === 'string') {
            va = va.toLowerCase();
            vb = vb.toLowerCase();
          }
          if (va < vb) return self.sortAsc ? -1 : 1;
          if (va > vb) return self.sortAsc ? 1 : -1;
          return 0;
        });
      }

      return result;
    },
    availableKategori: function () {
      const self = this;
      if (!self.filterUpbjj) return [];
      const kategoris = self.stok
        .filter(function (item) { return item.upbjj === self.filterUpbjj; })
        .map(function (item) { return item.kategori; });
      return [...new Set(kategoris)];
    },
    totalStok: function () { return this.stok.length; },
    stokAman: function () {
      return this.stok.filter(function (i) { return i.qty >= i.safety; }).length;
    },
    stokMenipis: function () {
      return this.stok.filter(function (i) { return i.qty > 0 && i.qty < i.safety; }).length;
    },
    stokKosong: function () {
      return this.stok.filter(function (i) { return i.qty === 0; }).length;
    },
    sortIcon: function () {
      const self = this;
      return function (field) {
        if (self.sortField !== field) return '↕';
        return self.sortAsc ? '↑' : '↓';
      };
    },
    sortClass: function () {
      const self = this;
      return function (field) {
        if (self.sortField !== field) return '';
        return self.sortAsc ? 'sort-asc' : 'sort-desc';
      };
    }
  },
  watch: {
    filterUpbjj: function (newVal, oldVal) {
      this.filterKategori = '';
      if (newVal) {
        this.pushToast('Filter UT-Daerah diubah ke: ' + newVal, 'info');
        this.filterLog.push({
          waktu: new Date().toLocaleTimeString('id-ID'),
          aksi: 'Filter UT-Daerah → ' + newVal
        });
      }
    },
    stok: {
      deep: true,
      handler: function (newStok) {
        const kosong = newStok.filter(function (i) { return i.qty === 0; });
        if (kosong.length > 0) {
          const names = kosong.map(function (i) { return i.kode; }).join(', ');
          this.pushToast('⚠ Stok KOSONG: ' + names, 'danger');
        }
      }
    },
    filterReorder: function (val) {
      if (val) {
        this.pushToast('Mode Reorder aktif: menampilkan stok kritis', 'warn');
      }
    }
  },
  methods: {
    setSort: function (field) {
      if (this.sortField === field) {
        this.sortAsc = !this.sortAsc;
      } else {
        this.sortField = field;
        this.sortAsc = true;
      }
    },

    makeStokKey: function (item) {
      return [item.kode, item.upbjj, item.lokasiRak].join('::');
    },
    resetFilter: function () {
      this.filterUpbjj = '';
      this.filterKategori = '';
      this.filterReorder = false;
      this.sortField = '';
      this.sortAsc = true;
      this.pushToast('Filter berhasil direset', 'info');
    },
    statusItem: function (item) {
      if (item.qty === 0)             return { label: 'Kosong',  kelas: 'badge-danger', icon: '✕' };
      if (item.qty < item.safety)     return { label: 'Menipis', kelas: 'badge-warn',   icon: '⚠' };
      return                                 { label: 'Aman',    kelas: 'badge-ok',     icon: '✓' };
    },
    formatRupiah: function (val) {
      return 'Rp ' + Number(val).toLocaleString('id-ID');
    },
    bukaModalTambah: function () {
      this.formTambah = {
        kode: '', judul: '', kategori: '', upbjj: '',
        lokasiRak: '', harga: '', qty: '', safety: '', catatanHTML: ''
      };
      this.errorsTambah = {};
      this.showModalTambah = true;
    },

    tutupModalTambah: function () {
      this.showModalTambah = false;
    },

    validasiTambah: function () {
      const f = this.formTambah;
      const e = {};
      if (!f.kode.trim())            e.kode      = 'Kode MK tidak boleh kosong.';
      if (!f.judul.trim())           e.judul     = 'Judul tidak boleh kosong.';
      if (!f.kategori)               e.kategori  = 'Pilih kategori.';
      if (!f.upbjj)                  e.upbjj     = 'Pilih UT-Daerah.';
      if (!f.lokasiRak.trim())       e.lokasiRak = 'Lokasi rak tidak boleh kosong.';
      if (f.harga === '' || f.harga < 0)   e.harga  = 'Harga harus diisi (≥ 0).';
      if (f.qty === '' || f.qty < 0)       e.qty    = 'Qty harus diisi (≥ 0).';
      if (f.safety === '' || f.safety < 0) e.safety = 'Safety stock harus diisi (≥ 0).';
      const duplikat = this.stok.find(function (s) {
        return s.kode.toLowerCase() === f.kode.trim().toLowerCase()
          && s.upbjj === f.upbjj
          && s.lokasiRak.toLowerCase() === f.lokasiRak.trim().toLowerCase();
      });
      if (duplikat) e.kode = 'Kode MK untuk UT-Daerah dan lokasi rak tersebut sudah ada.';
      this.errorsTambah = e;
      return Object.keys(e).length === 0;
    },

    simpanTambah: function () {
      if (!this.validasiTambah()) return;
      const f = this.formTambah;
      this.stok.push({
        kode:       f.kode.trim().toUpperCase(),
        judul:      f.judul.trim(),
        kategori:   f.kategori,
        upbjj:      f.upbjj,
        lokasiRak:  f.lokasiRak.trim().toUpperCase(),
        harga:      Number(f.harga),
        qty:        Number(f.qty),
        safety:     Number(f.safety),
        catatanHTML: f.catatanHTML.trim()
      });
      this.showModalTambah = false;
      this.pushToast('✓ Bahan ajar baru berhasil ditambahkan!', 'info');
    },
    bukaModalEdit: function (item, index) {
      const self = this;
      const oriIndex = self.stok.findIndex(function (s) {
        return s.kode === item.kode
          && s.upbjj === item.upbjj
          && s.lokasiRak === item.lokasiRak;
      });
      self.editIndex = oriIndex;
      self.formEdit = Object.assign({}, self.stok[oriIndex]);
      self.errorsEdit = {};
      self.showModalEdit = true;
    },

    tutupModalEdit: function () {
      this.showModalEdit = false;
    },

    validasiEdit: function () {
      const f = this.formEdit;
      const e = {};
      if (!f.judul.trim())           e.judul     = 'Judul tidak boleh kosong.';
      if (!f.kategori)               e.kategori  = 'Pilih kategori.';
      if (!f.upbjj)                  e.upbjj     = 'Pilih UT-Daerah.';
      if (!f.lokasiRak.trim())       e.lokasiRak = 'Lokasi rak tidak boleh kosong.';
      if (f.harga === '' || f.harga < 0)   e.harga  = 'Harga harus ≥ 0.';
      if (f.qty === '' || f.qty < 0)       e.qty    = 'Qty harus ≥ 0.';
      if (f.safety === '' || f.safety < 0) e.safety = 'Safety stock harus ≥ 0.';
      const duplikat = this.stok.findIndex(function (s, idx) {
        return idx !== this.editIndex
          && s.kode.toLowerCase() === f.kode.toLowerCase()
          && s.upbjj === f.upbjj
          && s.lokasiRak.toLowerCase() === f.lokasiRak.trim().toLowerCase();
      }, this);
      if (duplikat !== -1) e.lokasiRak = 'Kombinasi kode, UT-Daerah, dan lokasi rak sudah dipakai.';
      this.errorsEdit = e;
      return Object.keys(e).length === 0;
    },

    simpanEdit: function () {
      if (!this.validasiEdit()) return;
      const f = this.formEdit;
      Vue.set(this.stok, this.editIndex, {
        kode:       f.kode,
        judul:      f.judul.trim(),
        kategori:   f.kategori,
        upbjj:      f.upbjj,
        lokasiRak:  f.lokasiRak.trim().toUpperCase(),
        harga:      Number(f.harga),
        qty:        Number(f.qty),
        safety:     Number(f.safety),
        catatanHTML: f.catatanHTML
      });
      this.showModalEdit = false;
      this.pushToast('✓ Data bahan ajar berhasil diperbarui!', 'info');
    },
    pushToast: function (msg, type) {
      const self = this;
      const toast = { msg: msg, type: type || 'info', id: Date.now() };
      self.toasts.push(toast);
      setTimeout(function () {
        self.toasts = self.toasts.filter(function (t) { return t.id !== toast.id; });
      }, 3500);
    }
  }
});

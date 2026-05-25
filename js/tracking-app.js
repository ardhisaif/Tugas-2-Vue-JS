const trackingApp = new Vue({
  el: '#app',
  data: {
    pengirimanList: pengirimanList,
    paketList: paketList,
    stokList: stokList,
    doList: (function () {
      return Object.keys(trackingData).map(function (noDO) {
        const d = trackingData[noDO];
        return Object.assign({ noDO: noDO }, d);
      });
    })(),
    selectedDO: null,
    showFormTambah: false,
    formDO: {
      nim: '',
      nama: '',
      pengiriman: '',
      paketKode: '',
      tanggalKirim: ''
    },
    errorsDO: {},
    ekspedisiMap: {
      REG: 'JNE Regular',
      EXP: 'JNE Express'
    },
    toasts: [],
    searchNoDO: '',
    searchNIM: ''
  },
  computed: {
    selectedPaketDetail: function () {
      const self = this;
      if (!self.formDO.paketKode) return null;
      return self.paketList.find(function (p) { return p.kode === self.formDO.paketKode; }) || null;
    },
    isiBahanAjar: function () {
      const self = this;
      if (!self.selectedPaketDetail) return [];
      return self.selectedPaketDetail.isi.map(function (kode) {
        const item = self.stokList.find(function (s) { return s.kode === kode; });
        return item ? item : { kode: kode, judul: '(tidak ditemukan)' };
      });
    },
    totalHarga: function () {
      return this.selectedPaketDetail ? this.selectedPaketDetail.harga : 0;
    },
    noDOBerikutnya: function () {
      const tahun = new Date().getFullYear();
      const seq = this.doList.reduce(function (maks, item) {
        const match = /^DO(\d{4})-(\d+)$/.exec(item.noDO);
        if (!match) return maks;
        if (Number(match[1]) !== tahun) return maks;
        return Math.max(maks, Number(match[2]));
      }, 0) + 1;
      const seqStr = String(seq).padStart(3, '0');
      return 'DO' + tahun + '-' + seqStr;
    },
    filteredDO: function () {
      const self = this;
      return self.doList.filter(function (d) {
        const matchNoDO = !self.searchNoDO || d.noDO.toLowerCase().includes(self.searchNoDO.toLowerCase());
        const matchNIM  = !self.searchNIM  || d.nim.includes(self.searchNIM);
        return matchNoDO && matchNIM;
      });
    },
    totalDO: function () { return this.doList.length; },
    doDalamPerjalanan: function () {
      return this.doList.filter(function (d) { return d.status === 'Dalam Perjalanan'; }).length;
    },
    doTerkirim: function () {
      return this.doList.filter(function (d) { return d.status === 'Terkirim'; }).length;
    }
  },
  watch: {
    'formDO.paketKode': function (newVal) {
      if (newVal) {
        const paket = this.paketList.find(function (p) { return p.kode === newVal; });
        if (paket) {
          this.pushToast('Paket dipilih: ' + paket.nama + ' — ' + this.formatRupiah(paket.harga), 'info');
        }
      }
    },
    doList: function (newList) {
      if (newList.length > 0) {
        this.pushToast('Total DO terdaftar: ' + newList.length, 'info');
      }
    },
    'formDO.pengiriman': function (newVal) {
      if (newVal) {
        const nama = this.ekspedisiMap[newVal] || newVal;
        this.pushToast('Ekspedisi dipilih: ' + nama, 'info');
      }
    }
  },
  methods: {
    pilihDO: function (do_item) {
      this.selectedDO = (this.selectedDO && this.selectedDO.noDO === do_item.noDO) ? null : do_item;
    },
    bukaFormTambah: function () {
      const today = this.getTanggalHariIni();
      this.formDO = {
        nim: '', nama: '', pengiriman: '', paketKode: '', tanggalKirim: today
      };
      this.errorsDO = {};
      this.showFormTambah = true;
    },

    tutupFormTambah: function () {
      this.showFormTambah = false;
    },

    validasiDO: function () {
      const f = this.formDO;
      const e = {};
      if (!f.nim.trim())          e.nim         = 'NIM tidak boleh kosong.';
      else if (!/^\d{9}$/.test(f.nim.trim())) e.nim = 'NIM harus 9 digit angka.';
      if (!f.nama.trim())         e.nama        = 'Nama tidak boleh kosong.';
      if (!f.pengiriman)          e.pengiriman  = 'Pilih ekspedisi.';
      if (!f.paketKode)           e.paketKode   = 'Pilih paket bahan ajar.';
      if (!f.tanggalKirim)        e.tanggalKirim = 'Tanggal kirim harus diisi.';
      this.errorsDO = e;
      return Object.keys(e).length === 0;
    },

    simpanDO: function () {
      if (!this.validasiDO()) return;
      const f = this.formDO;
      const noDO = this.noDOBerikutnya;
      const ekspedisi = this.ekspedisiMap[f.pengiriman] || f.pengiriman;
      const newDO = {
        noDO:        noDO,
        nim:         f.nim.trim(),
        nama:        f.nama.trim(),
        status:      'Dalam Perjalanan',
        ekspedisi:   ekspedisi,
        pengiriman:  f.pengiriman,
        tanggalKirim: f.tanggalKirim,
        paket:       f.paketKode,
        total:       this.totalHarga,
        perjalanan: [
          {
            waktu: f.tanggalKirim + ' 08:00:00',
            keterangan: 'Penerimaan di Loket SITTA UT'
          }
        ]
      };
      this.doList.push(newDO);
      this.showFormTambah = false;
      this.selectedDO = newDO;
      this.pushToast('✓ DO ' + noDO + ' berhasil dibuat!', 'info');
    },

    getTanggalHariIni: function () {
      const now = new Date();
      const tahun = now.getFullYear();
      const bulan = String(now.getMonth() + 1).padStart(2, '0');
      const tanggal = String(now.getDate()).padStart(2, '0');
      return tahun + '-' + bulan + '-' + tanggal;
    },
    tambahPerjalanan: function (do_item) {
      const input = window.prompt('Masukkan keterangan status terbaru:');
      if (!input || !input.trim()) return;
      const idx = this.doList.findIndex(function (d) { return d.noDO === do_item.noDO; });
      if (idx === -1) return;
      const now = new Date();
      const waktu = now.getFullYear() + '-'
        + String(now.getMonth() + 1).padStart(2, '0') + '-'
        + String(now.getDate()).padStart(2, '0') + ' '
        + String(now.getHours()).padStart(2, '0') + ':'
        + String(now.getMinutes()).padStart(2, '0') + ':'
        + String(now.getSeconds()).padStart(2, '0');
      this.doList[idx].perjalanan.push({ waktu: waktu, keterangan: input.trim() });
      Vue.set(this.doList, idx, this.doList[idx]);
      this.selectedDO = this.doList[idx];
      this.pushToast('Status perjalanan DO diperbarui', 'info');
    },
    tandaiTerkirim: function (do_item) {
      const idx = this.doList.findIndex(function (d) { return d.noDO === do_item.noDO; });
      if (idx === -1) return;
      this.doList[idx].status = 'Terkirim';
      const now = new Date();
      const waktu = now.getFullYear() + '-'
        + String(now.getMonth() + 1).padStart(2, '0') + '-'
        + String(now.getDate()).padStart(2, '0') + ' '
        + String(now.getHours()).padStart(2, '0') + ':'
        + String(now.getMinutes()).padStart(2, '0') + ':00';
      this.doList[idx].perjalanan.push({ waktu: waktu, keterangan: 'Paket diterima oleh penerima' });
      Vue.set(this.doList, idx, this.doList[idx]);
      this.selectedDO = this.doList[idx];
      this.pushToast('✓ DO ' + do_item.noDO + ' telah ditandai Terkirim!', 'info');
    },
    getNamaPaket: function (kode) {
      const p = this.paketList.find(function (x) { return x.kode === kode; });
      return p ? p.nama : kode;
    },
    statusDOBadge: function (status) {
      if (status === 'Terkirim')          return 'badge-ok';
      if (status === 'Dalam Perjalanan')  return 'badge-warn';
      return 'badge-danger';
    },
    formatRupiah: function (val) {
      return 'Rp ' + Number(val).toLocaleString('id-ID');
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

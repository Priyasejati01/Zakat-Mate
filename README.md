# Zakatmate

**Zakatmate** adalah aplikasi web edukasi dan kalkulator zakat berbasis front-end yang dirancang untuk membantu pengguna memahami ketentuan zakat serta menghitung kewajiban zakat secara otomatis sesuai standar ketetapan BAZNAS

## Fitur Utama

* **Edukasi & Panduan Zakat:** Informasi ringkas mengenai pengertian zakat, 10 jenis zakat (Fitrah hingga Perusahaan), serta 8 golongan penerima zakat (*asnaf*).
* **Kalkulator 9 Jenis Zakat:**
  1. Zakat Fitrah (berdasarkan jumlah jiwa, takaran beras, dan harga beras)
  2. Zakat Penghasilan / Profesi (perhitungan nisab bulanan otomatis)
  3. Zakat Emas & Perak (cek nisab gram dan masa kepemilikan/haul)
  4. Zakat Pertanian & Perkebunan (penyesuaian kadar 5% atau 10% berdasarkan jenis pengairan)
  5. Zakat Perdagangan (modal, keuntungan, piutang dikurangi utang jatuh tempo)
  6. Zakat Tabungan (perhitungan saldo bersih tanpa bunga bank)
  7. Zakat Saham & Investasi (nilai aset ditambah dividen)
  8. Zakat Peternakan (kambing/domba dan sapi/kerbau sesuai nisab ekor)
  9. Zakat Rikaz & Perusahaan (kadar 20% untuk barang temuan dan 2,5% untuk aset bersih perusahaan)
* **Pembaruan Harga Acuan Berbasis JSON (AJAX):** Mengambil data harga acuan emas, perak, dan beras secara *asynchronous* menggunakan `fetch()` dari endpoint lokal `api-harga.json` yang mengacu pada SK Ketetapan BAZNAS, dengan mekanisme *fallback* ke `localStorage` jika offline
* **Dashboard & Manajemen Konten:** Pengelolaan data pengertian, jenis zakat, asnaf, dan pengaturan harga acuan secara dinamis melalui penyimpanan lokal browser

## Struktur Proyek

```text
Zakat-Mate/
├── index.html          # Halaman utama / beranda
├── dashboard.html      # Halaman manajemen data & pengaturan acuan harga
├── kalkulator.html     # Halaman kalkulator interaktif berbagai jenis zakat
├── nisab.html          # Halaman informasi batas wajib zakat (nisab) & haul
├── penyaluran.html     # Halaman informasi 8 golongan penerima zakat (asnaf)
├── zakat.html          # Halaman edukasi jenis-jenis zakat
├── api-harga.json      # Endpoint JSON lokal untuk harga acuan emas, perak, beras, dan nisab
├── data.js             # Data default aplikasi dan utilitas manajemen localStorage
├── script.js           # Logika pemanggilan AJAX (fetch), navigasi tab, dan rumus kalkulator
├── loader.js           # Skrip pemuat komponen/tampilan halaman
└── style.css           # Lembar gaya (styling) antarmuka aplikasi

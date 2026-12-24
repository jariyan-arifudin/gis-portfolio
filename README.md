# Portofolio, Jariyan Arifudin

Situs statis (HTML, CSS, JS biasa, tanpa build) berupa lembar data teknis. Fungsinya sebagai versi lengkap CV. Dua bahasa (ID/EN), tema terang/gelap, peta Leaflet. Header menempel di beranda; di layar kecil menu jadi dropdown.

## Struktur
```
index.html / project.html   halaman (project.html?p=slug)
assets/css/style.css        seluruh gaya
assets/js/data.js           SEMUA konten (proyek, pengalaman, sertifikat, teks UI, konfigurasi)
assets/js/common.js         bahasa, tema, header/footer, peta dasar
assets/js/main.js           beranda
assets/js/project.js        halaman proyek
assets/img/about/           jariyan-portrait.jpg (foto profil 4:5, satu-satunya .jpg)
assets/img/archive/         Map Archive: 20 peta Top Showcase (grid 5 baris x 4 kolom), .png kebab-case
assets/img/certs/           Credentials: cred-featured-01..03.png + 38 gambar pelatihan, .png kebab-case (berwatermark)
assets/img/                 juga foto proyek (nama sesuai `photos` di data.js)
assets/CV - Jariyan Arifudin.pdf, Portfolio - Jariyan Arifudin.pdf   CV dan Portfolio PDF (belum ada, wajib ditaruh)
tools/watermark.py          beri watermark gambar sertifikat
private/certs/              gambar sertifikat polos (tidak ikut ke Git)
CNAME                       domain kustom (hapus kalau tidak pakai)
```

## Cara mengedit
Semua teks ada di `assets/js/data.js`. Jangan ubah HTML untuk mengganti isi.

- **Tambah proyek**: salin satu blok di `window.PROJECTS`, ganti `slug` (unik, huruf kecil dan tanda hubung), `catKey`, `year`, `lat`, `lng`, lalu isi blok `id` dan `en`. Beranda dan halaman proyek otomatis ikut.
- **Angka kunci, hasil, batasan, slider**: di `window.PROJECT_EXTRA` (bagian bawah data.js). `meta` = 2-3 angka kunci, `points` = butir hasil, `limits` = batasan, `compare` = slider sebelum/sesudah (kosong = tidak tampil).
- **Rekam Jejak** (tab All / Work / Organization / Education, ada jumlahnya): `window.EXPERIENCE`. Isi `loc`, `lat`, `lng` pada baris Work agar muncul di peta Work.
- **Urutan tampil** (otomatis, urutan di data.js bebas): Atlas Proyek = tahun terbaru dulu, tahun sama A-Z; Map Archive dan Trainings = A-Z menurut judul pada bahasa aktif.
- **Map Archive** (Top 20 Showcase, 11 peta arsip lama + 9 peta baru): `window.MAP_ARCHIVE`, satu blok per gambar (`title`, `loc`, `year`, `img`, opsional `credit` dan `yn`). Gambar di `assets/img/archive/`, nama huruf kecil kebab-case `.png` (lihat `img` tiap blok). Grid desktop 4 kolom, jadi 20 kartu = 5 baris x 4 kolom. Jumlah peta dihitung otomatis. Kategori filter: `ARCHIVE_CATS` (empat).
- **Pelatihan**: `window.TRAININGS`, dikelompokkan per penyelenggara; tiap item punya `c` (kategori, lihat `TRAIN_CATS`). Arsip Peta memakai `c` dari `ARCHIVE_CATS`. Hanya judul, penyelenggara, tahun; tanpa tautan. Tiap item sudah punya `img` ke `assets/img/certs/<nama>.png`. Kategori Environmental GIS memakai kunci `hydro`.
- **Foto profil**: `assets/img/about/jariyan-portrait.jpg`, rasio 4:5. Baris dengan `project: "slug"` mengambil teks dari proyeknya dan menampilkan tombol "Lihat proyek".
- **Sertifikasi**: `window.CERTS` (judul, penerbit, tanggal, ID kredensial, `img`).
- **Kontak, CV, Portfolio PDF**: `window.CONFIG`.

## Watermark sertifikat dan Arsip Peta
Watermark diagonal tipis "Jariyan Arifudin" ditulis ke file gambar (bukan overlay CSS), jadi ikut tersimpan bila gambar diunduh. Situs ini tanpa build, jadi **watermark tidak muncul otomatis**: skrip harus dijalankan di komputermu sebelum mengunggah ke GitHub.

Cara termudah (Windows):
1. Taruh gambar polos (PNG) di `assets/img/certs/` dengan nama persis seperti di `data.js` (`cred-featured-01.png` dst. dan 36 nama pelatihan). Semua gambar di bagian Kredensial harus melewati langkah ini.
2. Salin dulu gambar aslinya ke folder lain sebagai cadangan.
3. Klik dua kali `tools/watermark.bat` (perlu Python terpasang). Gambar ditimpa menjadi PNG ber-watermark. Folder `assets/img/archive/` (Arsip Peta) ikut diproses otomatis dengan watermark yang jauh lebih tipis (opacity 30 dibanding 64 pada sertifikat). Gambar yang sudah bertanda dilewati, jadi aman dijalankan ulang.

Cara lain: simpan gambar asli di `private/certs/` lalu jalankan `python3 tools/watermark.py`; hasil ditulis ke `assets/img/certs/`. Folder `private/` diabaikan Git sehingga gambar asli tidak ikut terunggah.

## Peta dasar (gratis, tanpa API key)
Tiga pilihan: **Simpel** (Esri Light/Dark Gray Canvas), **Topografi** (Esri World Topo Map), **Satelit** (Esri World Imagery). Semuanya tanpa key dan tanpa akun. Ketiganya layanan gratis dengan kebijakan pemakaian wajar; untuk portofolio pribadi aman, tetapi bila trafik situs sangat besar pertimbangkan layanan lain. Atribusi tampil otomatis di pojok peta; jangan dihapus. Kecepatan zoom diatur di `S.mapOpts` (common.js).

## Deploy ke GitHub Pages
1. Buat repositori, unggah semua isi folder ini ke root.
2. Settings > Pages → Source: *Deploy from a branch*, branch `main`, folder `/ (root)`.
3. Situs aktif di `https://<username>.github.io/<repo>/`.

**Domain kustom**: isi `CNAME` dengan satu baris domain (mis. `portfolio.namamu.com`), tambahkan record DNS (CNAME ke `<username>.github.io`, atau A record ke IP GitHub Pages untuk domain apex), lalu isi *Custom domain* di Settings > Pages dan aktifkan *Enforce HTTPS*. **Kalau tidak punya domain, hapus berkas `CNAME`.**

Tes lokal: `python3 -m http.server` lalu buka `http://localhost:8000`.

## Wajib diganti / dicek sebelum publik
- [ ] `assets/CV - Jariyan Arifudin.pdf` dan `assets/Portfolio - Jariyan Arifudin.pdf` (belum ada; tidak diubah di revisi ini)
- [ ] `assets/img/about/jariyan-portrait.jpg` (4:5), 20 gambar di `assets/img/archive/`, 39 gambar di `assets/img/certs/` (belum ada: tampil placeholder "Gambar belum ditambahkan" beserta path yang diharapkan)
- [ ] Foto di `assets/img/` (nama sesuai `photos` di data.js)
- [ ] Gambar sertifikat lewat `tools/watermark.py`
- [ ] Koordinat lokasi pada tab Work (perkiraan, ditandai di komentar data.js)
- [ ] **`limits` dan `points` di `PROJECT_EXTRA` berstatus DRAF** (ditulis dari teks proyekmu, penilaian batasan adalah dugaan). Baca satu per satu dan koreksi.
- [ ] Posisi penanda proyek (semua perkiraan)
- [ ] `CNAME` (isi domain atau hapus)
- [ ] Teks `og:` di `<head>` kedua halaman; tambahkan `og:image` bila ada gambar sampul
- [ ] Contoh slider: isi `compare` bila ada pasangan gambar sebelum/sesudah

## Etika & privasi
- Proyek untuk instansi/klien (KLH/BPLH, Kementerian Pertanian, Burung Indonesia, KOMBI, Kelurahan Padebuolo, dll.) sebaiknya sudah mendapat izin publikasi. Kalau ragu, sembunyikan atau samarkan.
- Situs memuat email dan nomor WhatsApp atas permintaanmu. Keduanya publik dan bisa diambil bot untuk spam; ubah atau hapus di `CONFIG.contact` bila perlu. NIM dan alamat rumah tidak dicantumkan.
- Atribusi peta (OpenStreetMap, Esri) tampil otomatis di peta; jangan dihapus.

Watermark memakai font Archivo (font situs, lisensi OFL) yang sudah disertakan di `tools/fonts/`. Watermark hanya menghalangi pengambilan mentah-mentah; gambar yang sudah dipublikasikan tetap bisa difoto layar.

## Catatan teks peta baru
Sembilan peta Map Archive terbaru: tahun 2010-2020 (dua peta titik panas) dan 2015 (SPI-3) adalah **periode/tahun data** (ditandai "periode data"/"tahun data" di kartu), bukan tahun pembuatan. Tahun 2026 pada peta Jambi lain berasal dari teks pada peta. Kredit tim: Kelompok 11 ASLA (2 peta Ngrancah), Kelompok 5 KKL 2 GEL 2024 (Paseban). Pastikan izin publikasi untuk peta kerja kelompok dan peta instansi.

## Proyek ke-11 sampai ke-13 (revisi 16)
- `oil-palm-counting-yolo` (Agu 2026), `progo-lulc-random-forest` (Jan 2026, data tahun 2015), `lidar-terrain-mapping` (Des 2024). Urutan Atlas memakai tahun saja, jadi dua proyek 2026 tersusun A-Z bersama proyek 2026 lain.
- Koordinat ketiganya PERKIRAAN (ditandai di komentar data.js). Lokasi LiDAR baru setingkat provinsi.
- Header bagian 05 memakai `docLabel` (Dokumentasi Hasil / Output Documentation). Gambar: `assets/img/oil-palm-1..3.png`, `assets/img/progo-lulc-1..3.png`, `assets/img/lidar-terrain-1..3.png`.
- Foto 3 proyek sawit = keluaran Hugging Face (SawitGuard-GNN). Batasan Progo dan LiDAR sengaja kosong (tidak ada di catatan sumber).
- Tabel akurasi per kelas ada di bagian 04 proyek Progo (`rtable`).

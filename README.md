# 🐾 miyongmap — WebGIS Persebaran Kafe dengan Kucing (Cat Cafe) di D.I. Yogyakarta

> *"Find your comfort space with miyong innit."*

**miyongmap** adalah aplikasi WebGIS tematik pariwisata yang memetakan persebaran kafe dengan kucing (*cat cafe*) di Daerah Istimewa Yogyakarta. Pengguna dapat menjelajahi lokasi kafe pada peta interaktif, melihat kisaran harga menu dan jam operasional, mencari kafe berdasarkan nama, serta menemukan kafe terdekat dari posisi mereka saat ini.

Produk ini dibuat sebagai tugas responsi mata kuliah PGWEB.

---

## Tautan

| | |
|---|---|
| **Demo (GitHub Pages)** | https://miftahts.github.io/pgweb-studikasus/ |
| **Repositori GitHub** | https://github.com/miftahts/pgweb-studikasus |

> **Catatan:** GitHub Pages hanya menyajikan file statis (HTML, CSS, JS). Halaman tabel (PHP), data kafe dari MySQL, dan layer WMS GeoServer hanya berjalan penuh di server lokal (XAMPP + GeoServer).

---

## Daftar Isi
1. [Latar Belakang](#latar-belakang)
2. [Tujuan](#tujuan)
3. [Deskripsi Produk & Fitur](#deskripsi-produk--fitur)
4. [Teknologi Pembangun](#teknologi-pembangun)
5. [Arsitektur Sistem](#arsitektur-sistem)
6. [Struktur Folder](#struktur-folder)
7. [Sumber Data](#sumber-data)
8. [Struktur Database](#struktur-database)
9. [Penjelasan Kode Penting](#penjelasan-kode-penting)
10. [Tangkapan Layar](#tangkapan-layar)
11. [Cara Instalasi & Menjalankan](#cara-instalasi--menjalankan)
12. [Konfigurasi GeoServer (WMS)](#konfigurasi-geoserver-wms)
13. [Rencana Pengembangan](#rencana-pengembangan)
14. [Pembuat & Lisensi](#pembuat--lisensi)

---

## Latar Belakang

Yogyakarta dikenal sebagai kota pelajar sekaligus destinasi wisata utama di Indonesia. Pertumbuhan kafe di kota ini sangat pesat dan menjadi bagian dari gaya hidup wisatawan maupun mahasiswa. Salah satu tren yang berkembang adalah *cat cafe*, yaitu kafe yang menyediakan ruang bersantai bersama kucing sebagai daya tarik utamanya. Konsep ini populer karena memberi pengalaman rekreasi sederhana, suasana yang menenangkan, dan sarana melepas penat, terutama bagi anak muda yang menjalani rutinitas padat.

Meski jumlahnya terus bertambah, informasi tentang cat cafe di Yogyakarta masih **tersebar di berbagai platform** (media sosial, ulasan daring, dan aplikasi peta umum). Pengguna yang ingin mencari tempat dengan suasana ini umumnya harus membuka banyak sumber, dan aplikasi peta umum tidak menyediakan **penyaringan khusus untuk kafe yang memiliki kucing**. Akibatnya, wisatawan sulit mengetahui lokasi-lokasi tersebut secara utuh, berapa kisaran harganya, kapan jam bukanya, dan mana yang paling dekat dari posisi mereka.

Permasalahan ini bersifat **spasial**: pertanyaan utamanya adalah *"di mana lokasinya, dan seberapa jauh dari saya?"*. Sistem Informasi Geografis berbasis web (WebGIS) merupakan solusi yang tepat karena mampu menyajikan data lokasi secara visual, interaktif, dan dapat diakses melalui peramban tanpa instalasi aplikasi tambahan. Dengan memadukan **basis data atribut** (nama, harga, jam buka), **data spasial** (koordinat dan batas wilayah), serta **peta interaktif**, informasi yang semula tersebar dapat dikumpulkan dalam satu produk terpadu.

Dari latar belakang tersebut, dibangunlah **miyongmap** sebagai WebGIS tematik pariwisata yang menjadi pusat informasi persebaran cat cafe di Yogyakarta. Nama *miyong* diambil dari bunyi kucing ("meong") agar identitas produk mudah diingat dan sesuai dengan temanya.

## Tujuan

1. Menyajikan persebaran cat cafe di D.I. Yogyakarta dalam bentuk peta interaktif.
2. Mengintegrasikan basis data MySQL, layanan peta GeoServer (WMS), dan pustaka Leaflet JS dalam satu sistem WebGIS.
3. Membantu wisatawan menemukan kafe terdekat dari lokasi mereka beserta informasi harga dan jam buka.
4. Menjadi media pembelajaran penerapan teknologi WebGIS dari hulu (database) ke hilir (antarmuka pengguna).

---

## Deskripsi Produk & Fitur

Produk terdiri dari **tiga halaman utama**:

| Halaman | File | Fungsi |
|---|---|---|
| **Landing Page** | `index.html` | Halaman sambutan dengan identitas produk dan tombol menuju data kafe. |
| **Peta Interaktif (WebGIS)** | `peta.html` | Peta utama berisi marker kafe, layer batas wilayah dari GeoServer, panel daftar, pencarian, dan lokasi pengguna. |
| **Tabel Data** | `tabel.php` | Tabel daftar kafe yang dibaca langsung dari database MySQL oleh PHP, lengkap dengan pencarian dan tautan ke peta. |

**Fitur utama pada peta:**

- **Tiga pilihan basemap**: OpenStreetMap, Topografi (OpenTopoMap), dan Satelit (Esri World Imagery).
- **Layer WMS GeoServer**: batas wilayah D.I. Yogyakarta, dapat dinyalakan/dimatikan.
- **Marker kustom** berbentuk jejak kaki kucing, dengan *popup* berisi nama, kisaran harga menu, jam buka, dan tombol "Buka di Google Maps".
- **Pencarian kafe** berdasarkan nama secara *real-time*.
- **Panel daftar kafe**; klik item untuk terbang (*fly to*) ke lokasi dan membuka popup.
- **Lokasiku & Kafe Terdekat**: memakai Geolocation API untuk menandai posisi pengguna beserta lingkaran akurasi GPS, menghitung jarak ke setiap kafe, lalu mengurutkan daftar dari yang terdekat.
- **Mode layar penuh** (plugin Leaflet Fullscreen).
- **Integrasi antarhalaman**: tombol "Lihat di peta" pada tabel membuka peta dan langsung menyorot kafe terkait melalui parameter `?id=`.
- **Responsif**: tampilan menyesuaikan perangkat desktop maupun seluler (Bootstrap + *media query*).

---

## 🛠️ Teknologi Pembangun

| Kategori | Teknologi | Peran dalam Produk |
|---|---|---|
| Antarmuka | **HTML5 & CSS3** | Struktur halaman dan gaya visual kustom (`css/style.css`). |
| Framework UI | **Bootstrap 5.3.3** | Grid, navbar, tabel responsif, dan form. |
| Peta | **Leaflet JS 1.9.4** | Pustaka peta interaktif (marker, popup, layer, kontrol). |
| Plugin Leaflet | **Leaflet.fullscreen 3.0.2** | Tombol layar penuh pada peta. |
| | **Leaflet.locatecontrol 0.79.0** | Kontrol lokasi pengguna (*dimuat; fungsi lokasi utama memakai Geolocation API kustom*). |
| | **L.control.layers** (bawaan) | Pengatur basemap dan overlay. |
| Basis Data | **MySQL** (via XAMPP / phpMyAdmin) | Menyimpan atribut dan koordinat kafe. |
| Backend | **PHP (mysqli)** | Menghubungkan MySQL ke web: menampilkan tabel dan membuat GeoJSON. |
| Peta Server | **GeoServer (WMS)** | Menyajikan layer batas wilayah `webgis:batas_diy`. |
| Format Data | **GeoJSON** | Format pertukaran data antara PHP dan Leaflet. |
| Basemap | OpenStreetMap, OpenTopoMap, Esri World Imagery | Peta dasar berbasis tile. |
| Font | Google Fonts — Bricolage Grotesque | Tipografi antarmuka. |

---

## Arsitektur Sistem

```
┌──────────────────────────── PENGGUNA (Browser) ────────────────────────────┐
│   index.html        peta.html + js/peta.js           tabel.php (hasil HTML) │
└───────┬─────────────────┬──────────────────────┬────────────────────┬──────┘
        │                 │ fetch()              │ WMS GetMap         │
        │                 ▼                      ▼                    │
        │          api/kafe.php            GeoServer :8080            │
        │       (MySQL → GeoJSON)        workspace: webgis            │
        │                 │               layer: batas_diy            │
        │                 ▼                                           │
        └───────►  api/koneksi.php  ◄─────────────────────────────────┘
                          │
                          ▼
                MySQL: webgis_kafe_miyong
                      tabel `kafe`
```

**Alur kerja singkat**

1. Data kafe disimpan di tabel `kafe` pada MySQL.
2. `tabel.php` membaca tabel tersebut dan menampilkannya sebagai tabel HTML.
3. `api/kafe.php` membaca tabel yang sama lalu mengubahnya menjadi **GeoJSON** (setiap baris menjadi satu *Feature* bertipe *Point*).
4. `js/peta.js` mengambil GeoJSON melalui `fetch()`, membuat marker Leaflet, mengisi panel daftar, dan menangani pencarian serta jarak.
5. Secara paralel, Leaflet meminta gambar layer batas wilayah ke GeoServer melalui protokol **WMS** dan menumpuknya di atas basemap.

---

## Struktur Folder

```
miyongmap/
├── index.html          # Landing page
├── peta.html           # Halaman peta interaktif (WebGIS)
├── tabel.php           # Halaman tabel data dari MySQL
├── api/
│   ├── koneksi.php     # Koneksi ke database MySQL
│   └── kafe.php        # Endpoint: MySQL -> GeoJSON
├── js/
│   └── peta.js         # Logika peta (Leaflet, WMS, lokasi, pencarian)
├── css/
│   └── style.css       # Gaya tampilan kustom
├── assets/
│   └── cat.png         # Gambar maskot landing page
├── database/
│   └── kafe.sql        # Skrip pembuat database, tabel, dan data
├── screenshots/        # Tangkapan layar untuk README (tambahkan sendiri)
└── README.md
```

---

## Sumber Data

| Data | Jenis | Sumber |
|---|---|---|
| Nama kafe, kisaran harga menu, jam buka | Atribut (tabular) | Pengumpulan data mandiri dari Google Maps dan akun media sosial resmi tiap kafe. *(sesuaikan jika ada sumber lain)* |
| Koordinat (latitude, longitude) | Spasial (titik) | Diambil dari Google Maps lalu disimpan dalam sistem koordinat WGS 84 (EPSG:4326). |
| Batas wilayah D.I. Yogyakarta | Spasial (poligon) | **[ISI SESUAI SUMBER ANDA]**, misalnya Badan Informasi Geospasial (Peta RBI) / Geoportal DIY / Indonesia Geospasial. Dipublikasikan melalui GeoServer sebagai layer `webgis:batas_diy`. |
| Peta dasar | Raster tile | © OpenStreetMap contributors, © OpenTopoMap, Tiles © Esri. |
| Pustaka & ikon | Open source | Leaflet, Bootstrap, plugin Leaflet (lisensi sumber terbuka). |

> Data harga dan jam buka bersifat dinamis dan dapat berubah sewaktu-waktu. Tanggal pengumpulan data: **22 Desember 2026**.

---

## Struktur Database

**Database:** `webgis_kafe_miyong`  **Tabel:** `kafe`

| Kolom | Tipe | Keterangan |
|---|---|---|
| `id` | INT, AUTO_INCREMENT, PK | Identitas unik kafe |
| `nama` | VARCHAR(100) | Nama kafe |
| `latitude` | DECIMAL(10,7) | Garis lintang |
| `longitude` | DECIMAL(10,7) | Garis bujur |
| `harga_min` | INT | Harga menu terendah (Rp) |
| `harga_max` | INT | Harga menu tertinggi (Rp) |
| `jam_buka` | VARCHAR(60) | Jam operasional |

Saat ini tabel berisi **10 kafe**, antara lain Tampa Coffee Bar, Lugaru Baru, Saorsa Kopi [Selatan], Awan Mbengi Coffee & Sisha Stall, Kopi Tempuran, Petsaga, Sua Coffee, Dasawarsa Coffee Roasters, Temanlama Jogja, dan Toko Kopi Oetama.

---

## Penjelasan Kode Penting

### 1. Koneksi database — `api/koneksi.php`
```php
$db = new mysqli('localhost', 'root', '', 'webgis_kafe_miyong');
$db->set_charset('utf8mb4');
```
Membuat objek koneksi `mysqli` yang dipakai bersama oleh `tabel.php` dan `api/kafe.php`.

### 2. MySQL menjadi GeoJSON — `api/kafe.php`
Setiap baris tabel diubah menjadi *Feature* GeoJSON. Perhatikan urutan koordinat GeoJSON adalah **[longitude, latitude]**.
```php
$features[] = [
  'type' => 'Feature',
  'geometry' => ['type' => 'Point',
                 'coordinates' => [(float)$r['longitude'], (float)$r['latitude']]],
  'properties' => [ 'id' => ..., 'nama' => ..., 'harga_min' => ..., 'jam_buka' => ... ],
];
```

### 3. Layer WMS GeoServer — `js/peta.js`
```js
const batas = L.tileLayer.wms(WMS_URL, {
  layers: WMS_LAYER, format: 'image/png', transparent: true, opacity: 0.6
}).addTo(peta);
```

### 4. Mengambil data & membuat marker
```js
fetch('api/kafe.php').then(r => r.json()).then(g => {
  semua = g.features.map(f => {
    const [lng, lat] = f.geometry.coordinates;
    const marker = L.marker([lat, lng], { icon: ikon }).bindPopup(popup(p, lat, lng));
    return { p: f.properties, marker, jarak: null };
  });
  tampil(semua);
});
```

### 5. Kafe terdekat
```js
d.jarak = peta.distance(lokasiPengguna, d.marker.getLatLng());   // meter
return [...data].sort((a, b) => a.jarak - b.jarak);              // urut terdekat
```

### 6. Kontrol layer
```js
L.control.layers(
  { 'OpenStreetMap': osm, 'Topografi': topo, 'Satelit': satelit },
  { 'Batas wilayah (WMS GeoServer)': batas, 'Kafe miyong': lapisKafe }
).addTo(peta);
```

---

## Tangkapan Layar

> Simpan gambar pada folder `screenshots/` lalu pastikan nama file sesuai.

| Komponen | Tampilan |
|---|---|
| **Landing Page** | ![Landing Page](screenshots/01-landing.png) |
| **Peta Interaktif** (marker + layer WMS) | ![Peta](screenshots/02-peta.png) |
| **Popup informasi kafe** | ![Popup](screenshots/03-popup.png) |
| **Fitur Lokasiku & Kafe Terdekat** | ![Lokasi](screenshots/04-lokasi-terdekat.png) |
| **Pilihan Basemap & Layer** | ![Layer](screenshots/05-layer-control.png) |
| **Halaman Tabel dari MySQL** | ![Tabel](screenshots/06-tabel.png) |
| **Layer di GeoServer** | ![GeoServer](screenshots/07-geoserver.png) |
| **Tabel `kafe` di phpMyAdmin** | ![Database](screenshots/08-database.png) |

---

## Cara Instalasi & Menjalankan

**Prasyarat:** XAMPP (Apache + MySQL + PHP), GeoServer, dan koneksi internet (untuk CDN dan basemap).

1. **Salin proyek**
   ```bash
   git clone https://github.com/miftahts/pgweb-studikasus.git
   ```
   Pindahkan folder ke `C:\xampp\htdocs\kafe-miyong\` (pastikan `index.html` langsung berada di folder tersebut).
2. **Jalankan** Apache dan MySQL pada XAMPP Control Panel.
3. **Impor database:** buka `http://localhost/phpmyadmin`, lalu impor `database/kafe.sql`. Database `webgis_kafe_miyong` beserta tabel dan datanya akan terbentuk otomatis.
4. **Siapkan GeoServer** sesuai bagian berikut dan pastikan berjalan di `http://localhost:8080/geoserver`.
5. **Buka** `http://localhost/kafe-miyong/`.

> Jika user/password MySQL berbeda dari bawaan XAMPP, ubah `api/koneksi.php`.
> Fitur *Lokasiku* membutuhkan HTTPS atau `localhost` agar browser mengizinkan akses lokasi.

---

## Konfigurasi GeoServer (WMS)

1. Buat **workspace** bernama `webgis`.
2. Tambahkan **store** data batas wilayah (Shapefile atau PostGIS) lalu publikasikan sebagai layer `batas_diy` dengan SRS **EPSG:4326**.
3. Cek layer melalui *Layer Preview* → format OpenLayers.
4. Jika nama workspace/layer atau alamat server berbeda, ubah dua konstanta di `js/peta.js`:
   ```js
   const WMS_URL   = 'http://localhost:8080/geoserver/webgis/wms';
   const WMS_LAYER = 'webgis:batas_diy';
   ```
5. Jika peta dan GeoServer berbeda origin dan layer tidak tampil, aktifkan **CORS** pada GeoServer.

---

## Rencana Pengembangan

- Menambah jumlah data cat cafe hingga mencakup seluruh DIY, termasuk foto, jumlah kucing, dan fasilitas.
- Menampilkan jarak langsung di dalam popup dan rute menuju kafe.
- Filter berdasarkan kisaran harga dan jam buka (buka sekarang).
- Panel admin untuk tambah/ubah/hapus data (CRUD).
- Memindahkan data kafe ke PostGIS dan menyajikannya juga lewat WFS.
- *Marker clustering* untuk data yang lebih banyak.

---

## Pembuat & Lisensi

- **Pembuat:** [Miftah Tristiyanti Suryo] — [25/556698/SV/25991]
- **Mata kuliah:** [Pemrograman Geospasla Perangkat Web], [SIG], [UGM]
- **Tahun:** 2026

Kode dirilis untuk keperluan pembelajaran. Data peta dasar dan pustaka pihak ketiga mengikuti lisensi masing-masing penyedia.

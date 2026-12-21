# miyongmap - WebGIS Kafe dengan Kucing di D.I. Yogyakarta

## Menjalankan (XAMPP)
1. Ekstrak zip ke `C:\xampp\htdocs\kafe-miyong\` (file `index.html` harus langsung ada di folder itu).
2. Start Apache dan MySQL, lalu import `database/kafe.sql` lewat phpMyAdmin.
3. Buka `http://localhost/kafe-miyong/`.

## GeoServer (WMS)
Workspace `webgis`, layer `batas_diy`. Jika berbeda, ubah `WMS_URL` dan `WMS_LAYER` di `js/peta.js`.

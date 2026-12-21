
// ==========================================
// MIYONGMAP - WEBGIS CAT CAFE YOGYAKARTA
// Fitur: Lokasiku dan Cafe Terdekat
// ==========================================


// 1. PENGATURAN GEOSERVER
const WMS_URL = 'http://localhost:8080/geoserver/webgis/wms';
const WMS_LAYER = 'webgis:batas_diy';


// 2. BASEMAP GRATIS
const osm = L.tileLayer(
  'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
  {
    maxZoom: 19,
    attribution: '&copy; OpenStreetMap'
  }
);

const topo = L.tileLayer(
  'https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png',
  {
    maxZoom: 17,
    attribution: '&copy; OpenTopoMap'
  }
);

const satelit = L.tileLayer(
  'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
  {
    maxZoom: 18,
    attribution: 'Tiles &copy; Esri'
  }
);


// 3. MEMBUAT PETA
const peta = L.map('peta', {
  center: [-7.8, 110.37],
  zoom: 11,
  layers: [osm],
  fullscreenControl: true
});


// 4. LAYER BATAS WILAYAH GEOSERVER
const batas = L.tileLayer.wms(WMS_URL, {
  layers: WMS_LAYER,
  format: 'image/png',
  transparent: true,
  opacity: 0.6
}).addTo(peta);


// 5. SIMBOL MARKER KAFE
const paw = `
<svg viewBox="0 0 24 24" aria-hidden="true">
  <circle cx="5" cy="10" r="2.3"/>
  <circle cx="9" cy="5.5" r="2.5"/>
  <circle cx="15" cy="5.5" r="2.5"/>
  <circle cx="19" cy="10" r="2.3"/>
  <ellipse cx="12" cy="16" rx="5.5" ry="4.5"/>
</svg>`;

const ikon = L.divIcon({
  className: '',
  html: `<div class="pin">${paw}</div>`,
  iconSize: [34, 34],
  iconAnchor: [17, 17],
  popupAnchor: [0, -17]
});


// 6. MENYIAPKAN LAYER KAFE
const lapisKafe = L.layerGroup().addTo(peta);

const rb = n => (n / 1000) + 'rb';

const kisaran = p =>
  `Rp ${rb(p.harga_min)} - ${rb(p.harga_max)}`;

let semua = [];


// 7. VARIABEL LOKASI PENGGUNA
let lokasiPengguna = null;
let markerPengguna = null;
let lingkaranAkurasi = null;


// 8. FORMAT JARAK
function formatJarak(jarak) {

  if (jarak < 1000) {
    return Math.round(jarak) + ' meter';
  }

  return (jarak / 1000).toFixed(2) + ' km';

}


// 9. POPUP INFORMASI KAFE

function popup(p, lat, lng) {
  const namaKafe = encodeURIComponent(p.nama);

  return `<div class="popup-judul">${p.nama}</div>
    <div>Menu: ${kisaran(p)} per orang</div>
    <div>Buka: ${p.jam_buka}</div>
    <a class="popup-btn"
       target="_blank"
       rel="noopener"
       href="https://www.google.com/maps/search/?api=1&query=${namaKafe}&center=${lat},${lng}&zoom=17">
       Buka di Google Maps
    </a>`;
}



// 10. MENGHITUNG JARAK PENGGUNA KE SEMUA KAFE
function hitungJarak() {

  if (!lokasiPengguna) return;

  semua.forEach(d => {

    const koordinatKafe = d.marker.getLatLng();

    d.jarak = peta.distance(
      lokasiPengguna,
      koordinatKafe
    );

    // Memperbarui informasi popup
    const lat = koordinatKafe.lat;
    const lng = koordinatKafe.lng;

    d.marker.setPopupContent(
      popup(d.p, lat, lng, d.jarak)
    );

  });

}


// 11. MENGURUTKAN KAFE TERDEKAT
function urutkanTerdekat(data) {

  if (!lokasiPengguna) return data;

  return [...data].sort(
    (a, b) => a.jarak - b.jarak
  );

}


// 12. MENAMPILKAN DAFTAR KAFE
function tampil(data) {

  lapisKafe.clearLayers();

  const box = document.getElementById('daftar');

  box.innerHTML = '';

  const hasil = urutkanTerdekat(data);

  hasil.forEach((d, index) => {

    lapisKafe.addLayer(d.marker);

    const el = document.createElement('div');

    el.className = 'item';

    el.tabIndex = 0;

    const jarak = Number.isFinite(d.jarak)
      ? `<br><small class="jarak-kafe">
          📍 ${formatJarak(d.jarak)} dari Anda
        </small>`
      : '';

    el.innerHTML = `
      <strong>${index + 1}. ${d.p.nama}</strong>

      <br>

      <small>
        ${kisaran(d.p)} &middot; ${d.p.jam_buka}
      </small>

      ${jarak}
    `;

    const buka = () => {

      peta.flyTo(
        d.marker.getLatLng(),
        16
      );

      setTimeout(() => {
        d.marker.openPopup();
      }, 600);

    };

    el.onclick = buka;

    el.onkeydown = e => {
      if (e.key === 'Enter') buka();
    };

    box.appendChild(el);

  });

  if (!data.length) {

    box.innerHTML = `
      <p class="p-3 mb-0">
        Kafe tidak ditemukan.
      </p>
    `;

  }

}


// 13. MENGAMBIL LOKASI PENGGUNA
function cariLokasi() {

  const status = document.getElementById('status-lokasi');

  if (!navigator.geolocation) {

    status.textContent =
      'Browser tidak mendukung fitur lokasi.';

    return;

  }

  status.textContent =
    'Sedang mencari lokasi Anda...';

  document.getElementById('btn-lokasi').disabled = true;

  navigator.geolocation.getCurrentPosition(

    function (position) {

      const lat = position.coords.latitude;

      const lng = position.coords.longitude;

      const akurasi = position.coords.accuracy;

      lokasiPengguna = L.latLng(lat, lng);


      // Menghapus marker lama
      if (markerPengguna) {
        peta.removeLayer(markerPengguna);
      }

      if (lingkaranAkurasi) {
        peta.removeLayer(lingkaranAkurasi);
      }


      // 14. MEMBUAT MARKER LOKASI PENGGUNA
      markerPengguna = L.circleMarker(
        lokasiPengguna,
        {
          radius: 9,
          color: '#ffffff',
          weight: 3,
          fillColor: '#2878ff',
          fillOpacity: 1
        }
      ).addTo(peta);

      markerPengguna.bindPopup(
        '<strong>📍 Lokasi Anda Saat Ini</strong>'
      );


      // 15. MENAMPILKAN AKURASI GPS
      lingkaranAkurasi = L.circle(
        lokasiPengguna,
        {
          radius: akurasi,
          color: '#2878ff',
          fillColor: '#2878ff',
          fillOpacity: 0.10,
          weight: 1
        }
      ).addTo(peta);


      // 16. MENGHITUNG JARAK SELURUH KAFE
      hitungJarak();


      // 17. MENGURUTKAN KAFE TERDEKAT
      tampil(semua);


      // 18. MEMUSATKAN PETA KE LOKASI PENGGUNA
      peta.flyTo(lokasiPengguna, 15);


      status.textContent =
        `Lokasi ditemukan! Akurasi sekitar ${Math.round(akurasi)} meter. Daftar kafe diurutkan berdasarkan jarak.`;


      document.getElementById('btn-lokasi').disabled = false;

    },


    // 19. PENANGANAN ERROR LOKASI
    function (error) {

      if (error.code === 1) {

        status.textContent =
          'Akses lokasi ditolak. Izinkan lokasi pada browser.';

      } else if (error.code === 2) {

        status.textContent =
          'Lokasi tidak berhasil ditemukan. Periksa GPS perangkat.';

      } else {

        status.textContent =
          'Waktu pencarian lokasi habis. Silakan coba kembali.';

      }

      document.getElementById('btn-lokasi').disabled = false;

    },


    // 20. PENGATURAN GPS
    {
      enableHighAccuracy: true,
      timeout: 15000,
      maximumAge: 0
    }

  );

}


// 21. MENGHUBUNGKAN TOMBOL LOKASI
document.getElementById('btn-lokasi')
  .addEventListener('click', cariLokasi);


// 22. MENGAMBIL DATA KAFE DARI MYSQL MELALUI PHP
fetch('api/kafe.php')

  .then(response => {

    if (!response.ok) {
      throw new Error('Gagal mengambil data kafe.');
    }

    return response.json();

  })

  .then(g => {

    semua = g.features.map(f => {

      const p = f.properties;

      const [lng, lat] = f.geometry.coordinates;

      const marker = L.marker(
        [lat, lng],
        { icon: ikon }
      ).bindPopup(
        popup(p, lat, lng, null)
      );

      return {
        p,
        marker,
        jarak: null
      };

    });


    // Menampilkan semua kafe
    tampil(semua);


    // Menyesuaikan tampilan peta
    if (semua.length > 0) {

      peta.fitBounds(
        L.featureGroup(
          semua.map(d => d.marker)
        ).getBounds().pad(0.15)
      );

    }


    // Membaca ID kafe dari halaman tabel
    const id = new URLSearchParams(
      location.search
    ).get('id');

    const target = semua.find(
      d => d.p.id == id
    );

    if (target) {

      peta.setView(
        target.marker.getLatLng(),
        16
      );

      setTimeout(() => {
        target.marker.openPopup();
      }, 400);

    }

  })

  .catch(error => {

    console.error(error);

    document.getElementById('daftar').innerHTML =
      '<p class="p-3">Data kafe gagal dimuat. Periksa server dan database.</p>';

  });


// 23. FITUR PENCARIAN KAFE
document.getElementById('cari')
  .addEventListener('input', e => {

    const q = e.target.value.toLowerCase();

    const hasil = semua.filter(d =>
      d.p.nama.toLowerCase().includes(q)
    );

    tampil(hasil);

  });


// 24. KONTROL PILIHAN LAYER
L.control.layers(

  {
    'OpenStreetMap': osm,
    'Topografi': topo,
    'Satelit': satelit
  },

  {
    'Batas wilayah (WMS GeoServer)': batas,
    'Kafe miyong': lapisKafe
  }

).addTo(peta);


// 25. KONTROL LOKASI BAWAAN LEAFLET
// Dihapus karena sudah digantikan tombol Lokasiku.

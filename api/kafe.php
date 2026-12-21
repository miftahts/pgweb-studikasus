<?php
// Mengubah isi tabel MySQL menjadi GeoJSON untuk Leaflet
require 'koneksi.php';
header('Content-Type: application/json; charset=utf-8');

$features = [];
$hasil = $db->query('SELECT * FROM kafe ORDER BY nama');
while ($r = $hasil->fetch_assoc()) {
    $features[] = [
        'type' => 'Feature',
        'geometry' => ['type' => 'Point', 'coordinates' => [(float)$r['longitude'], (float)$r['latitude']]],
        'properties' => [
            'id' => (int)$r['id'],
            'nama' => $r['nama'],
            'harga_min' => (int)$r['harga_min'],
            'harga_max' => (int)$r['harga_max'],
            'jam_buka' => $r['jam_buka'],
        ],
    ];
}
echo json_encode(['type' => 'FeatureCollection', 'features' => $features], JSON_UNESCAPED_UNICODE);

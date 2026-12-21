<?php
// Pengaturan default XAMPP: user root, tanpa password
$db = new mysqli('localhost', 'root', '', 'webgis_kafe_miyong');
if ($db->connect_error) {
    http_response_code(500);
    die('Koneksi database gagal: ' . $db->connect_error);
}
$db->set_charset('utf8mb4');

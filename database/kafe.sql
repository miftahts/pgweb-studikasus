CREATE DATABASE IF NOT EXISTS webgis_kafe_miyong CHARACTER SET utf8mb4;
USE webgis_kafe_miyong;

DROP TABLE IF EXISTS kafe;
CREATE TABLE kafe (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nama VARCHAR(100) NOT NULL,
  latitude DECIMAL(10,7) NOT NULL,
  longitude DECIMAL(10,7) NOT NULL,
  harga_min INT NOT NULL,
  harga_max INT NOT NULL,
  jam_buka VARCHAR(60) NOT NULL
);

INSERT INTO kafe (nama, latitude, longitude, harga_min, harga_max, jam_buka) VALUES
('Tampa Coffee Bar', -7.8834087, 110.3360634, 25000, 50000, '08.00 - 23.00'),
('Lugaru Baru', -7.7490622, 110.3969728, 25000, 50000, '09.00 - 23.45'),
('Saorsa Kopi [Selatan]', -7.8193145, 110.3433788, 25000, 50000, '10.00 - 24.00'),
('Awan Mbengi Coffee & Sisha Stall', -7.7301933, 110.3981746, 25000, 50000, '07.00 - 24.00'),
('Kopi Tempuran', -7.8353067, 110.3403520, 25000, 50000, '09.00 - 18.00'),
('Petsaga', -7.8160503, 110.3814428, 10000, 35000, '10.00 - 19.00'),
('Sua Coffee', -7.7911604, 110.3618959, 25000, 50000, '08.00 - 13.00 dan 16.00 - 24.00'),
('Dasawarsa Coffee Roasters', -7.7821586, 110.3621862, 25000, 50000, '24 jam'),
('Temanlama Jogja', -7.7846176, 110.3756402, 25000, 50000, '10.00 - 24.00'),
('Toko Kopi Oetama', -7.8141211, 110.3656816, 25000, 50000, '07.00 - 01.00');

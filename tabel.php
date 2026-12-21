<?php require 'api/koneksi.php'; $data = $db->query('SELECT * FROM kafe ORDER BY nama'); ?>
<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
<link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@500;700;800&display=swap" rel="stylesheet">
<link href="css/style.css" rel="stylesheet">

<title>Data Kafe - miyongmap</title>
</head>
<body>
<nav class="navbar">
  <div class="container-fluid px-3 px-md-4">
    <a class="navbar-brand" href="index.html">
      <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="5" cy="10" r="2.3"/><circle cx="9" cy="5.5" r="2.5"/><circle cx="15" cy="5.5" r="2.5"/><circle cx="19" cy="10" r="2.3"/><ellipse cx="12" cy="16" rx="5.5" ry="4.5"/></svg>
      miyongmap
    </a>
    <div class="nav-btns">
      <a class="btn-meow " href="index.html"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/></svg>Home</a>
      <a class="btn-meow " href="peta.html"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"/></svg>Map</a>
    </div>
  </div>
</nav>

<main class="container py-5">
  <h1 class="judul">Daftar kafe miyong</h1>
  <p>Data diambil langsung dari database MySQL.</p>
  <input id="cari" class="form-control cari-pil mb-4" type="search" placeholder="Cari nama kafe" aria-label="Cari nama kafe">
  <div class="tabel-kartu table-responsive">
    <table class="table table-hover" id="tabel">
      <thead><tr><th>No</th><th>Kafe</th><th>Kisaran menu</th><th>Jam buka</th><th>Koordinat</th><th></th></tr></thead>
      <tbody>
      <?php $no = 1; while ($r = $data->fetch_assoc()): ?>
        <tr>
          <td><?= $no++ ?></td>
          <td class="fw-bold"><?= htmlspecialchars($r['nama']) ?></td>
          <td>Rp <?= number_format($r['harga_min'], 0, ',', '.') ?> - <?= number_format($r['harga_max'], 0, ',', '.') ?></td>
          <td><?= htmlspecialchars($r['jam_buka']) ?></td>
          <td class="text-nowrap"><?= round($r['latitude'], 5) ?>, <?= round($r['longitude'], 5) ?></td>
          <td><a class="btn-meow" href="peta.html?id=<?= (int)$r['id'] ?>">Lihat di peta</a></td>
        </tr>
      <?php endwhile; ?>
      </tbody>
    </table>
  </div>
</main>
<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>
<script>
document.getElementById('cari').addEventListener('input', e => {
  const q = e.target.value.toLowerCase();
  document.querySelectorAll('#tabel tbody tr').forEach(tr => {
    tr.style.display = tr.cells[1].textContent.toLowerCase().includes(q) ? '' : 'none';
  });
});
</script>
</body>
</html>

<?php
/**
 * Installation unique — XAMPP
 * Ouvrez : http://localhost/SiteWeb-AideMenage/install-xampp.php
 * Supprimez ce fichier après installation réussie.
 */
declare(strict_types=1);

require __DIR__ . '/api/bootstrap.php';

$config = api_config();
$messages = [];
$error = null;

try {
    $dsn = sprintf('mysql:host=%s;charset=%s', $config['db_host'], $config['db_charset']);
    $pdo = new PDO($dsn, $config['db_user'], $config['db_pass'], [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
    ]);

    $pdo->exec('CREATE DATABASE IF NOT EXISTS `' . str_replace('`', '``', $config['db_name']) . '` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci');
    $pdo->exec('USE `' . str_replace('`', '``', $config['db_name']) . '`');

    $pdo->exec("
        CREATE TABLE IF NOT EXISTS admins (
          id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
          username VARCHAR(50) NOT NULL UNIQUE,
          password_hash VARCHAR(255) NOT NULL,
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ) ENGINE=InnoDB
    ");

    $pdo->exec("
        CREATE TABLE IF NOT EXISTS reservations (
          id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
          nom VARCHAR(120) NOT NULL,
          telephone VARCHAR(30) NOT NULL,
          courriel VARCHAR(180) NOT NULL,
          adresse VARCHAR(255) NOT NULL,
          service VARCHAR(120) NOT NULL,
          date_souhaitee DATE NULL,
          heure_souhaitee VARCHAR(10) NULL,
          message TEXT NULL,
          statut ENUM('en_attente', 'confirmee', 'terminee', 'annulee') NOT NULL DEFAULT 'en_attente',
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
          updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
          INDEX idx_statut (statut),
          INDEX idx_created (created_at)
        ) ENGINE=InnoDB
    ");

    $hash = password_hash('admin123', PASSWORD_DEFAULT);
    $stmt = $pdo->prepare('INSERT IGNORE INTO admins (username, password_hash) VALUES (?, ?)');
    $stmt->execute(['admin', $hash]);

    api_ensure_schema($pdo);

    $count = (int) $pdo->query('SELECT COUNT(*) FROM reservations')->fetchColumn();
    $messages[] = 'Base de données « ' . htmlspecialchars($config['db_name']) . ' » prête.';
    $messages[] = 'Compte admin : <strong>admin</strong> / <strong>admin123</strong> (changez-le après connexion).';
    $messages[] = 'Administration : <a href="admin/">admin/</a>';
    $messages[] = 'Réservations en base : ' . $count;
} catch (Throwable $e) {
    $error = $e->getMessage();
}
?>
<!DOCTYPE html>
<html lang="fr-CA">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Installation XAMPP — Menage Aide</title>
  <style>
    body { font-family: system-ui, sans-serif; max-width: 560px; margin: 48px auto; padding: 0 20px; color: #374151; }
    h1 { color: #0A3D62; font-size: 1.5rem; }
    .ok { background: #ecfdf5; border: 1px solid #27AE60; padding: 16px; border-radius: 8px; }
    .err { background: #fef2f2; border: 1px solid #ef4444; padding: 16px; border-radius: 8px; }
    a { color: #186839; }
  </style>
</head>
<body>
  <h1>Installation Menage Aide (XAMPP)</h1>
  <?php if ($error): ?>
    <div class="err"><strong>Erreur :</strong> <?= htmlspecialchars($error) ?><br><br>
      Vérifiez que Apache et MySQL sont démarrés dans XAMPP.</div>
  <?php else: ?>
    <div class="ok">
      <?php foreach ($messages as $m): ?>
        <p><?= $m ?></p>
      <?php endforeach; ?>
      <p><strong>Important :</strong> supprimez <code>install-xampp.php</code> après installation.</p>
    </div>
  <?php endif; ?>
</body>
</html>

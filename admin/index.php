<?php
declare(strict_types=1);

require __DIR__ . '/bootstrap.php';

if (admin_is_logged_in()) {
    header('Location: dashboard.php');
    exit;
}

$error = '';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $username = trim($_POST['username'] ?? '');
    $password = $_POST['password'] ?? '';

    if ($username === '' || $password === '') {
        $error = 'Veuillez remplir tous les champs.';
    } else {
        try {
            $pdo = admin_pdo();
            $stmt = $pdo->prepare('SELECT id, username, password_hash FROM admins WHERE username = ? LIMIT 1');
            $stmt->execute([$username]);
            $admin = $stmt->fetch();

            if ($admin && password_verify($password, $admin['password_hash'])) {
                $_SESSION['admin_id'] = (int) $admin['id'];
                $_SESSION['admin_username'] = $admin['username'];
                header('Location: dashboard.php');
                exit;
            }
            $error = 'Identifiants incorrects.';
        } catch (PDOException) {
            $error = 'Base de données indisponible. Démarrez MySQL dans XAMPP et exécutez install-xampp.php.';
        }
    }
}
?>
<!DOCTYPE html>
<html lang="fr-CA">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="robots" content="noindex, nofollow">
  <title>Connexion admin — Menage Aide</title>
  <link rel="stylesheet" href="admin.css">
</head>
<body class="admin-login">
  <main class="login-card">
    <h1>Menage Aide</h1>
    <p class="login-card__subtitle">Administration des réservations</p>

    <?php if ($error): ?>
      <p class="alert alert--error" role="alert"><?= admin_h($error) ?></p>
    <?php endif; ?>

    <form method="post" class="login-form">
      <label for="username">Nom d'utilisateur</label>
      <input type="text" id="username" name="username" autocomplete="username" required>

      <label for="password">Mot de passe</label>
      <input type="password" id="password" name="password" autocomplete="current-password" required>

      <button type="submit" class="btn btn--primary">Se connecter</button>
    </form>

    <p class="login-card__hint">Par défaut après installation : <code>admin</code> / <code>admin123</code></p>
    <p class="login-card__back"><a href="../index.html">← Retour au site</a></p>
  </main>
</body>
</html>

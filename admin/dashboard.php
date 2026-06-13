<?php
declare(strict_types=1);

require __DIR__ . '/bootstrap.php';
admin_require_auth();

$filter = $_GET['filter'] ?? 'en_attente';
if (!array_key_exists($filter, ADMIN_STATUTS) && $filter !== 'toutes') {
    $filter = 'en_attente';
}

$search = trim($_GET['q'] ?? '');

try {
    $pdo = admin_pdo();

    $counts = [];
    foreach (array_keys(ADMIN_STATUTS) as $s) {
        $counts[$s] = (int) $pdo->query("SELECT COUNT(*) FROM reservations WHERE statut = " . $pdo->quote($s))->fetchColumn();
    }
    $counts['toutes'] = (int) $pdo->query('SELECT COUNT(*) FROM reservations')->fetchColumn();

    $sql = 'SELECT * FROM reservations WHERE 1=1';
    $params = [];

    if ($filter !== 'toutes') {
        $sql .= ' AND statut = :statut';
        $params[':statut'] = $filter;
    }

    if ($search !== '') {
        $sql .= ' AND (nom LIKE :q OR courriel LIKE :q OR telephone LIKE :q OR service LIKE :q)';
        $params[':q'] = '%' . $search . '%';
    }

    $sql .= ' ORDER BY created_at DESC LIMIT 200';

    $stmt = $pdo->prepare($sql);
    $stmt->execute($params);
    $reservations = $stmt->fetchAll();
} catch (PDOException) {
    $reservations = [];
    $counts = array_fill_keys(array_merge(array_keys(ADMIN_STATUTS), ['toutes']), 0);
    $dbError = 'Impossible de lire la base. Démarrez MySQL et exécutez install-xampp.php.';
}

$updated = isset($_GET['updated']);
?>
<!DOCTYPE html>
<html lang="fr-CA">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="robots" content="noindex, nofollow">
  <title>Réservations — Admin Menage Aide</title>
  <link rel="stylesheet" href="admin.css">
</head>
<body class="admin-dashboard">
  <header class="admin-header">
    <div>
      <h1>Réservations à traiter</h1>
      <p>Connecté : <?= admin_h($_SESSION['admin_username']) ?></p>
    </div>
    <div class="admin-header__actions">
      <a href="../index.html" class="btn btn--outline">Voir le site</a>
      <a href="logout.php" class="btn btn--outline">Déconnexion</a>
    </div>
  </header>

  <main class="admin-main">
    <?php if (!empty($dbError)): ?>
      <p class="alert alert--error"><?= admin_h($dbError) ?></p>
    <?php endif; ?>

    <?php if ($updated): ?>
      <p class="alert alert--ok" role="status">Statut mis à jour.</p>
    <?php endif; ?>

    <section class="stats-grid">
      <article class="stat-box stat-box--pending">
        <span class="stat-box__num"><?= $counts['en_attente'] ?></span>
        <span class="stat-box__label">En attente</span>
      </article>
      <article class="stat-box">
        <span class="stat-box__num"><?= $counts['confirmee'] ?></span>
        <span class="stat-box__label">Confirmées</span>
      </article>
      <article class="stat-box">
        <span class="stat-box__num"><?= $counts['terminee'] ?></span>
        <span class="stat-box__label">Terminées</span>
      </article>
      <article class="stat-box">
        <span class="stat-box__num"><?= $counts['toutes'] ?></span>
        <span class="stat-box__label">Total</span>
      </article>
    </section>

    <section class="toolbar">
      <nav class="filter-tabs" aria-label="Filtrer par statut">
        <?php foreach (ADMIN_STATUTS as $key => $label): ?>
          <a href="?filter=<?= urlencode($key) ?><?= $search !== '' ? '&q=' . urlencode($search) : '' ?>"
             class="filter-tab<?= $filter === $key ? ' active' : '' ?>">
            <?= admin_h($label) ?> (<?= $counts[$key] ?>)
          </a>
        <?php endforeach; ?>
        <a href="?filter=toutes<?= $search !== '' ? '&q=' . urlencode($search) : '' ?>"
           class="filter-tab<?= $filter === 'toutes' ? ' active' : '' ?>">
          Toutes (<?= $counts['toutes'] ?>)
        </a>
      </nav>

      <form class="search-form" method="get" role="search">
        <input type="hidden" name="filter" value="<?= admin_h($filter) ?>">
        <input type="search" name="q" value="<?= admin_h($search) ?>" placeholder="Rechercher nom, courriel, service…">
        <button type="submit" class="btn btn--primary">Rechercher</button>
      </form>
    </section>

    <div class="table-wrap">
      <table class="data-table">
        <thead>
          <tr>
            <th>#</th>
            <th>Date</th>
            <th>Client</th>
            <th>Contact</th>
            <th>Date / Heure</th>
            <th>Service</th>
            <th>Message</th>
            <th>Statut</th>
          </tr>
        </thead>
        <tbody>
          <?php if (!$reservations): ?>
            <tr>
              <td colspan="8" class="empty-row">Aucune réservation<?= $filter !== 'toutes' ? ' pour ce filtre' : '' ?>.</td>
            </tr>
          <?php else: ?>
            <?php foreach ($reservations as $r): ?>
              <tr>
                <td><?= (int) $r['id'] ?></td>
                <td><?= admin_h(admin_format_date($r['created_at'])) ?></td>
                <td>
                  <strong><?= admin_h($r['nom']) ?></strong><br>
                  <span class="muted"><?= admin_h($r['adresse']) ?></span>
                </td>
                <td>
                  <a href="tel:<?= admin_h(preg_replace('/\s+/', '', $r['telephone'])) ?>"><?= admin_h($r['telephone']) ?></a><br>
                  <a href="mailto:<?= admin_h($r['courriel']) ?>"><?= admin_h($r['courriel']) ?></a>
                </td>
                <td>
                  <?php if (!empty($r['date_souhaitee'])): ?>
                    <strong><?= admin_h(date('d/m/Y', strtotime($r['date_souhaitee']))) ?></strong>
                    <?php if (!empty($r['heure_souhaitee'])): ?>
                      <br><span class="muted"><?= admin_h($r['heure_souhaitee']) ?></span>
                    <?php endif; ?>
                  <?php else: ?>
                    —
                  <?php endif; ?>
                </td>
                <td><?= admin_h($r['service']) ?></td>
                <td class="message-cell"><?= $r['message'] ? admin_h($r['message']) : '—' ?></td>
                <td>
                  <form method="post" action="update-status.php" class="status-form">
                    <input type="hidden" name="id" value="<?= (int) $r['id'] ?>">
                    <input type="hidden" name="filter" value="<?= admin_h($filter) ?>">
                    <select name="statut" aria-label="Statut réservation <?= (int) $r['id'] ?>" onchange="this.form.submit()">
                      <?php foreach (ADMIN_STATUTS as $key => $label): ?>
                        <option value="<?= admin_h($key) ?>"<?= $r['statut'] === $key ? ' selected' : '' ?>>
                          <?= admin_h($label) ?>
                        </option>
                      <?php endforeach; ?>
                    </select>
                  </form>
                </td>
              </tr>
            <?php endforeach; ?>
          <?php endif; ?>
        </tbody>
      </table>
    </div>
  </main>
</body>
</html>

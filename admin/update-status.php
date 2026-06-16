<?php
declare(strict_types=1);

require __DIR__ . '/bootstrap.php';
admin_require_auth();

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    exit('Méthode non autorisée');
}

$id = (int) ($_POST['id'] ?? 0);
$statut = $_POST['statut'] ?? '';

if ($id < 1 || !array_key_exists($statut, ADMIN_STATUTS)) {
    http_response_code(422);
    exit('Données invalides');
}

try {
    $pdo = admin_pdo();
    $stmt = $pdo->prepare('UPDATE reservations SET statut = :statut WHERE id = :id');
    $stmt->execute([':statut' => $statut, ':id' => $id]);

    $isAjax = str_contains($_SERVER['HTTP_ACCEPT'] ?? '', 'application/json')
        || ($_SERVER['HTTP_X_REQUESTED_WITH'] ?? '') === 'XMLHttpRequest';

    if ($isAjax) {
        header('Content-Type: application/json; charset=utf-8');
        echo json_encode(['ok' => true, 'statut' => $statut, 'label' => admin_statut_label($statut)], JSON_UNESCAPED_UNICODE);
        exit;
    }

    $filter = $_POST['filter'] ?? 'en_attente';
    header('Location: dashboard.php?filter=' . urlencode($filter) . '&updated=1');
    exit;
} catch (PDOException) {
    http_response_code(503);
    exit('Erreur base de données');
}

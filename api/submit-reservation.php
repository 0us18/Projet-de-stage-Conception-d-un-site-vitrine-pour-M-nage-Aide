<?php
declare(strict_types=1);

require __DIR__ . '/bootstrap.php';

header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Accept');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    api_json(['ok' => false, 'error' => 'Méthode non autorisée'], 405);
}

$input = api_read_input();

$nom = api_sanitize_string($input['nom'] ?? '', 120);
$telephone = api_sanitize_string($input['telephone'] ?? '', 30);
$courriel = api_sanitize_string($input['courriel'] ?? $input['email'] ?? '', 180);
$adresse = api_sanitize_string($input['adresse'] ?? '', 255);
$service = api_sanitize_string($input['service'] ?? '', 120);
$dateSouhaitee = api_sanitize_string($input['date_souhaitee'] ?? $input['date'] ?? '', 10);
$heureSouhaitee = api_sanitize_string($input['heure_souhaitee'] ?? $input['heure'] ?? '', 10);
$message = api_sanitize_string($input['message'] ?? '', 5000);

$errors = [];
if (mb_strlen($nom) < 2) {
    $errors[] = 'nom';
}
if (!preg_match('/^[\d\s\-().+]{10,}$/', preg_replace('/\s/', '', $telephone))) {
    $errors[] = 'telephone';
}
if (!filter_var($courriel, FILTER_VALIDATE_EMAIL)) {
    $errors[] = 'courriel';
}
if (mb_strlen($adresse) < 5) {
    $errors[] = 'adresse';
}
if ($service === '') {
    $errors[] = 'service';
}
if (!preg_match('/^\d{4}-\d{2}-\d{2}$/', $dateSouhaitee)) {
    $errors[] = 'date_souhaitee';
} elseif ($dateSouhaitee < date('Y-m-d')) {
    $errors[] = 'date_souhaitee';
}
if (!in_array($heureSouhaitee, API_CRENEAUX, true)) {
    $errors[] = 'heure_souhaitee';
}

if ($errors) {
    api_json(['ok' => false, 'error' => 'Validation échouée', 'fields' => $errors], 422);
}

try {
    $pdo = api_pdo();
    api_ensure_schema($pdo);

    $stmt = $pdo->prepare(
        'INSERT INTO reservations (nom, telephone, courriel, adresse, service, date_souhaitee, heure_souhaitee, message, statut)
         VALUES (:nom, :telephone, :courriel, :adresse, :service, :date_souhaitee, :heure_souhaitee, :message, :statut)'
    );
    $stmt->execute([
        ':nom'             => $nom,
        ':telephone'       => $telephone,
        ':courriel'        => $courriel,
        ':adresse'         => $adresse,
        ':service'         => $service,
        ':date_souhaitee'  => $dateSouhaitee,
        ':heure_souhaitee' => $heureSouhaitee,
        ':message'         => $message !== '' ? $message : null,
        ':statut'          => 'en_attente',
    ]);

    api_json([
        'ok'  => true,
        'id'  => (int) $pdo->lastInsertId(),
        'message' => 'Réservation enregistrée',
    ]);
} catch (PDOException $e) {
    api_json([
        'ok'    => false,
        'error' => 'Base de données indisponible. Lancez XAMPP (MySQL) et exécutez install-xampp.php.',
    ], 503);
}

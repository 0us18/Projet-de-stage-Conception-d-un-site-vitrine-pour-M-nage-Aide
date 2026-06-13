<?php
declare(strict_types=1);

session_start();

require dirname(__DIR__) . '/api/bootstrap.php';

function admin_is_logged_in(): bool
{
    return !empty($_SESSION['admin_id']) && !empty($_SESSION['admin_username']);
}

function admin_require_auth(): void
{
    if (!admin_is_logged_in()) {
        header('Location: index.php');
        exit;
    }
}

function admin_pdo(): PDO
{
    return api_pdo();
}

const ADMIN_STATUTS = [
    'en_attente' => 'En attente',
    'confirmee'  => 'Confirmée',
    'terminee'   => 'Terminée',
    'annulee'    => 'Annulée',
];

function admin_statut_label(string $statut): string
{
    return ADMIN_STATUTS[$statut] ?? $statut;
}

function admin_format_date(?string $datetime): string
{
    if (!$datetime) {
        return '—';
    }
    $ts = strtotime($datetime);
    return $ts ? date('d/m/Y H:i', $ts) : $datetime;
}

function admin_h(?string $value): string
{
    return htmlspecialchars((string) $value, ENT_QUOTES, 'UTF-8');
}

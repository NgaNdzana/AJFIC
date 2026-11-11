<?php
/**
 * Configuration partagée des endpoints AJFIC.
 * Adapte ALLOWED_ORIGINS au domaine de production.
 */

$ALLOWED_ORIGINS = [
    'http://localhost:8443',
    'http://localhost:5173',
    'https://ajfic.vercel.app',
    'https://ajfic.cm',
];

$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origin !== '' && in_array($origin, $ALLOWED_ORIGINS, true)) {
    header("Access-Control-Allow-Origin: $origin");
}
header('Vary: Origin');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');
header('Content-Type: application/json; charset=utf-8');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'error' => 'Method not allowed']);
    exit;
}

define('DATA_DIR', __DIR__ . '/data');
define('UPLOAD_DIR', DATA_DIR . '/uploads');
if (!is_dir(UPLOAD_DIR)) {
    mkdir(UPLOAD_DIR, 0750, true);
}

/** Répond en JSON et termine le script. */
function respond(bool $ok, string $error = ''): void {
    echo json_encode($ok ? ['ok' => true] : ['ok' => false, 'error' => $error]);
    exit;
}

/** Nettoie une chaîne entrée (longueur max 2000). */
function clean(?string $v): string {
    return trim(mb_substr((string) $v, 0, 2000));
}

/** Enregistre un tableau associatif dans un fichier JSONL. */
function save_record(string $file, array $record): void {
    $record['date'] = date('c');
    $record['ip'] = $_SERVER['REMOTE_ADDR'] ?? '';
    file_put_contents(
        DATA_DIR . '/' . $file,
        json_encode($record, JSON_UNESCAPED_UNICODE) . "\n",
        FILE_APPEND | LOCK_EX
    );
}

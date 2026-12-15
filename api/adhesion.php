<?php
// Endpoint : demande d'adhésion (multipart, avec fichiers justificatifs)
require __DIR__ . '/config.php';

$fields = ['nom', 'prenom', 'dob', 'ville', 'profil', 'email', 'phone', 'paymentMethod', 'phonePayment'];
$data = [];
foreach ($fields as $f) {
    $data[$f] = clean($_POST[$f] ?? '');
}

if ($data['nom'] === '' || $data['prenom'] === '' || !filter_var($data['email'], FILTER_VALIDATE_EMAIL)) {
    respond(false, 'Champs obligatoires manquants ou invalides');
}

// Fichiers justificatifs : PDF/JPG/PNG, 5 Mo max
$allowed = ['pdf' => 'application/pdf', 'jpg' => 'image/jpeg', 'jpeg' => 'image/jpeg', 'png' => 'image/png'];
$savedFiles = [];

foreach (['identity', 'cv', 'proof'] as $key) {
    if (!isset($_FILES[$key]) || $_FILES[$key]['error'] !== UPLOAD_ERR_OK) {
        respond(false, "Fichier manquant : $key");
    }
    $file = $_FILES[$key];
    if ($file['size'] > 5 * 1024 * 1024) {
        respond(false, "Fichier trop volumineux : {$file['name']}");
    }
    $ext = strtolower(pathinfo($file['name'], PATHINFO_EXTENSION));
    if (!isset($allowed[$ext])) {
        respond(false, "Format non autorisé : {$file['name']}");
    }
    $fname = sprintf('%s_%s_%s.%s', $key, date('Ymd_His'), bin2hex(random_bytes(4)), $ext);
    if (!move_uploaded_file($file['tmp_name'], UPLOAD_DIR . '/' . $fname)) {
        respond(false, 'Erreur lors de la sauvegarde des fichiers');
    }
    $savedFiles[$key] = $fname;
}

$data['files'] = $savedFiles;
save_record('adhesion.jsonl', $data);

@mail(
    'contact@ajfic.org',
    '[Site] Nouvelle demande d\'adhésion — ' . $data['nom'] . ' ' . $data['prenom'],
    "Profil: {$data['profil']}\nEmail: {$data['email']}\nTéléphone: {$data['phone']}\nVille: {$data['ville']}\nPaiement: {$data['paymentMethod']} ({$data['phonePayment']})\nFichiers: " . implode(', ', $savedFiles),
    "From: no-reply@ajfic.org"
);

respond(true);

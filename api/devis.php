<?php
// Endpoint : demande de devis sponsoring
require __DIR__ . '/config.php';

$pack = clean($_POST['pack'] ?? '');
$price = clean($_POST['price'] ?? '');
$nom = clean($_POST['nom'] ?? '');
$email = clean($_POST['email'] ?? '');

if ($pack === '') {
    respond(false, 'Pack non précisé');
}

save_record('devis.jsonl', [
    'pack' => $pack,
    'price' => $price,
    'nom' => $nom,
    'email' => $email,
]);

@mail(
    'contact@ajfic.org',
    '[Site] Demande de devis — Pack ' . $pack,
    "Pack: $pack\nPrix: $price\nContact: $nom <$email>",
    "From: no-reply@ajfic.org"
);

respond(true);

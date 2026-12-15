<?php
// Endpoint : formulaire de contact
require __DIR__ . '/config.php';

$nom = clean($_POST['nom'] ?? '');
$email = clean($_POST['email'] ?? '');
$sujet = clean($_POST['sujet'] ?? '');
$message = clean($_POST['message'] ?? '');

if ($nom === '' || $message === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    respond(false, 'Champs invalides');
}

save_record('contact.jsonl', [
    'nom' => $nom,
    'email' => $email,
    'sujet' => $sujet,
    'message' => $message,
]);

@mail(
    'contact@ajfic.org',
    '[Site] Contact — ' . ($sujet ?: 'Sans sujet'),
    "Nom: $nom\nEmail: $email\n\n$message",
    "From: no-reply@ajfic.org\r\nReply-To: $email"
);

respond(true);

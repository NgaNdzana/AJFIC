# API AJFIC (PHP)

Endpoints PHP pour sauvegarder les soumissions des formulaires du site.

⚠️ **Vercel n'exécute pas PHP.** Déployez ce dossier `api/` sur un hébergement
compatible PHP 7.4+ (OVH, Hostinger, cPanel, VPS Apache/Nginx + PHP-FPM).

## Endpoints

| Fichier | Méthode | Champs attendus |
|---|---|---|
| `contact.php` | POST | `nom`, `email`, `sujet`, `message` |
| `adhesion.php` | POST (multipart) | `nom`, `prenom`, `dob`, `ville`, `profil`, `email`, `phone`, `paymentMethod`, `phonePayment` + fichiers `identity`, `cv`, `proof` (PDF/JPG/PNG, ≤ 5 Mo) |
| `devis.php` | POST | `pack`, `price`, `nom`?, `email`? |

## Stockage

- Chaque soumission est ajoutée en JSON Lines dans `api/data/*.jsonl`
- Les fichiers uploadés sont stockés dans `api/data/uploads/`
- `api/data/.htaccess` bloque l'accès web direct aux données (Apache)
- Un email de notification est envoyé à `contact@ajfic.org` (via `mail()`)

## Déploiement

1. Uploadez `api/` sur votre hébergement PHP (ex. `https://ajfic.cm/api/`)
2. Rendez `api/data/` accessible en écriture (`chmod 750` ou `775`)
3. Mettez à jour `ALLOWED_ORIGINS` dans `config.php` avec vos domaines
4. Définissez `VITE_API_URL=https://votre-domaine.tld/api` dans les variables
   d'environnement Vercel, puis rebuild le front.

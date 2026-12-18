# Site vitrine — Damien Tillard

Site single-page statique (HTML / CSS / JavaScript vanilla), sans dépendance, sans cookie ni script tiers. Prêt pour Netlify.

## Contenu

| Fichier | Rôle |
|---|---|
| `index.html` | Page unique, textes FR (le français est la source, l'anglais est dans `script.js`) |
| `styles.css` | Styles mobile-first, thèmes clair / sombre, polices système |
| `script.js` | Thème, langue FR / EN, copie de l'email, modales, navigation active |
| `assets/` | Captures du prototype Prisme Élec Mobile (données fictives), en clair et en sombre |
| `favicon.svg` | Icône du site |
| `_headers` | En-têtes de sécurité Netlify (CSP stricte : aucune ressource tierce possible) |

## Avant le déploiement : PDF à déposer à la racine

- [ ] `cv-damien-tillard.pdf` : le CV
- [ ] `case-study-prisme-pression.pdf` : version **anonymisée** de « Prisme Pression – Démarche produit complète »
- [ ] `case-study-prisme-elec.pdf` : version **anonymisée** de « Prisme Élec Mobile – Product Discovery »

Points à retirer des PDF d'études de cas avant de les publier : nom du client, noms et prénoms des testeurs et des responsables cités, adresse du prototype en ligne, et captures portant un logo ou des données réelles.

## Déployer sur Netlify

1. Netlify → **Add new site → Import an existing project → GitHub**, choisir ce dépôt.
2. Build command : *(vide)*. Publish directory : `/` (racine).
3. Deploy. Chaque `git push` sur `main` redéploie le site.

## Être indexé par Google plus tard

Supprimer la ligne `<meta name="robots" content="noindex, nofollow">` dans `index.html` (un commentaire l'indique), puis pousser.

## Modifier un texte

- Français : directement dans `index.html`.
- Anglais : dans l'objet `EN` de `script.js`, même clé que l'attribut `data-i18n` de l'élément.

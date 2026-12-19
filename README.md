# Site vitrine — Damien Tillard

Site single-page statique (HTML / CSS / JavaScript vanilla), sans dépendance, sans cookie ni script tiers. Prêt pour Netlify.

## Contenu

| Fichier | Rôle |
|---|---|
| `index.html` | Page unique, textes FR (le français est la source, l'anglais est dans `script.js`) |
| `styles.css` | Styles mobile-first ; thème sombre = palette du CV, thème clair = palette des études de cas |
| `script.js` | Thème, langue FR / EN, modales, navigation active |
| `assets/` | Captures du prototype Prisme Élec Mobile (données fictives), en clair et en sombre |
| `assets/fonts/` | Inter (police du CV) et Instrument Serif (titres), auto-hébergées, licence SIL OFL : aucun appel à Google Fonts |
| `favicon.svg` | Icône du site |
| `apple-touch-icon.png`, `site.webmanifest`, `assets/icon-*.png` | Icônes d'écran d'accueil (iPhone, Android) |
| `assets/og-image.png` | Image d'aperçu quand on partage le lien (1200 × 630). Pour tester un nouvel aperçu : partager `https://damientillard.com/?v=2` (iMessage et LinkedIn gardent l'ancien en cache) |
| `_headers` | En-têtes de sécurité Netlify (CSP stricte : aucune ressource tierce possible) |

## Avant le déploiement : PDF à déposer à la racine

- [ ] `cv-damien-tillard.pdf` : le CV
- [ ] `case-study-prisme-pression.pdf` : « Prisme Pression – Démarche produit complète »
- [ ] `case-study-prisme-elec.pdf` : « Prisme Élec Mobile – Product Discovery », **sans les noms des personnes**

Le client peut apparaître (il figure sur le CV). À retirer en revanche : noms et prénoms des testeurs et des responsables cités (données personnelles), et toute capture montrant des données réelles plutôt que fictives.

## Déployer sur Netlify (projet « damientillard »)

Prérequis : ce dépôt GitHub contient le site **et** les 3 PDF listés plus haut, à la racine.

1. Se connecter sur [app.netlify.com](https://app.netlify.com) (avec son compte GitHub, c'est le plus simple).
2. Dans le tableau de bord de l'équipe : **Add new project → Import an existing project** (ou « Import a Git repository »).
3. Choisir **GitHub**, autoriser Netlify, puis sélectionner le dépôt `site-portfolio-product-designer`.
   Si le dépôt n'apparaît pas : lien « Configure the Netlify app on GitHub » et donner l'accès à ce dépôt.
4. Réglages de publication :
   - **Project name** : `damientillard` → adresse technique `https://damientillard.netlify.app` (domaine public : `damientillard.com`, `.fr` et netlify.app redirigés via `_redirects`)
   - **Branch to deploy** : `main`
   - **Base directory** : *(vide)*
   - **Build command** : *(vide)* — aucun build, le site est déjà prêt
   - **Publish directory** : `.` (la racine)
5. Cliquer **Deploy** (ou **Publish**). Le site est en ligne en quelques secondes.
6. Pour renommer plus tard : **Project configuration → General → Project details → Change project name**.
7. Nom de domaine perso (optionnel) : **Domain management → Add a domain**.

Ensuite, chaque `git push` sur `main` redéploie automatiquement le site. Le fichier `_headers` est appliqué par Netlify sans réglage.

Les libellés exacts de l'interface Netlify peuvent varier légèrement selon les mises à jour.

## Être indexé par Google plus tard

Supprimer la ligne `<meta name="robots" content="noindex, nofollow">` dans `index.html` (un commentaire l'indique), puis pousser.

## Modifier un texte

- Français : directement dans `index.html`.
- Anglais : dans l'objet `EN` de `script.js`, même clé que l'attribut `data-i18n` de l'élément.

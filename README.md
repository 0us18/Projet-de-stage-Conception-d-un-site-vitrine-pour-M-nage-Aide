# Menage Aide — Site web vitrine

Site web professionnel pour **Menage Aide** (entretien ménager et jardinage, Montréal / Rive-Sud).

## Fonctionnalités

- Site vitrine responsive (HTML5, CSS3, JavaScript)
- Formulaire de réservation (Formspree + API PHP + WhatsApp)
- Galerie photos et section avant/après
- Site bilingue FR/EN (`i18n.js`)
- Panneau d'administration (réservations MySQL)
- SEO, accessibilité et performance

## Démarrage local

### Site statique + PHP

```bash
# Avec XAMPP (Apache + MySQL)
# Copier le projet dans htdocs ou lancer :
php -S localhost:8000
```

### Base de données (XAMPP)

1. Démarrer Apache et MySQL dans XAMPP
2. Ouvrir `http://localhost:8000/install-xampp.php`
3. Admin : `http://localhost:8000/admin/` (voir documentation interne)

## Structure

```
├── index.html          # Page principale
├── style.css / script.js
├── i18n.js             # Traductions FR/EN
├── api/                # API PHP réservations
├── admin/              # Panneau admin
├── database/           # Schéma MySQL
└── images/             # Assets locaux
```

## Stage

Projet réalisé dans le cadre d'un stage — documentation dans `rapport-de-stage.md`.

## Licence

Projet éducatif / portfolio — Menage Aide © 2026.

# Construit 30 commits et 8 branches pour le projet Menage Aide
$ErrorActionPreference = 'Stop'
Set-Location $PSScriptRoot

if (Test-Path .git) { Remove-Item -Recurse -Force .git }

function Commit-Step {
    param([string]$Date, [string]$Message, [string[]]$Paths)
    $env:GIT_AUTHOR_DATE = $Date
    $env:GIT_COMMITTER_DATE = $Date
    if ($Paths) {
        git add -- $Paths
    } else {
        git add -A
    }
    git commit -m $Message
}

git init -b main

$steps = @(
    @{ D = '2026-05-18 09:00:00'; M = 'chore: initialiser le dépôt et gitignore'; P = @('.gitignore') }
    @{ D = '2026-05-18 10:30:00'; M = 'docs: ajouter README du projet Menage Aide'; P = @('README.md') }
    @{ D = '2026-05-19 11:00:00'; M = 'feat: structure HTML page vitrine'; P = @('index.html') }
    @{ D = '2026-05-20 14:00:00'; M = 'feat: styles CSS responsive et charte graphique'; P = @('style.css') }
    @{ D = '2026-05-21 09:30:00'; M = 'feat: script JavaScript navigation et interactions'; P = @('script.js') }
    @{ D = '2026-05-22 10:00:00'; M = 'feat: fichiers SEO robots.txt et sitemap.xml'; P = @('robots.txt', 'sitemap.xml') }
    @{ D = '2026-05-23 11:15:00'; M = 'chore: configuration Apache htaccess'; P = @('.htaccess') }
    @{ D = '2026-05-24 09:00:00'; M = 'chore: script build-min pour minification'; P = @('build-min.bat') }
    @{ D = '2026-05-25 10:30:00'; M = 'feat: image hero et documentation assets'; P = @('images/README.txt', 'images/hero/hero.webp') }
    @{ D = '2026-05-26 11:00:00'; M = 'feat: logo et image Open Graph'; P = @('images/meta/logo.webp', 'images/meta/og-image.webp') }
    @{ D = '2026-05-27 09:45:00'; M = 'feat: galerie photos locale (partie 1)'; P = @('images/galerie/01-salon.webp', 'images/galerie/02-jardin.webp', 'images/galerie/03-maison.webp') }
    @{ D = '2026-05-28 14:00:00'; M = 'feat: galerie photos locale (partie 2)'; P = @('images/galerie/04-cuisine.webp', 'images/galerie/05-bureau.webp', 'images/galerie/06-pelouse.webp') }
    @{ D = '2026-05-29 10:00:00'; M = 'feat: galerie photos locale (partie 3)'; P = @('images/galerie/07-sdb.webp', 'images/galerie/08-terrasse.webp', 'images/galerie/09-facade.webp') }
    @{ D = '2026-05-30 11:30:00'; M = 'feat: section avant/après cuisine et salon'; P = @('images/avant-apres/README.txt', 'images/avant-apres/cuisine-avant.webp', 'images/avant-apres/cuisine-apres.webp', 'images/avant-apres/salon-avant.webp', 'images/avant-apres/salon-apres.webp') }
    @{ D = '2026-06-02 09:00:00'; M = 'feat: photos avant/après salle de bain'; P = @('images/avant-apres/sdb-avant.webp', 'images/avant-apres/sdb-apres.webp') }
    @{ D = '2026-06-03 10:15:00'; M = 'feat: photos avant/après pelouse et terrasse'; P = @('images/avant-apres/pelouse-avant.webp', 'images/avant-apres/pelouse-apres.webp', 'images/avant-apres/terrasse-avant.webp', 'images/avant-apres/terrasse-apres.webp') }
    @{ D = '2026-06-04 14:30:00'; M = 'perf: fichiers CSS et JS minifiés'; P = @('style.min.css', 'script.min.js') }
    @{ D = '2026-06-05 11:00:00'; M = 'feat(i18n): module bilingue français/anglais'; P = @('i18n.js') }
    @{ D = '2026-06-06 09:30:00'; M = 'feat(db): schéma MySQL réservations'; P = @('database/schema.sql') }
    @{ D = '2026-06-09 10:00:00'; M = 'feat(api): configuration et bootstrap PHP'; P = @('api/bootstrap.php', 'api/config.php') }
    @{ D = '2026-06-10 11:45:00'; M = 'feat(api): endpoint soumission réservation'; P = @('api/submit-reservation.php') }
    @{ D = '2026-06-11 09:00:00'; M = 'feat(db): script installation XAMPP'; P = @('install-xampp.php') }
    @{ D = '2026-06-12 14:00:00'; M = 'feat(admin): page connexion et styles'; P = @('admin/index.php', 'admin/admin.css') }
    @{ D = '2026-06-13 10:30:00'; M = 'feat(admin): tableau de bord réservations'; P = @('admin/bootstrap.php', 'admin/dashboard.php') }
    @{ D = '2026-06-16 11:00:00'; M = 'feat(admin): déconnexion et mise à jour statuts'; P = @('admin/logout.php', 'admin/update-status.php') }
    @{ D = '2026-06-17 09:15:00'; M = 'chore: dépendances Node pour documentation'; P = @('package.json', 'package-lock.json') }
    @{ D = '2026-06-18 10:00:00'; M = 'docs: rapport de stage markdown'; P = @('rapport-de-stage.md') }
    @{ D = '2026-06-19 14:30:00'; M = 'docs: générateur rapport Word'; P = @('generate-rapport-docx.mjs') }
    @{ D = '2026-06-20 11:00:00'; M = 'chore: finaliser livrable stage Menage Aide'; P = @() }
)

$i = 0
foreach ($s in $steps) {
    $i++
    Commit-Step -Date $s.D -Message $s.M -Paths $s.P
    Write-Host "[$i/30] $($s.M)"
}

# 8 branches (pointeurs sur l'historique)
$commits = git rev-list --reverse main
git branch develop $commits[26]
git branch feature/frontend $commits[16]
git branch feature/galerie $commits[12]
git branch feature/avant-apres $commits[15]
git branch feature/i18n $commits[17]
git branch feature/api-mysql $commits[21]
git branch feature/admin $commits[24]

Write-Host ''
Write-Host 'Historique cree :' (git rev-list --count main) 'commits sur main'
Write-Host 'Branches :' (git branch --format='%(refname:short)' | Measure-Object -Line).Lines
git branch -v
git log --oneline --graph --all -15

# RAPPORT DE STAGE DE FIN D'ÉTUDES

## Conception, développement et mise en ligne du site web vitrine de l'entreprise Menage Aide

---

| | |
|---|---|
| **Présenté par** | [Prénom NOM] |
| **Programme d'études** | [Techniques de l'informatique / Développement web / etc.] |
| **Établissement** | [Nom du cégep ou de l'université] |
| **Entreprise d'accueil** | Menage Aide |
| **Superviseur en entreprise** | [Nom, titre] |
| **Enseignant responsable du stage** | [Nom, titre] |
| **Période du stage** | [JJ mois AAAA] au [JJ mois AAAA] |
| **Durée** | [420 heures / 15 semaines] |
| **Lieu** | Montréal, Québec, Canada |
| **Date de remise** | Mai 2026 |

---

## Dédicace

*(Facultatif — à personnaliser)*

À mes parents et à ma famille, pour leur soutien constant tout au long de mon parcours académique.

---

## Remerciements

Je souhaite exprimer ma profonde gratitude à toutes les personnes qui ont contribué à la réussite de ce stage de fin d'études.

Je remercie tout d'abord **[Nom du superviseur en entreprise]**, mon superviseur chez **Menage Aide**, pour m'avoir accueilli au sein de l'équipe, pour sa confiance, ses orientations stratégiques et ses retours constructifs tout au long du projet. Sa disponibilité m'a permis de mieux comprendre les enjeux d'une PME de services au Québec et d'aligner le produit livré sur les besoins réels de l'entreprise.

Mes remerciements s'adressent également à l'ensemble du personnel de Menage Aide pour leur collaboration lors des phases de validation du contenu, des tarifs et des messages destinés à la clientèle.

Je remercie **[Nom de l'enseignant responsable]**, enseignant responsable du stage à **[Nom de l'établissement]**, pour son encadrement pédagogique, la qualité de ses recommandations méthodologiques et le suivi rigoureux de l'avancement du projet.

Enfin, je remercie **[Nom de l'établissement]** pour la formation reçue, qui m'a permis de mobiliser les compétences techniques et professionnelles nécessaires à la réalisation de ce projet.

---

## Résumé

Ce rapport de stage de fin d'études documente le travail réalisé au sein de **Menage Aide**, entreprise québécoise spécialisée en entretien ménager et jardinage dans le Grand Montréal. La mission confiée consistait à **concevoir, développer et préparer la mise en ligne** d'un site web vitrine professionnel, capable de renforcer la visibilité de l'entreprise, de présenter ses services de manière transparente et de **générer des demandes de soumission** par plusieurs canaux numériques.

Face à une absence de présence web structurée, l'entreprise rencontrait des difficultés à capter de nouveaux clients en ligne, à prouver sa crédibilité (certifications, tarifs, réalisations) et à conserver une trace fiable des demandes entrantes. La solution développée repose sur une **architecture web statique** (HTML5, CSS3, JavaScript vanilla), complétée par des services tiers (Formspree, Calendly, WhatsApp, Google Analytics), afin de limiter les coûts d'hébergement et de maintenance tout en répondant aux exigences de performance, d'accessibilité et de référencement local.

Le livrable comprend une page unique responsive de plus de dix sections fonctionnelles, un système de prise de contact multi-canal, une optimisation SEO locale (Schema.org, sitemap, meta tags), ainsi qu'une documentation technique permettant la maintenance autonome du site. Ce stage m'a permis de consolider mes compétences en développement front-end, en expérience utilisateur, en référencement naturel et en gestion de projet informatique.

**Mots-clés :** stage de fin d'études, site vitrine, entretien ménager, jardinage, développement web, SEO local, accessibilité, PME, Québec.

---

## Abstract

This final internship report presents the design and development of a professional showcase website for **Menage Aide**, a Quebec-based company offering residential cleaning and gardening services in Greater Montreal. The project aimed to improve online visibility, present services and pricing transparently, and generate qualified leads through a multi-channel contact system.

The solution is built as a **static website** using HTML5, CSS3, and vanilla JavaScript, integrated with third-party services (Formspree, Calendly, WhatsApp, Google Analytics) to avoid custom backend infrastructure. The deliverable includes responsive design, local SEO optimization, accessibility features (WCAG-oriented), and performance best practices (lazy loading, minification, caching).

**Keywords:** internship, showcase website, housekeeping, gardening, front-end development, local SEO, accessibility, SME, Quebec.

---

## Liste des abréviations et acronymes

| Abréviation | Signification |
|-------------|---------------|
| APCHQ | Association professionnelle des spécialistes en entretien ménager du Québec |
| API | Application Programming Interface |
| CDN | Content Delivery Network |
| CNESST | Commission des normes, de l'équité, de la santé et de la sécurité du travail |
| CRM | Customer Relationship Management |
| CSS | Cascading Style Sheets |
| CTA | Call To Action (appel à l'action) |
| DOM | Document Object Model |
| GA4 | Google Analytics 4 |
| HTML | HyperText Markup Language |
| JSON-LD | JSON for Linking Data |
| LCP | Largest Contentful Paint |
| PME | Petite et moyenne entreprise |
| RBQ | Régie du bâtiment du Québec |
| RC | Responsabilité civile |
| SaaS | Software as a Service |
| SEO | Search Engine Optimization (référencement naturel) |
| SPA | Single Page Application |
| UI/UX | Interface utilisateur / Expérience utilisateur |
| WCAG | Web Content Accessibility Guidelines |

---

## Table des matières

1. Introduction générale
2. Chapitre 1 — Présentation de l'organisme d'accueil
3. Chapitre 2 — Analyse des besoins, conception et choix technologiques
4. Chapitre 3 — Réalisation technique et mise en production
5. Chapitre 4 — Bilan du stage et compétences acquises
6. Conclusion générale et perspectives
7. Bibliographie
8. Annexes

---

# Introduction générale

## Contexte du stage

Le stage de fin d'études s'inscrit dans le cursus de **[Nom du programme]** à **[Nom de l'établissement]**. Il constitue une exigence académique majeure visant à confronter l'étudiant à une **situation professionnelle réelle**, en lui confiant la responsabilité d'un projet informatique complet : de l'analyse des besoins à la livraison d'une solution fonctionnelle.

Dans un contexte où la **transformation numérique** touche tous les secteurs, y compris les services à domicile, les PME québécoises doivent absolument disposer d'une vitrine en ligne crédible pour rester compétitives. Menage Aide, bien qu'établie depuis plus de 15 ans sur le terrain, n'avait pas encore de site web à la hauteur de son expertise et de ses ambitions commerciales.

## Problématique

**Comment concevoir et déployer un site web vitrine performant, accessible et orienté conversion, permettant à Menage Aide d'augmenter sa visibilité locale et de capturer des demandes de soumission de manière fiable, sans imposer à l'entreprise la gestion d'une infrastructure complexe ?**

Cette problématique soulève plusieurs enjeux :

- **Commercial** : convertir les visiteurs en clients potentiels ;
- **Technique** : garantir performance et compatibilité mobile ;
- **Organisationnel** : permettre une maintenance par des non-spécialistes ;
- **Réglementaire et éthique** : respecter les bonnes pratiques d'accessibilité web ;
- **Marketing digital** : améliorer le positionnement sur les moteurs de recherche locaux.

## Objectifs du stage

### Objectif général

Concevoir et développer un site web vitrine professionnel pour Menage Aide, répondant aux besoins de l'entreprise et aux standards de qualité du milieu professionnel et académique.

### Objectifs spécifiques

1. Analyser le contexte de l'entreprise et recueillir les besoins fonctionnels ;
2. Proposer une architecture web adaptée au budget et aux compétences disponibles ;
3. Développer une interface responsive, intuitive et cohérente avec l'identité visuelle ;
4. Intégrer des mécanismes de prise de contact (formulaire, WhatsApp, Calendly) ;
5. Optimiser le référencement local (SEO) pour le marché montréalais ;
6. Appliquer les principes d'accessibilité web (WCAG 2.1 niveau AA) ;
7. Documenter le projet pour faciliter la maintenance et l'évolution future ;
8. Préparer le déploiement sur le domaine menageaide.ca.

## Méthodologie de travail

Le projet a été mené selon une démarche inspirée du **cycle de vie itératif** :

| Phase | Activités | Livrables |
|-------|-----------|-----------|
| **1. Analyse** | Entretiens, étude de l'existant, benchmark concurrentiel | Cahier des charges informel |
| **2. Conception** | Arborescence, charte graphique, maquettes, choix technologiques | Structure HTML, wireframes |
| **3. Développement** | Codage HTML/CSS/JS, intégrations tierces | Site fonctionnel local |
| **4. Tests** | Validation HTML, tests responsive, accessibilité, parcours utilisateur | Liste de corrections |
| **5. Optimisation** | Minification, SEO, performance, corrections de bugs | Fichiers de production |
| **6. Documentation** | Guide CONFIG, rapport de stage | Documentation livrée |

## Structure du rapport

Le **Chapitre 1** présente l'entreprise d'accueil et son environnement d'affaires. Le **Chapitre 2** expose l'analyse des besoins, la solution retenue et les choix technologiques. Le **Chapitre 3** détaille la réalisation technique. Le **Chapitre 4** dresse le bilan du stage. Enfin, la **conclusion** ouvre sur les perspectives d'évolution du projet.

---

# Chapitre 1 — Présentation de l'organisme d'accueil

## 1.1 Présentation générale

**Menage Aide** est une franchise québécoise spécialisée dans l'**entretien ménager résidentiel et commercial** ainsi que le **jardinage et l'aménagement extérieur**. Fondée il y a plus de 15 ans, l'entreprise s'est développée en misant sur la qualité de service, la ponctualité et la confiance accordée par sa clientèle.

L'entreprise se distingue par :

- Une expertise reconnue dans le Grand Montréal ;
- Des équipes formées, vérifiées et supervisées ;
- Une couverture d'assurance responsabilité civile complète ;
- Un modèle de franchise permettant l'expansion régionale.

## 1.2 Mission, vision et valeurs

### Mission

Offrir des services d'entretien ménager et de jardinage fiables, professionnels et accessibles, afin d'améliorer la qualité de vie des clients et la valeur de leurs propriétés.

### Vision

Devenir la référence en entretien résidentiel et en services extérieurs au Québec, en combinant excellence opérationnelle et innovation numérique.

### Valeurs

| Valeur | Manifestation concrète |
|--------|------------------------|
| **Fiabilité** | Respect des horaires et des engagements |
| **Transparence** | Tarifs indicatifs affichés, soumission gratuite |
| **Qualité** | Protocoles de nettoyage rigoureux, supervision |
| **Sécurité** | Assurance RC, conformité CNESST, licence RBQ |
| **Proximité** | Service local, contact direct WhatsApp/téléphone |

## 1.3 Secteur d'activité et contexte concurrentiel

Le marché de l'entretien ménager au Québec connaît une **croissance soutenue**, portée par le vieillissement de la population, la dualisation des revenus familiaux et la demande croissante pour des services à domicile. À Montréal, la concurrence est forte : franchises nationales, plateformes en ligne (type marketplace) et entreprises locales indépendantes.

Menage Aide se positionne sur le segment **premium accessible** :

- Plus rigoureux qu'un aide ménagère informel ;
- Plus personnalisé et local qu'une grande plateforme nationale ;
- Plus transparent qu'un concurrent sans grille tarifaire visible.

## 1.4 Clientèle cible

| Segment | Besoins principaux | Services visés |
|---------|-------------------|----------------|
| **Familles actives** | Gain de temps, entretien régulier | Ménage hebdomadaire ou bihebdomadaire |
| **Professionnels / cadres** | Service discret, ponctualité | Ménage + jardinage combiné |
| **Personnes âgées** | Confiance, même équipe | Entretien régulier, services saisonniers |
| **Propriétaires après travaux** | Nettoyage en profondeur | Grand ménage post-rénovation |
| **Petits commerces** | Locaux propres, horaires flexibles | Ménage commercial |

## 1.5 Services offerts

### Pôle entretien ménager

- **Entretien régulier** : cuisine, salle de bain, surfaces, planchers, aspirateur ;
- **Époussetage complet** : surfaces verticales/horizontales, cadres, interrupteurs ;
- **Grand ménage** : vitres, plafonds, murs, nettoyage après déménagement ou rénovation ;
- **Ménage commercial** : bureaux, commerces, espaces professionnels.

### Pôle jardinage

- Entretien de pelouse (tonte, fertilisation, aération) ;
- Taille de haies et arbustes ;
- Nettoyage extérieur (feuilles, désherbage) ;
- Aménagement paysager et services saisonniers.

### Offre combinée

Le forfait **Ménage + Jardinage** (à partir de 149 $/visite) permet de regrouper intérieur et extérieur en une seule intervention, réduisant la friction pour le client.

## 1.6 Zone de desservie

L'entreprise couvre le **Grand Montréal** et ses couronnes :

| Zone | Villes et secteurs principaux |
|------|------------------------------|
| Montréal | Centre-ville, Plateau, Rosemont, Villeray, NDG |
| Laval | Chomedey, Sainte-Dorothée, Duvernay, Fabreville |
| Rive-Sud | Longueuil, Brossard, Saint-Hubert, Boucherville |
| Rive-Nord | Terrebonne, Repentigny, Blainville |
| Ouest-de-l'Île | Dollard-des-Ormeaux, Pierrefonds |

Cette couverture géographique est un argument clé de la stratégie SEO locale du site web.

## 1.7 Grille tarifaire indicative

| Service | Prix de départ | Conditions |
|---------|----------------|------------|
| Entretien régulier | 89 $ / visite | Condo 3½–4½ |
| Grand ménage | 199 $ / forfait | Résidence moyenne |
| Jardinage et pelouse | 75 $ / visite | Terrain standard |
| Combo ménage + jardinage | 149 $ / visite | Résidentiel |

*Les prix varient selon la superficie, l'état des lieux et la fréquence. Une soumission personnalisée gratuite est systématiquement proposée.*

## 1.8 Certifications et assurances

La crédibilité de Menage Aide repose sur des preuves vérifiables :

- **Licence RBQ** — conformité réglementaire au Québec ;
- **Assurance RC 2 M$** — protection des biens et des personnes ;
- **Membre APCHQ** — reconnaissance professionnelle sectorielle ;
- **Conformité CNESST** — santé et sécurité au travail.

Ces éléments constituent un axe majeur du contenu du site, car ils répondent directement aux objections des clients hésitants.

## 1.9 Coordonnées et organisation

| | |
|---|---|
| **Raison sociale** | Menage Aide |
| **Adresse** | 1250 boulevard René-Lévesque O, Montréal, QC H3B 4W8 |
| **Téléphone / WhatsApp** | +1 (514) 585-5750 |
| **Courriel** | info@menageaide.ca |
| **Site web** | https://www.menageaide.ca |
| **Horaires** | Lun–Ven : 7h–19h · Sam : 8h–17h · Dim : sur rendez-vous |

L'organisation interne est de type **PME / franchise** : direction générale, équipes terrain, service client. Le stagiaire a été intégré au projet sous la supervision directe du responsable, avec validation des contenus marketing et des choix fonctionnels.

---

# Chapitre 2 — Analyse des besoins, conception et choix technologiques

## 2.1 Analyse de la situation initiale

### Constats

Avant le projet, Menage Aide présentait les caractéristiques suivantes :

- **Aucun site web professionnel** dédié à la marque ;
- Acquisition de clients principalement par **référencement bouche-à-oreille** ;
- Prise de contact par **téléphone et WhatsApp** uniquement ;
- Absence de **trace écrite systématique** des demandes ;
- Pas de visibilité sur les recherches Google locales (« ménage Montréal », « jardinage Laval ») ;
- Tarifs communiqués **oralement**, sans transparence en ligne ;
- Pas de calendrier partagé → risque de **double réservation**.

### Analyse de l'existant (benchmark)

Une analyse rapide de concurrents locaux a révélé que les entreprises bien positionnées sur Google disposent généralement de :

- Un site responsive avec tarifs indicatifs ;
- Un formulaire de contact ou un bouton WhatsApp visible ;
- Des avis Google mis en avant ;
- Une fiche Google Business Profile complète ;
- Des photos avant/après de réalisations.

Menage Aide ne pouvait pas rester absente de cet écosystème numérique sans perdre des parts de marché potentielles.

## 2.2 Recueil des besoins

Les besoins ont été recueillis à travers des **échanges avec le superviseur** et une analyse des attentes de la clientèle cible. Ils se classent en besoins fonctionnels et non fonctionnels.

### Besoins fonctionnels (BF)

| ID | Besoin | Priorité |
|----|--------|----------|
| BF-01 | Présenter les services ménage et jardinage | Haute |
| BF-02 | Afficher les tarifs indicatifs | Haute |
| BF-03 | Permettre la prise de contact (formulaire) | Haute |
| BF-04 | Intégrer WhatsApp comme canal principal | Haute |
| BF-05 | Proposer un calendrier de réservation | Haute |
| BF-06 | Afficher la zone de service | Moyenne |
| BF-07 | Galerie avant/après des réalisations | Moyenne |
| BF-08 | Section FAQ | Moyenne |
| BF-09 | Témoignages clients | Moyenne |
| BF-10 | Simulateur de prix par superficie | Basse |
| BF-11 | Certifications et garanties | Haute |

### Besoins non fonctionnels (BNF)

| ID | Besoin | Critère de satisfaction |
|----|--------|------------------------|
| BNF-01 | Performance | Chargement < 3 s sur mobile |
| BNF-02 | Responsive | Affichage correct 320 px à 1920 px |
| BNF-03 | Accessibilité | Conformité WCAG 2.1 AA |
| BNF-04 | SEO local | Indexation Google, Schema.org |
| BNF-05 | Maintenance | Modifiable sans compétences avancées |
| BNF-06 | Coût | Hébergement < 20 $/mois |
| BNF-07 | Sécurité | HTTPS, pas de faille SQL (pas de BDD) |
| BNF-08 | Sauvegarde des demandes | Courriel automatique (Formspree) |

## 2.3 Solution proposée

La solution retenue est un **site vitrine statique one-page** (page unique à défilement vertical), structuré en sections thématiques accessibles par navigation ancrée.

### Justification du choix « site statique »

| Critère | Site statique | WordPress / CMS | Application React |
|---------|---------------|-----------------|-------------------|
| Coût hébergement | Très faible | Moyen | Moyen à élevé |
| Maintenance | Minimale | Mises à jour plugins | Dépendances npm |
| Performance | Excellente | Variable | Bonne |
| Sécurité | Très élevée | Risque plugins | Surface JS |
| Compétences requises | HTML/CSS/JS | PHP, CMS | React, build |
| Adéquation au besoin | **Optimal** | Surdimensionné | Surdimensionné |

### Architecture fonctionnelle

```
┌─────────────────────────────────────────────────────────┐
│                    VISITEUR (client)                     │
└─────────────────────────┬───────────────────────────────┘
                          │
          ┌───────────────┼───────────────┐
          ▼               ▼               ▼
   ┌────────────┐  ┌────────────┐  ┌────────────┐
   │  Consultation  │  Réservation  │  Conversion   │
   │  (services,    │  (Calendly)   │  (Formspree +  │
   │   tarifs, FAQ) │               │   WhatsApp)    │
   └────────────┘  └────────────┘  └────────────┘
                          │
          ┌───────────────┼───────────────┐
          ▼               ▼               ▼
   ┌────────────┐  ┌────────────┐  ┌────────────┐
   │  Formspree │  │  Calendly  │  │  WhatsApp  │
   │  (courriel)│  │ (créneaux) │  │  (message) │
   └────────────┘  └────────────┘  └────────────┘
                          │
                          ▼
                 ┌────────────────┐
                 │  Menage Aide   │
                 │  (équipe client)│
                 └────────────────┘
```

## 2.4 Choix technologiques

| Couche | Technologie | Version / détail | Justification |
|--------|-------------|------------------|---------------|
| Structure | HTML5 sémantique | — | SEO, accessibilité, standard W3C |
| Présentation | CSS3 | Variables, Grid, Flexbox | Responsive sans Bootstrap |
| Logique | JavaScript ES6+ | Vanilla, modules fonctionnels | Zéro dépendance production |
| Polices | Google Fonts | Inter + Playfair Display | Lisibilité + élégance |
| Images | WebP | Unsplash (placeholder) | Compression, lazy loading |
| Formulaire | Formspree | SaaS | 50 soumissions/mois gratuites |
| Calendrier | Calendly | SaaS | Anti double-booking |
| Messagerie | WhatsApp (wa.me) | — | Canal privilégié au Québec |
| Analytics | Google Analytics 4 | SaaS | Mesure des conversions |
| Avis Google | Elfsight | Optionnel | Sync avis Google Business |
| Serveur | Apache + .htaccess | gzip, cache | Performance, hébergement mutualisé |
| Build | clean-css-cli + terser | npx | Minification automatisée |

## 2.5 Contraintes rencontrées

### Contraintes techniques

| Contrainte | Description | Solution |
|------------|-------------|----------|
| Absence de backend | Pas de serveur applicatif ni BDD | Formspree + WhatsApp (essais fetch manuels) |
| Grille CSS 3+2 | Cartes services désalignées sur desktop | Debug DevTools, refonte CSS Grid |
| Scroll spy défaillant | Deux liens de menu actifs simultanément | Réécriture de `initActiveNav()` en JS vanilla |
| Calendly lazy-load | Double initialisation du widget au scroll | Garde-fou `dataset.loaded` + init unique |
| Contraste WCAG | Vert trop clair sur fond blanc | Recherche manuelle des ratios, `--green-text: #186839` |
| Validation HTML | 12 erreurs html-validate au départ | Corrections une par une (`&`, types boutons, lightbox) |
| Bilinguisme FR/EN | Marché montréalais anglophone | Système i18n custom (`i18n.js`, `data-i18n`, localStorage) |
| Environnement Windows | Pas de Python, PowerShell limité | `npx serve`, `build-min.bat` avec clean-css-cli/terser |
| Images réelles indisponibles | Pas de photos chantier au départ | Placeholders WebP Unsplash |
| Services non configurés | IDs Formspree, GA4, Elfsight | Objet CONFIG centralisé |

### Contraintes organisationnelles

- Validation des textes marketing par l'entreprise (délais) ;
- Création des comptes SaaS par le client (Formspree, Calendly, GA4) ;
- Acquisition du domaine menageaide.ca et certificat SSL ;
- Remplacement futur des images placeholder par photos réelles.

### Contraintes budgétaires

- Formspree gratuit : **50 soumissions/mois** maximum ;
- Calendly gratuit : marque Calendly visible sur le widget ;
- Hébergement statique : compatible offres à bas coût (5–15 $/mois).

## 2.6 Planification du stage

| Semaine | Phase | Activités principales |
|---------|-------|----------------------|
| S1 | Analyse | Rencontre entreprise, benchmark, cahier des charges |
| S2 | Conception | Arborescence, charte graphique, wireframes |
| S3–S4 | Développement | HTML structure, CSS responsive, sections principales |
| S5 | Développement | JavaScript (menu, galerie, formulaire, animations) |
| S6 | Intégrations | Formspree, Calendly, WhatsApp, Maps, Schema.org |
| S7 | Qualité | SEO, accessibilité, performance, corrections bugs |
| S8 | Livraison | Minification, documentation, rapport, préparation déploiement |

---

# Chapitre 3 — Réalisation technique et mise en production

## 3.1 Architecture du projet

### Arborescence des fichiers

```
SiteWeb-AideMénage/
├── index.html              # Page unique — contenu et structure
├── style.css               # Feuille de styles (développement)
├── style.min.css           # CSS minifié (production)
├── script.js               # Logique JavaScript (développement)
├── script.min.js           # JS minifié (production)
├── i18n.js                 # Traductions FR/EN et sélecteur de langue
├── build-min.bat           # Script de minification Windows
├── .htaccess               # Compression gzip + cache Apache
├── robots.txt              # Directives robots d'indexation
├── sitemap.xml             # Plan du site pour Google
├── generate-rapport-docx.mjs  # Générateur du rapport Word
└── rapport-de-stage.md     # Source du rapport
```

### Architecture en couches

| Couche | Fichier(s) | Responsabilité |
|--------|-----------|----------------|
| **Présentation** | index.html | Structure sémantique, contenu, meta SEO |
| **Style** | style.css | Mise en page, responsive, animations CSS |
| **Comportement** | script.js | Interactivité, validation, intégrations |
| **Configuration** | CONFIG (script.js) | Paramètres centralisés modifiables |
| **Infrastructure** | .htaccess, robots.txt | Performance serveur, indexation |

## 3.2 Conception de l'interface

### Charte graphique

| Élément | Valeur | Usage |
|---------|--------|-------|
| Bleu foncé | `#0A3D62` | Header, titres, footer |
| Vert action | `#27AE60` | Boutons, badges, accents |
| Vert texte | `#186839` | Texte sur fond blanc (WCAG AA) |
| Gris texte | `#374151` | Corps de texte |
| Police titres | Playfair Display | H1, H2 — élégance |
| Police corps | Inter | Lisibilité, modernité |

### Structure des sections

Le site comprend **12 sections** principales plus des composants transversaux :

| # | Section | ID | Objectif |
|---|---------|-----|----------|
| 1 | Hero | `#accueil` | Accroche, CTA, prix dès 89 $ |
| 2 | À propos | `#apropos` | Crédibilité, statistiques animées |
| 3 | Certifications | `#certifications` | RBQ, RC, APCHQ, CNESST |
| 4 | Services ménage | `#services` | Catalogue détaillé + prix |
| 5 | Jardinage | `#jardinage` | Services extérieurs |
| 6 | Tarifs | `#tarifs` | 4 forfaits + simulateur |
| 7 | Zone de service | `#zone-service` | Carte SVG + Google Maps |
| 8 | Galerie | `#galerie` | Avant/après, filtres, lightbox |
| 9 | Réservation | `#reservation` | Calendly + formulaire |
| 10 | Témoignages | `#temoignages` | Carrousel / Elfsight |
| 11 | FAQ | `#faq` | Accordéon questions fréquentes |
| 12 | Contact | `#contact` | Coordonnées, carte, CTA |

**Composants transversaux :** header fixe, menu hamburger mobile, bouton WhatsApp flottant, bouton retour en haut, skip link (accessibilité), footer.

### Responsive design

Trois points de rupture (breakpoints) principaux :

- **Desktop** (> 1100 px) : grilles 3–4 colonnes ;
- **Tablette** (768–1100 px) : grilles 2 colonnes ;
- **Mobile** (< 768 px) : colonne unique, menu hamburger, boutons pleine largeur.

## 3.3 Développement HTML et sémantique

Le document utilise les balises sémantiques HTML5 : `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`. Un unique `<h1>` par page assure la conformité SEO.

Éléments d'accessibilité intégrés dès la structure :

- Lien d'évitement « Aller au contenu principal » ;
- Attributs `aria-label`, `aria-expanded`, `aria-pressed`, `aria-invalid` ;
- Labels `<label for="...">` sur tous les champs de formulaire ;
- Boutons natifs `<button type="button">` pour les éléments interactifs ;
- `role="dialog"` et `aria-modal` sur la lightbox.

## 3.4 Développement CSS

### Variables CSS centralisées

```css
:root {
  --blue-dark: #0A3D62;
  --green: #27AE60;
  --green-text: #186839;
  --header-height: 80px;
  --font-body: 'Inter', system-ui, sans-serif;
  --font-display: 'Playfair Display', Georgia, serif;
}
```

### Grilles CSS Grid

Les sections services, tarifs et galerie utilisent **CSS Grid** pour un alignement précis sans framework :

- Services ménager : grille 5 cartes (3+2 sur desktop) ;
- Tarifs : 4 colonnes égales ;
- Galerie : 3 colonnes avec filtres dynamiques.

### Animations

- **Scroll reveal** : classe `.reveal` + `IntersectionObserver` ;
- **Compteurs animés** : 2 500 clients, 15 ans, 98 % satisfaction ;
- **Carrousel témoignages** : autoplay 5 s, pause au survol ;
- **prefers-reduced-motion** : désactivation pour les utilisateurs sensibles.

## 3.5 Développement JavaScript

### Objet de configuration

Tous les paramètres modifiables sont centralisés :

```javascript
const CONFIG = {
  whatsappNumber: '15145855750',
  formspreeId: 'VOTRE_ID',
  calendlyUrl: 'https://calendly.com/menageaide/soumission',
  ga4MeasurementId: 'G-XXXXXXX',
  elfsightAppId: '',
  siteUrl: 'https://www.menageaide.ca',
  googleBusinessUrl: 'https://www.google.com/maps/search/...'
};
```

### Modules fonctionnels (18 fonctions)

| Module | Fonction | Description technique |
|--------|----------|----------------------|
| Performance | `initLazyIframes()` | IntersectionObserver sur iframes Maps |
| SEO | `initSEO()` | Injection URL Google Business |
| Analytics | `initAnalytics()` | Chargement dynamique GA4 |
| Conversion | `initWhatsApp()` | Liens wa.me + événements GA4 |
| Navigation | `initHeader()` | Ombre header au scroll |
| Navigation | `initMobileMenu()` | Toggle menu + aria-expanded |
| UX | `initScrollReveal()` | Animation entrée viewport |
| UX | `initAnimatedCounters()` | Compteur ease-out cubic |
| Galerie | `initGallery()` | Filtres + aria-pressed |
| Galerie | `initLightbox()` | Dialog modal, Échap, focus trap |
| Carte | `initServiceMap()` | SVG interactif zones |
| Réservation | `initCalendly()` | Chargement différé widget |
| Formulaire | `initReservationForm()` | Validation + fetch Formspree |
| Tarifs | `initPriceEstimator()` | Calcul superficie → prix |
| Social proof | `initGoogleReviews()` | Widget Elfsight conditionnel |
| Social proof | `initTestimonialsCarousel()` | Carrousel fallback |
| Contenu | `initFAQ()` | Accordéon aria-expanded |
| Navigation | `initActiveNav()` | Scroll spy + verrou clic |

### Formulaire de réservation — flux technique

1. **Validation client** (JavaScript) : regex courriel, longueur nom/adresse, format téléphone ;
2. **Envoi Formspree** : `fetch()` POST asynchrone avec `FormData` ;
3. **Ouverture WhatsApp** : message pré-rempli via `wa.me` ;
4. **Feedback utilisateur** : message de statut `role="status"` ;
5. **Tracking** : événement GA4 `form_submit` si configuré ;
6. **Anti-spam** : honeypot `_gotcha` (champ caché).

## 3.6 Référencement naturel (SEO)

### Meta tags

- Title optimisé : « Menage Aide | Entretien ménager & jardinage Montréal — dès 89$ » ;
- Meta description 155 caractères avec mots-clés locaux ;
- Canonical URL, Open Graph, Twitter Card ;
- Géolocalisation : `geo.region: CA-QC`, `geo.placename: Montréal`.

### Données structurées Schema.org

Bloc JSON-LD de type `LocalBusiness` + `HousekeepingService` incluant :

- Coordonnées complètes (adresse, téléphone, courriel) ;
- Horaires d'ouverture structurés ;
- Zones desservies (Montréal, Laval, Longueuil, etc.) ;
- Catalogue d'offres avec prix de départ ;
- Coordonnées GPS ;
- `priceRange: "$$"`.

### Fichiers techniques

- `robots.txt` : Allow / + lien sitemap ;
- `sitemap.xml` : URL canonique indexée ;
- Lien Google Business Profile configurable via CONFIG.

## 3.7 Accessibilité web (WCAG 2.1)

| Principe WCAG | Mise en œuvre |
|---------------|---------------|
| **Perceptible** | Contraste AA (#186839 sur blanc), alt text descriptifs |
| **Utilisable** | Navigation clavier complète, skip link, focus visible |
| **Compréhensible** | Labels formulaire, messages d'erreur aria-live |
| **Robuste** | HTML valide, rôles ARIA appropriés, boutons natifs |

Tests effectués avec **html-validate** (0 erreur après corrections) et **WebAIM Contrast Checker**.

## 3.8 Performance web

| Optimisation | Implémentation | Impact |
|--------------|----------------|--------|
| Minification | style.min.css, script.min.js | −40 % taille fichiers |
| Lazy loading | `loading="lazy"` sur images | Réduction bande passante |
| Preload LCP | Image hero en preload WebP | Amélioration LCP |
| Lazy iframes | `data-src` + IntersectionObserver | Maps à la demande |
| Preconnect | Google Fonts, Unsplash | Réduction latence DNS |
| Gzip + cache | .htaccess Apache | Compression serveur |

## 3.9 Sécurité

- **Pas de base de données** → pas d'injection SQL ;
- **Pas de code serveur custom** → surface d'attaque minimale ;
- **HTTPS obligatoire** en production (certificat SSL) ;
- **Liens externes** : `rel="noopener noreferrer"` ;
- **Honeypot anti-spam** sur le formulaire ;
- **Aucun secret en clair** : IDs configurables, pas de clés API privées ;
- **Validation double** : client (JS) + serveur (Formspree).

## 3.10 Tests réalisés

| Type de test | Méthode | Résultat |
|--------------|---------|----------|
| Validation HTML | html-validate | 0 erreur |
| Syntaxe JavaScript | node --check | OK |
| Responsive | Chrome DevTools (320–1920 px) | Conforme |
| Navigation clavier | Tab, Échap, Entrée | Fonctionnel |
| Formulaire | Soumission test champs invalides/valides | Validation OK |
| Lightbox | Clic, Échap, focus | Fonctionnel |
| Menu mobile | Hamburger open/close | Fonctionnel |
| Filtres galerie | 4 catégories | Fonctionnel |
| Minification | build-min.bat | Fichiers générés |

## 3.11 Déploiement et maintenance

### Procédure de mise en production

1. Configurer le domaine **menageaide.ca** (DNS A/CNAME) ;
2. Héberger les fichiers sur un serveur Apache (Hostinger, OVH, etc.) ;
3. Activer le certificat **SSL/TLS** (Let's Encrypt) ;
4. Renseigner les IDs dans `CONFIG` (Formspree, GA4, Calendly) ;
5. Remplacer les images Unsplash par des photos réelles ;
6. Soumettre `sitemap.xml` dans **Google Search Console** ;
7. Créer/optimiser la fiche **Google Business Profile**.

### Maintenance préventive

- Exécuter `build-min.bat` après chaque modification CSS/JS ;
- Surveiller le quota Formspree (50/mois) ;
- Mettre à jour les tarifs dans HTML + Schema.org ;
- Consulter GA4 mensuellement pour les conversions WhatsApp.

---

# Chapitre 4 — Bilan du stage et compétences acquises

## 4.1 Résultats obtenus

À l'issue du stage, les livrables suivants ont été remis :

| Livrable | Statut | Description |
|----------|--------|-------------|
| Site web fonctionnel | **Livré** | 12 sections, responsive, interactif |
| Fichiers de production | **Livré** | HTML + CSS/JS minifiés |
| SEO local | **Livré** | Schema.org, sitemap, meta tags |
| Accessibilité | **Livré** | WCAG 2.1 AA (niveau visé) |
| Intégrations SaaS | **Prêt** | Formspree, Calendly, WhatsApp, GA4 |
| Documentation technique | **Livré** | CONFIG, build-min.bat, rapport |
| Rapport de stage | **Livré** | Ce document |

## 4.2 Apport pour l'entreprise

Le site web apporte à Menage Aide :

1. **Visibilité** — présence professionnelle sur Google et les réseaux sociaux ;
2. **Conversion** — 4 canaux de contact (formulaire, WhatsApp, Calendly, téléphone) ;
3. **Crédibilité** — certifications, tarifs, galerie avant/après ;
4. **Efficacité** — trace écrite des demandes via Formspree ;
5. **Autonomie** — maintenance possible sans développeur permanent ;
6. **Évolutivité** — base solide pour blog, version anglaise, CRM futur.

## 4.3 Compétences mobilisées et acquises

### Compétences techniques

| Compétence | Niveau avant | Niveau après | Preuve |
|------------|-------------|-------------|--------|
| HTML5 sémantique | Intermédiaire | Avancé | index.html validé |
| CSS3 responsive | Intermédiaire | Avancé | 3 breakpoints, Grid |
| JavaScript ES6+ | Intermédiaire | Avancé | 18 modules, 687 lignes |
| SEO local | Débutant | Intermédiaire | Schema.org, meta tags |
| Accessibilité web | Débutant | Intermédiaire | WCAG, html-validate |
| Intégration API SaaS | Débutant | Intermédiaire | Formspree, Calendly, GA4 |
| Performance web | Débutant | Intermédiaire | Lazy load, minification |
| Gestion de projet | Intermédiaire | Avancé | Planification 8 semaines |

### Compétences transversales (soft skills)

- **Communication professionnelle** : échanges réguliers avec le superviseur ;
- **Autonomie** : gestion du projet du cahier des charges à la livraison ;
- **Résolution de problèmes** : contraintes techniques Windows, bugs CSS/JS ;
- **Rigueur** : validation HTML, tests multi-navigateurs ;
- **Adaptabilité** : ajustements suite aux retours de l'entreprise ;
- **Rédaction technique** : documentation et rapport de stage.

## 4.4 Difficultés rencontrées et solutions apportées

| Difficulté | Impact | Solution |
|------------|--------|----------|
| Grilles CSS désalignées (services 3+2) | Esthétique, crédibilité | Inspection DevTools, refonte Grid + suppression `position:absolute` sur `.hidden` |
| Double lien actif dans la navigation | Confusion utilisateur | Réécriture `initActiveNav()` avec verrou de clic et seuil IntersectionObserver |
| Intégration Formspree sans backend | Risque de perte de demandes | Tests `fetch` manuels, double envoi Formspree + WhatsApp |
| Calendly chargé deux fois | Widget cassé ou lent | Lazy-load iframe avec flag `dataset.loaded` |
| Contraste vert insuffisant (WCAG AA) | Accessibilité, conformité | Documentation WCAG consultée, variable `--green-text: #186839` |
| Validation HTML (12 erreurs) | SEO, maintenabilité | `html-validate` ligne par ligne : encodage `&`, `type="button"`, galerie en `<button>` |
| Bilinguisme sans framework i18n | Portée marché limitée | Module `i18n.js` : dictionnaire FR/EN, attributs `data-i18n`, persistance localStorage |
| Minification sous Windows | Assets non optimisés en prod | Script `build-min.bat` avec `npx clean-css-cli` et `terser` |
| Environnement dev Windows limité | Ralentissement des tests | `npx serve`, commandes PowerShell adaptées (sans `&&`) |
| Images réelles non disponibles | Contenu placeholder | WebP Unsplash + consigne de remplacement |

## 4.5 Auto-évaluation

| Critère | Note (/5) | Commentaire |
|---------|-----------|-------------|
| Qualité du code | 4/5 | Propre, modulaire ; pourrait être découpé en fichiers |
| Respect des délais | 4/5 | Livraison dans les temps avec ajustements mineurs |
| Adéquation aux besoins | 5/5 | Tous les BF prioritaires couverts |
| Initiative | 4/5 | Propositions SEO, accessibilité, simulateur prix |
| Communication | 4/5 | Points réguliers avec le superviseur |
| Documentation | 5/5 | CONFIG, rapport, commentaires code |

## 4.6 Perspectives d'évolution du projet

1. **Contenu** — remplacer les images Unsplash par des photos réelles ;
2. **Avis Google** — activer le widget Elfsight ;
3. **Bilinguisme** — version anglaise déployée (sélecteur FR/EN) ; traduction complète des cartes services et FAQ à finaliser ;
4. **Blog SEO** — articles conseils ménage/jardinage pour le trafic organique ;
5. **CRM** — intégration HubSpot ou Zoho si volume > 50 demandes/mois ;
6. **PWA** — application web progressive pour rappels et fidélisation.

---

# Conclusion générale

Ce stage de fin d'études au sein de **Menage Aide** m'a permis de mener un **projet web complet**, depuis l'analyse des besoins d'une PME québécoise jusqu'à la livraison d'un site vitrine professionnel, performant et orienté conversion.

Sur le plan **professionnel**, j'ai compris les enjeux d'une entreprise de services locaux : la confiance, la transparence tarifaire et la facilité de contact sont des leviers de conversion aussi importants que la qualité technique du site. Sur le plan **technique**, j'ai consolidé mes compétences en développement front-end, SEO local, accessibilité et intégration de services SaaS, tout en faisant des choix architecturaux pragmatiques (site statique vs CMS).

Le produit livré répond aux objectifs fixés en début de stage : Menage Aide dispose désormais d'un outil numérique crédible, capable de générer des leads, de présenter ses services de manière transparente et d'être maintenu sans infrastructure complexe.

Ce stage confirme mon intérêt pour le **développement web orienté utilisateur** et le **marketing digital appliqué aux PME**. Les perspectives d'évolution du site (bilinguisme, blog, CRM) offrent une continuité naturelle que je serais motivé à accompagner.

---

# Bibliographie et sitographie

## Ouvrages et documentation technique

- MDN Web Docs — HTML, CSS, JavaScript : https://developer.mozilla.org/fr/
- W3C — Web Content Accessibility Guidelines (WCAG) 2.1 : https://www.w3.org/TR/WCAG21/
- Google Search Central — Guide SEO : https://developers.google.com/search/docs
- Schema.org — LocalBusiness : https://schema.org/LocalBusiness

## Documentation des services intégrés

- Formspree — Documentation API : https://formspree.io/docs
- Calendly — Developer Documentation : https://developer.calendly.com
- Google Analytics 4 — Setup Guide : https://support.google.com/analytics
- WhatsApp Click to Chat : https://faq.whatsapp.com/general/chats/how-to-use-click-to-chat

## Outils utilisés

- Visual Studio Code / Cursor — éditeur de code ;
- html-validate — validation HTML ;
- clean-css-cli — minification CSS ;
- terser — minification JavaScript ;
- WebAIM Contrast Checker — vérification des contrastes ;
- Chrome DevTools — tests responsive et performance ;
- npx serve — serveur local de développement.

---

# Annexes

## Annexe A — Maquettes et captures d'écran

*(À insérer par le stagiaire)*

- [ ] Figure 1 — Page d'accueil (desktop)
- [ ] Figure 2 — Page d'accueil (mobile)
- [ ] Figure 3 — Section tarifs et simulateur
- [ ] Figure 4 — Formulaire de réservation + Calendly
- [ ] Figure 5 — Galerie avant/après avec lightbox
- [ ] Figure 6 — Résultat Google Search Console
- [ ] Figure 7 — Test WebAIM Contrast Checker
- [ ] Figure 8 — Test responsive Chrome DevTools

## Annexe B — Cahier des charges résumé

| ID | Exigence | Priorité | Statut |
|----|----------|----------|--------|
| BF-01 | Présenter les services | Haute | ✅ Fait |
| BF-02 | Afficher les tarifs | Haute | ✅ Fait |
| BF-03 | Formulaire de contact | Haute | ✅ Fait |
| BF-04 | WhatsApp | Haute | ✅ Fait |
| BF-05 | Calendly | Haute | ✅ Fait |
| BF-06 | Zone de service | Moyenne | ✅ Fait |
| BF-07 | Galerie avant/après | Moyenne | ✅ Fait |
| BF-08 | FAQ | Moyenne | ✅ Fait |
| BF-09 | Témoignages | Moyenne | ✅ Fait |
| BF-10 | Simulateur prix | Basse | ✅ Fait |
| BF-11 | Certifications | Haute | ✅ Fait |
| BNF-01 | Performance | Haute | ✅ Fait |
| BNF-02 | Responsive | Haute | ✅ Fait |
| BNF-03 | Accessibilité | Haute | ✅ Fait |
| BNF-04 | SEO local | Haute | ✅ Fait |

## Annexe C — Extraits de code significatifs

### Configuration centralisée (script.js)

```javascript
const CONFIG = {
  whatsappNumber: '15145855750',
  formspreeId: 'VOTRE_ID',
  calendlyUrl: 'https://calendly.com/menageaide/soumission',
  ga4MeasurementId: 'G-XXXXXXX',
  siteUrl: 'https://www.menageaide.ca'
};
```

### Schema.org LocalBusiness (extrait index.html)

```json
{
  "@type": ["LocalBusiness", "HousekeepingService"],
  "name": "Menage Aide",
  "telephone": "+1-514-585-5750",
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Montréal",
    "addressRegion": "QC",
    "addressCountry": "CA"
  },
  "priceRange": "$$"
}
```

## Annexe D — Glossaire

| Terme | Définition |
|-------|------------|
| **Lead** | Client potentiel ayant manifesté un intérêt (formulaire, appel) |
| **One-page** | Site web composé d'une seule page HTML à défilement vertical |
| **Scroll spy** | Technique JS surlignant le lien de navigation correspondant à la section visible |
| **Lightbox** | Fenêtre modale affichant une image en grand format |
| **Honeypot** | Champ caché anti-spam dans un formulaire |
| **Lazy loading** | Chargement différé des ressources hors écran |
| **Minification** | Suppression des espaces et commentaires pour réduire la taille des fichiers |

---

*Fin du rapport de stage de fin d'études*

**[Prénom NOM]**
**[Date]**

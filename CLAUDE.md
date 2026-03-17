# Le Carnot Wimereux — Documentation Projet

## Vue d'ensemble
Site web multi-pages de l'**Hôtel Villa Des 2 Caps ★★★ & Restaurant Le Carnot** à Wimereux, Côte d'Opale (France).

Reconstruit à partir de l'analyse du site original `lecarnotwimereux.com`.

---

## Informations établissement

| Champ | Valeur |
|-------|--------|
| Nom | Hôtel Villa Des 2 Caps — Restaurant Le Carnot |
| Adresse | 12, Rue Carnot, 62930 Wimereux, France |
| Téléphone | +33 (0)3 21 32 41 04 |
| Email | contact@lecarnot.com |
| Classement | 3 étoiles |
| Construit | 1930 (style Belle Époque victorien Anglo-Norman) |
| Rénové | 2020 |
| Chambres | 28 |
| Couverts | 70 |
| Salles réunion | 2 × 20-25 personnes |

---

## Structure du site (pages générées)

```
/le-carnot/
├── index.html                    # Accueil
├── le-carnot.html                # À propos / Histoire
├── hotel.html                    # L'Hôtel (services, P'tit dèj)
├── chambres.html                 # Les chambres (Simple/Double/Triple/Suite)
├── restaurant.html               # Brasserie & Restaurant
├── seminaires.html               # Séminaires & Co-Working
├── offres.html                   # Offres spéciales
├── photos.html                   # Galerie photos
├── actualites.html               # Actualités & Events
├── avis.html                     # Avis clients
├── faq.html                      # FAQ
├── contact.html                  # Contact & Réservation chambre
├── reservation-restaurant.html   # Réservation table restaurant
├── mentions-legales.html         # Mentions légales
├── politique-confidentialite.html # Politique de confidentialité
├── css/
│   ├── tokens.css                # Design tokens (CSS custom properties)
│   ├── style.css                 # Styles principaux
│   ├── animations.css            # Animations & keyframes
│   └── responsive.css            # Media queries responsive
├── js/
│   ├── theme-toggle.js           # Dark/Light mode (chargé en <head>)
│   ├── components.js             # Navbar + Footer injectés dynamiquement
│   ├── menu.js                   # Burger menu, scroll, active links
│   ├── interactions.js           # Scroll reveal, FAQ, lightbox, forms
│   └── main.js                   # Entry point général
├── assets/
│   ├── svg/logo.svg
│   └── favicons/favicon.svg
├── public/
│   ├── robots.txt
│   └── sitemap.xml
└── vercel.json                   # Config Vercel (headers sécurité, cache, redirects)
```

---

## Design System

### Palette de couleurs
| Token | Valeur | Usage |
|-------|--------|-------|
| `--color-navy` | `#1B3A52` | Couleur principale (fond, textes forts) |
| `--color-navy-dark` | `#0F2336` | Hover, footer |
| `--color-gold` | `#C9A55A` | Accents, CTA, décorations |
| `--color-gold-light` | `#E0C47F` | Texte sur fond sombre |
| `--color-sand` | `#E8DCC8` | Fonds secondaires |
| `--color-sand-light` | `#F4EEE3` | Sections alternées |
| `--color-terracotta` | `#8B3A35` | Erreurs, badges spéciaux |
| `--color-teal` | `#3D7A8A` | Accents complémentaires |
| `--color-off-white` | `#F8F5F0` | Fond principal light mode |

### Typographie
| Variable | Fonte | Usage |
|---------|-------|-------|
| `--font-display` | Playfair Display | Titres H1–H3, citations |
| `--font-body` | DM Sans | Corps de texte, UI |

- Google Fonts chargé via `@import` dans `style.css`
- Fallbacks: Georgia (display), -apple-system (body)

### Thème Dark Mode
- Défini via `[data-theme="dark"]` sur `<html>`
- Appliqué par `js/theme-toggle.js` **avant le rendu** (dans `<head>`) pour éviter le flash
- Sauvegardé dans `localStorage` (clé: `lecarnot-theme`)
- Fallback sur la préférence système (`prefers-color-scheme`)

---

## Architecture JavaScript

### Ordre de chargement
1. `theme-toggle.js` — **dans `<head>`** sur toutes les pages pour prévenir le FOUC
2. `components.js` — Injecte navbar et footer via `innerHTML` après le DOM
3. `main.js` — Initialisations générales
4. `menu.js` — Burger, scroll navbar, active links
5. `interactions.js` — Reveals, FAQ accordion, lightbox, forms, parallax

### Pattern composants partagés
Le navbar et le footer sont définis comme strings HTML dans `components.js` et injectés via `outerHTML` dans des placeholders :
```html
<div id="navbar-placeholder"></div>
<!-- ... contenu de la page ... -->
<div id="footer-placeholder"></div>
```

### Sécurité JavaScript
- Pas d'`eval()` ni `innerHTML` avec données utilisateur
- `textContent` utilisé pour les outputs user
- Validation formulaires côté client avec `sanitizeInput()` (strip HTML tags)
- Liens externes : `rel="noopener noreferrer"` appliqués automatiquement via `main.js`

---

## Responsive Design

### Breakpoints
| Nom | Valeur | Comportement |
|-----|--------|-------------|
| Desktop | ≥ 1024px | Navigation desktop complète |
| Tablet | 768–1023px | Menu burger, grilles 2 colonnes |
| Mobile | < 768px | Menu burger, layout 1 colonne |
| Small mobile | < 480px | Ajustements tailles typo/espacement |

### Menu Burger
- Affiché uniquement sous 1024px (`display: none` en CSS desktop)
- Bouton `#nav-burger` + menu `#nav-mobile`
- Fermeture sur : clic extérieur, touche Escape, clic sur un lien
- `body.overflow: hidden` pendant l'ouverture (prevent scroll)
- Accessibilité : `aria-expanded`, `aria-hidden`, `aria-controls`

---

## Animations

### Classes utilitaires
| Classe | Effet |
|--------|-------|
| `.reveal` | Fade-up au scroll |
| `.reveal-left` | Slide depuis la gauche |
| `.reveal-right` | Slide depuis la droite |
| `.reveal-scale` | Scale-in |
| `.delay-100` à `.delay-600` | Délais de transition |

### Implémentation
- `IntersectionObserver` dans `interactions.js`
- Fallback immédiat si IntersectionObserver non supporté
- Respecte `prefers-reduced-motion` (toutes animations désactivées)

---

## Formulaires & Validation

Tous les formulaires utilisent l'attribut `data-validate-form` et la validation dans `interactions.js` :

```html
<form data-validate-form novalidate>
  <input data-validate="email" aria-describedby="field-error-id">
  <span id="field-error-id" class="form-error" role="alert"></span>
</form>
```

### Règles disponibles
- `required` — Champ non vide
- `email` — Format email valide
- `phone` — Format téléphone (optionnel)
- `minlength` — Longueur minimale

### Sécurité
- `sanitizeInput()` strip les balises HTML avant validation
- Pas d'injection HTML dans le DOM via données utilisateur
- Messages d'erreur clairs et accessibles (`role="alert"`)

---

## SEO

Chaque page possède :
- `<title>` unique et descriptif
- `<meta name="description">` pertinente
- Balises `H1 > H2 > H3` hiérarchiques
- HTML sémantique (`<main>`, `<section>`, `<article>`, `<header>`, `<footer>`, `<nav>`)
- Images avec attributs `alt` descriptifs
- Liens internes cohérents
- Fil d'Ariane sur les pages secondaires
- `aria-label` sur les navigations
- Pages légales en `noindex`

---

## Compatibilité Vercel

### `vercel.json`
- `cleanUrls: true` — URLs sans `.html`
- Headers de sécurité sur toutes les routes
- Cache long durée pour CSS/JS/assets
- Redirections SEO configurées

### Déploiement
1. Push le dossier `/le-carnot` sur GitHub
2. Connecter le repo à Vercel
3. Framework preset: **Other** (site statique)
4. Root directory: `/` (ou le chemin du dossier)
5. Aucune commande de build nécessaire

---

## Points de vigilance

1. **Images** : Le site utilise des images Unsplash en URL directe pour la démo. En production, remplacer par de vraies photos de l'hôtel, hébergées localement dans `/assets/img/`.

2. **Formulaires** : La validation est côté client uniquement. En production, brancher un backend (ex: Formspree, Netlify Forms, ou API custom) pour l'envoi réel des données.

3. **Google Maps** : Le lien dans `contact.html` pointe vers Google Maps. Remplacer par une intégration Maps API si nécessaire.

4. **Newsletter** : La souscription newsletter dans `actualites.html` est une démo UI. Brancher un service email (Mailchimp, Brevo, etc.) en production.

5. **Polices** : Chargées via Google Fonts CDN. Pour la performance maximale, auto-héberger les polices dans `/assets/`.

6. **Dark mode mobile** : Le bouton dans le menu mobile utilise des styles inline (`style="display:none"`) pour masquer l'icône inactive — à unifier avec la logique CSS du mode desktop si besoin.

---

## Structure interne des pages

Chaque page suit ce pattern :
```html
<div id="navbar-placeholder"></div>
<main id="main-content">
  <header class="page-header"> <!-- Fil d'Ariane + titre + sous-titre -->
  <section ...> <!-- Contenu principal -->
  <section ...> <!-- Section CTA en fin de page -->
</main>
<div id="footer-placeholder"></div>
<script src="js/components.js"></script>
<script src="js/main.js"></script>
<script src="js/menu.js"></script>
<script src="js/interactions.js"></script>
```

---

## URL de production

> À compléter après déploiement Vercel

---

*Documentation générée automatiquement — Mars 2025*

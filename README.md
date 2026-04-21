# Dar Sushii — L'art du sushi 🥢

Site web ultra-premium pour **Dar Sushii**, traiteur sushi événementiel basé à Blénod-les-PAM (Grand Est). Direction artistique inspirée de l'esthétique japonaise printanière (sakura), scroll storytelling à la Apple, animations fluides et commande intégrée.

---

## ✨ Aperçu

- **One-page** éditoriale avec 7 sections narratives
- **Scrollytelling** (sections épinglées, reveals lettre-par-lettre, parallaxe)
- **Pétales de sakura** en canvas qui tombent doucement en fond
- **Panier + commande** prêt à être branché sur Stripe
- **Formulaire de réservation** complet (mariages, réceptions, events)
- **Responsive** mobile-first, accessible, respect de `prefers-reduced-motion`

---

## 🎨 Direction artistique

| Rôle | Token | Hex |
| --- | --- | --- |
| Fond principal | `cream` | `#faf8f5` |
| Fond secondaire | `beige` | `#f5f1eb` |
| Texte principal | `ink` | `#111111` |
| Accent sakura (clair) | `sakura` | `#f7dede` |
| Accent sakura (vif) | `sakura3` | `#e5a7a7` |
| Or discret | `gold` | `#c9a56b` |

**Typographies** (Google Fonts)
- `Fraunces` — display serif, variable, pour les titres et italiques
- `Inter` — sans-serif neutre, pour le corps de texte
- `Noto Serif JP` — kanjis décoratifs (寿司 · 桜 · 宴 · 縁 · 献)

---

## 🛠️ Stack

- **[Vite 5](https://vitejs.dev/)** — build tool
- **[React 18](https://react.dev/)** — UI
- **[Tailwind CSS 3](https://tailwindcss.com/)** — design tokens + utilities
- **[GSAP 3 + ScrollTrigger](https://gsap.com/)** — animations et scroll storytelling

---

## 🚀 Démarrage

```bash
npm install          # installer les dépendances
npm run dev          # serveur de dev — http://localhost:5173
npm run build        # build de production — sortie dans dist/
npm run preview      # prévisualiser le build de production
```

Node 18+ requis (testé sur Node 24).

---

## 📁 Structure

```
darsushi2/
├── index.html                    # Entrée HTML, meta SEO, polices
├── package.json
├── vite.config.js
├── tailwind.config.js            # Palette + animations custom
├── postcss.config.js
├── README.md
└── src/
    ├── main.jsx                  # Mount React + CartProvider
    ├── App.jsx                   # Composition principale + loader state
    ├── index.css                 # Tokens CSS, @tailwind layers, composants (.btn-ink, .glass…)
    ├── context/
    │   └── CartContext.jsx       # État panier (add/inc/dec/remove/clear) + drawer open
    ├── data/
    │   └── menu.js               # 18 produits, 6 catégories
    └── components/
        ├── Loader.jsx            # Écran de chargement (2.2s)
        ├── SakuraPetals.jsx      # Canvas pétales — perf-aware
        ├── Navbar.jsx            # Sticky glass + mobile plein écran
        ├── Hero.jsx              # 01 · Hero immersif
        ├── Story.jsx             # 02 · Histoire (pinned scrollytelling)
        ├── Menu.jsx              # 03 · La Carte (filtres animés)
        ├── Gallery.jsx           # 04 · Galerie bento
        ├── Events.jsx            # 05 · Événementiel (noir)
        ├── Reservation.jsx       # 06 · Formulaire réservation
        ├── Contact.jsx           # 07 · Contact + marquee
        ├── Footer.jsx            # Footer éditorial
        ├── CartDrawer.jsx        # Panier latéral + checkout
        └── FloatingCTA.jsx       # Bouton flottant "Commander"
```

---

## 🧭 Sections

| N° | Section | Ancre | Highlights |
| --- | --- | --- | --- |
| 01 | Hero | `#top` | Typographie éditoriale, image parallaxe, 寿司 watermark |
| 02 | Histoire | `#histoire` | Citation pinned révélée au scroll, collage parallaxe, 3 principes |
| 03 | La Carte | `#carte` | 6 filtres, 18 items, card featured "Box Sakura" |
| 04 | Galerie | `#galerie` | Bento-grid, reveal clip-path, scrub scale |
| 05 | Événementiel | `#events` | Section noire, 3 cartes (Mariages/Réceptions/Events) |
| 06 | Réservation | `#reservation` | Formulaire 7 champs, panel glass, overlay success |
| 07 | Contact | `#contact` | Boutons Instagram/TikTok, DM card, marquee |

---

## 🛒 Commande & paiement

Le panier est fonctionnel côté client. L'intégration Stripe est préparée mais non branchée : ouvrez `src/components/CartDrawer.jsx` et remplacez le `setTimeout` de `handleCheckout` par votre appel serveur.

```jsx
// src/components/CartDrawer.jsx — handleCheckout
const handleCheckout = async () => {
  setCheckoutState('processing')
  const res = await fetch('/api/create-checkout-session', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ items })
  })
  const { url } = await res.json()
  window.location.href = url   // redirection Stripe Checkout
}
```

Côté serveur, voir la [doc Stripe Checkout](https://stripe.com/docs/checkout/quickstart).

---

## 📝 Formulaire de réservation

Simulation d'envoi côté client. Branchez votre endpoint dans `src/components/Reservation.jsx` — méthode `handleSubmit` :

```jsx
await fetch('/api/reservation', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(form)
})
```

Champs envoyés : `name`, `email`, `phone`, `date`, `event` (select), `guests`, `message`.

---

## ✏️ Modifier le menu

Tout est centralisé dans `src/data/menu.js`.

```js
{
  id: 'cali-saumon-concombre',   // unique, sert de clé panier
  category: 'sushi',              // sushi | makis | special | burger | box
  name: 'California Saumon',
  subtitle: 'Concombre · Cream cheese',
  description: "Texte éditorial...",
  pieces: 8,
  price: 10,
  badge: 'Signature',             // optionnel
  featured: false                 // true pour la carte en dark mode
}
```

Pour ajouter une catégorie, étendre le tableau `categories` en haut du même fichier.

---

## 🎬 Animations (GSAP)

Toutes les animations GSAP sont encapsulées via `gsap.context()` pour un nettoyage propre à l'unmount React. `ScrollTrigger` est enregistré une seule fois dans `App.jsx`.

Principaux effets :
- **Loader** — monogramme fade, ligne qui se trace (expo.inOut), barre de progression
- **Hero** — timeline retardée (2.4s), `yPercent: 110` reveals + image blur-scale
- **Story** — pin du stage + scrub sur opacité des lettres
- **Menu** — stagger cards à chaque changement de filtre, `ScrollTrigger.refresh()` ensuite
- **Gallery** — clip-path inset + scrub scale sur les images
- **Pétales Sakura** — `requestAnimationFrame` + sway sinusoïdal, nombre adaptatif au viewport

---

## ♿ Accessibilité & perf

- `prefers-reduced-motion` respecté (CSS global + SakuraPetals court-circuité)
- Navigation clavier (ESC ferme le drawer panier)
- `role="dialog"`, `aria-label`, `aria-hidden` sur les décoratifs
- Polices Google en `display=swap` + `preconnect`
- Images Unsplash en `loading="lazy"` (sauf hero qui est eager)
- Bundle final : **~328 kB JS** / **~34 kB CSS** gzippés

---

## 🖼️ Images

Les images proviennent d'[Unsplash](https://unsplash.com/) via hotlink direct. Pour une version production, téléchargez-les et servez-les depuis votre propre CDN.

Ordre de remplacement suggéré :
1. **Hero** (`src/components/Hero.jsx`) — plateau signature
2. **Story** (`src/components/Story.jsx`) — 2 images de collage
3. **Gallery** (`src/components/Gallery.jsx`) — tableau `images`, 6 entrées

---

## 🌏 SEO

- `<title>` et `<meta description>` dans `index.html`
- Open Graph (`og:title`, `og:description`, `og:type`) prêts
- Favicon SVG inline (monogramme D)
- Ancres sémantiques (`#histoire`, `#carte`, `#galerie`, `#events`, `#reservation`, `#contact`)
- Langue FR (`<html lang="fr">`)

---

## 📱 Réseaux sociaux

- Instagram : [@dar.sushii](https://www.instagram.com/dar.sushii/)
- TikTok : [@dar.sushii](https://www.tiktok.com/@dar.sushii)

Réservations uniquement par DM.

---

## 📍 Localisation

Atelier : **Blénod-les-PAM** · Déplacements **Grand Est**.

---

## 📄 Licence

Projet privé — © Dar Sushii. Tous droits réservés.

---

<p align="center"><i>Façonné avec attention</i> · 桜 · <i>dans le Grand Est</i></p>

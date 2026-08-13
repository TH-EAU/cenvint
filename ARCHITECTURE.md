# Architecture du projet — centvint

Document de synthèse généré à partir d'une analyse complète du code (aucune documentation propre au projet n'existait auparavant — le `README.md` d'origine est le boilerplate générique du template Vite).

## 1. Aperçu

`centvint` est un **site vitrine one-page** pour un club de boxe parisien, "**Cenvint Paris 13**" (fondé en 1987 par Philippe Magnol). C'est un site de présentation statique : historique du club, disciplines enseignées, plannings des cours, tarifs, événements et contact — aucune application métier, aucun compte utilisateur, aucune donnée dynamique.

**Stack technique :**
- React 19 + TypeScript (strict) + Vite 7
- [Chakra UI v3](https://chakra-ui.com/) (`@chakra-ui/react` + `@emotion/react`) comme unique système de design/composants
- `react-leaflet` + `leaflet` pour une carte interactive
- `next-themes` (scaffolding présent mais non branché — voir §6)
- ESLint 9 (flat config) avec `typescript-eslint`, `react-hooks`, `react-refresh`
- **Bun** comme gestionnaire de paquets (`bun.lock`)

**Scripts** (`package.json`) : `dev`, `build` (`tsc -b && vite build`), `lint`, `preview`.

## 2. Structure du projet

```
centvint/
├── index.html                 # entrée Vite, titre "centvint"
├── package.json / bun.lock
├── vite.config.ts             # config minimale, juste le plugin @vitejs/plugin-react
├── tsconfig.json               # racine « project references »
├── tsconfig.app.json           # config TS de l'app (strict, ES2022, JSX react-jsx)
├── tsconfig.node.json          # config TS pour vite.config.ts
├── eslint.config.js
├── public/
│   ├── club2.png / heroImage.png / logo120.png / vite.svg
└── src/
    ├── main.tsx                # bootstrap React + ChakraProvider
    ├── App.tsx                 # composition de la page (empilement de sections)
    ├── index.css                # polices Google Fonts, reset, fond sombre par défaut
    ├── components/
    │   ├── navbar.tsx           # barre de navigation (utilisé)
    │   ├── redHeading.tsx       # titre de section réutilisable (utilisé)
    │   └── ui/                  # snippets générés par le CLI Chakra (NON utilisés)
    │       ├── color-mode.tsx
    │       ├── provider.tsx
    │       ├── toaster.tsx
    │       └── tooltip.tsx
    ├── sections/
    │   ├── Hero.tsx
    │   ├── club.tsx
    │   ├── training.tsx
    │   ├── course.tsx
    │   ├── Events.tsx
    │   ├── Pricing.tsx
    │   └── contact.tsx
    └── styles/
        └── theme.ts             # thème Chakra custom (couleurs de marque)
```

Le dépôt git ne contient **aucun commit** au moment de l'analyse : tous les fichiers sont untracked.

## 3. Architecture applicative

Le flux de démarrage est simple et linéaire :

```
index.html → src/main.tsx → <ChakraProvider value={system}> → <App />
```

`src/main.tsx` monte l'application dans `<StrictMode>`, enveloppée dans le `ChakraProvider` avec le thème custom `system` (défini dans `src/styles/theme.ts`).

`src/App.tsx` est toute la « navigation » de l'application : un `<Stack gap={10}>` Chakra qui empile verticalement, dans l'ordre, `Navbar`, `Hero`, `Club`, `Training`, `Course`, `Events`, `Pricing`, `Contact`. Il n'y a **pas de routing** (pas de react-router), **pas de state management** global, **pas de couche API/services**, **pas d'authentification** — chaque section est un composant autonome dont le contenu est codé en dur.

## 4. Détail par composant / section

### Composants transverses (`src/components/`)
- **`navbar.tsx` (`Navbar`)** — barre fixe en haut avec le logo, plus une barre pilule fixe en bas avec 4 liens texte ("Le club", "Horaire", "Tarif", "Contact").
- **`redHeading.tsx` (`RedHeading`)** — titre de section réutilisable : barre rouge verticale + `Heading`, utilisé par la plupart des sections pour une cohérence visuelle.

### Sections (`src/sections/`)
- **`Hero.tsx`** — écran d'accueil : "PARIS 13" / "CLUB CENVINT", tagline "Club multi-boxe Enfant et Adulte", image hero avec dégradés, badge logo, bouton CTA "Rejoignez-nous".
- **`club.tsx` (`Club`)** — présentation du club : image + texte d'historique (fondation 1987 par Philippe Magnol, disciplines, distinctions), avec mise en valeur (`Highlight`) des phrases clés.
- **`training.tsx` (`Training`)** — "Loisir et compétition" : tableau `trainings` de 6 disciplines (Boxe anglaise, Savate Boxe Française, Muay Thaï, Kick Boxing, Full Contact, Kick Boxing Japonais/K1), affichées en accordéon (`Accordion.Root`).
- **`course.tsx` (`Course` + `TimelineCourse`)** — section la plus complexe : plannings hebdomadaires codés en dur pour trois publics (`adultCourses`, `teenagerCourses`, `childCourses`), affichés via des onglets (`Tabs.Root`) puis une timeline (`Timeline.Root`) par jour de la semaine.
- **`Events.tsx` (`Events`)** — présentation des événements organisés par le club (jusqu'à 3000 participants), avec une carte `react-leaflet` interactive et ~11 marqueurs de pays partenaires (Italie, France, Serbie, Belgique, Turquie, USA, Mexique, Canada, Sénégal, Algérie, Côte d'Ivoire, Madagascar).
- **`Pricing.tsx` (`Pricing`)** — trois cartes tarifaires (`Card.Root`) : Cours d'essai, Jeune (300 €), Adulte (430 €).
- **`contact.tsx` (`Contact`)** — carte de contact avec e-mail (`philippe.magnol@icloud.com`) et téléphone.

### Thème (`src/styles/theme.ts`)
Système Chakra v3 custom (`createSystem(defaultConfig, defineConfig(...))`) définissant les tokens de marque : `brand.500 = #DE0023` (rouge principal), `brand.100 = #594545`, `lightTone = #E9E9E9`, `darkTone = #1C1C1C`.

## 5. Contenu et données

Il n'existe aucune source de données externe (pas de CMS, pas d'API, pas de fichiers JSON). Tout le contenu — textes, plannings, tarifs, marqueurs de carte — est écrit en dur, en français, directement dans les composants TypeScript sous forme de tableaux/objets constants (`trainings`, `adultCourses`, `teenagerCourses`, `childCourses`).

## 6. Observations & pistes d'amélioration

Ces points ont été relevés pendant l'analyse ; ils ne bloquent rien mais valent la peine d'être connus :

- **Code mort** — `src/components/ui/provider.tsx`, `toaster.tsx` et `tooltip.tsx` sont des snippets générés automatiquement par le CLI Chakra (`npx @chakra-ui/cli snippet add ...`) mais ne sont importés nulle part dans l'app ; l'initialisation de Chakra se fait directement dans `main.tsx` avec son propre `system`, pas via `components/ui/provider.tsx`.
- **Liens de navigation inertes** — les 4 liens de `navbar.tsx` n'ont pas de `href` ni d'ancre associée ; ils ne mènent nulle part pour l'instant.
- **CTA sans action** — le bouton "Rejoignez-nous" du `Hero` n'a pas de gestionnaire `onClick`.
- **Duplication dans `course.tsx`** — le composant interne `TimelineCourse` répète manuellement 6 blocs `Timeline.Item` (Lundi à Samedi) au lieu de itérer sur un tableau de jours ; un bon candidat de refactor pour réduire la duplication.
- **Sémantique HTML** — `Pricing.tsx` utilise des `<li>` bruts sans `<ul>` parent.
- **Dark/light mode non branché** — le scaffolding `next-themes`/`color-mode.tsx` existe (généré par Chakra CLI) mais n'est utilisé nulle part ; le thème sombre (`#1C1C1C`) est actuellement fixé en dur via `index.css`, sans bouton de bascule dans l'UI.
- **Pas d'i18n** — tout le contenu est en français codé en dur, sans couche de traduction, ce qui est cohérent avec un site local mais empêcherait une internationalisation facile.
- **`README.md` générique** — le README actuel est encore le boilerplate du template Vite ; ce fichier `ARCHITECTURE.md` comble ce manque de documentation.

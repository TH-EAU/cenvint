# Analyse UX / lisibilité desktop

Analyse des blocs de la page principale (`src/App.tsx`), en réponse au constat : contenu et enchaînement des sections bons, charte graphique posée (`src/styles/theme.ts`), mais présentation pensée pour mobile et peu lisible sur PC.

## 1. Constat général

Vérification faite sur tout le code : **aucun breakpoint responsive n'est utilisé nulle part** (`base`/`md`/`lg`, `maxW` personnalisé — zéro occurrence). Conséquence directe :

- Chaque section est enveloppée dans un `Container` Chakra par défaut, qui reste une colonne étroite centrée quelle que soit la largeur d'écran. Sur un écran 1920px, le contenu occupe une bande centrale et laisse énormément de vide de chaque côté.
- Les tailles de police sont par endroits pensées pour une lecture de près sur mobile (`Hero.tsx` : `fontSize={12}` pour le sous-titre, `fontSize={10}` pour le texte sous le bouton) — sur un écran de PC à distance normale, ces textes sont minuscules et illisibles.
- Aucune section ne bascule vers une mise en page à plusieurs colonnes ou en grille sur grand écran : tout reste empilé verticalement (texte puis image puis texte), comme sur mobile, du haut en bas de la page.
- La navbar (`navbar.tsx`) utilise une pastille fixe en bas d'écran façon barre de navigation mobile — pertinent au pouce sur téléphone, mais surprenant et peu naturel en usage souris/clavier sur desktop.

Le fond est bon (l'ordre Hero → Club → Disciplines → Horaires → Événements → Tarifs → Contact raconte une histoire cohérente) ; c'est la forme qui ne exploite pas l'espace disponible sur desktop.

## 2. Analyse bloc par bloc

### Navbar (`src/components/navbar.tsx`)
- **Ce qui fonctionne** : logo bien visible en haut, couleur de marque appliquée.
- **Ce qui coince sur desktop** : la barre du bas en pilule flottante (`position="fixed" bottom={0}`) est un pattern mobile (barre d'onglets au pouce). Sur desktop, une navbar en haut avec les liens à côté du logo serait plus lisible et plus attendue. Les liens n'ont d'ailleurs pas de `href` (déjà noté dans `ARCHITECTURE.md`), donc actuellement inertes des deux côtés.
- **Piste** : sur `md` et plus, remonter les liens dans la barre du haut (à côté ou après le logo), et ne garder la pilule flottante que sur mobile (`display={{ base: "flex", md: "none" }}`).

### Hero (`src/sections/Hero.tsx`)
- **Ce qui fonctionne** : structure claire (titre, sous-titre, image, CTA), couleur de marque sur le badge logo.
- **Ce qui coince sur desktop** : tout est centré dans une colonne étroite (`Container` + `Center`) alors qu'un hero desktop a l'habitude d'occuper toute la largeur, souvent en deux colonnes (texte à gauche, image à droite) ou en plein écran avec superposition. Les tailles de police (`fontSize={12}`, `fontSize={10}`) sont beaucoup trop petites pour un écran large — c'est le premier écran vu par un visiteur, il doit "taper à l'œil" sur PC autant que sur mobile.
- **Piste** : sur `md`+, passer à une mise en page pleine largeur (texte + CTA à gauche, image hero à droite ou en fond), et scaler les tailles de police avec un objet responsive (`fontSize={{ base: 12, md: 20, lg: 28 }}`).

### Club (`src/sections/club.tsx`)
- **Ce qui fonctionne** : texte bien écrit, mots-clés mis en avant avec `Highlight`, image d'illustration.
- **Ce qui coince sur desktop** : image et texte sont empilés verticalement (image pleine largeur puis paragraphe dans un `Container` étroit) — sur desktop, cette disposition crée une lecture très longue et verticale pour peu de contenu affiché à l'écran à la fois.
- **Piste** : sur `md`+, passer en deux colonnes côte à côte (image à gauche/droite, texte en face) via `Flex`/`Grid` avec `direction={{ base: "column", md: "row" }}`.

### Disciplines / Training (`src/sections/training.tsx`)
- **Ce qui fonctionne** : l'accordéon est un bon choix sur mobile (contenu dense, on déplie ce qu'on veut lire).
- **Ce qui coince sur desktop** : un accordéon vertical simple reste sous-exploité sur un grand écran — 6 items empilés forcent un long défilement alors qu'il y a de la place pour afficher plus d'info d'un coup.
- **Piste** : sur `md`+, envisager une grille de cartes (2 ou 3 colonnes, une par discipline) avec titre visible + extrait, et le détail complet au clic/hover — ou garder l'accordéon mais sur deux colonnes.

### Horaires / Course (`src/sections/course.tsx`)
Voir section dédiée ci-dessous — c'est le bloc identifié comme prioritaire.

### Events (`src/sections/Events.tsx`)
- **Ce qui fonctionne** : la carte interactive (react-leaflet) est une bonne idée pour montrer le rayonnement international du club.
- **Ce qui coince sur desktop** : la carte est contrainte à `h={200}` (200px de haut) sur toute la largeur de l'écran — sur un grand écran, une carte de 200px de haut écrasée sur 1920px de large est peu lisible et disproportionnée. Le texte au-dessus reste dans le `Container` étroit habituel.
- **Piste** : sur `md`+, hauteur de carte plus généreuse (`h={{ base: 200, md: 400, lg: 500 }}`), et éventuellement mise en page texte à côté de la carte plutôt qu'au-dessus.

### Pricing / Tarifs (`src/sections/Pricing.tsx`)
- **Ce qui fonctionne** : trois offres clairement séparées (essai / jeune / adulte), bonne info produit.
- **Ce qui coince sur desktop** : les trois `Card.Root` sont empilées verticalement dans un `Stack` par défaut — sur desktop, des tarifs se lisent naturellement en comparaison côte à côte (3 colonnes), ce qui aide la décision d'achat. Là, il faut défiler pour comparer.
- **Piste** : sur `md`+, `Stack` → `Grid`/`Flex` en ligne (`direction={{ base: "column", md: "row" }}`, `gap` généreux), avec éventuellement la carte "Adulte" mise en avant visuellement (bordure `brand.500`, badge "populaire").

### Contact (`src/sections/contact.tsx`)
- **Ce qui fonctionne** : information simple et directe (email, téléphone).
- **Ce qui coince sur desktop** : carte isolée dans une colonne étroite, en fin de page — sur desktop, c'est un bon endroit pour une mise en page plus riche (carte + mini-carte de localisation + bouton d'appel/mail cliquable direct `mailto:`/`tel:`).
- **Piste** : rendre l'email et le téléphone cliquables (`mailto:`, `tel:`), et sur `md`+ élargir la carte avec plus de respiration.

## 3. Focus — bloc Horaires (`src/sections/course.tsx`)

C'est le bloc identifié comme prioritaire : bon contenu (3 publics, plannings détaillés par jour) mais présentation dense et peu engageante, en particulier sur desktop.

**Constat actuel** :
- Les onglets Adultes/Adolescents/Enfants sont un bon principe, gardés.
- Chaque jour est un `Timeline.Item` empilé verticalement (Lundi → Samedi), ce qui donne une longue colonne étroite même sur grand écran — aucune vue d'ensemble de la semaine n'est possible sans défiler.
- Le lieu de chaque créneau est un simple texte brut (`c.place`, ex. *"5 Rue Eugène Oudiné, 75013 Paris"*) : pas cliquable, aucun moyen d'ouvrir un itinéraire.
- Aucune image : le bloc est 100% textuel, ce qui accentue l'effet "pavé" sur desktop.

**Pistes concrètes** :

1. **Liens Google Maps sur chaque adresse** — quick win, faisable immédiatement sans nouvel asset : les 3 adresses sont déjà en dur dans `adultCourses`/`teenagerCourses`/`childCourses` ("5 Rue Eugène Oudiné", "66 Avenue d'Ivry", "9 Rue de la Croix Jarry", toutes 75013 Paris). Il suffit de transformer `c.place` en lien `https://www.google.com/maps/search/?api=1&query=<adresse encodée>` ouvert dans un nouvel onglet, avec une icône de localisation pour l'affordance.
2. **Photos des salles** — l'utilisateur a des photos à fournir. Prévoir un emplacement (miniature à côté de chaque lieu, ou bandeau photo en haut de chaque planning par public) prêt à recevoir ces images dès qu'elles seront disponibles ; aucune image de salle n'existe actuellement dans `public/` (seulement `logo120.png`, `heroImage.png`, `club2.png`).
3. **Mise en page desktop en grille** — sur `md`+, remplacer l'empilement vertical `Timeline` par une grille de 6 colonnes (une par jour) ou 2-3 lignes de cartes jour, pour offrir une vue d'ensemble de la semaine en un coup d'œil, sans défiler. La `Timeline` peut rester le pattern mobile (`display={{ base: "block", md: "none" }}`) et coexister avec une grille desktop.
4. **Hiérarchie visuelle des créneaux** — actuellement chaque créneau est une simple ligne de texte ("14h-16h : Tous niveaux"). Une carte par créneau (horaire en évidence + niveau en badge coloré) rendrait le planning plus scannable, surtout avec plusieurs créneaux le même jour (ex. lundi adulte a 3 créneaux).

## 4. Recommandations transverses

- **Systématiser les breakpoints Chakra** : partout où un `Container`/`Stack` limite la largeur, passer par des valeurs responsives (`{{ base: ..., md: ..., lg: ... }}`) plutôt qu'une valeur fixe unique — c'est la cause racine du problème sur l'ensemble du site.
- **Revoir les tailles de police** : bannir les `fontSize` à un chiffre/deux chiffres fixes (`10`, `12`) qui n'ont de sens que sur petit écran ; passer à des échelles responsives ou aux tokens de taille Chakra (`sm`/`md`/`lg`/`xl`).
- **Exploiter la largeur sur desktop** : plusieurs blocs (Club, Pricing, Training) gagneraient à passer d'un empilement vertical à une mise en page en colonnes/grille à partir de `md`, pour utiliser l'espace horizontal disponible sur PC.
- **Un Hero plus impactant** : c'est le premier écran vu — sur desktop il mérite une mise en page pleine largeur plus proche des standards de landing page (grand visuel, CTA visible sans défiler).

## 5. Priorisation

**Quick wins (peu d'effort, gain immédiat, pas de nouvel asset)** :
- Liens Google Maps cliquables sur les adresses du bloc Horaires
- Correction des tailles de police minuscules du Hero
- Élargissement raisonné des `Container` sur `md`+ (largeur max plus généreuse)

**Chantier plus large (refonte responsive bloc par bloc)** :
- Mise en grille du bloc Horaires pour desktop (vue semaine complète)
- Intégration des photos de salles dès réception
- Passage Club/Training/Pricing en mise en page à colonnes sur `md`+
- Refonte du Hero en mise en page pleine largeur desktop
- Repositionnement de la navbar (liens en haut sur desktop, pilule flottante réservée au mobile)

## Suite

Une fois cette analyse validée : demander à l'utilisateur le format/emplacement des photos de salles, prioriser ensemble les blocs à retravailler en premier (le bloc Horaires étant déjà désigné comme prioritaire), puis implémenter.

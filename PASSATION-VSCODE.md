# Passation VS Code : site Daléas

> À donner tel quel à l'assistant dans VS Code (Claude Code ou autre), avec ces 3 fichiers :
> - `RETOURS-TESTS-UTILISATEURS.md` (ce qu'il faut corriger) ;
> - `SECURITE.md` (le plan de sécurité) ;
> - `A-DEMANDER-A-MARYSE.md` (ce qu'on attend de la cliente).

## 1. Le projet en 1 minute

- **Projet** : site de l'école de danse Daléas à Annecy, en **Astro 7** (site statique), dans le dossier `daleas-danse/`.
- **Lancer en local** :
  - `npm install` ;
  - `npm run dev` → http://localhost:4321 ;
  - `npm run build` pour vérifier qu'il n'y a pas d'erreur.
- **3 « sites » dans un seul projet**, choisis depuis l'accueil `/` (3 grands blocs photo) :
  - **Daléas Danse** `/danse/` : l'école de Diane et Delphine. Pages : école, horaires, tarifs (`/daleas-danse-annecy-tarifs/`), stages, **yoga de Maryse** (`/yoga-annecy/`), galerie, contact (`/contact-tel/`).
  - **Espace Daléas** `/espace-daleas/` : les **autres** profs de la maison (pas Diane, Delphine ni Maryse). Pages : professeurs (une page par prof), planning, le lieu, contact.
  - **Daléas Location** `/espace-daleas-location-de-salles-annecy/` : 3 studios. Pages : `/location/salles/` (une page par studio), `/location/tarifs/`, `/location/reservation/` (message SMS ou mail pré-rempli).
- **Les données sont centralisées** :
  - `src/data/brands.ts` : les 3 marques, menus, profs, studios, tarifs de location ;
  - `src/data/site.ts` : école, horaires, tarifs danse, stages, annonce ;
  - `src/data/images.ts` : les photos.
- **Mise en page** :
  - `src/layouts/Base.astro` reçoit `brand="danse|espace|location"` et choisit en conséquence l'en-tête, le pied de page et les métadonnées ;
  - le CSS global est dans `src/styles/global.css`.
- **Publication** :
  - `.github/workflows/deploy.yml` publie sur GitHub Pages ;
  - `netlify.toml` est prêt aussi ;
  - la recommandation sécurité est **Netlify** (voir SECURITE.md §3).

## 2. Les règles à respecter (demandées par le client)

- **Tout en français**, ton simple et chaleureux.
- **Pas trop de couleurs** : un seul accent, prune `#88186b` (`--plum`), pour les 3 sites. Le reste est en noir, blanc et gris.
- **Pas de « one page »** : chaque univers est un vrai petit site avec plusieurs pages et des images.
- **Accueil `/`** : 3 blocs photo avec mouvement (entrée en cascade, lettres, parallaxe, le bloc survolé s'élargit). **Pas de barre de danse, pas d'anneau 3D** : c'est validé comme ça, ne pas changer le concept.
- **Responsive à 100 %**, simple à utiliser, lisible pendant les animations.
  - Respecter `prefers-reduced-motion`.
  - Zones à toucher d'au moins 44 px.
- **Ne rien inventer** : horaires, prix, dates et noms viennent de Maryse.
  - Ce qui manque reste marqué « À compléter » / « Photo à venir », ou est masqué proprement.
  - Les infos des profs de l'Espace ont été trouvées sur leurs sites publics et doivent être validées. Le champ `check` existe dans `brands.ts` pour ça.
- **Photos des profs trouvées sur Internet** : ne pas les intégrer tant que Maryse et les profs n'ont pas validé.

## 3. ⚠️ État de git avant de commencer

Tout le travail des dernières sessions est **non commité** : les 3 sites, le nouvel accueil, les nouvelles pages et les fichiers .md.
Commencer par créer une branche et commiter cet état, pour avoir un point de retour :

```bash
git switch -c refonte-3-sites
git add -A && git commit -m "Refonte : 3 sites (Danse, Espace, Location), nouvel accueil en 3 blocs"
```

Ne **pas** pousser sur `main` sans l'accord de Maxence (le push sur `main` publie le site).

## 4. Mission 1 : corriger les retours des testeurs

Source : `RETOURS-TESTS-UTILISATEURS.md`. Le traiter **dans l'ordre A → B → C**. La partie D attend Maryse : ne rien inventer, préparer seulement la place.

### A. Bloquants
1. **Stages passés** :
   - dans `src/data/site.ts` (`weekends`, stage d'été), comparer chaque date à la date du build ;
   - masquer les stages passés, ou les marquer « terminé » ;
   - s'il n'y a rien à venir, afficher « Prochaines dates bientôt » avec le lien Instagram, sur `/danse/` (sommaire et bloc stage) et sur `/stages/`.
2. **`/location/reservation/` déborde sur téléphone** : le bloc `.msg` fait 445 px de large pour un écran de 375 px. Corriger la phrase à trous pour qu'elle passe à la ligne (selects en `max-width: 100%`, plus de `white-space: nowrap`).
3. **Message de réservation incomplet** : ajouter des champs dans `src/pages/location/reservation.astro`, injectés dans le texte du SMS et du mail :
   - date (ou jour récurrent) ;
   - heure de début et heure de fin ;
   - nombre de personnes ;
   - prénom et nom ;
   - une activité « un événement / une entreprise ».
4. **Yoga de Maryse** :
   - sur `/yoga-annecy/`, remplacer le renvoi vers `/contact-tel/` par un vrai bloc contact (le numéro à afficher est à demander à Maryse ; mettre un emplacement « À compléter ») ;
   - préparer la place des créneaux et du tarif ;
   - ajouter un encadré « Autres cours de yoga dans le même lieu » vers les profs de l'Espace, et l'inverse depuis l'Espace ;
   - corriger la note de `/espace-daleas/planning/` (elle renvoie vers des horaires sans yoga) ;
   - utiliser `site.links.yoga` seulement si ce domaine remarche (aujourd'hui il ne répond plus).
5. **Calculateur de tarifs** (`src/pages/daleas-danse-annecy-tarifs.astro`) :
   - libellés « Enfant (2 ans ½ – 7 ans) » / « 8 ans, ados & adultes » ;
   - présélection selon `?age=` ;
   - options non choisies bien contrastées (≥ 4,5:1) et qui ressemblent à des boutons ;
   - harmoniser avec les tranches d'âge des horaires (`ages` dans `site.ts`), ou expliquer l'écart.
6. **Téléphone de la location** : partout où il n'y a qu'un lien `sms:`, mettre « Appeler » (`tel:`) et « SMS » côte à côte. Cela concerne `RentalPrices`, le pied de page, les pages location et `/contact-tel/`.

### B. Lisibilité et usage
- **Taille et graisse du texte** :
  - étiquettes (`.label`, `.chip`, `.tlink`, horaires, galerie) à **14 px minimum** sur téléphone, moins d'espacement entre les lettres ;
  - titres et chiffres en graisse ≥ 300 (aujourd'hui 200 à certains endroits) ;
  - remplacer la police fixée en `px` sur `html` par `100%` / `rem`, pour respecter le zoom du navigateur.
- **Zones à toucher ≥ 44 px** : bouton Menu, bouton mode sombre (garder le mot « Sombre » visible, ou retirer le bouton), filtres `.hf-chip` des horaires, liens du menu.
- **Accueil `src/pages/index.astro`** :
  - citer les disciplines dans le bloc Espace (« Pilates, Feldenkrais, Tai Chi, Biodanza, yoga… ») ;
  - ne plus masquer `.pt__pitch` entre 800 et 1 200 px ;
  - ajouter le téléphone et « les 3 univers à la même adresse » en pied de page.
- **Fiches profs** : si pas de photo, ne pas afficher le grand cadre vide. Utiliser une mise en page sans photo, ou une vignette discrète.
- **Galerie (`Sphere.astro`)** :
  - une vraie vue agrandie de la photo ;
  - textes d'aide adaptés au tactile ;
  - sur téléphone, une grille simple à la place de la sphère ;
  - des descriptions (`alt`) sur les photos ;
  - renommer « La sphère en 3D » dans le sommaire.
- **Impression** : ajouter un `@media print` dans `global.css` :
  - afficher les éléments `[data-reveal]` et `[data-clip]` (opacité 1, pas de clip ni de flou) ;
  - masquer l'en-tête, le menu et les décors ;
  - noir sur blanc.
- **Sans JavaScript** : le contenu doit rester visible par défaut. Ne le cacher pour l'animation qu'une fois la classe `js` présente.
- **E-mail de l'école** visible côté Danse (`/contact-tel/`, encart Inscription), pas seulement côté location.
- **Planning de l'Espace** : masquer les jours sans cours.
- **En-tête** : ne plus le cacher au défilement sur téléphone et quand `prefers-reduced-motion` est actif.

### C. Détails
- **Contact de l'Espace** : ajouter Véronique Fouré (elle n'a qu'un e-mail).
- **Page Professeurs** : corriger la description meta, qui parle encore de Diane, Delphine et Maryse.
- **`TitleHero.astro`** : ajouter un espace entre les deux parties du titre (H1).
- **Annonce « Les cours ont repris »** : la mettre à jour dans `site.ts`.
- **Encart Inscription** : l'étape 03 ne doit pas renvoyer vers la page des tarifs quand on y est déjà.
- **Galerie** : l'ajouter aux liens rapides du haut de page de Daléas Danse.

### Vérifier après chaque lot
- `npm run build` sans erreur.
- Contrôle visuel à 375 px (téléphone), 768 px (tablette) et 1 440 px (ordinateur) : aucune page ne doit déborder.
  Test rapide dans la console, sur chaque page : `document.documentElement.scrollWidth <= innerWidth`.
- Navigation au clavier (Tab) : le focus est visible partout.
- Activer « réduire les animations » : aucun mouvement gênant.

## 5. Mission 2 : sécurité (partie code)

Source : `SECURITE.md`, sections **§4 et §5**. Les sections §1, §2, §3 et §7 se font dans les interfaces web, avec Maxence et Maryse.

1. **Mettre Astro à jour** (`npm audit` signale une faille XSS dans astro ≤ 7.4.6, plus undici et zod).
   - Objectif : `npm audit` = 0, puis build et vérification visuelle.
2. **Créer `.github/dependabot.yml`** (npm + github-actions, chaque semaine).
3. **Épingler les actions** de `deploy.yml` par SHA complet, avec la version en commentaire. Ajouter `npm audit --audit-level=high` dans la CI.
4. **Créer `public/_headers`** avec les en-têtes de SECURITE.md §5 : commencer **sans** `preload` dans HSTS.
5. **Activer la CSP d'Astro** (`security.csp` : vérifier le nom exact de l'option dans la doc de la version installée).
   - Builder, puis tester avec `npm run preview` que rien ne casse : thème sombre, menu, horaires, calculateur, galerie, accueil.
   - La CSP n'est pas active en `dev`.
6. **Remplacer les `innerHTML`** : horloge dans `Header.astro`, créneaux dans `horaires.astro`.
7. **Créer `public/.well-known/security.txt`**.
8. **Après mise en ligne**, contrôler avec securityheaders.com, Mozilla Observatory, internet.nl et SSL Labs.

## 6. Ce qu'il ne faut PAS faire
- Changer le concept de l'accueil, ou ajouter des couleurs.
- Inventer des horaires, prix, dates, diplômes ou photos.
- Pousser sur `main`, ou supprimer le workflow GitHub Pages, sans l'accord de Maxence.
- Toucher au DNS ou aux e-mails depuis le code : ça se fait chez le registrar, avec Maryse.
- Ajouter des traceurs ou des cookies (le site n'en a aucun : c'est voulu).

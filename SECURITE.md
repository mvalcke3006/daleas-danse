# Sécuriser le site Daléas : le plan complet

Le site est **statique** : des pages HTML générées à l'avance par Astro, sans base de données, sans formulaire qui envoie des données à un serveur, sans compte utilisateur, sans WordPress.
C'est déjà le type de site le plus sûr qui existe : il n'y a presque rien à pirater **sur le site lui-même**.

Les vrais risques sont donc ailleurs, dans cet ordre :
1. **Les comptes** (GitHub, hébergeur, nom de domaine, e-mail) : si quelqu'un y entre, il remplace le site ou vole le domaine.
2. **Le nom de domaine et le DNS** : vol de domaine, sous-domaine détourné, faux e-mails envoyés au nom de l'école.
3. **L'ancien WordPress** encore en ligne : c'est la cible n°1 des robots pirates.
4. **Les dépendances et la chaîne de publication** (npm, GitHub Actions).
5. **Le navigateur des visiteurs** : en-têtes de sécurité, scripts externes.
6. **Le légal** : RGPD, droit à l'image des mineurs.

Chaque point est marqué :
- 🧑‍💻 **VS Code** : à faire dans le code ;
- 🔑 **Compte** : à faire dans une interface web (GitHub, hébergeur, registrar) ;
- 👩 **Maryse** : il faut ses accès ou sa décision.

---

## 0. Ce que j'ai trouvé en auditant le projet (7 déc. 2026)

| Constat | Gravité | Action |
|---|---|---|
| `npm audit` : **3 failles** (astro ≤ 7.4.6 « XSS via attribute injection », undici, zod) | Haute | Mettre Astro à jour (§4) |
| Publication via **GitHub Pages** : impossible d'y ajouter des en-têtes de sécurité (CSP, HSTS…) | Moyenne | Passer sur Netlify, déjà configuré dans `netlify.toml` (§3) |
| Le dépôt GitHub est sur un **compte perso** (`mvalcke3006`) | Moyenne (dépendance) | Créer une organisation au nom de l'école (§1) |
| Actions GitHub épinglées par tag (`@v4`) et non par empreinte (SHA) | Faible | Épingler par SHA, puis Dependabot (§4) |
| Aucun en-tête de sécurité, aucune CSP | Moyenne | `_headers` + CSP Astro (§5) |
| 1 script inline (thème sombre), JSON-LD inline, `innerHTML` avec des données internes | Faible | Compatible CSP par empreintes (hashes) ; remplacer `innerHTML` par `textContent` |
| Aucun script ni police externe (polices hébergées localement ✅), pas de cookies ✅, pas de traceur ✅ | ✅ | Garder comme ça |
| `_source/` exclu de git ✅ ; pas de secret dans le code ✅ | ✅ | Ajouter un scan de secrets (§4) |
| Redirections des vieilles URL WordPress (`/wp-admin/*` → `/`) ✅ | ✅ | Garder |

---

## 1. Les comptes : le plus important 🔑👩

Un site statique se pirate surtout en volant un mot de passe.

- [ ] **Double authentification (2FA) partout** : GitHub, Netlify, registrar du domaine, boîte mail de l'école, Google (fiche Maps), Instagram et Facebook.
  - Utiliser une **application d'authentification** ou une **clé de sécurité / passkey**, pas les SMS.
  - Garder les **codes de secours** dans un gestionnaire de mots de passe.
- [ ] **Gestionnaire de mots de passe** partagé entre l'école et toi : Bitwarden (gratuit) ou 1Password.
  - Un mot de passe unique et long par compte.
  - Ne jamais envoyer de mot de passe par SMS ou par mail.
- [ ] **Propriété des comptes** : le site doit appartenir à l'école, pas à toi.
  - Créer une **organisation GitHub** (gratuite) au nom de l'école et y transférer le dépôt. Maryse en est propriétaire, toi tu es membre.
  - Créer le compte **Netlify** avec l'e-mail de l'école, puis t'y inviter.
  - Le **domaine** reste au nom de l'école ou de Maryse.
- [ ] **E-mail de récupération** de chaque compte = une adresse de l'école dont Maryse a l'accès, protégée par 2FA. Si cette boîte tombe, tout tombe.
- [ ] **Après la mise en ligne**, changer tous les mots de passe qui ont été partagés et retirer les accès des anciens prestataires.
- [ ] Une **revue des accès** une fois par an : qui a accès à quoi ?

## 2. Nom de domaine, DNS et e-mails 🔑👩

### Domaine
- [ ] **Verrou de transfert** (« Registrar lock » / « Transfer lock ») activé chez le registrar.
- [ ] **Renouvellement automatique** activé, avec une carte bancaire valide. Un domaine expiré se fait racheter en quelques heures.
- [ ] **Coordonnées du titulaire** à jour (e-mail de l'école).
- [ ] **DNSSEC** activé, si le registrar le propose (OVH, Gandi, IONOS le proposent) : il empêche de falsifier les réponses DNS.
- [ ] **Enregistrement CAA** : seules les autorités de certification autorisées peuvent émettre un certificat HTTPS pour le domaine (par exemple `letsencrypt.org`, celle qu'utilise Netlify).

### Éviter le détournement de sous-domaine
- [ ] Supprimer **tout enregistrement DNS qui pointe vers un service abandonné** : ancien hébergeur WordPress, ancien GitHub Pages, `espacedaleas.fr`, etc.
  - Un CNAME « orphelin » peut être récupéré par un pirate qui y héberge un faux site.
  - GitHub le rappelle : les détournements arrivent quand on supprime un dépôt ou qu'on retire le domaine sans nettoyer le DNS.
- [ ] Si GitHub Pages reste utilisé : **vérifier le domaine** dans les réglages GitHub (enregistrement TXT) et cocher **Enforce HTTPS**.

### E-mails : empêcher les faux mails au nom de l'école
- [ ] **SPF** : un enregistrement TXT qui liste qui a le droit d'envoyer des mails `@daleas-danse.fr`.
- [ ] **DKIM** : une signature activée chez l'hébergeur des mails.
- [ ] **DMARC** : commencer par `p=none` avec des rapports, puis passer à `p=quarantine`, puis à `p=reject` une fois que tout est vert.
- [ ] **Les domaines qui n'envoient aucun mail** (`espacedaleas.fr`, domaine yoga…) : ajouter un SPF `v=spf1 -all` et un DMARC `p=reject` pour qu'on ne puisse pas les usurper.
- [ ] ⚠️ **Ne toucher aux enregistrements MX qu'en sachant où sont les boîtes mail** (voir A-DEMANDER-A-MARYSE.md).
- [ ] Contrôler le tout avec **internet.nl** (test du site et test des e-mails) : gratuit, très complet.

## 3. Hébergement 🔑🧑‍💻

**Recommandation : Netlify** (ou Cloudflare Pages), plutôt que GitHub Pages.
- GitHub Pages ne permet pas d'envoyer des **en-têtes de sécurité HTTP** (CSP, HSTS, anti-iframe).
- Netlify les gère avec un simple fichier `_headers` ou dans `netlify.toml`, et le projet est déjà prêt pour Netlify.

À faire :
- [ ] **HTTPS forcé** (Netlify le fait par défaut) et redirection `daleas-danse.fr` → `www.daleas-danse.fr`.
- [ ] **Désactiver ou supprimer le workflow GitHub Pages** une fois sur Netlify, pour n'avoir qu'**un seul** site en ligne. Sinon, un deuxième site non protégé traîne sur `github.io`.
- [ ] Netlify : 2FA, et **protection des prévisualisations de déploiement** si des brouillons ne doivent pas être publics.
- [ ] **L'ancien WordPress** :
  - faire une sauvegarde complète ;
  - puis le **mettre hors ligne et résilier l'hébergement**, après avoir vérifié où sont les mails ;
  - un WordPress abandonné et pas à jour, c'est la porte d'entrée classique.

## 4. Code, dépendances et publication 🧑‍💻

- [ ] **Mettre Astro à jour** vers la dernière version, puis `npm audit` doit afficher 0 faille, et lancer `npm run build`.
- [ ] **Dependabot** : ajouter `.github/dependabot.yml` pour `npm` et `github-actions` (chaque semaine). Il proposera les mises à jour de sécurité automatiquement.
- [ ] **Épingler les GitHub Actions par SHA complet**, avec la version en commentaire.
  - Exemple : `actions/checkout@<sha40> # v4.2.2`.
  - Selon la doc GitHub, c'est la seule façon d'utiliser une action de façon immuable, et Dependabot sait mettre à jour le SHA et le commentaire.
- [ ] **Permissions minimales** dans les workflows (déjà `contents: read` ✅).
- [ ] **`npm ci`** dans la CI (déjà le cas ✅) et `package-lock.json` versionné ✅.
- [ ] Dans les réglages GitHub du dépôt :
  - **Secret scanning** et **Push protection** activés ;
  - **Protection de la branche `main`** : pas de force-push, pas de suppression.
- [ ] Ajouter une étape CI `npm audit --audit-level=high` qui fait échouer la publication en cas de faille grave.
- [ ] Remplacer le `innerHTML` de l'horloge du header (`Header.astro`) et celui des horaires (`horaires.astro`) par une construction en DOM ou `textContent`. Le risque est faible, mais c'est une bonne hygiène et ça aide la CSP.
- [ ] Ne **jamais** committer de `.env`, de clé ou de mot de passe. Le site n'en a pas besoin.

## 5. En-têtes de sécurité et CSP 🧑‍💻

À mettre dans `public/_headers`, pour Netlify ou Cloudflare Pages :

```
/*
  Strict-Transport-Security: max-age=63072000; includeSubDomains; preload
  X-Content-Type-Options: nosniff
  X-Frame-Options: DENY
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()
  Cross-Origin-Opener-Policy: same-origin
  Content-Security-Policy: frame-ancestors 'none'; base-uri 'self'; form-action 'self'; object-src 'none'; upgrade-insecure-requests
```

- **HSTS `preload`** : ne l'ajouter (et ne soumettre le domaine sur hstspreload.org) qu'une fois sûr que **tous** les sous-domaines sont en HTTPS. Commencer sans `preload`.
- **CSP complète (scripts et styles)** : Astro sait la générer lui-même avec des empreintes (hashes) des scripts inline.
  - L'option est `security.csp` dans `astro.config.mjs`. Elle est stable depuis Astro 6 ; l'ancien `experimental.csp` a été retiré. ⚠️ Vérifier le nom exact dans la doc de la version installée.
  - Astro l'écrit en `<meta>` dans chaque page, et elle n'est active qu'au build (pas en dev).
  - Directives à prévoir : `default-src 'self'; img-src 'self' data:; font-src 'self'; connect-src 'self'`.
  - Le site utilise les transitions de page **en CSS** (`@view-transition`), pas le routeur JS d'Astro : c'est compatible.
- `frame-ancestors` ne fonctionne **pas** en `<meta>` : il doit rester dans l'en-tête `_headers` ci-dessus.
- [ ] Ajouter **`public/.well-known/security.txt`** (contact pour signaler une faille, date d'expiration).
- [ ] Vérifier le résultat avec :
  - **securityheaders.com** : objectif note A ;
  - **developer.mozilla.org/observatory** : objectif A+ ;
  - **internet.nl** ;
  - **ssllabs.com/ssltest** : objectif A.

## 6. Données personnelles, légal et contenu 🧑‍💻👩

- [ ] **Pas de cookies ni de traceurs** aujourd'hui, donc pas de bandeau cookies nécessaire. Si un jour on ajoute des statistiques, prendre un outil sans cookies (Plausible, ou Netlify Analytics côté serveur) pour rester sans bandeau.
- [ ] **Mentions légales complètes** : éditeur, SIRET, responsable de publication, hébergeur avec son adresse. C'est obligatoire (LCEN).
- [ ] Une courte **politique de confidentialité** : aucun formulaire ne stocke de données, les demandes partent par SMS ou par mail vers l'école, et les liens externes (Instagram, Maps) ont leurs propres règles.
- [ ] **Droit à l'image** : ne publier que des photos d'élèves, **surtout mineurs**, pour lesquelles l'école a une autorisation écrite. Retirer les autres.
- [ ] **Numéros et e-mails publics** : ils attirent un peu de spam. C'est acceptable pour une école, mais c'est mieux d'utiliser une adresse dédiée (`contact@`) plutôt qu'une adresse perso.
- [ ] **Photos des profs trouvées en ligne** : ne pas les publier sans l'accord écrit de chaque prof.

## 7. Surveillance et plan B 🔑

- [ ] **Alerte de disponibilité** gratuite (UptimeRobot ou Better Stack) : un e-mail si le site tombe.
- [ ] **Google Search Console** : alerte en cas de piratage ou de pages bizarres indexées.
- [ ] **Alerte d'expiration** du domaine et du certificat (le registrar et Netlify le font, vérifier les e-mails).
- [ ] **Sauvegardes** :
  - le code est sur GitHub ;
  - garder aussi une copie locale du dépôt et des photos originales (`_source/`) sur un disque ou un cloud de l'école.
- [ ] **Si le site est piraté** :
  1. couper le déploiement ;
  2. changer les mots de passe et les jetons ;
  3. revenir au dernier déploiement sain (Netlify : « Publish deploy » sur une ancienne version) ;
  4. chercher la cause (compte ? dépendance ?).

---

## Ordre de passage conseillé
1. **Tout de suite** (🔑, 1 h) : 2FA sur tous les comptes, gestionnaire de mots de passe, verrou et renouvellement auto du domaine.
2. **VS Code, session 1** (🧑‍💻) : mise à jour d'Astro, Dependabot, actions épinglées, `_headers`, CSP, `security.txt`, suppression des `innerHTML`.
3. **Mise en ligne** (🔑👩) :
   - Netlify au nom de l'école ;
   - DNS propre, CAA, DNSSEC ;
   - SPF, DKIM et DMARC ;
   - ancien WordPress sauvegardé puis coupé.
4. **Contrôle** : securityheaders.com, Observatory, internet.nl, SSL Labs. Les 4 doivent être verts.
5. **Une fois par an** : revue des accès, `npm audit`, tests en ligne à refaire.

## Sources
- [Astro : CSP (doc, flag expérimental de la v5)](https://v5.docs.astro.build/en/reference/experimental-flags/csp/)
- [Astro et CSP : résumé de Report URI](https://docs.report-uri.com/frameworks/astro/)
- [CSP dans Astro 6 (Trevor Lasn)](https://trevorlasn.com/blog/csp-headers-astro)
- [Netlify : en-têtes personnalisés](https://docs.netlify.com/routing/headers/)
- [Cloudflare Pages : en-têtes](https://developers.cloudflare.com/pages/configuration/headers/)
- [GitHub : en-têtes impossibles sur Pages (discussion)](https://github.com/orgs/community/discussions/54257)
- [GitHub Pages : vérifier son domaine (anti-détournement)](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/verifying-your-custom-domain-for-github-pages)
- [GitHub Pages : HTTPS](https://docs.github.com/en/pages/getting-started-with-github-pages/securing-your-github-pages-site-with-https)
- [GitHub : utilisation sûre des Actions (épinglage SHA)](https://docs.github.com/en/actions/reference/security/secure-use)
- [GitHub : politique d'épinglage SHA (2025)](https://github.blog/changelog/2025-08-15-github-actions-policy-now-supports-blocking-and-sha-pinning-actions/)
- [OWASP : HTTP Headers Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/HTTP_Headers_Cheat_Sheet.html)
- [OWASP Secure Headers Project](https://owasp.org/www-project-secure-headers-project/)
- [ANSSI : guide DNS](https://cyber.gouv.fr/sites/default/files/2014/05/guide_dns_fr_anssi_1.3.pdf)
- [ANSSI : mise à jour des recommandations e-mail (next.ink)](https://next.ink/brief_article/securite-des-emails-lanssi-met-a-jour-ses-recommandations-des-travaux-sur-spf-dkim-et-dmarc-en-cours/)

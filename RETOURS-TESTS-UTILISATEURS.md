# Test utilisateurs : 50 profils de 8 à 85 ans (7 décembre 2026)

5 groupes de 10 profils ont parcouru les 3 sites (enfants et ados, 18-30 ans, parents, 45-65 ans, seniors). J'ai aussi fait un passage visuel sur ordinateur et sur téléphone.

**Bilan : 19 parcours réussis sur 50, 18 réussis en partie, 13 échecs.**
La plupart des échecs viennent d'infos absentes du site : le yoga de Maryse, les stages, le spectacle, le cours d'essai et le bulletin d'inscription. Les parents (30-45 ans) sont les plus bloqués, avec 5 échecs sur 10.

---

## A. Bloquant : je peux corriger seul

| # | Problème | Qui est bloqué | Correction proposée |
|---|---|---|---|
| A1 | Le stage du **28-29 novembre 2026** est encore annoncé comme « prochain » sur /danse/ et /stages/ | ados, chorégraphe, parents | Masquer automatiquement les dates passées et afficher « Prochaines dates bientôt » |
| A2 | **Page Réserver** : sur téléphone, le bloc déborde de l'écran à droite (le bouton « Menu » est coupé) | tout le monde sur téléphone | Revoir la mise en page de la phrase à trous |
| A3 | **Page Réserver** : impossible d'indiquer la date, l'heure, le nombre de personnes ou son nom | location ponctuelle, associations, entreprises | Ajouter ces champs dans le message pré-rempli, ainsi qu'une activité « événement / entreprise » |
| A4 | **Yoga de Maryse** : le bouton « Horaires & inscription » mène à la page Contact, où Maryse n'apparaît pas. Le planning de l'Espace renvoie vers des horaires où il n'y a pas de yoga | tous ceux qui cherchaient le yoga de Maryse | Ajouter un bloc « Contacter Maryse » sur la page yoga et corriger les renvois (les horaires précis viendront de Maryse) |
| A5 | **Tarifs** : le choix « enfant / dès 8 ans » ne parle pas aux adultes, et les âges ne collent pas avec les horaires (« Enfants 6-9 ans » d'un côté, tarif enfant jusqu'à 7 ans de l'autre) | parents, adultes, seniors | Renommer en « Enfant (2 ans ½ – 7 ans) » / « 8 ans, ados & adultes » |
| A6 | **Location** : le 06 10 32 74 85 n'est proposé qu'en SMS, sans bouton pour appeler | les personnes qui ne font qu'appeler | Mettre « Appeler » et « SMS » côte à côte |

## B. Gênant : lisibilité et usage

**Lisibilité** (signalée par les 5 groupes)
- **B1. Textes trop petits.** Petites étiquettes en majuscules à 12 px, et jusqu'à 10-11 px par endroits (horaires, galerie).
- **B2. Titres et chiffres en police très fine** (graisse 200) : difficiles à lire pour les presbytes et les dyslexiques.
- **B3. Calculateur de tarifs.** Les options non choisies sont gris très pâle (contraste d'environ 2 pour 1) et ne ressemblent pas à des boutons.
- **B4. Taille de police bloquée à 16 px.** Si quelqu'un a agrandi le texte dans son navigateur, le site n'en tient pas compte.

**Zones à toucher trop petites sur téléphone**
- **B5.** Le bouton « Menu » fait environ 16 px de haut, le bouton du mode sombre est un rond de 10 px et les filtres des horaires font environ 24 px. Le minimum recommandé est de 44 px.

**Page d'accueil (les 3 blocs)**
- **B6.** Le bloc « Espace Daléas » ne dit pas ce qu'on y trouve. Personne ne devine que le Pilates, le Qi Gong ou le Feldenkrais sont là. Il faudrait citer les disciplines dans le bloc.
- **B7.** Entre 800 et 1 200 px de large (tablette, ou ordinateur zoomé), la phrase d'explication des blocs disparaît.
- **B8.** Aucun numéro de téléphone, et rien ne dit que les 3 univers sont à la même adresse.

**Le reste**
- **B9. Fiches profs.** Le grand cadre « Photo à venir » occupe tout le premier écran sur téléphone et fait « site pas fini ». Mieux vaut le masquer tant qu'il n'y a pas de photo.
- **B10. Galerie.**
  - Le texte promet « agrandir », mais un 2e toucher envoie vers les horaires.
  - Le texte dit « glisser pour tourner », alors que ça ne marche pas au doigt.
  - Les vignettes sont minuscules sur téléphone et les photos n'ont pas de description pour les aveugles.
  - Le sommaire l'appelle « La sphère en 3D ».
- **B11. Impression.** Les blocs qui apparaissent au défilement sortent en blanc, et le menu s'imprime avec.
- **B12. Vieux téléphones.** Si le JavaScript plante, une partie du contenu reste invisible.
- **B13. E-mail de l'école.** Il n'apparaît que sous « Location » : les parents et les ados croient qu'on ne peut que téléphoner.
- **B14. Planning de l'Espace.** Il affiche un vendredi vide (« Créneaux à venir »). Il faut masquer les jours sans cours.
- **B15. En-tête.** Il disparaît quand on fait défiler la page vers le bas. Certains seniors perdent le menu.

## C. Détails
- **Contact Espace.** Véronique Fouré (Biodanza) manque dans la liste, et sa fiche n'a pas de téléphone.
- **Page Professeurs.** Sa description pour Google parle encore de Diane, Delphine et Maryse.
- **Titres des pages.** Lus d'une traite par les lecteurs d'écran (« Contactun appel suffit ») : il manque un espace.
- **Bannière « Les cours ont repris ».** Encore affichée en décembre.
- **Encart Inscription.** L'étape « Voir les tarifs » renvoie à la page des tarifs alors qu'on y est déjà.
- **Galerie.** Absente des liens rapides du haut de page : il faut ouvrir le menu pour la trouver.

## D. Il faut des infos de Maryse (à ajouter à la liste)
- [ ] **Spectacle de fin d'année** : date, lieu, billets. Aucune info n'existe sur le site aujourd'hui.
- [ ] **Cours d'essai** à l'école de danse : oui ou non ? Gratuit ?
- [ ] **Bulletin d'inscription** et modèle de certificat médical, en PDF
- [ ] **Yoga de Maryse** : jours, horaires, tarif, niveau, téléphone
- [ ] **Prochains stages** : dates, âge minimum, niveau demandé
- [ ] **Réduction famille** : comment elle marche, avec un exemple chiffré pour 2 enfants
- [ ] **Qui enseigne quel cours** (Diane ou Delphine), et à quels moments les appeler
- [ ] **Accès** : parkings, bus, gare à pied
- [ ] **Location** :
  - surface et capacité de chaque studio ;
  - fêtes ou événements autorisés ;
  - location par des mineurs ;
  - tarif à l'année ;
  - horaires de la ½ journée du matin ;
  - l'heure à 25 € vaut-elle aussi le week-end ?
- [ ] **Hip-hop** : pas de cours. Faut-il orienter vers le jazz ados ?
- [ ] **Diplômes** de Claire Chanet, Alain Pardigon, Cap Annecy et Clément Moreau
- [ ] **Anglais** : faut-il un petit résumé pour les expatriés ?

## E. Ce qui marche bien (cité par plusieurs groupes)
- Les téléphones sont cliquables partout, avec un itinéraire Maps et un bouton « Copier l'adresse ».
- Les horaires :
  - se filtrent par âge, avec une liste par jour sur téléphone et « aujourd'hui » mis en avant ;
  - le filtre choisi se garde dans le lien, qu'on peut donc partager.
- Les fiches profs de l'Espace sont complètes (créneaux, prix, essai, téléphone). Le parcours Pilates, Qi Gong ou Feldenkrais est fluide.
- Les tarifs de location sont simples : même prix pour les 3 studios.
- Le message de réservation pré-rempli est apprécié.
- La page « Un appel suffit » est très claire pour les seniors.
- La frise depuis 1965 est appréciée des anciennes élèves.
- Bonne base d'accessibilité :
  - lien « Aller au contenu » ;
  - animations coupées si l'appareil le demande ;
  - menus et calculateur lisibles au lecteur d'écran.
- Le référencement est propre (titres, descriptions, aperçus de partage).
- Aucune page ne déborde sur téléphone, sauf la page Réserver.

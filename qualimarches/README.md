# QualiMarchés

Site vitrine d'un **cabinet de conseil en audit qualité** au Maroc, organisé autour de trois métiers :

1. **Audit & conseil qualité** : diagnostic, accompagnement à la certification ISO, audits internes et fournisseurs, formation.
2. **Outils qualité informatisés** : gestion documentaire, audits, non-conformités et actions, indicateurs, équipements et étalonnage, risques et réclamations.
3. **Accompagnement aux appels d'offres publics** : veille, analyse du DCE, montage des dossiers, relecture et dépôt.

L'**affichage des marchés publics** (tous secteurs : travaux, services, fournitures) attire un trafic
d'entreprises qui cherchent des marchés. Chaque marché renvoie vers l'accompagnement aux appels d'offres
(« Être accompagné ») et, lorsqu'une certification ISO est citée, vers l'offre d'audit.

Site statique : HTML, CSS et JavaScript, sans dépendance ni étape de build.

## Lancer le site en local

```bash
cd qualimarches
python3 -m http.server 8000
# puis ouvrir http://localhost:8000
```

N'importe quel hébergement statique convient (Vercel, Netlify, GitHub Pages, un serveur Nginx…),
en pointant la racine sur le dossier `qualimarches/`.

## Pages

| Page | Rôle |
|---|---|
| `index.html` | Accueil : les trois métiers, recherche de marchés, derniers marchés publiés, méthode d'accompagnement, aperçu des outils, référentiels, engagements, guides, FAQ et formulaire de contact |
| `audit.html` | Audit & conseil qualité : prestations, normes accompagnées, démarche de certification, marchés qui demandent une certification |
| `outils.html` | Outils qualité informatisés : modules (aperçu interactif), bénéfices, mise en place, demande de démonstration |
| `accompagnement.html` | Accompagnement aux appels d'offres : pièces préparées, méthode, formules (sur devis), marchés en cours |
| `marches.html` | Marchés publics : onglets (tous, appels d'offres, bons de commande, favoris), filtres par catégorie, secteur, région, ville, acheteur, budget, certification demandée ; tri, pagination, export CSV, alertes. Les filtres sont repris dans l'URL (`?secteur=btp&iso=1`) |
| `marche.html?id=…` | Détail d'un marché : informations clés, pièces à préparer (check-list enregistrée), calendrier, agenda (.ics), favoris, suivi, demande d'accompagnement, marchés similaires |
| `contact.html` | Formulaire de demande et coordonnées (`?besoin=audit\|outils\|ao&marche=205` pré-remplit le formulaire) |
| `guides.html`, `guide.html?g=…` | Guides pratiques et FAQ |
| `connexion.html`, `inscription.html` | Espace client (front-end, à brancher) |

## Personnaliser

- **Nom, coordonnées, WhatsApp** : `assets/js/config.js`. Le téléphone, le WhatsApp et l'e-mail fournis
  sont des **valeurs provisoires à remplacer**.
- **Couleurs et typographie** : variables CSS en tête de `assets/css/style.css`
  (cobalt `#2443e0`, encre `#0b1437`, corail `#ff6a3d`, vert `#12a87f` ; polices Sora et DM Sans).
- **Logo** : `assets/img/logo.svg` (et `favicon.svg`).
- **Modules des outils, normes, guides, FAQ, secteurs, régions** : `assets/js/data.js`.
- **Textes des services** : directement dans `audit.html`, `outils.html` et `accompagnement.html`.

## Formulaires de demande (devis, démonstration, accompagnement)

Sans serveur, une demande validée s'affiche avec deux boutons d'envoi : **WhatsApp** (message pré-rempli)
et **e-mail** (`mailto:`). La demande est aussi gardée dans le navigateur (`localStorage`, clé `qm_demandes`).

Pour recevoir les demandes directement, ajoutez dans `config.js` l'adresse d'un service de formulaires
(Formspree, Getform, votre API…) :

```js
formEndpoint: "https://formspree.io/f/xxxxxxx"
```

Les données sont alors envoyées en JSON (`nom, entreprise, tel, email, besoin, message, marche, date`).

## Marchés publics : données de démonstration

Les marchés de `assets/js/data.js` sont des **exemples fictifs**. Un bandeau « Site de démonstration »
le signale tant que `demo: true` dans `config.js`.

Pour publier les vrais marchés :

1. Remplacez le tableau `marches` (ou chargez-le depuis une API) en respectant le format :

   ```js
   { id, ref, type: "ao" | "bc", source, categorie: "travaux" | "services" | "fournitures", secteur,
     objet, acheteur, ville, pub /* publié il y a N jours */, limite /* date limite dans N jours */,
     heure, estimation, caution, procedure, dce, tpe, iso /* certification citée ou null */,
     visite /* dans N jours ou null */, duree }
   ```

   Avec des dates réelles, calculez `pub` et `limite` à partir des dates de publication et de clôture
   (ou adaptez le bloc « Enrichit les marchés » de `assets/js/common.js`).
2. Passez `demo: false` dans `config.js`.
3. Branchez l'espace client et les alertes sur votre back-end : aujourd'hui les favoris, le suivi,
   les alertes et la progression des pièces sont enregistrés dans le navigateur (`localStorage`).

## Points d'attention

- Les chiffres affichés sur les marchés (nombre d'avis, certifications demandées…) sont calculés à partir
  des marchés publiés ; aucun chiffre sur le cabinet (clients, taux de réussite) n'est inventé.
  Ajoutez vos propres références uniquement si elles sont vérifiables.
- Les écrans des outils qualité sont des aperçus avec des données d'exemple.
- Les guides et les listes de « pièces à préparer » sont indicatifs ; le règlement de consultation de chaque
  marché fait toujours foi.

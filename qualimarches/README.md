# QualiMarchés

Plateforme de veille des **appels d'offres, bons de commande et consultations privées** destinée aux
**cabinets d'audit qualité et d'expertise** au Maroc : organismes de certification, bureaux de contrôle,
laboratoires d'essais et d'étalonnage, cabinets d'expertise, consultants QSE / énergie et auditeurs indépendants.

Le site reprend le fonctionnement d'une plateforme de veille des marchés publics (recherche, alertes,
DCE, lecture du DCE, suivi, favoris, partenariats, guides), rebrandé et recentré sur les métiers de
l'évaluation de la conformité.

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
| `index.html` | Accueil : recherche, missions de la semaine (carrousel + statistiques), exploration par domaine / ville / acheteur / type, fonctionnalités, publics cibles, guides, accompagnement |
| `marches.html` | Recherche : onglets (toutes, AO, BC, privé, favoris), sources, filtres rapides, filtres par domaine, norme, région, ville, acheteur, budget et conditions ; tri, pagination, export CSV, création d'alerte. Les filtres sont repris dans l'URL (`?domaine=metrologie&region=…`) |
| `marche.html?id=…` | Détail d'une opportunité : informations clés, pièces à préparer (check-list enregistrée), calendrier, ajout à l'agenda (.ics), favoris, suivi, opportunités similaires |
| `partenariats.html` | Annonces de partenariat / sous-traitance avec filtres et formulaire de publication |
| `guides.html`, `guide.html?g=…` | Guides pratiques et FAQ |
| `connexion.html`, `inscription.html` | Formulaires de compte (front-end, à brancher) |

## Personnaliser

- **Marque, contact, WhatsApp** : `assets/js/config.js` (nom, domaine, e-mail, numéro WhatsApp, réseaux sociaux).
  Le numéro et l'e-mail fournis sont des **valeurs fictives à remplacer**.
- **Couleurs et typographie** : variables CSS en tête de `assets/css/style.css`.
- **Logo** : `assets/img/logo.svg` (et `favicon.svg`).
- **Domaines, normes, régions, guides, FAQ** : `assets/js/data.js`.

## Données de démonstration

Toutes les opportunités, annonces et statistiques de `assets/js/data.js` sont des **exemples fictifs**.
Un bandeau « Version de démonstration » le signale tant que `demo: true` dans `config.js`.

Pour publier de vraies annonces :

1. Remplacez le tableau `opportunites` (ou chargez-le depuis une API) en respectant le format :

   ```js
   { id, ref, type: "ao" | "bc" | "prive", source, domaine, normes: [],
     objet, acheteur, ville, pub /* publié il y a N jours */, limite /* date limite dans N jours */,
     heure, estimation, caution, procedure, dce, tpe, visite /* dans N jours ou null */, duree, qualification }
   ```

   Avec des dates réelles, calculez `pub` et `limite` à partir des dates de publication et de clôture
   (ou adaptez le bloc « Enrichit les opportunités » de `assets/js/common.js`).
2. Passez `demo: false` dans `config.js`.
3. Branchez les formulaires (inscription, connexion, alertes, annonces) sur votre back-end :
   aujourd'hui les favoris, le suivi, les alertes, les annonces soumises et la progression des pièces
   sont enregistrés dans le navigateur (`localStorage`).

## Points d'attention

- Les guides donnent des repères généraux ; ils renvoient toujours au règlement de consultation de chaque
  marché, qui fait foi.
- Les listes de « pièces à préparer » sont indicatives et générées selon le type de mission.

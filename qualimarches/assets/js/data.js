/* ---------------------------------------------------------
   Données du site.
   Les MARCHÉS ci-dessous sont des EXEMPLES fictifs destinés à
   illustrer la plateforme. Remplacez le tableau `marches` (ou
   branchez une API) pour publier les vrais marchés — voir README.

   Dates relatives à aujourd'hui : pub = publié il y a N jours,
   limite = date limite dans N jours, visite = visite des lieux dans N jours.
   --------------------------------------------------------- */
window.QM_DATA = (function () {

  const categories = [
    { id: "travaux", label: "Travaux", icon: "crane" },
    { id: "services", label: "Services", icon: "briefcase" },
    { id: "fournitures", label: "Fournitures", icon: "box" }
  ];

  const secteurs = [
    { id: "btp", label: "BTP & génie civil" },
    { id: "eau", label: "Eau & assainissement" },
    { id: "electricite", label: "Électricité & énergie" },
    { id: "informatique", label: "Informatique & télécoms" },
    { id: "nettoyage", label: "Nettoyage & gardiennage" },
    { id: "etudes", label: "Études, conseil & qualité" },
    { id: "medical", label: "Santé & laboratoire" },
    { id: "bureau", label: "Fournitures & mobilier" },
    { id: "vehicules", label: "Véhicules & transport" },
    { id: "formation", label: "Formation & événementiel" },
    { id: "restauration", label: "Restauration & alimentation" },
    { id: "espaces", label: "Espaces verts & environnement" }
  ];

  const sources = [
    { id: "portail", label: "Portail des marchés publics" },
    { id: "etablissements", label: "Établissements publics" },
    { id: "collectivites", label: "Collectivités territoriales" }
  ];

  const types = { ao: { label: "Appel d'offres" }, bc: { label: "Bon de commande" } };

  const regions = {
    "Tanger-Tétouan-Al Hoceïma": ["Tanger", "Tétouan", "Al Hoceïma", "Larache"],
    "L'Oriental": ["Oujda", "Nador"],
    "Fès-Meknès": ["Fès", "Meknès"],
    "Rabat-Salé-Kénitra": ["Rabat", "Salé", "Kénitra"],
    "Béni Mellal-Khénifra": ["Béni Mellal", "Khouribga"],
    "Casablanca-Settat": ["Casablanca", "Mohammedia", "El Jadida", "Settat", "Berrechid"],
    "Marrakech-Safi": ["Marrakech", "Safi", "Essaouira"],
    "Drâa-Tafilalet": ["Errachidia", "Ouarzazate"],
    "Souss-Massa": ["Agadir", "Taroudant"],
    "Guelmim-Oued Noun": ["Guelmim"],
    "Laâyoune-Sakia El Hamra": ["Laâyoune"],
    "Dakhla-Oued Ed-Dahab": ["Dakhla"]
  };
  const regionOf = {};
  Object.keys(regions).forEach((r) => regions[r].forEach((v) => { regionOf[v] = r; }));

  // ---- Marchés (exemples) ----
  // iso : certification ou référentiel cité dans l'avis (null si aucun)
  const marches = [
    { id: 201, ref: "18/DPS-TRD/2026", type: "ao", source: "portail", categorie: "travaux", secteur: "btp",
      objet: "Travaux de construction d'un centre de santé de proximité avec logement de fonction.",
      acheteur: "Délégation provinciale de la santé", ville: "Taroudant", pub: 0, limite: 24, heure: "10:00",
      estimation: 4850000, caution: 75000, procedure: "Appel d'offres ouvert", dce: true, tpe: false, iso: null, visite: 8, duree: "12 mois" },
    { id: 202, ref: "07/PREF-RBT/2026", type: "ao", source: "portail", categorie: "services", secteur: "nettoyage",
      objet: "Nettoyage et entretien des locaux administratifs de la préfecture (lot unique).",
      acheteur: "Préfecture — services généraux", ville: "Rabat", pub: 1, limite: 19, heure: "11:00",
      estimation: 1180000, caution: 20000, procedure: "Appel d'offres ouvert", dce: true, tpe: false, iso: "ISO 9001 demandée", visite: 6, duree: "12 mois" },
    { id: 203, ref: "12/CU-KEN/2026", type: "ao", source: "collectivites", categorie: "fournitures", secteur: "informatique",
      objet: "Acquisition de matériel informatique et de licences bureautiques pour les services communaux.",
      acheteur: "Commune urbaine de Kénitra", ville: "Kénitra", pub: 0, limite: 16, heure: "10:00",
      estimation: 960000, caution: 15000, procedure: "Appel d'offres ouvert", dce: true, tpe: true, iso: null, visite: null, duree: "60 jours" },
    { id: 204, ref: "BC-14/DPA-MKN/2026", type: "bc", source: "etablissements", categorie: "fournitures", secteur: "bureau",
      objet: "Achat de fournitures de bureau et de consommables d'impression.",
      acheteur: "Direction provinciale de l'agriculture", ville: "Meknès", pub: 2, limite: 6, heure: "12:00",
      estimation: 86000, caution: 0, procedure: "Bon de commande", dce: true, tpe: true, iso: null, visite: null, duree: "15 jours" },
    { id: 205, ref: "05/EPR-CS/2026", type: "ao", source: "etablissements", categorie: "services", secteur: "etudes",
      objet: "Assistance technique pour la mise en place d'un système de management de la qualité ISO 9001 jusqu'à la certification.",
      acheteur: "Établissement public régional", ville: "Casablanca", pub: 1, limite: 28, heure: "10:00",
      estimation: 640000, caution: 10000, procedure: "Appel d'offres ouvert", dce: true, tpe: false, iso: "ISO 9001", visite: null, duree: "12 mois" },
    { id: 206, ref: "21/CU-BRC/2026", type: "ao", source: "collectivites", categorie: "travaux", secteur: "eau",
      objet: "Travaux d'extension du réseau d'assainissement liquide des quartiers périphériques (2 lots).",
      acheteur: "Commune urbaine de Berrechid", ville: "Berrechid", pub: 3, limite: 22, heure: "10:00",
      estimation: 7300000, caution: 110000, procedure: "Appel d'offres ouvert", dce: true, tpe: false, iso: null, visite: 9, duree: "10 mois" },
    { id: 207, ref: "09/CHR-FES/2026", type: "ao", source: "etablissements", categorie: "services", secteur: "medical",
      objet: "Maintenance préventive et curative des équipements biomédicaux du centre hospitalier régional.",
      acheteur: "Centre hospitalier régional", ville: "Fès", pub: 2, limite: 20, heure: "10:00",
      estimation: 1450000, caution: 25000, procedure: "Appel d'offres ouvert", dce: true, tpe: false, iso: "ISO 9001 demandée", visite: 7, duree: "24 mois" },
    { id: 208, ref: "BC-08/AREP-AGA/2026", type: "bc", source: "etablissements", categorie: "services", secteur: "formation",
      objet: "Organisation d'une session de formation en management de projet au profit des cadres.",
      acheteur: "Agence régionale d'exécution des projets", ville: "Agadir", pub: 0, limite: 8, heure: "12:00",
      estimation: 120000, caution: 0, procedure: "Bon de commande", dce: true, tpe: true, iso: null, visite: null, duree: "1 mois" },
    { id: 209, ref: "16/CHU-MKH/2026", type: "ao", source: "etablissements", categorie: "fournitures", secteur: "medical",
      objet: "Fourniture et installation de matériel de laboratoire d'analyses médicales.",
      acheteur: "Centre hospitalier universitaire", ville: "Marrakech", pub: 4, limite: 27, heure: "10:00",
      estimation: 2100000, caution: 35000, procedure: "Appel d'offres ouvert", dce: true, tpe: false, iso: "ISO 9001 et ISO 13485 demandées", visite: null, duree: "90 jours" },
    { id: 210, ref: "11/CU-SAF/2026", type: "ao", source: "collectivites", categorie: "travaux", secteur: "electricite",
      objet: "Travaux d'entretien et de modernisation du réseau d'éclairage public en technologie LED.",
      acheteur: "Commune urbaine de Safi", ville: "Safi", pub: 1, limite: 14, heure: "11:00",
      estimation: 2640000, caution: 40000, procedure: "Appel d'offres ouvert", dce: true, tpe: false, iso: null, visite: 5, duree: "8 mois" },
    { id: 211, ref: "06/DPE-KHB/2026", type: "ao", source: "portail", categorie: "services", secteur: "nettoyage",
      objet: "Gardiennage et surveillance des établissements scolaires de la province.",
      acheteur: "Direction provinciale de l'éducation nationale", ville: "Khouribga", pub: 3, limite: 18, heure: "10:00",
      estimation: 1920000, caution: 30000, procedure: "Appel d'offres ouvert", dce: true, tpe: false, iso: null, visite: null, duree: "12 mois" },
    { id: 212, ref: "BC-03/CR-STT/2026", type: "bc", source: "collectivites", categorie: "fournitures", secteur: "vehicules",
      objet: "Acquisition d'un véhicule utilitaire au profit de la commune.",
      acheteur: "Commune rurale de la province de Settat", ville: "Settat", pub: 1, limite: 7, heure: "10:00",
      estimation: 230000, caution: 0, procedure: "Bon de commande", dce: true, tpe: true, iso: null, visite: null, duree: "30 jours" },
    { id: 213, ref: "04/AU-TNG/2026", type: "ao", source: "etablissements", categorie: "services", secteur: "informatique",
      objet: "Développement et hébergement d'une plateforme de gestion des réclamations des usagers.",
      acheteur: "Agence urbaine", ville: "Tanger", pub: 2, limite: 25, heure: "10:00",
      estimation: 1350000, caution: 20000, procedure: "Appel d'offres ouvert", dce: true, tpe: true, iso: "ISO/IEC 27001 appréciée", visite: null, duree: "8 mois" },
    { id: 214, ref: "13/AREF-BM/2026", type: "ao", source: "etablissements", categorie: "fournitures", secteur: "restauration",
      objet: "Fourniture de denrées alimentaires pour les internats de la région (8 lots).",
      acheteur: "Académie régionale d'éducation et de formation", ville: "Béni Mellal", pub: 9, limite: 17, heure: "10:00",
      estimation: 3400000, caution: 50000, procedure: "Appel d'offres ouvert", dce: true, tpe: true, iso: "ISO 22000 / HACCP demandée", visite: null, duree: "12 mois" },
    { id: 215, ref: "BC-19/ORMVA-OZZ/2026", type: "bc", source: "etablissements", categorie: "services", secteur: "espaces",
      objet: "Entretien des espaces verts du siège et des annexes.",
      acheteur: "Office régional de mise en valeur agricole", ville: "Ouarzazate", pub: 2, limite: 9, heure: "11:00",
      estimation: 145000, caution: 0, procedure: "Bon de commande", dce: true, tpe: true, iso: null, visite: 3, duree: "6 mois" },
    { id: 216, ref: "02/ONE-DKH/2026", type: "ao", source: "etablissements", categorie: "services", secteur: "etudes",
      objet: "Étude d'impact environnemental et social d'un projet de station de dessalement.",
      acheteur: "Office national de l'eau — direction régionale", ville: "Dakhla", pub: 10, limite: 33, heure: "10:00",
      estimation: 2900000, caution: 45000, procedure: "Appel d'offres ouvert", dce: true, tpe: false, iso: "ISO 14001 appréciée", visite: null, duree: "9 mois" },
    { id: 217, ref: "08/PROV-ESS/2026", type: "ao", source: "portail", categorie: "travaux", secteur: "btp",
      objet: "Travaux d'aménagement et de réhabilitation de la médina — tranche 2.",
      acheteur: "Province d'Essaouira", ville: "Essaouira", pub: 9, limite: 30, heure: "10:00",
      estimation: 9800000, caution: 150000, procedure: "Appel d'offres ouvert", dce: true, tpe: false, iso: null, visite: 10, duree: "18 mois" },
    { id: 218, ref: "BC-27/IFP-CS/2026", type: "bc", source: "etablissements", categorie: "services", secteur: "etudes",
      objet: "Audit interne qualité et préparation à l'audit de surveillance ISO 9001.",
      acheteur: "Institut public de formation", ville: "Casablanca", pub: 0, limite: 5, heure: "12:00",
      estimation: 48000, caution: 0, procedure: "Bon de commande", dce: false, tpe: true, iso: "ISO 9001", visite: null, duree: "15 jours" },
    { id: 219, ref: "19/CU-OUJ/2026", type: "ao", source: "collectivites", categorie: "fournitures", secteur: "informatique",
      objet: "Fourniture et installation d'équipements de vidéosurveillance urbaine.",
      acheteur: "Commune urbaine d'Oujda", ville: "Oujda", pub: 3, limite: 21, heure: "10:00",
      estimation: 1760000, caution: 30000, procedure: "Appel d'offres ouvert", dce: true, tpe: false, iso: null, visite: 7, duree: "4 mois" },
    { id: 220, ref: "10/ONEE-MOH/2026", type: "ao", source: "etablissements", categorie: "services", secteur: "formation",
      objet: "Formation continue des agents en hygiène, sécurité et environnement (HSE).",
      acheteur: "Office national de l'énergie — direction régionale", ville: "Mohammedia", pub: 2, limite: 15, heure: "10:00",
      estimation: 380000, caution: 6000, procedure: "Appel d'offres ouvert", dce: true, tpe: true, iso: "ISO 45001 appréciée", visite: null, duree: "6 mois" },
    { id: 221, ref: "BC-11/DPS-ERR/2026", type: "bc", source: "portail", categorie: "fournitures", secteur: "medical",
      objet: "Achat de réactifs et de consommables de laboratoire.",
      acheteur: "Délégation provinciale de la santé", ville: "Errachidia", pub: 1, limite: 6, heure: "10:00",
      estimation: 175000, caution: 0, procedure: "Bon de commande", dce: true, tpe: true, iso: null, visite: null, duree: "30 jours" },
    { id: 222, ref: "03/RA-FES/2026", type: "ao", source: "etablissements", categorie: "travaux", secteur: "eau",
      objet: "Construction d'un réservoir d'eau potable de 2 000 m³ et de conduites d'adduction.",
      acheteur: "Régie autonome de distribution", ville: "Fès", pub: 5, limite: 26, heure: "10:00",
      estimation: 6200000, caution: 95000, procedure: "Appel d'offres ouvert", dce: true, tpe: false, iso: "ISO 9001 demandée", visite: 11, duree: "14 mois" },
    { id: 223, ref: "01/CU-NAD/2026", type: "ao", source: "collectivites", categorie: "services", secteur: "nettoyage",
      objet: "Collecte des déchets ménagers et nettoiement des voies publiques.",
      acheteur: "Commune urbaine de Nador", ville: "Nador", pub: 12, limite: 35, heure: "10:00",
      estimation: 24500000, caution: 300000, procedure: "Appel d'offres ouvert", dce: true, tpe: false, iso: "ISO 14001 demandée", visite: 14, duree: "7 ans" },
    { id: 224, ref: "BC-21/DRE-LAA/2026", type: "bc", source: "portail", categorie: "services", secteur: "informatique",
      objet: "Maintenance du parc informatique et du réseau local.",
      acheteur: "Direction régionale de l'équipement", ville: "Laâyoune", pub: 2, limite: 8, heure: "11:00",
      estimation: 96000, caution: 0, procedure: "Bon de commande", dce: true, tpe: true, iso: null, visite: null, duree: "12 mois" },
    { id: 225, ref: "17/AREF-TET/2026", type: "ao", source: "etablissements", categorie: "fournitures", secteur: "bureau",
      objet: "Acquisition de mobilier de bureau et de mobilier scolaire (3 lots).",
      acheteur: "Académie régionale d'éducation et de formation", ville: "Tétouan", pub: 3, limite: 19, heure: "10:00",
      estimation: 2450000, caution: 40000, procedure: "Appel d'offres ouvert", dce: true, tpe: true, iso: null, visite: null, duree: "60 jours" },
    { id: 226, ref: "05/CU-GLM/2026", type: "ao", source: "collectivites", categorie: "travaux", secteur: "btp",
      objet: "Construction d'une salle couverte multisports.",
      acheteur: "Commune urbaine de Guelmim", ville: "Guelmim", pub: 11, limite: 23, heure: "10:00",
      estimation: 5150000, caution: 80000, procedure: "Appel d'offres ouvert", dce: true, tpe: false, iso: null, visite: 7, duree: "12 mois" },
    { id: 227, ref: "BC-06/CU-EJD/2026", type: "bc", source: "collectivites", categorie: "fournitures", secteur: "electricite",
      objet: "Achat de matériel électrique pour l'entretien des bâtiments communaux.",
      acheteur: "Commune urbaine d'El Jadida", ville: "El Jadida", pub: 0, limite: 7, heure: "10:00",
      estimation: 110000, caution: 0, procedure: "Bon de commande", dce: true, tpe: true, iso: null, visite: null, duree: "20 jours" },
    { id: 228, ref: "22/CU-MKH/2026", type: "ao", source: "collectivites", categorie: "services", secteur: "etudes",
      objet: "Audit énergétique des bâtiments administratifs et plan d'efficacité énergétique.",
      acheteur: "Commune urbaine de Marrakech", ville: "Marrakech", pub: 2, limite: 29, heure: "10:00",
      estimation: 540000, caution: 10000, procedure: "Appel d'offres ouvert", dce: true, tpe: false, iso: "ISO 50001 appréciée", visite: 12, duree: "6 mois" },
    { id: 229, ref: "14/OR-AGA/2026", type: "ao", source: "etablissements", categorie: "services", secteur: "vehicules",
      objet: "Location de véhicules pour le transport du personnel.",
      acheteur: "Office régional — services généraux", ville: "Agadir", pub: 4, limite: 16, heure: "11:00",
      estimation: 1600000, caution: 25000, procedure: "Appel d'offres ouvert", dce: true, tpe: false, iso: null, visite: null, duree: "24 mois" },
    { id: 230, ref: "BC-33/UNIV-RBT/2026", type: "bc", source: "etablissements", categorie: "services", secteur: "restauration",
      objet: "Prestations de restauration pour une journée d'étude (300 participants).",
      acheteur: "Université publique — présidence", ville: "Rabat", pub: 1, limite: 5, heure: "12:00",
      estimation: 85000, caution: 0, procedure: "Bon de commande", dce: false, tpe: true, iso: null, visite: null, duree: "1 jour" },
    { id: 231, ref: "03/LRA-RBT/2026", type: "ao", source: "etablissements", categorie: "services", secteur: "etudes",
      objet: "Étalonnage et vérification des équipements de mesure des laboratoires.",
      acheteur: "Laboratoire régional d'analyses et de contrôle", ville: "Rabat", pub: 0, limite: 21, heure: "10:00",
      estimation: 186000, caution: 3500, procedure: "Appel d'offres ouvert", dce: true, tpe: true, iso: "ISO/IEC 17025 demandée", visite: null, duree: "12 mois" },
    { id: 232, ref: "09/CU-SAL/2026", type: "ao", source: "collectivites", categorie: "travaux", secteur: "espaces",
      objet: "Aménagement paysager et réseau d'arrosage d'un parc urbain.",
      acheteur: "Commune urbaine de Salé", ville: "Salé", pub: 3, limite: 20, heure: "10:00",
      estimation: 3250000, caution: 50000, procedure: "Appel d'offres ouvert", dce: true, tpe: false, iso: null, visite: 6, duree: "8 mois" },
    { id: 233, ref: "BC-05/CU-LAR/2026", type: "bc", source: "collectivites", categorie: "fournitures", secteur: "bureau",
      objet: "Impression de supports de communication et de registres administratifs.",
      acheteur: "Commune urbaine de Larache", ville: "Larache", pub: 2, limite: 6, heure: "10:00",
      estimation: 64000, caution: 0, procedure: "Bon de commande", dce: true, tpe: true, iso: null, visite: null, duree: "15 jours" },
    { id: 234, ref: "04/GC-HOC/2026", type: "ao", source: "collectivites", categorie: "fournitures", secteur: "vehicules",
      objet: "Acquisition de deux camions-bennes pour la collecte des déchets.",
      acheteur: "Groupement de communes", ville: "Al Hoceïma", pub: 8, limite: 24, heure: "10:00",
      estimation: 2700000, caution: 40000, procedure: "Appel d'offres ouvert", dce: true, tpe: false, iso: null, visite: null, duree: "120 jours" },
    { id: 235, ref: "06/ANR-RBT/2026", type: "ao", source: "etablissements", categorie: "services", secteur: "informatique",
      objet: "Audit de sécurité des systèmes d'information et accompagnement à la certification ISO/IEC 27001.",
      acheteur: "Agence nationale (établissement public)", ville: "Rabat", pub: 4, limite: 24, heure: "10:00",
      estimation: 860000, caution: 15000, procedure: "Appel d'offres ouvert", dce: true, tpe: false, iso: "ISO/IEC 27001", visite: null, duree: "10 mois" },
    { id: 236, ref: "BC-18/PREF-MOH/2026", type: "bc", source: "portail", categorie: "services", secteur: "nettoyage",
      objet: "Désinsectisation et dératisation des bâtiments administratifs.",
      acheteur: "Préfecture — services techniques", ville: "Mohammedia", pub: 1, limite: 6, heure: "10:00",
      estimation: 72000, caution: 0, procedure: "Bon de commande", dce: true, tpe: true, iso: null, visite: null, duree: "12 mois" },
    { id: 237, ref: "07/UNIV-MKN/2026", type: "ao", source: "etablissements", categorie: "travaux", secteur: "electricite",
      objet: "Installation d'une centrale solaire photovoltaïque en toiture (250 kWc).",
      acheteur: "Université publique — présidence", ville: "Meknès", pub: 3, limite: 27, heure: "10:00",
      estimation: 3900000, caution: 60000, procedure: "Appel d'offres ouvert", dce: true, tpe: false, iso: null, visite: 9, duree: "6 mois" },
    { id: 238, ref: "27/CHU-MKH/2026", type: "ao", source: "etablissements", categorie: "services", secteur: "etudes",
      objet: "Contrôle réglementaire des équipements sous pression et des ascenseurs du centre hospitalier.",
      acheteur: "Centre hospitalier universitaire", ville: "Marrakech", pub: 13, limite: 11, heure: "10:00",
      estimation: 228000, caution: 4500, procedure: "Appel d'offres ouvert", dce: true, tpe: false, iso: "Accréditation ISO/IEC 17020", visite: 4, duree: "24 mois" }
  ];
  marches.forEach((m) => { m.region = regionOf[m.ville] || ""; });

  // ---- Pièces à préparer (liste indicative par catégorie) ----
  const piecesTechniques = {
    travaux: [
      ["Certificat de qualification et de classification", "Lorsque le règlement de consultation l'exige pour le secteur concerné"],
      ["Attestations de références", "Travaux similaires réalisés, délivrées par les maîtres d'ouvrage"],
      ["Moyens humains et matériels", "Encadrement, personnel clé, matériel affecté au chantier"],
      ["Méthodologie et planning d'exécution", "Organisation du chantier, phasage, délais"]
    ],
    services: [
      ["Note méthodologique", "Démarche, organisation, livrables, planning"],
      ["CV de l'équipe proposée", "Qualifications et expériences du personnel clé"],
      ["Références de prestations similaires", "Attestations de bonne exécution"],
      ["Certificats exigés", "Certification ISO ou accréditation si demandée par l'avis"]
    ],
    fournitures: [
      ["Fiches techniques et prospectus", "Conformité aux spécifications du cahier des charges"],
      ["Certificats de conformité", "Marquages, certifications produits ou fabricant si demandés"],
      ["Garantie et service après-vente", "Durée, conditions, implantation du SAV"],
      ["Délai de livraison", "Engagement sur le planning de livraison et d'installation"]
    ]
  };

  // ---- Modules des outils qualité informatisés ----
  const modules = [
    { id: "docs", icon: "file", titre: "Gestion documentaire", court: "Procédures, versions, approbations",
      kpis: [["Documents en vigueur", "248"], ["À réviser", "12", "warn"], ["Lus et approuvés", "96 %", "ok"]],
      cols: ["Document", "Processus", "État"],
      rows: [["PR-QUA-01 Maîtrise des documents", "Qualité", "Approuvé"], ["IT-PRO-07 Contrôle à réception", "Production", "En révision"], ["PR-RH-03 Gestion des compétences", "RH", "Approuvé"]] },
    { id: "audits", icon: "check", titre: "Audits & inspections", court: "Planning, check-lists, rapports",
      kpis: [["Audits planifiés", "18"], ["Réalisés", "11", "ok"], ["Constats ouverts", "7", "warn"]],
      cols: ["Audit", "Date", "État"],
      rows: [["Audit interne — Achats", "Semaine 2", "Planifié"], ["Audit fournisseur — Emballages", "Semaine 3", "Planifié"], ["Audit interne — Production", "Réalisé", "Rapport émis"]] },
    { id: "nc", icon: "alert", titre: "Non-conformités & actions", court: "Analyse des causes, actions correctives",
      kpis: [["NC ouvertes", "9", "warn"], ["Actions en retard", "2", "warn"], ["Efficacité vérifiée", "88 %", "ok"]],
      cols: ["Non-conformité", "Pilote", "Échéance"],
      rows: [["Écart de dimension lot 2411", "Production", "J+5"], ["Retard de livraison fournisseur", "Achats", "J+12"], ["Réclamation client — étiquetage", "Qualité", "J+3"]] },
    { id: "kpi", icon: "chart", titre: "Indicateurs & tableaux de bord", court: "Objectifs, tendances, revue de direction",
      kpis: [["Satisfaction client", "4,3 / 5", "ok"], ["Taux de service", "97 %", "ok"], ["Coût de non-qualité", "-18 %", "ok"]],
      bars: [38, 52, 47, 61, 58, 72, 69, 80] },
    { id: "metrologie", icon: "gauge", titre: "Équipements & étalonnage", court: "Échéances, certificats, alertes",
      kpis: [["Équipements suivis", "164"], ["Étalonnages à venir", "9", "warn"], ["À jour", "95 %", "ok"]],
      cols: ["Équipement", "Prochain étalonnage", "État"],
      rows: [["Balance BAL-012", "Dans 8 jours", "À planifier"], ["Manomètre MAN-031", "Dans 21 jours", "Commandé"], ["Thermomètre TH-007", "Dans 64 jours", "Conforme"]] },
    { id: "risques", icon: "shield", titre: "Risques, réclamations & fournisseurs", court: "Évaluation, suivi, plans d'action",
      kpis: [["Risques majeurs", "4", "warn"], ["Réclamations du mois", "6"], ["Fournisseurs évalués", "42", "ok"]],
      cols: ["Élément", "Type", "Niveau"],
      rows: [["Dépendance fournisseur unique", "Risque", "Élevé"], ["Réclamation — délai de livraison", "Réclamation", "Moyen"], ["Fournisseur matières premières", "Évaluation", "A"]] }
  ];

  // ---- Référentiels accompagnés ----
  const normes = [
    ["ISO 9001", "Management de la qualité"],
    ["ISO 14001", "Management environnemental"],
    ["ISO 45001", "Santé et sécurité au travail"],
    ["ISO 22000", "Sécurité des aliments (HACCP)"],
    ["ISO/IEC 17025", "Compétence des laboratoires"],
    ["ISO/IEC 27001", "Sécurité de l'information"],
    ["ISO 50001", "Management de l'énergie"],
    ["ISO 13485", "Dispositifs médicaux"],
    ["ISO 37001", "Management anti-corruption"]
  ];

  // ---- Guides ----
  const guides = [
    { slug: "repondre-appel-offres-maroc", cat: "Appels d'offres", minutes: 7, art: "doc",
      titre: "Répondre à un appel d'offres public au Maroc : la méthode pas à pas",
      extrait: "De la lecture du règlement de consultation au dépôt de l'offre : les étapes pour une réponse conforme et compétitive.",
      sections: [
        { h: "1. Qualifier le marché avant de s'engager", p: [
          "Avant d'ouvrir le dossier, vérifiez trois points : votre capacité à exécuter (moyens, références, trésorerie), les conditions d'admission (qualifications, certifications, chiffre d'affaires) et le calendrier (date limite, visite des lieux, délai d'exécution).",
          "Une décision « go / no-go » rapide évite de mobiliser une équipe sur un marché que vous ne pouvez pas gagner." ] },
        { h: "2. Lire le DCE dans le bon ordre", p: [
          "Commencez par le règlement de consultation : il fixe la liste des pièces, les critères d'admissibilité et la méthode d'évaluation des offres. Poursuivez avec le cahier des prescriptions spéciales pour comprendre la prestation, puis le bordereau des prix." ],
          list: ["Règlement de consultation : pièces exigées et critères", "Cahier des prescriptions spéciales : périmètre, délais, pénalités", "Bordereau des prix : unités, quantités, cohérence du détail estimatif"] },
        { h: "3. Monter les trois dossiers", p: [
          "Le dossier administratif prouve que vous pouvez soumissionner, le dossier technique que vous savez faire, l'offre financière que votre prix est juste. Chaque pièce doit être placée dans le bon dossier et signée par une personne habilitée." ] },
        { h: "4. Sécuriser le dépôt", p: [
          "Préparez la caution provisoire à l'avance, contrôlez signatures et pouvoirs, et déposez sans attendre les dernières heures : les incidents de connexion ou de signature électronique sont fréquents à l'approche de la date limite." ],
          callout: "Notre équipe peut prendre en charge tout ou partie de ces étapes : analyse du DCE, montage des dossiers, relecture et dépôt." }
      ] },
    { slug: "certification-iso-marches-publics", cat: "Qualité", minutes: 5, art: "seal",
      titre: "Certification ISO 9001 : un atout pour remporter des marchés publics",
      extrait: "De plus en plus d'avis demandent ou valorisent une certification. Ce qu'elle change pour votre dossier, et comment l'obtenir.",
      sections: [
        { h: "Pourquoi les acheteurs regardent votre système qualité", p: [
          "Un acheteur public cherche un titulaire fiable : respect des délais, maîtrise des processus, traçabilité. Une certification ISO 9001 délivrée par un organisme accrédité en apporte une preuve reconnue.",
          "Selon les marchés, elle peut être exigée comme condition d'admission ou valorisée dans l'évaluation de l'offre technique. Certains secteurs demandent d'autres référentiels : ISO 14001 (environnement), ISO 45001 (santé-sécurité), ISO 22000 (sécurité des aliments), ISO/IEC 27001 (sécurité de l'information)." ] },
        { h: "Les grandes étapes d'une certification", p: [], list: [
          "Diagnostic de l'existant par rapport aux exigences de la norme",
          "Plan d'action : processus, documentation, indicateurs",
          "Mise en œuvre et sensibilisation des équipes",
          "Audit interne et revue de direction",
          "Audit de certification par un organisme certificateur accrédité" ] },
        { h: "Combien de temps faut-il ?", p: [
          "Cela dépend de la taille de l'entreprise et de son point de départ. Un diagnostic initial permet d'établir un planning réaliste et d'anticiper les appels d'offres visés." ],
          callout: "Le cabinet accompagne la démarche ; la certification elle-même est délivrée par un organisme certificateur indépendant." }
      ] },
    { slug: "caution-provisoire-dossier-administratif", cat: "Conseils pratiques", minutes: 4, art: "shield",
      titre: "Caution provisoire et dossier administratif : éviter l'élimination",
      extrait: "Les écarts administratifs restent une cause fréquente d'élimination. Les points à contrôler avant chaque dépôt.",
      sections: [
        { h: "La caution provisoire", p: [
          "Son montant est fixé par l'acheteur dans l'avis d'appel d'offres et le règlement de consultation. Elle prend généralement la forme d'un récépissé ou d'une attestation de caution personnelle et solidaire délivrée par un établissement bancaire.",
          "Vérifiez l'intitulé du marché, la référence, le montant et la durée de validité : une erreur sur l'un de ces éléments peut entraîner le rejet de l'offre." ] },
        { h: "Les pièces à contrôler systématiquement", p: [], list: [
          "Déclaration sur l'honneur dûment signée",
          "Pouvoirs du signataire (statuts, procès-verbal, délégation)",
          "Caution provisoire conforme (montant, référence, validité)",
          "Convention de groupement, le cas échéant",
          "Attestations fiscales et sociales en cours de validité lorsqu'elles sont demandées" ] },
        { h: "La bonne pratique", p: [
          "Tenez un dossier administratif permanent à jour et faites relire chaque dossier par une seconde personne avant le dépôt." ],
          callout: "La liste exacte des pièces dépend de chaque consultation : le règlement de consultation fait toujours foi." }
      ] },
    { slug: "erreurs-appel-offres", cat: "Conseils pratiques", minutes: 6, art: "list",
      titre: "10 erreurs qui font perdre un appel d'offres",
      extrait: "Pièces manquantes, méthodologie générique, prix incohérents… les erreurs les plus fréquentes et comment les éviter.",
      sections: [
        { h: "Les erreurs administratives", p: [], list: [
          "1. Caution provisoire avec une mauvaise référence ou un montant erroné",
          "2. Pouvoirs du signataire absents ou expirés",
          "3. Pièce placée dans le mauvais dossier" ] },
        { h: "Les erreurs techniques", p: [], list: [
          "4. Note méthodologique générique, sans lien avec le cahier des charges",
          "5. CV ou références qui ne correspondent pas aux exigences",
          "6. Certification ou qualification demandée non fournie",
          "7. Références non justifiées par des attestations",
          "8. Planning irréaliste par rapport au délai d'exécution" ] },
        { h: "Les erreurs financières", p: [], list: [
          "9. Incohérence entre le bordereau des prix et le détail estimatif",
          "10. Offre anormalement basse non justifiée" ] },
        { h: "Comment les éviter", p: [
          "Une check-list par consultation, une relecture croisée et une bibliothèque de pièces à jour suffisent à éliminer la plupart de ces erreurs." ] }
      ] },
    { slug: "bons-de-commande-publics", cat: "Marchés publics", minutes: 4, art: "search",
      titre: "Bons de commande publics : des marchés rapides pour les TPE et PME",
      extrait: "Montants plus modestes, délais courts, procédure simplifiée : une porte d'entrée idéale vers la commande publique.",
      sections: [
        { h: "Qu'est-ce qu'un bon de commande ?", p: [
          "C'est une procédure simplifiée qui permet à l'acheteur public de commander des prestations de montant limité, dans le plafond fixé par la réglementation en vigueur, après mise en concurrence par devis." ] },
        { h: "Pourquoi s'y intéresser", p: [], list: [
          "Des dossiers plus légers que pour un appel d'offres",
          "Des délais de réponse courts : la réactivité fait la différence",
          "Une façon de constituer des références auprès des acheteurs publics" ] },
        { h: "Comment ne pas les rater", p: [
          "Les délais sont courts : une veille quotidienne et des alertes ciblées par secteur et par ville sont indispensables. Préparez à l'avance un modèle de devis et vos pièces administratives." ] }
      ] },
    { slug: "digitaliser-systeme-qualite", cat: "Outils qualité", minutes: 5, art: "people",
      titre: "Digitaliser son système qualité : par où commencer ?",
      extrait: "Documents, audits, non-conformités, étalonnages : remplacer les fichiers dispersés par un outil unique, sans tout bouleverser.",
      sections: [
        { h: "Les signes qu'il est temps", p: [], list: [
          "Plusieurs versions d'une même procédure circulent",
          "Les actions correctives se perdent entre deux réunions",
          "Les échéances d'étalonnage sont suivies dans des tableurs dispersés",
          "La préparation d'un audit prend des jours" ] },
        { h: "Commencer petit, mais bien", p: [
          "Démarrez par le module qui fait le plus mal aujourd'hui — souvent la gestion documentaire ou le suivi des non-conformités — puis étendez progressivement. Reprenez vos fichiers existants plutôt que de tout ressaisir." ] },
        { h: "Les clés de l'adoption", p: [
          "Un outil paramétré selon vos processus, des utilisateurs formés et un référent interne : c'est ce qui fait la différence entre un logiciel installé et un logiciel utilisé." ],
          callout: "Nous paramétrons nos outils qualité selon vos processus et formons vos équipes à leur utilisation." }
      ] }
  ];

  const faq = [
    ["Que propose votre cabinet ?", "Trois métiers complémentaires : l'audit et le conseil qualité (diagnostic, accompagnement à la certification ISO, audits internes, formation), des outils qualité informatisés pour piloter votre système au quotidien, et l'accompagnement des entreprises pour répondre aux appels d'offres publics."],
    ["La consultation des marchés publics est-elle gratuite ?", "Oui. La recherche et la consultation des marchés sont libres. La création d'un compte gratuit permet en plus de recevoir des alertes par secteur et par ville."],
    ["Comment se passe l'accompagnement à un appel d'offres ?", "Nous analysons le dossier de consultation avec vous, vérifions votre éligibilité, montons les dossiers administratif, technique et financier, relisons l'ensemble et vous assistons pour le dépôt. Vous restez décisionnaire à chaque étape."],
    ["Combien coûte l'accompagnement ?", "Chaque marché est différent : nous établissons un devis selon la complexité du dossier et le niveau d'accompagnement souhaité, après un premier échange sans engagement."],
    ["Pouvez-vous nous accompagner jusqu'à la certification ISO ?", "Oui, du diagnostic jusqu'à l'audit de certification. La certification elle-même est délivrée par un organisme certificateur accrédité et indépendant, que nous vous aidons à choisir."],
    ["Que couvrent vos outils qualité informatisés ?", "Gestion documentaire, audits, non-conformités et actions correctives, indicateurs, équipements et étalonnage, risques, réclamations et fournisseurs. Les modules sont paramétrés selon vos processus."],
    ["Intervenez-vous partout au Maroc ?", "Nous intervenons sur site et à distance. Contactez-nous pour organiser la mission selon votre localisation."],
    ["Mes informations restent-elles confidentielles ?", "Oui. Les documents et informations que vous nous confiez sont traités de façon strictement confidentielle et ne sont jamais partagés sans votre accord."]
  ];

  return { categories, secteurs, sources, types, regions, regionOf, marches, piecesTechniques, modules, normes, guides, faq };
})();

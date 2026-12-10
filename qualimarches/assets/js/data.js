/* ---------------------------------------------------------
   Données de démonstration.
   Les annonces ci-dessous sont des EXEMPLES fictifs destinés à
   illustrer la plateforme. Remplacez ce fichier (ou branchez une
   API) pour publier les véritables opportunités — voir README.

   Les dates sont exprimées en jours relatifs à aujourd'hui
   (pub = publié il y a N jours, limite = date limite dans N jours)
   afin que la démonstration reste toujours à jour.
   --------------------------------------------------------- */
window.QM_DATA = (function () {

  const domaines = [
    { id: "audit",          label: "Audit & certification",            icon: "seal",    desc: "Audits ISO tierce partie, audits fournisseurs, audits blancs." },
    { id: "controle",       label: "Contrôle technique & inspection",   icon: "shield",  desc: "Installations électriques, levage, ascenseurs, sécurité incendie, CND." },
    { id: "expertise",      label: "Expertise & évaluation",            icon: "scale",   desc: "Expertises techniques, évaluations immobilières, sinistres, évaluations de programmes." },
    { id: "metrologie",     label: "Métrologie & étalonnage",           icon: "gauge",   desc: "Étalonnage, vérification et suivi métrologique des instruments de mesure." },
    { id: "essais",         label: "Essais & laboratoires",             icon: "flask",   desc: "Analyses d'eau, essais matériaux, contrôle qualité des travaux." },
    { id: "hse",            label: "HSE & environnement",               icon: "leaf",    desc: "Audits HSE, évaluation des risques, études et audits environnementaux." },
    { id: "energie",        label: "Audit énergétique",                 icon: "bolt",    desc: "Audits énergétiques réglementaires, ISO 50001, efficacité énergétique." },
    { id: "accompagnement", label: "Accompagnement & formation qualité", icon: "users",   desc: "Mise en place de systèmes de management, formation, AMO qualité." }
  ];

  const normes = [
    "ISO 9001", "ISO 14001", "ISO 45001", "ISO 22000 / HACCP", "ISO/IEC 27001",
    "ISO 50001", "ISO/IEC 17025", "ISO/IEC 17020", "ISO 15189", "ISO 37001", "ISO 19011"
  ];

  const sources = [
    { id: "portail",       label: "Portail des marchés publics" },
    { id: "etablissements", label: "Établissements publics" },
    { id: "collectivites", label: "Collectivités territoriales" },
    { id: "prive",         label: "Consultations privées" },
    { id: "bailleurs",     label: "Bailleurs internationaux" }
  ];

  const types = {
    ao:    { label: "Appel d'offres",       short: "AO" },
    bc:    { label: "Bon de commande",      short: "BC" },
    prive: { label: "Consultation privée",  short: "Privé" }
  };

  const regions = {
    "Tanger-Tétouan-Al Hoceïma": ["Tanger", "Tétouan", "Al Hoceïma", "Larache"],
    "L'Oriental": ["Oujda", "Nador"],
    "Fès-Meknès": ["Fès", "Meknès"],
    "Rabat-Salé-Kénitra": ["Rabat", "Salé", "Kénitra"],
    "Béni Mellal-Khénifra": ["Béni Mellal", "Khouribga"],
    "Casablanca-Settat": ["Casablanca", "Mohammedia", "El Jadida", "Settat", "Berrechid"],
    "Marrakech-Safi": ["Marrakech", "Safi"],
    "Drâa-Tafilalet": ["Errachidia", "Ouarzazate"],
    "Souss-Massa": ["Agadir", "Taroudant"],
    "Guelmim-Oued Noun": ["Guelmim"],
    "Laâyoune-Sakia El Hamra": ["Laâyoune"],
    "Dakhla-Oued Ed-Dahab": ["Dakhla"]
  };
  const regionOf = {};
  Object.keys(regions).forEach(r => regions[r].forEach(v => { regionOf[v] = r; }));

  // ---- Opportunités (exemples) ----
  const opportunites = [
    { id: 101, ref: "12/ORE-CS/2026", type: "ao", source: "etablissements", domaine: "audit", normes: ["ISO 9001"],
      objet: "Audit de certification ISO 9001:2015 du système de management de la qualité — cycle de trois ans (audit initial et deux audits de surveillance) pour quatre sites.",
      acheteur: "Office régional de distribution d'eau et d'électricité", ville: "Casablanca", pub: 0, limite: 26, heure: "10:00",
      estimation: 420000, caution: 8000, procedure: "Appel d'offres ouvert", dce: true, tpe: false, visite: null, duree: "36 mois",
      qualification: "Organisme de certification accrédité ISO/IEC 17021-1 pour le secteur concerné" },

    { id: 102, ref: "07/DR-KEN/2026", type: "ao", source: "portail", domaine: "controle", normes: ["ISO/IEC 17020"],
      objet: "Contrôle technique réglementaire des installations électriques, des moyens de secours et des appareils de levage des sites de la direction régionale.",
      acheteur: "Direction régionale de l'équipement", ville: "Kénitra", pub: 1, limite: 19, heure: "11:00",
      estimation: 268800, caution: 5000, procedure: "Appel d'offres ouvert simplifié", dce: true, tpe: true, visite: 8, duree: "12 mois",
      qualification: "Organisme d'inspection agréé, inspecteurs habilités" },

    { id: 103, ref: "03/LRA/2026", type: "ao", source: "etablissements", domaine: "metrologie", normes: ["ISO/IEC 17025"],
      objet: "Étalonnage et vérification métrologique des équipements de mesure du laboratoire central : balances, thermomètres, manomètres, étuves et enceintes climatiques.",
      acheteur: "Laboratoire régional d'analyses et de contrôle", ville: "Rabat", pub: 0, limite: 21, heure: "10:00",
      estimation: 186000, caution: 3500, procedure: "Appel d'offres ouvert", dce: true, tpe: true, visite: null, duree: "12 mois",
      qualification: "Laboratoire d'étalonnage accrédité ISO/IEC 17025 couvrant les grandeurs demandées" },

    { id: 104, ref: "21/CU-MKH/2026", type: "ao", source: "collectivites", domaine: "energie", normes: ["ISO 50001"],
      objet: "Audit énergétique des bâtiments administratifs communaux et du réseau d'éclairage public, avec plan d'actions d'efficacité énergétique chiffré.",
      acheteur: "Commune urbaine de Marrakech", ville: "Marrakech", pub: 2, limite: 30, heure: "10:00",
      estimation: 540000, caution: 10000, procedure: "Appel d'offres ouvert", dce: true, tpe: false, visite: 12, duree: "6 mois",
      qualification: "Auditeur énergétique qualifié, références d'audits de patrimoine public" },

    { id: 105, ref: "09/DPE-MKN/2026", type: "ao", source: "portail", domaine: "expertise", normes: [],
      objet: "Expertise technique et diagnostic structurel de bâtiments scolaires (relevés, sondages, note de calcul et recommandations de confortement).",
      acheteur: "Direction provinciale de l'éducation nationale", ville: "Meknès", pub: 9, limite: 17, heure: "10:00",
      estimation: 312000, caution: 6000, procedure: "Appel d'offres ouvert", dce: true, tpe: false, visite: 7, duree: "4 mois",
      qualification: "Bureau d'études ou cabinet d'expertise en génie civil" },

    { id: 106, ref: "15/UNIV-AG/2026", type: "ao", source: "etablissements", domaine: "accompagnement", normes: ["ISO 9001", "ISO 14001", "ISO 45001"],
      objet: "Accompagnement à la mise en place d'un système de management intégré QSE (ISO 9001, ISO 14001, ISO 45001) jusqu'à la certification.",
      acheteur: "Université publique — présidence", ville: "Agadir", pub: 1, limite: 28, heure: "11:00",
      estimation: 690000, caution: 12000, procedure: "Appel d'offres ouvert", dce: true, tpe: false, visite: null, duree: "18 mois",
      qualification: "Cabinet de conseil avec consultants certifiés Lead Auditor" },

    { id: 107, ref: "04/ARN-RBT/2026", type: "ao", source: "etablissements", domaine: "audit", normes: ["ISO/IEC 27001"],
      objet: "Audit de sécurité des systèmes d'information et accompagnement à la certification ISO/IEC 27001 (analyse de risques, déclaration d'applicabilité, audit à blanc).",
      acheteur: "Agence nationale de régulation (établissement public)", ville: "Rabat", pub: 4, limite: 24, heure: "10:00",
      estimation: 860000, caution: 15000, procedure: "Appel d'offres ouvert", dce: true, tpe: false, visite: null, duree: "10 mois",
      qualification: "Auditeurs ISO/IEC 27001 Lead Auditor ; références dans le secteur public" },

    { id: 108, ref: "33/PROV-TRD/2026", type: "ao", source: "portail", domaine: "essais", normes: ["ISO/IEC 17025"],
      objet: "Mission de contrôle qualité et laboratoire pour les travaux d'aménagement de routes rurales : essais géotechniques, béton, enrobés et compactage.",
      acheteur: "Province de Taroudant", ville: "Taroudant", pub: 2, limite: 14, heure: "12:00",
      estimation: 395000, caution: 7000, procedure: "Appel d'offres ouvert simplifié", dce: true, tpe: true, visite: 6, duree: "Durée des travaux",
      qualification: "Laboratoire agréé pour les essais de génie civil" },

    { id: 109, ref: "18/CU-OUJ/2026", type: "ao", source: "collectivites", domaine: "hse", normes: ["ISO 14001"],
      objet: "Audit environnemental et plan de suivi d'une décharge contrôlée intercommunale : lixiviats, biogaz, eaux souterraines.",
      acheteur: "Commune urbaine d'Oujda", ville: "Oujda", pub: 11, limite: 22, heure: "10:00",
      estimation: 284000, caution: 5000, procedure: "Appel d'offres ouvert", dce: true, tpe: false, visite: 10, duree: "8 mois",
      qualification: "Bureau d'études environnement ; laboratoire d'analyses partenaire" },

    { id: 110, ref: "BC-22/OFP-TNG/2026", type: "bc", source: "etablissements", domaine: "accompagnement", normes: ["ISO 19011", "ISO 9001"],
      objet: "Formation et qualification de 20 auditeurs internes qualité selon ISO 19011 et ISO 9001 (3 jours + évaluation).",
      acheteur: "Établissement public de formation professionnelle", ville: "Tanger", pub: 0, limite: 6, heure: "12:00",
      estimation: 96000, caution: 0, procedure: "Bon de commande", dce: true, tpe: true, visite: null, duree: "1 mois",
      qualification: "Organisme de formation ; formateur auditeur certifié" },

    { id: 111, ref: "27/CHU-MKH/2026", type: "ao", source: "etablissements", domaine: "controle", normes: ["ISO/IEC 17020"],
      objet: "Contrôle réglementaire périodique des équipements sous pression, des ascenseurs et des monte-charges du centre hospitalier.",
      acheteur: "Centre hospitalier universitaire", ville: "Marrakech", pub: 6, limite: 11, heure: "10:00",
      estimation: 228000, caution: 4500, procedure: "Appel d'offres ouvert", dce: true, tpe: false, visite: 4, duree: "24 mois",
      qualification: "Organisme d'inspection accrédité ISO/IEC 17020" },

    { id: 112, ref: "06/AU-TET/2026", type: "ao", source: "etablissements", domaine: "expertise", normes: [],
      objet: "Expertise immobilière et évaluation du patrimoine foncier et bâti (environ 140 biens) avec constitution d'une base de données.",
      acheteur: "Agence urbaine", ville: "Tétouan", pub: 13, limite: 33, heure: "11:00",
      estimation: 480000, caution: 9000, procedure: "Appel d'offres ouvert", dce: true, tpe: false, visite: null, duree: "6 mois",
      qualification: "Experts évaluateurs immobiliers ; références d'évaluation de patrimoine public" },

    { id: 113, ref: "11/AREF-BM/2026", type: "ao", source: "etablissements", domaine: "audit", normes: ["ISO 22000 / HACCP"],
      objet: "Audit d'hygiène HACCP / ISO 22000 des cuisines et unités de restauration collective des internats de la région.",
      acheteur: "Académie régionale d'éducation et de formation", ville: "Béni Mellal", pub: 1, limite: 16, heure: "10:00",
      estimation: 174000, caution: 3000, procedure: "Appel d'offres ouvert simplifié", dce: true, tpe: true, visite: null, duree: "12 mois",
      qualification: "Auditeurs sécurité des aliments qualifiés" },

    { id: 114, ref: "02/RA-FES/2026", type: "ao", source: "etablissements", domaine: "metrologie", normes: ["ISO/IEC 17025"],
      objet: "Étalonnage des analyseurs en ligne et des débitmètres des stations d'épuration et des réservoirs (programme annuel).",
      acheteur: "Régie autonome de distribution", ville: "Fès", pub: 2, limite: 25, heure: "10:00",
      estimation: 352000, caution: 6500, procedure: "Appel d'offres ouvert", dce: true, tpe: false, visite: 9, duree: "12 mois",
      qualification: "Accréditation ISO/IEC 17025 en débitmétrie et physico-chimie" },

    { id: 115, ref: "RFP-2026-118", type: "prive", source: "prive", domaine: "energie", normes: ["ISO 50001"],
      objet: "Audit énergétique d'une unité de production agroalimentaire (froid industriel, vapeur, air comprimé) et feuille de route ISO 50001.",
      acheteur: "Industriel agroalimentaire (consultation privée)", ville: "Berrechid", pub: 0, limite: 15, heure: "17:00",
      estimation: 210000, caution: 0, procedure: "Consultation privée", dce: true, tpe: true, visite: 5, duree: "3 mois",
      qualification: "Auditeur énergéticien ; expérience industrielle" },

    { id: 116, ref: "RFP-2026-121", type: "prive", source: "prive", domaine: "audit", normes: ["ISO 14001", "ISO 45001"],
      objet: "Audits de surveillance ISO 14001 et ISO 45001 d'une plateforme logistique (2 sites, 650 salariés).",
      acheteur: "Opérateur logistique (consultation privée)", ville: "Tanger", pub: 4, limite: 12, heure: "17:00",
      estimation: 145000, caution: 0, procedure: "Consultation privée", dce: false, tpe: true, visite: null, duree: "12 mois",
      qualification: "Organisme de certification accrédité" },

    { id: 117, ref: "BC-41/MUT-CS/2026", type: "bc", source: "etablissements", domaine: "expertise", normes: [],
      objet: "Expertise après sinistre (dégâts des eaux) des locaux administratifs et chiffrage contradictoire des réparations.",
      acheteur: "Mutuelle publique", ville: "Casablanca", pub: 1, limite: 5, heure: "11:00",
      estimation: 48000, caution: 0, procedure: "Bon de commande", dce: false, tpe: true, visite: 2, duree: "1 mois",
      qualification: "Expert technique bâtiment" },

    { id: 118, ref: "BC-09/CR-EJD/2026", type: "bc", source: "collectivites", domaine: "metrologie", normes: [],
      objet: "Vérification périodique et étalonnage des instruments de pesage (bascules et pont-bascule) du marché de gros.",
      acheteur: "Commune d'El Jadida", ville: "El Jadida", pub: 2, limite: 8, heure: "10:00",
      estimation: 36000, caution: 0, procedure: "Bon de commande", dce: true, tpe: true, visite: null, duree: "15 jours",
      qualification: "Prestataire en métrologie légale / pesage" },

    { id: 119, ref: "14/DS-GLM/2026", type: "ao", source: "portail", domaine: "controle", normes: [],
      objet: "Mission de contrôle technique (bureau de contrôle) des travaux de construction d'un centre de santé de proximité.",
      acheteur: "Délégation provinciale de la santé", ville: "Guelmim", pub: 10, limite: 20, heure: "10:00",
      estimation: 166000, caution: 3000, procedure: "Appel d'offres ouvert simplifié", dce: true, tpe: true, visite: 8, duree: "Durée des travaux",
      qualification: "Bureau de contrôle agréé" },

    { id: 120, ref: "08/CU-ERR/2026", type: "ao", source: "collectivites", domaine: "essais", normes: ["ISO/IEC 17025"],
      objet: "Analyses de la qualité de l'eau potable et des eaux usées : prélèvements mensuels et essais en laboratoire accrédité.",
      acheteur: "Commune urbaine d'Errachidia", ville: "Errachidia", pub: 3, limite: 18, heure: "11:00",
      estimation: 198000, caution: 4000, procedure: "Appel d'offres ouvert", dce: true, tpe: true, visite: null, duree: "12 mois",
      qualification: "Laboratoire accrédité ISO/IEC 17025 pour les paramètres demandés" },

    { id: 121, ref: "RFP-2026-125", type: "prive", source: "prive", domaine: "hse", normes: ["ISO 45001"],
      objet: "Audit de conformité réglementaire HSE et évaluation des risques professionnels (document unique) d'un site industriel.",
      acheteur: "Groupe industriel (consultation privée)", ville: "Safi", pub: 2, limite: 13, heure: "17:00",
      estimation: 120000, caution: 0, procedure: "Consultation privée", dce: true, tpe: true, visite: 4, duree: "2 mois",
      qualification: "Ingénieur HSE ; auditeur ISO 45001" },

    { id: 122, ref: "05/CHR-LAA/2026", type: "ao", source: "etablissements", domaine: "audit", normes: ["ISO 15189"],
      objet: "Audit de conformité ISO 15189 du laboratoire de biologie médicale et accompagnement à l'accréditation.",
      acheteur: "Centre hospitalier régional", ville: "Laâyoune", pub: 12, limite: 27, heure: "10:00",
      estimation: 255000, caution: 5000, procedure: "Appel d'offres ouvert", dce: true, tpe: false, visite: null, duree: "9 mois",
      qualification: "Experts en biologie médicale qualifiés ISO 15189" },

    { id: 123, ref: "10/EP-RBT/2026", type: "ao", source: "etablissements", domaine: "accompagnement", normes: ["ISO 37001"],
      objet: "Accompagnement à la mise en place d'un système de management anti-corruption ISO 37001 et formation des référents.",
      acheteur: "Établissement public à caractère administratif", ville: "Rabat", pub: 14, limite: 23, heure: "10:00",
      estimation: 384000, caution: 7000, procedure: "Appel d'offres ouvert", dce: true, tpe: false, visite: null, duree: "12 mois",
      qualification: "Consultants certifiés ISO 37001" },

    { id: 124, ref: "BC-17/CHR-DKH/2026", type: "bc", source: "etablissements", domaine: "expertise", normes: [],
      objet: "Expertise technique contradictoire d'équipements biomédicaux défectueux (imagerie et stérilisation).",
      acheteur: "Centre hospitalier régional", ville: "Dakhla", pub: 3, limite: 9, heure: "10:00",
      estimation: 72000, caution: 0, procedure: "Bon de commande", dce: true, tpe: true, visite: null, duree: "1 mois",
      qualification: "Expert biomédical indépendant" },

    { id: 125, ref: "BC-31/DS-STT/2026", type: "bc", source: "portail", domaine: "metrologie", normes: ["ISO/IEC 17025"],
      objet: "Étalonnage des thermomètres et enregistreurs de température de la chaîne du froid (vaccins et produits sensibles).",
      acheteur: "Délégation provinciale de la santé", ville: "Settat", pub: 0, limite: 7, heure: "11:00",
      estimation: 54000, caution: 0, procedure: "Bon de commande", dce: true, tpe: true, visite: null, duree: "1 mois",
      qualification: "Laboratoire d'étalonnage en température accrédité" },

    { id: 126, ref: "BC-12/CU-KEN/2026", type: "bc", source: "collectivites", domaine: "controle", normes: [],
      objet: "Contrôle périodique des extincteurs, robinets d'incendie armés et systèmes de détection incendie des bâtiments communaux.",
      acheteur: "Commune urbaine de Kénitra", ville: "Kénitra", pub: 1, limite: 6, heure: "10:00",
      estimation: 64000, caution: 0, procedure: "Bon de commande", dce: true, tpe: true, visite: 3, duree: "1 mois",
      qualification: "Organisme de contrôle sécurité incendie" },

    { id: 127, ref: "BC-08/IFP-CS/2026", type: "bc", source: "etablissements", domaine: "audit", normes: ["ISO 9001"],
      objet: "Audit à blanc ISO 9001:2015 avant audit de certification (2 auditeurs, 3 jours) et rapport d'écarts.",
      acheteur: "Institut public de formation", ville: "Casablanca", pub: 0, limite: 4, heure: "12:00",
      estimation: 42000, caution: 0, procedure: "Bon de commande", dce: false, tpe: true, visite: null, duree: "15 jours",
      qualification: "Auditeurs ISO 9001 Lead Auditor" },

    { id: 128, ref: "BC-26/PR-MOH/2026", type: "bc", source: "portail", domaine: "hse", normes: ["ISO 45001"],
      objet: "Mesures d'ambiance sur les lieux de travail : bruit, éclairement, qualité de l'air intérieur et ambiances thermiques.",
      acheteur: "Préfecture — services techniques", ville: "Mohammedia", pub: 2, limite: 10, heure: "10:00",
      estimation: 58000, caution: 0, procedure: "Bon de commande", dce: true, tpe: true, visite: null, duree: "1 mois",
      qualification: "Matériel de mesure étalonné ; intervenant HSE qualifié" },

    { id: 129, ref: "19/CU-AGA/2026", type: "ao", source: "collectivites", domaine: "hse", normes: [],
      objet: "Assistance technique pour la mise en conformité sécurité incendie des établissements recevant du public communaux (diagnostic et suivi).",
      acheteur: "Commune urbaine d'Agadir", ville: "Agadir", pub: 11, limite: 29, heure: "10:00",
      estimation: 336000, caution: 6000, procedure: "Appel d'offres ouvert", dce: true, tpe: false, visite: 12, duree: "12 mois",
      qualification: "Bureau de contrôle / ingénieur sécurité incendie" },

    { id: 130, ref: "AMI-2026-07", type: "ao", source: "bailleurs", domaine: "expertise", normes: [],
      objet: "Évaluation à mi-parcours d'un programme d'appui à la qualité et à la compétitivité des PME (appel à manifestation d'intérêt).",
      acheteur: "Programme de coopération internationale", ville: "Rabat", pub: 9, limite: 34, heure: "16:00",
      estimation: 950000, caution: 0, procedure: "Appel à manifestation d'intérêt", dce: true, tpe: false, visite: null, duree: "5 mois",
      qualification: "Cabinet d'évaluation ; expert qualité / infrastructure qualité" },

    { id: 131, ref: "RFP-2026-130", type: "prive", source: "prive", domaine: "audit", normes: ["ISO 9001"],
      objet: "Audits fournisseurs seconde partie selon le référentiel du donneur d'ordres — 15 sites de sous-traitants automobiles.",
      acheteur: "Équipementier automobile (consultation privée)", ville: "Casablanca", pub: 1, limite: 20, heure: "17:00",
      estimation: 280000, caution: 0, procedure: "Consultation privée", dce: true, tpe: false, visite: null, duree: "6 mois",
      qualification: "Auditeurs process / qualité automobile" },

    { id: 132, ref: "16/AB-BM/2026", type: "ao", source: "etablissements", domaine: "energie", normes: ["ISO 50001"],
      objet: "Diagnostic et audit énergétique des stations de pompage d'irrigation avec mesures sur site et recommandations chiffrées.",
      acheteur: "Office régional de mise en valeur agricole", ville: "Béni Mellal", pub: 8, limite: 19, heure: "10:00",
      estimation: 415000, caution: 8000, procedure: "Appel d'offres ouvert", dce: true, tpe: false, visite: 9, duree: "6 mois",
      qualification: "Auditeur énergétique ; expérience pompage / hydraulique" },

    { id: 133, ref: "BC-44/RG-KEN/2026", type: "bc", source: "etablissements", domaine: "metrologie", normes: ["ISO/IEC 17025"],
      objet: "Étalonnage de manomètres, transmetteurs et capteurs de pression du réseau de distribution (lot de 60 instruments).",
      acheteur: "Régie de distribution", ville: "Kénitra", pub: 4, limite: 9, heure: "10:00",
      estimation: 68000, caution: 0, procedure: "Bon de commande", dce: true, tpe: true, visite: null, duree: "1 mois",
      qualification: "Laboratoire d'étalonnage accrédité en pression" },

    { id: 134, ref: "23/SP-MOH/2026", type: "ao", source: "etablissements", domaine: "controle", normes: ["ISO/IEC 17020"],
      objet: "Inspection et contrôle non destructif (CND) des réservoirs de stockage et des tuyauteries : ultrasons, magnétoscopie, épaisseurs.",
      acheteur: "Société publique de stockage", ville: "Mohammedia", pub: 10, limite: 24, heure: "10:00",
      estimation: 735000, caution: 14000, procedure: "Appel d'offres ouvert", dce: true, tpe: false, visite: 10, duree: "12 mois",
      qualification: "Organisme d'inspection accrédité ISO/IEC 17020 ; opérateurs CND certifiés" },

    { id: 135, ref: "BC-15/OFP-TNG/2026", type: "bc", source: "etablissements", domaine: "accompagnement", normes: ["ISO 45001"],
      objet: "Sessions de sensibilisation ISO 45001 et culture sécurité pour 120 collaborateurs (6 sessions).",
      acheteur: "Établissement public de formation professionnelle", ville: "Tanger", pub: 5, limite: 12, heure: "12:00",
      estimation: 45000, caution: 0, procedure: "Bon de commande", dce: true, tpe: true, visite: null, duree: "2 mois",
      qualification: "Formateur HSE qualifié" },

    { id: 136, ref: "25/CU-RBT/2026", type: "ao", source: "collectivites", domaine: "audit", normes: ["ISO 9001"],
      objet: "Accompagnement et audit de certification ISO 9001 des services d'accueil, d'état civil et de légalisation des arrondissements.",
      acheteur: "Commune urbaine de Rabat", ville: "Rabat", pub: 2, limite: 31, heure: "10:00",
      estimation: 520000, caution: 10000, procedure: "Appel d'offres ouvert", dce: true, tpe: false, visite: null, duree: "15 mois",
      qualification: "Cabinet de conseil + organisme certificateur (groupement possible)" }
  ];

  opportunites.forEach(o => { o.region = regionOf[o.ville] || ""; });

  // ---- Pièces à fournir par domaine (lecture du DCE, liste indicative) ----
  const piecesTechniques = {
    audit: [
      ["Note méthodologique", "Plan d'audit, échantillonnage des sites, durée en jours-auditeur"],
      ["Certificat d'accréditation", "ISO/IEC 17021-1 avec un périmètre couvrant les secteurs concernés"],
      ["CV des auditeurs", "Qualification ISO 19011, certificats Lead Auditor"],
      ["Références de missions similaires", "Attestations de bonne exécution"]
    ],
    controle: [
      ["Agrément ou accréditation", "ISO/IEC 17020 pour les inspections demandées"],
      ["Liste des inspecteurs", "Habilitations et qualifications"],
      ["Planning d'intervention", "Par site et par type d'équipement"],
      ["Modèles de rapports de contrôle", "Format des rapports et délais de remise"]
    ],
    expertise: [
      ["Note méthodologique d'expertise", "Démarche, investigations, livrables"],
      ["CV et qualifications de l'expert", "Diplômes, inscriptions professionnelles le cas échéant"],
      ["Références d'expertises similaires", "Attestations ou rapports anonymisés"],
      ["Déclaration d'indépendance", "Absence de conflit d'intérêts"]
    ],
    metrologie: [
      ["Certificat d'accréditation", "ISO/IEC 17025 avec portée détaillée par grandeur"],
      ["Liste des étalons de référence", "Traçabilité métrologique et certificats en cours de validité"],
      ["Incertitudes de mesure", "Proposées par type d'instrument"],
      ["Modèle de certificat d'étalonnage", "Contenu et délais de remise"]
    ],
    essais: [
      ["Accréditation du laboratoire", "ISO/IEC 17025 couvrant les essais demandés"],
      ["Moyens matériels", "Liste du matériel d'essai et de prélèvement"],
      ["Protocole de prélèvement", "Conservation et transport des échantillons"],
      ["Délais de remise des rapports d'essai", "Engagement par type d'essai"]
    ],
    hse: [
      ["Note méthodologique", "Évaluation des risques et grille d'audit réglementaire"],
      ["CV des intervenants HSE", "Ingénieur sécurité, hygiéniste, environnementaliste"],
      ["Matériel de mesure", "Sonomètre, luxmètre… et certificats d'étalonnage"],
      ["Références de missions similaires", "Attestations de bonne exécution"]
    ],
    energie: [
      ["Méthodologie d'audit", "Conforme ISO 50002 / démarche ISO 50001"],
      ["Équipements de mesure", "Analyseurs de réseau, enregistreurs, caméra thermique"],
      ["CV de l'auditeur énergéticien", "Qualifications et expériences"],
      ["Exemple de rapport d'audit", "Plan d'actions chiffré, temps de retour"]
    ],
    accompagnement: [
      ["Note méthodologique et planning", "Phasage jusqu'à la certification"],
      ["CV des consultants et formateurs", "Certifications Lead Auditor / Lead Implementer"],
      ["Programme de formation", "Contenus, supports, modalités d'évaluation"],
      ["Références d'accompagnements", "Organismes accompagnés jusqu'à la certification"]
    ]
  };

  // ---- Annonces de partenariat (exemples) ----
  const annonces = [
    { id: 1, sens: "propose", nature: "sous-traitance", domaine: "audit", region: "Casablanca-Settat", pub: 1,
      titre: "Auditeur tierce partie qualifié ISO 9001 / ISO 14001 disponible pour missions de certification",
      texte: "Auditeur indépendant, 12 ans d'expérience en audit de systèmes de management (industrie, services, secteur public). Disponible pour renforcer les équipes d'organismes de certification sur des audits initiaux, de surveillance et de renouvellement.",
      profil: ["Auditeur indépendant", "Lead Auditor ISO 9001 & ISO 14001", "Français, arabe, anglais"] },
    { id: 2, sens: "cherche", nature: "partenariat", domaine: "essais", region: "Souss-Massa", pub: 2,
      titre: "Bureau de contrôle cherche laboratoire accrédité ISO/IEC 17025 pour groupement (essais béton et géotechnique)",
      texte: "Dans le cadre d'appels d'offres de contrôle qualité de travaux routiers dans la région, nous recherchons un laboratoire accrédité pour constituer un groupement. Répartition des prestations et du chiffre d'affaires à définir ensemble.",
      profil: ["Bureau de contrôle", "Région Souss-Massa", "Groupement conjoint"] },
    { id: 3, sens: "cherche", nature: "sous-traitance", domaine: "audit", region: "Tout le Maroc", pub: 3,
      titre: "Organisme de certification recherche auditeurs ISO 22000 / HACCP pour audits agroalimentaires",
      texte: "Nous recherchons des auditeurs qualifiés en sécurité des aliments pour des missions ponctuelles sur l'ensemble du territoire. Qualification et expérience sectorielle exigées ; rémunération à la journée d'audit.",
      profil: ["Organisme de certification", "Missions ponctuelles", "Tout le Maroc"] },
    { id: 4, sens: "propose", nature: "partenariat", domaine: "metrologie", region: "Rabat-Salé-Kénitra", pub: 4,
      titre: "Laboratoire d'étalonnage accrédité (température, pression, masse) ouvert aux groupements",
      texte: "Laboratoire accrédité ISO/IEC 17025 proposant de s'associer à des bureaux de contrôle et cabinets d'audit pour répondre à des marchés intégrant un volet métrologique. Interventions sur site possibles.",
      profil: ["Laboratoire d'étalonnage", "Température · pression · masse", "Interventions sur site"] },
    { id: 5, sens: "cherche", nature: "mission", domaine: "expertise", region: "Tanger-Tétouan-Al Hoceïma", pub: 5,
      titre: "Recherche expert en évaluation immobilière pour une mission d'expertise de patrimoine public",
      texte: "Cabinet attributaire recherche un expert évaluateur pour renforcer l'équipe sur une mission de 6 mois (évaluation d'environ 140 biens). Expérience des évaluations de patrimoine public souhaitée.",
      profil: ["Cabinet d'expertise", "Mission de 6 mois", "Nord du Maroc"] },
    { id: 6, sens: "propose", nature: "sous-traitance", domaine: "hse", region: "Marrakech-Safi", pub: 6,
      titre: "Consultant HSE : évaluation des risques, audits réglementaires et mesures d'ambiance",
      texte: "Ingénieur HSE indépendant proposant ses services en sous-traitance : document unique, audits de conformité réglementaire, mesures de bruit et d'éclairement avec matériel étalonné.",
      profil: ["Consultant indépendant", "Auditeur ISO 45001", "Matériel de mesure étalonné"] },
    { id: 7, sens: "cherche", nature: "partenariat", domaine: "energie", region: "Fès-Meknès", pub: 8,
      titre: "Cabinet d'audit énergétique cherche bureau d'études fluides pour un appel d'offres ISO 50001",
      texte: "Nous préparons une réponse à un appel d'offres d'audit énergétique de bâtiments publics et recherchons un bureau d'études fluides (CVC, éclairage) pour compléter nos références.",
      profil: ["Cabinet d'audit énergétique", "Groupement", "Région Fès-Meknès"] },
    { id: 8, sens: "propose", nature: "mission", domaine: "audit", region: "Rabat-Salé-Kénitra", pub: 9,
      titre: "Auditrice ISO/IEC 27001 Lead Auditor — pré-audits et accompagnement à la certification",
      texte: "Experte en sécurité de l'information disponible pour des missions de pré-audit, d'analyse de risques et d'accompagnement à la certification ISO/IEC 27001, en direct ou en sous-traitance.",
      profil: ["Experte indépendante", "Lead Auditor ISO/IEC 27001", "Secteur public et finance"] }
  ];

  // ---- Guides ----
  const guides = [
    { slug: "repondre-appel-offres-audit", cat: "Guide", minutes: 7, art: "doc",
      titre: "Répondre à un appel d'offres d'audit qualité : la méthode complète",
      extrait: "De la lecture du règlement de consultation au dépôt de l'offre : les étapes à suivre pour une réponse conforme et compétitive.",
      sections: [
        { h: "1. Qualifier l'opportunité avant de s'engager", p: [
          "Avant d'ouvrir le dossier, vérifiez trois points : le périmètre (sites, effectifs, référentiels), les qualifications exigées (accréditation, agrément, profils d'auditeurs) et le calendrier (date limite, visite des lieux, durée d'exécution).",
          "Un marché d'audit mal qualifié coûte cher : le temps passé à monter l'offre et, surtout, le risque d'élimination pour une pièce manquante." ] },
        { h: "2. Lire le DCE dans le bon ordre", p: [
          "Commencez par le règlement de consultation (RC) : il fixe la liste des pièces, les critères d'admissibilité et la méthode d'évaluation des offres. Poursuivez avec le cahier des prescriptions spéciales (CPS) pour comprendre le contenu de la mission, puis le bordereau des prix.",
          "Notez dès cette étape chaque pièce demandée et le dossier dans lequel elle doit être placée (administratif, technique, financier)." ],
          list: ["Règlement de consultation : pièces et critères", "CPS : périmètre, livrables, pénalités", "Bordereau des prix : unités (jours-auditeur, forfaits, sites)"] },
        { h: "3. Construire une offre technique convaincante", p: [
          "Pour une mission d'audit, l'acheteur attend une méthodologie claire : plan d'audit, échantillonnage, répartition des jours-auditeur, compétences sectorielles de l'équipe et format des rapports.",
          "Reliez chaque élément de votre note méthodologique aux exigences du CPS : c'est ce qui facilite la notation par la commission." ] },
        { h: "4. Sécuriser le dépôt", p: [
          "Préparez la caution provisoire suffisamment tôt, contrôlez les signatures et les pouvoirs du signataire, et déposez sans attendre les dernières heures : les incidents de connexion ou de signature électronique sont fréquents à l'approche de la date limite." ],
          callout: "Astuce : sur QualiMarchés, la lecture du DCE génère une liste de pièces à cocher pour chaque opportunité suivie." }
      ] },
    { slug: "accreditations-iso-17020-17025", cat: "Référentiels", minutes: 5, art: "seal",
      titre: "ISO/IEC 17020, 17021-1, 17025 : quelle accréditation pour quelle mission ?",
      extrait: "Inspection, certification, essais et étalonnage : comprendre ce que les acheteurs exigent et pourquoi.",
      sections: [
        { h: "Trois normes, trois métiers", p: [
          "Les acheteurs exigent de plus en plus une preuve de compétence reconnue. Chaque norme d'accréditation correspond à un type d'organisme d'évaluation de la conformité :" ],
          list: ["ISO/IEC 17020 : organismes d'inspection (contrôle réglementaire, CND, inspection d'équipements)", "ISO/IEC 17021-1 : organismes qui certifient des systèmes de management (ISO 9001, 14001, 45001…)", "ISO/IEC 17025 : laboratoires d'essais et d'étalonnage"] },
        { h: "Vérifier la portée, pas seulement le certificat", p: [
          "Une accréditation est toujours associée à une portée : grandeurs mesurées, méthodes d'essai, secteurs d'activité. Un laboratoire accrédité en température ne l'est pas forcément en pression. Joignez la portée détaillée et surlignez les lignes qui correspondent au marché." ] },
        { h: "Au Maroc", p: [
          "L'accréditation est délivrée au Maroc par le Service Marocain d'Accréditation (SEMAC). Les accréditations délivrées par des organismes étrangers signataires des accords de reconnaissance internationaux peuvent aussi être acceptées : vérifiez ce que prévoit le règlement de consultation." ] },
        { h: "Et ISO 19011 ?", p: [
          "ISO 19011 n'est pas une norme d'accréditation : ce sont les lignes directrices pour l'audit des systèmes de management. Elle sert souvent de référence pour qualifier les auditeurs internes ou pour les missions de formation." ] }
      ] },
    { slug: "caution-provisoire-pieces-administratives", cat: "Conseils pratiques", minutes: 4, art: "shield",
      titre: "Caution provisoire et dossier administratif : éviter l'élimination",
      extrait: "Les écarts administratifs restent la première cause d'élimination. Les points à contrôler avant chaque dépôt.",
      sections: [
        { h: "La caution provisoire", p: [
          "Son montant est fixé par l'acheteur dans l'avis d'appel d'offres et le règlement de consultation. Elle prend généralement la forme d'un récépissé ou d'une attestation de caution personnelle et solidaire délivrée par un établissement bancaire.",
          "Vérifiez l'intitulé exact du marché, la référence, le montant et la durée de validité : une erreur sur l'un de ces éléments peut entraîner le rejet de l'offre." ] },
        { h: "Les pièces à contrôler systématiquement", p: [], list: [
          "Déclaration sur l'honneur dûment signée",
          "Pouvoirs du signataire (statuts, procès-verbal, délégation)",
          "Caution provisoire conforme (montant, référence, validité)",
          "Convention de groupement, le cas échéant",
          "Attestations fiscales et sociales en cours de validité lorsqu'elles sont demandées"
        ] },
        { h: "La bonne pratique", p: [
          "Tenez un dossier administratif « permanent » à jour (attestations, statuts, pouvoirs, accréditations) et faites relire chaque dossier par une seconde personne avant le dépôt." ],
          callout: "La liste exacte des pièces dépend de chaque consultation : le règlement de consultation fait toujours foi." }
      ] },
    { slug: "erreurs-offre-audit-expertise", cat: "Conseils pratiques", minutes: 6, art: "list",
      titre: "10 erreurs qui font perdre un appel d'offres d'audit ou d'expertise",
      extrait: "Méthodologie générique, CV non conformes, portée d'accréditation inadaptée… les erreurs les plus fréquentes.",
      sections: [
        { h: "Les erreurs administratives", p: [], list: [
          "1. Caution provisoire avec une mauvaise référence ou un montant erroné",
          "2. Pouvoirs du signataire absents ou expirés",
          "3. Pièce placée dans le mauvais dossier (administratif / technique / financier)"
        ] },
        { h: "Les erreurs techniques", p: [], list: [
          "4. Note méthodologique « copier-coller » sans lien avec le CPS",
          "5. CV d'auditeurs sans les qualifications exigées (Lead Auditor, secteur)",
          "6. Portée d'accréditation qui ne couvre pas les essais ou grandeurs demandés",
          "7. Références non justifiées par des attestations",
          "8. Nombre de jours-auditeur sous-estimé par rapport au périmètre"
        ] },
        { h: "Les erreurs financières", p: [], list: [
          "9. Incohérence entre le bordereau des prix et le détail estimatif",
          "10. Offre anormalement basse non justifiée"
        ] },
        { h: "Comment les éviter", p: [
          "Utilisez une check-list par consultation, faites relire l'offre par un tiers et gardez une bibliothèque de méthodologies par type de mission, adaptées à chaque fois au cahier des charges." ] }
      ] },
    { slug: "veille-appels-offres-audit", cat: "Veille", minutes: 4, art: "search",
      titre: "Organiser sa veille d'appels d'offres par domaine, norme et région",
      extrait: "Paramétrer des alertes utiles, éviter le bruit et ne plus rater une mission adaptée à vos accréditations.",
      sections: [
        { h: "Partir de vos compétences", p: [
          "La meilleure veille part de ce que vous savez faire et de ce que vous pouvez prouver : vos accréditations, vos référentiels et vos zones d'intervention. Créez une alerte par couple « domaine × région » plutôt qu'une alerte très large." ] },
        { h: "Utiliser les bons mots-clés", p: [
          "Les acheteurs n'utilisent pas toujours le vocabulaire des auditeurs. Pensez aux synonymes :" ],
          list: ["« contrôle réglementaire », « vérification périodique », « inspection »", "« étalonnage », « vérification métrologique », « métrologie »", "« diagnostic », « expertise », « évaluation »"] },
        { h: "Fixer un rythme", p: [
          "Une revue quotidienne des nouvelles opportunités (cinq minutes) et une revue hebdomadaire des marchés suivis (reports, rectificatifs, résultats) suffisent pour la plupart des cabinets." ] }
      ] },
    { slug: "groupement-sous-traitance", cat: "Partenariats", minutes: 5, art: "people",
      titre: "Groupement ou sous-traitance : répondre à plusieurs à un marché d'expertise",
      extrait: "Accréditation manquante, références insuffisantes, mission pluridisciplinaire : comment s'associer.",
      sections: [
        { h: "Pourquoi s'associer ?", p: [
          "Les marchés d'audit et d'expertise combinent souvent plusieurs compétences : un audit énergétique avec un volet fluides, un contrôle qualité de travaux avec un laboratoire accrédité, une certification avec un accompagnement préalable." ] },
        { h: "Groupement conjoint ou solidaire", p: [
          "Dans un groupement conjoint, chaque membre s'engage sur sa part de prestations ; dans un groupement solidaire, chacun s'engage sur la totalité du marché. Le mandataire représente le groupement auprès de l'acheteur. La convention de groupement précise la répartition des prestations." ] },
        { h: "La sous-traitance", p: [
          "Le titulaire reste seul responsable vis-à-vis de l'acheteur. Vérifiez si le cahier des charges limite la part sous-traitable ou exige de déclarer les sous-traitants." ],
          callout: "Les annonces de partenariat QualiMarchés permettent de trouver un laboratoire, un auditeur ou un expert pour compléter votre offre." }
      ] }
  ];

  const faq = [
    ["Quelles opportunités trouve-t-on sur QualiMarchés ?", "Uniquement des missions qui concernent les cabinets d'audit qualité, de contrôle et d'expertise : audits et certifications ISO, contrôles réglementaires, inspections, étalonnage, essais en laboratoire, audits HSE et énergétiques, expertises et accompagnement qualité. Appels d'offres publics, bons de commande et consultations privées sont réunis."],
    ["L'inscription est-elle gratuite ?", "Oui. La création d'un compte, la recherche et la consultation des opportunités sont gratuites. Certaines fonctionnalités avancées (nombre d'alertes, lecture du DCE, suivi des résultats) peuvent dépendre de votre offre."],
    ["D'où proviennent les données ?", "Des portails et publications officiels des acheteurs publics, ainsi que des consultations privées transmises par les donneurs d'ordres. Chaque fiche renvoie vers la source et les documents officiels font toujours foi."],
    ["Comment créer une alerte ?", "Lancez une recherche avec vos critères (domaine, norme, région, budget), puis cliquez sur « Créer une alerte ». Vous recevez un récapitulatif par e-mail selon la fréquence choisie."],
    ["Qu'est-ce que la lecture du DCE ?", "Une liste structurée des pièces à fournir (administratives, techniques, financières), générée à partir du type de mission et à cocher au fil de votre préparation. Elle ne remplace pas la lecture du règlement de consultation."],
    ["Puis-je publier une annonce de partenariat ?", "Oui, gratuitement. Les annonces (recherche de laboratoire, d'auditeurs, de partenaires de groupement) sont vérifiées avant publication."],
    ["Vous pouvez m'aider à préparer ma soumission ?", "Oui. Notre équipe peut vous accompagner sur l'analyse du dossier, la préparation des pièces et le dépôt. Contactez-nous via WhatsApp ou par e-mail."],
    ["Mes données sont-elles protégées ?", "Vos informations d'entreprise et vos recherches restent confidentielles et ne sont jamais partagées avec les acheteurs ou d'autres utilisateurs sans votre accord."]
  ];

  return { domaines, normes, sources, types, regions, regionOf, opportunites, piecesTechniques, annonces, guides, faq };
})();

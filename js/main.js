/* ============================================
   NORTHTECH ENGINEERING — MAIN.JS v1.0
   ============================================ */

/* === TRANSLATIONS === */
const T = {
  fr: {
    nav_services: 'Services',
    nav_about:    'À propos',
    nav_contact:  'Contact',

    hero_badge:  'Ingénierie électrique certifiée',
    hero_cta1:   'Parlons de votre projet',
    hero_cta2:   'Nos services',



    prob_tag:   'Vous vous reconnaissez ?',
    prob_title: 'Les problèmes que nous résolvons',
    prob_desc:  "Si l'un de ces défis vous est familier, NorthTech est le bon partenaire pour y répondre.",
    prob1: "Réduire les risques d'arc flash dans vos installations industrielles",
    prob2: 'Assurer la conformité CSA Z462, NFPA 70E et IEEE 1584',
    prob3: 'Améliorer la coordination et la sélectivité des protections',
    prob4: 'Mettre à jour vos études électriques après des modifications du réseau',
    prob5: "Calculer les courants de court-circuit pour le bon dimensionnement de l'appareillage",
    prob6: "Diagnostiquer les perturbations de qualité de l'énergie électrique — harmoniques",

    s1_title: 'Étude de court-circuit',
    s1_desc:  "Calcul des courants de défaut symétriques et asymétriques (méthode des impédances de séquence), vérification du pouvoir de coupure (Icu/Ics) des disjoncteurs, fusibles et switchgear — conforme IEEE Std 242 (Buff Book) et IEC 60909.",
    s2_title: 'Coordination des protections',
    s2_desc:  "Étude de sélectivité et de discrimination (ampèremétrique, chronométrique, logique) avec tracé des courbes TCC. Paramétrage des relais de protection conforme IEEE Std 242 et ANSI/IEEE Std 1015 (Blue Book).",
    s3_title: 'Étude arc flash',
    s3_desc:  "Calcul de l'énergie incidente (cal/cm²) par la méthode IEEE 1584-2018, détermination des distances de protection (arc flash boundary, restricted approach), catégories EPI et étiquettes réglementaires conformes NFPA 70E et CSA Z462.",
    s4_title: 'Schémas unifilaires',
    s4_desc:  "Relevé terrain et génération de SLD conformes ANSI/IEEE Std 315. Livrables en SVG, PDF et AutoCAD DWG.",
    s5_title: 'Écoulement de puissance',
    s5_desc:  "Basée sur les normes IEEE 399 et CSA C22.1, nous validons la charge actuelle, les chutes de tension et les surcharges des transformateurs et équipements avec ETAP / EasyPower. Ce service vous permettra de connaître l'état actuel de votre réseau et la capacité disponible pour de futurs ajouts et charges.",
    s6_title: 'Analyse harmonique',
    s6_desc:  "Basée sur la norme IEEE 519, nous évaluons la distorsion harmonique (THD/TDD), la conformité aux limites et les solutions de filtrage avec ETAP, EasyPower et PSCAD.",

    s7_title: 'Collecte de données terrain',
    s7_desc:  "Inventaire des actifs électriques, relevé des plaques signalétiques et mesures sur site via outils numériques, pour alimenter vos études et schémas unifilaires.",

    s8_title: "Gestion des actifs électriques",
    s8_desc:  "Registre numérique de vos équipements (transformateurs, disjoncteurs, tableaux), suivi de leur état de santé, planification de la maintenance préventive et rapports de conformité — pour maximiser la durée de vie de votre infrastructure.",

    s9_title: "Études électriques — Sous-stations HT/MT et MT/BT",
    s9_desc:  "Études électriques des sous-stations haute, moyenne et basse tension : court-circuit, coordination des protections, arc flash et écoulement de puissance.",

    s10_title: "Étude de surtension transitoire",
    s10_desc:  "Simulation des surtensions de manœuvre et de foudre pour valider la coordination des parafoudres et la tenue diélectrique des équipements — conforme IEEE C62.41 et IEC 62271.",

    badge_required: 'Obligation légale',

    about_tag:    'Notre différence',
    about_title:  'Pourquoi choisir NorthTech ?',
    about1_title: 'Rigueur normative',
    about1_desc:  'Chaque étude respecte strictement les normes CSA, NFPA, IEEE et CEI en vigueur. Aucun compromis.',
    about2_title: 'Expertise terrain',
    about2_desc:  'Relevé terrain et études sous un même toit — aucune sous-traitance, données maîtrisées de bout en bout.',
    about3_title: 'Livraison rapide',
    about3_desc:  "Outils de modélisation modernes (ETAP, PSCAD, EasyPower) et processus structurés, pour des délais maîtrisés sans compromis sur la qualité.",
    about4_title: 'Bilingue FR · EN',
    about4_desc:  "Service d'ingénierie et expertise technique bilingue, en français et en anglais.",

    gallery_tag:   'Sur le terrain',
    gallery_title: 'Notre expertise en infrastructure électrique',
    gallery_desc:  "De la sous-station à l'armoire de distribution, nous intervenons directement sur les équipements pour des relevés précis et des études fiables.",
    gallery5_caption: "Réseaux de transport d'électricité",
    gallery7_caption: "Études électriques — Sous-stations HT/MT et MT/BT",
    gallery8_caption: "Inspection et gestion des actifs électriques",

    markets_tag:   'Couverture nationale',
    markets_desc:  "NorthTech dessert le marché canadien d'un bout à l'autre du pays, avec une expertise locale et une connaissance approfondie des normes CSA.",

    contact_tag:    'Contactez-nous',
    contact_title:  "Des services d'ingénierie électrique sur lesquels vous pouvez compter",
    contact_desc:   "Peu importe votre projet — étude, relevé terrain ou schéma unifilaire — NorthTech est là pour répondre à vos questions et vous accompagner. Parlez à un ingénieur dès aujourd'hui.",
    contact_remote: 'Service à distance disponible',

    form_name:           'Nom complet *',
    form_company:        'Entreprise',
    form_email:          'Courriel *',
    form_country:        'Pays *',
    form_country_ph:     '-- Sélectionner --',
    form_country_other:  'Autre / Other',
    form_service:        'Service demandé *',
    form_service_ph:     '-- Sélectionner un service --',
    form_relay:          'Programmation de relais de protection',
    form_consult:        'Consultation technique',
    form_package:        'Forfait complet',
    pricing_tag:         'Tarification',
    pricing_title:       'Estimations — marché canadien 2027',
    pricing_desc:        'Le forfait arc flash complet inclut : relevé terrain, modélisation, court-circuit (IEEE/IEC), coordination (TCC), énergie incidente IEEE 1584-2018, SLD mis à jour et étiquettes réglementaires NFPA 70E / CSA Z462. Fourchette indicative ±15%.',
    pricing_from:        'À partir de',
    pricing_cta:         'Obtenir un devis',
    pricing_quote:       'Devis personnalisé',
    pricing_popular:     'Le plus demandé',
    p1_tag:              'Petit commercial',
    p1_nodes:            "Jusqu'à 50 équipements",
    p1_range:            '- 8 000 $',
    p2_tag:              'Industriel moyen et grand',
    p2_nodes:            '51 à 150 équipements',
    p2_range:            '- 25 000 $',
    p3_tag:              'Complexe / Multi-sites',
    p3_nodes:            'Plus de 150 équipements ou plusieurs sites',
    p3_range:            'et plus',
    p_i1:                'Relevé terrain & modélisation ETAP / SKM / EasyPower',
    p_i2:                'Calcul court-circuit (IEEE Std 242 / IEC 60909)',
    p_i3:                'Coordination des protections — courbes TCC',
    p_i4:                'Énergie incidente IEEE 1584-2018',
    p_i5:                'SLD mis à jour (AutoCAD DWG / PDF)',
    p_i6:                'Étiquettes arc flash (ANSI Z535.4)',
    p_i7:                'Rapport signé par un ingénieur (P.Eng./ing.) + 1 révision',
    pricing_note2:       'Mise à jour d\'étude existante : économie de ~30%',
    pricing_note3:       'SLD existant et à jour : réduction de 25–30% du coût',
    form_message:        'Message / Description du projet',
    cta_consult_title:   'Consultation gratuite',
    cta_consult_desc:    'Échangez avec un ingénieur NorthTech sur votre projet — sans frais ni engagement. Réponse garantie sous 24h ouvrables.',
    cta_consult_btn:     'Demander une consultation',
    cta_quote_title:     'Demande de devis',
    cta_quote_desc:      'Obtenez une estimation personnalisée basée sur vos équipements, la taille de votre réseau et les normes applicables à votre secteur.',
    cta_quote_btn:       'Obtenir un devis',
    form_submit:         'Envoyer la demande',
    form_note:           'Réponse garantie sous 24h ouvrables',
    form_privacy:        'Vos renseignements servent uniquement à traiter votre demande et à en assurer le suivi. <a href="confidentialite/">Politique de confidentialité</a>',
    footer_privacy:      'Politique de confidentialité',
    form_success:        'Demande envoyée ! Nous vous répondons sous 24h.',
    form_error:          "Votre demande n'a pas pu être envoyée. Vos informations sont conservées : réessayez, ou écrivez-nous à <a href=\"mailto:info@northtechconsulting.ca\">info@northtechconsulting.ca</a>.",

    footer_tagline:      "Think Beyond. Design Excellence.",
    footer_col_services: 'Services',
    footer_col_markets:  'Marchés',
    footer_copy:         '© {year} NorthTech Engineering Inc. Tous droits réservés.',
    footer_legal:        'NorthTech Ingénierie Inc. (Québec) · northtechconsulting.ca',

    hero_tagline: "Ingénierie électrique et services terrain · Canada",
    hero_title: "Votre installation électrique, <em>en toute confiance.</em>",
    hero_sub: "Nous étudions, vérifions et documentons vos installations pour qu'elles restent sécuritaires, conformes et fiables, année après année.",
    nav_process: "Méthode",
    nav_pricing: "Tarifs",
    skip: "Aller au contenu",
    fact1_n: "8",
    fact1: "types d'études de réseau",
    fact2_n: "6",
    fact2: "services sur le terrain",
    fact3_n: "24 h",
    fact3: "ouvrables pour vous répondre",
    fact4_n: "FR · EN",
    fact4: "service complet en deux langues",
    hs1_t: "Études d'arc électrique",
    hs1_d: "L'énergie en jeu, les EPI requis et les étiquettes à poser.",
    hs2_t: "Schémas unifilaires",
    hs2_d: "Le plan à jour de votre installation, livré en DWG et PDF.",
    hs3_t: "Inspection thermographique",
    hs3_d: "Nous repérons les points chauds avant la panne, sans interrompre vos activités.",
    hs4_t: "Études de réseau",
    hs4_d: "Court-circuit, coordination des protections et harmoniques.",
    services_tag: "Services",
    services_title: "Une expertise qui vous accompagne pour des installations conformes et sécuritaires",
    services_desc: "Des études pour savoir où vous en êtes, et des interventions sur place pour y remédier. Chaque carte montre le type de résultat que vous recevez.",
    fam1_title: "Étudier et concevoir",
    fam1_desc: "Nos ingénieurs modélisent votre réseau et produisent les études dont vos équipes, vos assureurs et les autorités ont besoin.",
    fam2_title: "Intervenir sur place",
    fam2_desc: "Nous nous déplaçons pour relever, inspecter, entretenir et remettre en service vos équipements.",
    fam_software: "Réalisé avec ETAP, SKM Power Tools, PSCAD et EasyPower. Les valeurs affichées sont des exemples illustratifs.",
    more: "Voir le détail",
    ask: "Demander cette étude",
    s1_short: "Le courant maximal qu'un défaut peut atteindre, comparé à ce que vos équipements peuvent réellement interrompre.",
    s2_short: "En cas de défaut, seul l'appareil le plus proche doit déclencher. Nous réglons vos protections pour garder le reste en service.",
    s3_short: "Nous évaluons le risque d'arc électrique et calculons l'énergie incidente libérée devant chaque équipement en cas de défaut. Nous fournissons les distances de sécurité, les EPI requis et les étiquettes à apposer, afin d'assurer la protection des travailleurs et la conformité aux normes CSA Z462 et NFPA 70E.",
    s4_short: "La carte à jour de votre installation, relevée sur place et livrée en DWG, PDF et SVG.",
    s5_short: "Basée sur les normes IEEE 399 et CSA C22.1, nous validons la charge actuelle, les chutes de tension et les surcharges des transformateurs et équipements avec ETAP / EasyPower. Ce service vous permettra de connaître l'état actuel de votre réseau et la capacité disponible pour de futurs ajouts et charges.",
    s6_short: "Basée sur la norme IEEE 519, nous évaluons la distorsion harmonique (THD/TDD), la conformité aux limites et les solutions de filtrage avec ETAP, EasyPower et PSCAD.",
    s9_short: "Lors d'un défaut, le sol lui-même monte en tension. Nous vérifions que votre mise à la terre protège les personnes.",
    s10_short: "Foudre et manœuvres créent des pointes de tension. Nous validons que vos parafoudres les arrêtent à temps.",
    s7_short: "Plaques signalétiques, câbles, réglages : nous relevons l'état réel de votre installation, prêt à alimenter vos études.",
    s8_short: "Un registre numérique de vos équipements, leur état et la prochaine intervention à prévoir.",
    s11_title: "Maintenance préventive",
    s11_desc: "Nettoyage, serrage des raccords et essais planifiés des disjoncteurs et transformateurs, pour prévenir les pannes plutôt que les subir.",
    s12_title: "Thermographie infrarouge",
    s12_desc: "Une caméra thermique repère les raccords qui surchauffent, sans interrompre vos activités.",
    s13_title: "Mise en service et essais",
    s13_desc: "Câblage vérifié et protections testées avant la première mise sous tension.",
    s14_title: "Dépannage",
    s14_desc: "Un déclenchement inexpliqué ? Nous trouvons la cause, sécurisons l'installation et proposons une solution durable.",
    iec: "CEI 60909",
    arc_s: "0,50 s",
    arc_label: "Temps d'élimination du défaut",
    arc_unit: "cal/cm² d'énergie incidente",
    arc_try: "Glissez pour augmenter ou réduire l'arc",
    arc_hint: "Calculé selon IEEE 1584-2018 : 600 V, 12 kA, électrodes verticales en boîtier (VCB), écart de 25 mm. Exemple illustratif.",
    lb_warn: "AVERTISSEMENT",
    lb_danger: "DANGER",
    lb_sub: "Danger d'arc électrique et de choc",
    lb_arc: "Danger d'arc électrique",
    lb_shock: "Danger de choc",
    lb_e: "Énergie",
    lb_d: "Distance",
    lb_b: "Périmètre",
    lb_v: "Tension",
    lb_l: "Accès limité",
    lb_r: "Accès restreint",
    lb_m1: "1,0 m",
    lb_m2: "0,3 m",
    lb_ex: "Exemple d'étiquette, relié au curseur",
    fl_title: "Énergie incidente qui se dégage devant un panneau électrique lors d'un arc",
    fl_limit: "Périmètre d'arc électrique (1,2 cal/cm²) :",
    arc_l0: "Sous le seuil de brûlure au 2<sup>e</sup> degré (1,2 cal/cm²)",
    arc_l1: "Vêtements cotés arc d'au moins 8 cal/cm²",
    arc_l2: "Vêtements cotés arc d'au moins 25 cal/cm²",
    arc_l3: "Vêtements cotés arc d'au moins 40 cal/cm²",
    arc_l4: "Au-delà de 40 cal/cm² : recommandé de ne pas travailler sous tension",
    a_eq: "Équipement",
    a_state: "État",
    a_next: "Prochaine étape",
    a_1: "Transformateur T1",
    a_2: "Disjoncteur principal",
    a_3: "Panneau P-3",
    a_ok: "Bon",
    a_watch: "À surveiller",
    a_fix: "À remplacer",
    a_n1: "Analyse d'huile",
    a_n2: "Essai de déclenchement",
    a_n3: "Commande en cours",
    n_2: "Puissance",
    n_3: "Tension",
    n_z: "5,75 %",
    c_12: "1,2",
    n_4: "Impédance",
    n_done: "Relevé validé",
    n_title: "Plaque signalétique · T1",
    c_001: "0,01",
    c_01: "0,1",
    c_margin: "Marge de sélectivité",
    c_feeder: "Départ",
    c_main: "Principal",
    c_ka: "Courant (kA)",
    c_s: "Temps (s)",
    c_b1: "Tableau 600 V",
    c_b2: "CCM-1",
    c_b3: "Panneau P-3",
    c_rating: "Trait doré : pouvoir de coupure",
    c_exceeds: "P-3 dépasse sa capacité : à remplacer",
    c_t1: "T1 · 25 kV / 600 V",
    c_src: "Source",
    c_end: "Bout de ligne",
    c_band: "Zone admissible ±5 %",
    c_vpct: "Tension (%)",
    c_hd: "Distorsion (%) par rang",
    c_hl: "Trait doré : limite",
    c_grid: "Grille de terre",
    c_step: "Tension de pas",
    c_pot: "Potentiel de surface",
    c_bil: "Tenue de l'isolation",
    c_noarr: "Sans parafoudre",
    c_arr: "Avec parafoudre",
    c_us: "Temps (µs)",
    pr_tag: "Notre méthode",
    pr_title: "De la première visite au rapport final, en quatre étapes.",
    pr_desc: "Une étude fiable commence sur le terrain, pas dans un logiciel.",
    pr1_t: "Collecte des données",
    pr1_d: "Nous relevons plaques, câbles et réglages. Ce qui n'existe pas sur papier, nous allons le vérifier sur place.",
    pr2_t: "Modélisation du réseau",
    pr2_d: "Votre installation est reproduite dans un modèle de calcul pour tester des scénarios sans y toucher.",
    pr3_t: "Exécution des analyses",
    pr3_d: "Courants de défaut, calibres, sélectivité et énergie incidente. Un ingénieur révise chaque résultat.",
    pr4_t: "Recommandations",
    pr4_d: "Un rapport clair : constats, correctifs classés par priorité, réglages à appliquer et étiquettes à poser.",
    sec1: "Postes de distribution",
    sec2: "Sites industriels et miniers",
    sec3: "Parcs éoliens et solaires",
    sec4: "Réseaux municipaux",
    sec5: "Sites éloignés et nordiques",
    sec6: "Centres de données",
    markets_title: "Partout où une installation doit rester sécuritaire et fiable.",
    mk_norms: "Normes de référence",
    nm1: "Sécurité en matière d'électricité au travail",
    nm2: "Code canadien de l'électricité",
    nm3: "Code de construction du Québec, électricité",
    nm4: "Calcul de l'arc électrique",
    nm5: "Sécurité électrique au travail",
    nm6: "Courants de court-circuit",
    nm7: "Limites harmoniques",
    nm8: "Symboles des schémas",
    faq_tag: "Questions fréquentes",
    faq_title: "Ce qu'on nous demande le plus souvent.",
    fq1: "Qu'est-ce qu'une étude de réseau électrique ?",
    fa1: "C'est un portrait chiffré de votre installation. Nous la reproduisons dans un modèle, puis simulons un défaut, une surcharge ou un arc électrique. Vous savez si vos disjoncteurs peuvent interrompre un défaut, si un déclenchement restera limité à un seul secteur et quelle protection porter devant chaque panneau.",
    fq2: "À quelle fréquence mettre à jour une étude d'arc électrique ?",
    fa2: "Après tout changement important du réseau, et au moins tous les cinq ans. Une étude antérieure à IEEE 1584-2018 mérite d'être refaite.",
    fq3: "Quelles informations faut-il fournir pour démarrer ?",
    fa3: "Un schéma unifilaire, même ancien, les études précédentes et une liste de vos panneaux suffisent pour une première estimation. Si vous n'avez rien de tout cela, nous le relevons sur place.",
    fq4: "Que contient le rapport final ?",
    fa4: "Les constats, les correctifs classés par priorité, les réglages recommandés, le schéma unifilaire à jour et les étiquettes d'arc électrique, avec une ronde de révision incluse.",
    sample_report: 'Voir un exemple de rapport',
    svc_page_link: 'Page du service',
    sp_home: 'Accueil', sp_contact: 'Demander un devis', sp_sample: 'Exemple de rapport (PDF)',
    sp_standards: 'Normes de référence', sp_deliverables: 'Ce que vous recevez',
    sp_process: 'Notre méthode', sp_faq: 'Questions fréquentes',
    sp_area: "Sur place et à distance partout au Canada, en français et en anglais.",
    sp_cta_title: 'Parlons de votre installation',
    sp_cta_desc: "Envoyez-nous votre schéma unifilaire ou une photo de plaque signalétique : un ingénieur vous répond sous 24 h ouvrables.",
    sp_p1t: 'Collecte des données', sp_p1d: "Relevé terrain des plaques, câbles, réglages et protections, ou revue de vos documents existants.",
    sp_p2t: 'Modélisation', sp_p2d: "Votre réseau est reproduit dans ETAP, SKM ou EasyPower et validé contre les données terrain.",
    sp_p3t: 'Analyses', sp_p3d: "Calculs selon les normes applicables, révisés par un ingénieur avant émission.",
    sp_p4t: 'Rapport et recommandations', sp_p4d: "Rapport signé par un ingénieur (P.Eng./ing.), correctifs classés par priorité et une ronde de révision incluse.",
    af_tag: 'Étude arc flash · Partout au Canada',
    af_title: "Étude arc flash conforme CSA Z462",
    af_intro: "Des centaines d'études arc flash, de court-circuit et de coordination réalisées : nous évaluons le risque d'arc électrique et calculons l'énergie incidente libérée devant chaque équipement en cas de défaut, puis fournissons les distances de sécurité, les EPI requis et les étiquettes à apposer, afin d'assurer la protection des travailleurs et la conformité aux normes CSA Z462, NFPA 70E et IEEE 1584-2018.",
    af_norms: "Nous appliquons les éditions les plus récentes de ces normes.",
    af_d1: "Énergie incidente (cal/cm²) par équipement, méthode IEEE 1584-2018",
    af_d2: "Limite d'arc flash et distances d'approche (limitée et restreinte)",
    af_d3: "Catégories d'EPI selon CSA Z462 / NFPA 70E",
    af_d4: "Étiquettes d'avertissement prêtes à poser sur chaque panneau",
    af_d5: "Recommandations pour réduire l'énergie incidente (réglages, fusibles, modes maintenance)",
    af_d6: "Schéma unifilaire à jour et rapport signé (P.Eng./ing.)",
    af_q1: "À quelle fréquence faut-il refaire l'étude arc flash ?",
    af_a1: "CSA Z462 et NFPA 70E exigent une revue au moins tous les cinq ans, et après tout changement important : nouveau transformateur, modification du réseau du distributeur, ajout de charges ou de protections. Une étude antérieure à IEEE 1584-2018 mérite d'être refaite.",
    af_q2: "L'étude est-elle obligatoire au Canada ?",
    af_a2: "L'employeur doit évaluer les risques électriques et protéger ses travailleurs : CSA Z462 est la référence canadienne en sécurité électrique au travail, appliquée avec le Code canadien de l'électricité (CSA C22.1) et les exigences provinciales en santé et sécurité, en Ontario comme au Québec.",
    af_q3: "Que faut-il fournir pour démarrer ?",
    af_a3: "Un schéma unifilaire même ancien, l'étude précédente et la liste de vos panneaux suffisent pour une estimation. Sans documents, nous relevons tout sur place, partout au Canada.",
    cc_tag: 'Court-circuit et coordination · Partout au Canada',
    cc_title: "Étude de court-circuit et coordination des protections",
    cc_intro: "Nous vérifions que chaque disjoncteur et fusible peut interrompre le courant de défaut maximal, puis nous réglons les protections pour qu'un défaut ne déclenche que l'appareil le plus proche — le reste de votre installation demeure en service.",
    cc_d1: "Courants de défaut symétriques et asymétriques (IEC 60909 / IEEE 242)",
    cc_d2: "Vérification du pouvoir de coupure (Icu/Ics) de chaque appareil",
    cc_d3: "Courbes temps-courant (TCC) et marges de sélectivité",
    cc_d4: "Réglages recommandés des relais et déclencheurs électroniques",
    cc_d5: "Liste des équipements à remplacer ou à rehausser, par priorité",
    cc_d6: "Rapport signé (P.Eng./ing.) avec modèle de calcul documenté",
    cc_q1: "Pourquoi coordonner les protections ?",
    cc_a1: "Sans coordination, un défaut local peut déclencher le disjoncteur principal et arrêter toute l'installation. Une sélectivité vérifiée limite l'interruption au seul circuit en défaut et réduit les temps d'arrêt.",
    cc_q2: "Quand refaire l'étude de court-circuit ?",
    cc_a2: "Après un changement de transformateur, une hausse du courant de défaut du distributeur, l'ajout de moteurs ou de génération, ou lors de la revue quinquennale prévue par CSA Z462 pour l'arc flash, puisque les deux études partagent le même modèle.",
    cc_q3: "Quels logiciels utilisez-vous ?",
    cc_a3: "ETAP, SKM et EasyPower selon le mandat, avec des courbes TCC lisibles jointes au rapport pour vos équipes de maintenance.",
    lf_tag: "Écoulement de puissance · Partout au Canada",
    lf_title: "Étude d'écoulement de puissance",
    lf_intro: "Nous calculons les tensions et la charge de chaque transformateur, câble et tableau de votre réseau. Vous savez ce qui est surchargé aujourd'hui et quelle capacité il vous reste pour ajouter des équipements.",
    lf_d1: "Profil de tension à chaque niveau du réseau",
    lf_d2: "Taux de charge des transformateurs et des câbles",
    lf_d3: "Facteur de puissance par nœud",
    lf_d4: "Liste des équipements surchargés, par priorité",
    lf_d5: "Capacité disponible pour de futures charges",
    lf_d6: "Recommandations : réglage de prises, condensateurs, répartition des charges",
    lf_q1: "Quand faut-il une étude d'écoulement de puissance ?",
    lf_a1: "Avant d'ajouter une charge importante (moteurs, variateurs, centre de données), d'intégrer de l'énergie renouvelable ou d'agrandir le réseau, et quand vous observez des problèmes de tension.",
    lf_q2: "Peut-on simuler un projet avant de le réaliser ?",
    lf_a2: "Oui. Une fois votre réseau modélisé, nous comparons l'état actuel et le scénario prévu. Vous voyez si vos équipements suffisent avant d'acheter ou de construire.",
    lf_q3: "Peut-on la combiner avec d'autres études ?",
    lf_a3: "Oui. Le même modèle sert aux études de court-circuit, de coordination et d'arc flash, ce qui évite de refaire la collecte de données.",
    ha_tag: "Analyse harmonique · Partout au Canada",
    ha_title: "Analyse harmonique et qualité de l'énergie",
    ha_intro: "Les variateurs de vitesse et l'électronique de puissance déforment le courant : transformateurs qui chauffent, disjoncteurs qui déclenchent sans raison apparente. Nous mesurons cette distorsion, la comparons aux limites IEEE 519 et proposons la solution adaptée.",
    ha_d1: "Mesures sur place avec un analyseur de qualité d'énergie",
    ha_d2: "Distorsion en tension et en courant (THD et TDD)",
    ha_d3: "Comparaison aux limites de la norme IEEE 519",
    ha_d4: "Identification des charges qui causent les harmoniques",
    ha_d5: "Simulation de différents scénarios de charge",
    ha_d6: "Solutions de filtrage recommandées, par priorité",
    ha_q1: "Quels sont les signes d'un problème d'harmoniques ?",
    ha_a1: "Transformateurs et câbles qui surchauffent, disjoncteurs qui déclenchent sans cause apparente, équipements électroniques perturbés et pertes d'énergie plus élevées.",
    ha_q2: "Comment mesurez-vous les harmoniques ?",
    ha_a2: "Nous installons des analyseurs de qualité d'énergie sur place, puis nous modélisons votre réseau dans ETAP ou EasyPower pour simuler différents scénarios de charge.",
    ha_q3: "Quelles solutions existent ?",
    ha_a3: "Filtres passifs ou actifs, réactances de ligne pour les variateurs, transformateurs zig-zag ou isolation des charges en cause. Le choix dépend des mesures et de votre réseau.",
    sld_tag: 'Schéma unifilaire · Partout au Canada',
    sld_title: "Schémas unifilaires à jour, relevés sur le terrain",
    sld_intro: "Le schéma unifilaire est la carte de votre installation : sans lui, aucune étude n'est fiable. Nous relevons vos équipements sur place et livrons un schéma clair, conforme et facile à maintenir.",
    sld_d1: "Relevé terrain complet : transformateurs, disjoncteurs, câbles, relais",
    sld_d2: "Schéma unifilaire conforme ANSI/IEEE Std 315",
    sld_d3: "Livrables en PDF et AutoCAD DWG modifiable",
    sld_d4: "Registre des équipements avec plaques signalétiques",
    sld_d5: "Base prête pour les études arc flash, court-circuit et coordination",
    sld_d6: "Mise à jour après travaux, à partir de vos plans marqués",
    sld_q1: "Pourquoi un schéma à jour est-il exigé ?",
    sld_a1: "CSA Z462 demande une documentation à jour de l'installation pour évaluer les risques et former les travailleurs. Un schéma exact est aussi la première pièce demandée par les assureurs et les autorités.",
    sld_q2: "Nous n'avons aucun plan, pouvez-vous partir de zéro ?",
    sld_a2: "Oui. Nous relevons les plaques signalétiques et le câblage sur place, partout au Canada, puis nous dessinons le schéma complet.",
    sld_q3: "Dans quels formats livrez-vous ?",
    sld_a3: "PDF pour diffusion et DWG modifiable pour vos équipes, avec les calibres, réglages et courants de défaut annotés au besoin.",

  },
  en: {
    nav_services: 'Services',
    nav_about:    'About',
    nav_contact:  'Contact',

    hero_badge: 'Certified electrical engineering',
    hero_cta1:  "Let's Talk About Your Project",
    hero_cta2:  'Our Services',



    prob_tag:   'Sound familiar?',
    prob_title: 'Problems we solve',
    prob_desc:  'If any of these challenges apply to you, NorthTech is the right partner.',
    prob1: 'Reduce arc flash hazards in industrial facilities',
    prob2: 'Ensure CSA Z462, NFPA 70E and IEEE 1584 compliance',
    prob3: 'Improve protection coordination and selectivity',
    prob4: 'Update outdated electrical studies after system changes',
    prob5: 'Calculate short-circuit currents for proper equipment sizing',
    prob6: 'Diagnose power quality disturbances — harmonics',

    s1_title: 'Short Circuit Study',
    s1_desc:  'Calculate maximum fault currents and verify equipment ratings (breakers, fuses, switchgear) per IEEE 1584 and IEC 60909.',
    s2_title: 'Protective Device Coordination',
    s2_desc:  'Analyze protection selectivity to ensure minimum power interruption during electrical faults.',
    s3_title: 'Arc Flash Study',
    s3_desc:  'Calculate incident energy (cal/cm²), arc flash boundary, required PPE categories, and generate NFPA 70E / CSA Z462 compliant warning labels.',
    s4_title: 'Single-Line Diagrams',
    s4_desc:  'Field survey and SLD generation compliant with ANSI/IEEE Std 315. Deliverables in SVG, PDF, and AutoCAD DWG.',
    s5_title: 'Load Flow Analysis',
    s5_desc:  'Based on IEEE 399 and CSA C22.1 standards, we validate current loading, voltage drops and overloads of transformers and equipment using ETAP / EasyPower. This service will allow you to know the current condition of your network and the capacity available for future additions and loads.',
    s6_title: 'Harmonic Analysis',
    s6_desc:  'Based on the IEEE 519 standard, we assess harmonic distortion (THD/TDD), compliance with limits and filtering solutions using ETAP, EasyPower and PSCAD.',

    s7_title: 'Field Data Collection',
    s7_desc:  'On-site inventory of electrical assets, nameplate data collection, and field measurements via digital tools — feeding directly into your studies and single-line diagrams.',

    s8_title: 'Electrical Asset Management',
    s8_desc:  'Digital registry of your electrical equipment (transformers, breakers, switchgear, panels), condition tracking, preventive maintenance scheduling, and compliance reporting — to maximize the lifespan of your infrastructure.',

    s9_title: "Electrical studies — HV/MV and MV/LV substations",
    s9_desc:  "Electrical studies for high-, medium- and low-voltage substations: short circuit, protection coordination, arc flash and load flow.",

    s10_title: 'Transient Voltage Study',
    s10_desc:  'Simulate switching and lightning surges to validate surge arrester coordination and equipment dielectric withstand — compliant with IEEE C62.41 and IEC 62271.',

    badge_required: 'Legal requirement',

    about_tag:    'Our difference',
    about_title:  'Why Choose NorthTech?',
    about1_title: 'Standards Rigor',
    about1_desc:  'Every study strictly complies with current CSA, NFPA, IEEE, and IEC standards. No shortcuts.',
    about2_title: 'Field Expertise',
    about2_desc:  'Field surveys and engineering studies under one roof — no subcontracting, full data control end-to-end.',
    about3_title: 'Fast Delivery',
    about3_desc:  'Modern modelling tools (ETAP, PSCAD and EasyPower) and structured workflows keep timelines on track, without compromising quality.',
    about4_title: 'Bilingual FR · EN',
    about4_desc:  'Bilingual engineering service and technical expertise, in French and English.',

    gallery_tag:   'In the Field',
    gallery_title: 'Hands-On Electrical Infrastructure Expertise',
    gallery_desc:  'From substations to switchgear rooms, we work directly with equipment to ensure accurate field data and reliable studies.',
    gallery5_caption: 'Power Transmission Networks',
    gallery7_caption: 'Electrical studies — HV/MV and MV/LV substations',
    gallery8_caption: 'Electrical Asset Inspection & Management',

    markets_tag:   'National Coverage',
    markets_desc:  'NorthTech serves the Canadian market from coast to coast, with local expertise and in-depth knowledge of CSA standards.',

    contact_tag:    'Contact Us',
    contact_title:  "Electrical Engineering Services You Can Count On",
    contact_desc:   "Whatever your project — power study, field survey, or single-line diagram — NorthTech is here to answer your questions and support you every step of the way. Speak with an engineer today.",
    contact_remote: 'Remote service available',

    form_name:           'Full Name *',
    form_company:        'Company',
    form_email:          'Email *',
    form_country:        'Country *',
    form_country_ph:     '-- Select --',
    form_country_other:  'Other',
    form_service:        'Service Requested *',
    form_service_ph:     '-- Select a service --',
    form_relay:          'Protection Relay Programming',
    form_consult:        'Technical Consultation',
    form_package:        'Complete Package',
    pricing_tag:         'Pricing',
    pricing_title:       'Estimates — Canadian market 2027',
    pricing_desc:        'Full arc flash package includes: field data collection, system modeling, short-circuit analysis (IEEE/IEC), protective device coordination (TCC curves), incident energy calculation per IEEE 1584-2018, updated SLD, and NFPA 70E / CSA Z462 compliant arc flash labels. Indicative range ±15%.',
    pricing_from:        'Starting at',
    pricing_cta:         'Get a Quote',
    pricing_quote:       'Custom Quote',
    pricing_popular:     'Most Requested',
    p1_tag:              'Small Commercial',
    p1_nodes:            'Up to 50 pieces of equipment',
    p1_range:            '– 8,000 $',
    p2_tag:              'Mid-Size & Large Industrial',
    p2_nodes:            '51 to 150 pieces of equipment',
    p2_range:            '– 25,000 $',
    p3_tag:              'Complex / Multi-Site',
    p3_nodes:            'More than 150 pieces of equipment or multiple sites',
    p3_range:            'and up',
    p_i1:                'Field survey & modeling (ETAP / SKM / EasyPower)',
    p_i2:                'Short-circuit study (IEEE Std 242 / IEC 60909)',
    p_i3:                'Protective device coordination — TCC curves',
    p_i4:                'Incident energy calculation (IEEE 1584-2018)',
    p_i5:                'Updated SLD (AutoCAD DWG / PDF)',
    p_i6:                'Arc flash labels (ANSI Z535.4)',
    p_i7:                'Report signed by a licensed engineer (P.Eng.) + 1 revision round',
    pricing_note2:       'Existing study update: save ~30% vs. new study',
    pricing_note3:       'Current & accurate SLD on hand: 25–30% cost reduction',
    form_message:        'Message / Project Description',
    cta_consult_title:   'Free Consultation',
    cta_consult_desc:    'Talk to a NorthTech engineer about your project — no cost, no commitment. Response guaranteed within 24 business hours.',
    cta_consult_btn:     'Request a Free Consultation',
    cta_quote_title:     'Request a Quote',
    cta_quote_desc:      'Get a personalized estimate based on your equipment, network size, and applicable standards for your sector.',
    cta_quote_btn:       'Get a Quote',
    form_submit:         'Send Request',
    form_note:           'Response guaranteed within 24 business hours',
    form_privacy:        'Your information is used only to handle and follow up on your request. <a href="privacy/">Privacy policy</a>',
    footer_privacy:      'Privacy policy',
    form_success:        "Request sent! We'll get back to you within 24h.",
    form_error:          'Your request could not be sent. Your information is still in the form: try again, or email us at <a href="mailto:info@northtechconsulting.ca">info@northtechconsulting.ca</a>.',

    footer_tagline:      'Think Beyond. Design Excellence.',
    footer_col_services: 'Services',
    footer_col_markets:  'Markets',
    footer_copy:         '© {year} NorthTech Engineering Inc. All rights reserved.',
    footer_legal:        'NorthTech Ingénierie Inc. (Quebec) · northtechconsulting.ca',

    hero_tagline: "Electrical engineering and field services · Canada",
    hero_title: "Your electrical installation, <em>with full confidence.</em>",
    hero_sub: "We study, verify and document your installations so they stay safe, compliant and reliable, year after year.",
    nav_process: "Process",
    nav_pricing: "Pricing",
    skip: "Skip to content",
    fact1_n: "8",
    fact1: "types of power system studies",
    fact2_n: "6",
    fact2: "field services",
    fact3_n: "24 h",
    fact3: "business-hour response",
    fact4_n: "FR · EN",
    fact4: "full service in both languages",
    hs1_t: "Arc flash studies",
    hs1_d: "The energy involved, the PPE required and the labels to apply.",
    hs2_t: "Single-line diagrams",
    hs2_d: "An up-to-date drawing of your installation, delivered in DWG and PDF.",
    hs3_t: "Infrared thermography",
    hs3_d: "We find hot spots before failure, without interrupting your operations.",
    hs4_t: "Power system studies",
    hs4_d: "Short circuit, protection coordination and harmonics.",
    services_tag: "Services",
    services_title: "Expertise that supports you for compliant, safe installations",
    services_desc: "Studies that show where you stand, and on-site work to act on it. Each card shows the kind of result you receive.",
    fam1_title: "Study and design",
    fam1_desc: "Our engineers model your network and produce the studies your teams, insurers and authorities need.",
    fam2_title: "Work on site",
    fam2_desc: "We come to you to survey, inspect, maintain and commission your equipment.",
    fam_software: "Performed with ETAP, SKM Power Tools, PSCAD and EasyPower. Values shown are illustrative examples.",
    more: "See details",
    ask: "Request this study",
    s1_short: "The highest current a fault can reach, compared with what your equipment can actually interrupt.",
    s2_short: "During a fault, only the closest device should trip. We set your protection so everything else stays on.",
    s3_short: "We assess the arc flash hazard and calculate the incident energy released at each piece of equipment in the event of a fault. We provide the safety distances, required PPE and labels to install, to ensure worker protection and compliance with CSA Z462 and NFPA 70E.",
    s4_short: "The up-to-date map of your installation, surveyed on site and delivered in DWG, PDF and SVG.",
    s5_short: "Based on IEEE 399 and CSA C22.1 standards, we validate current loading, voltage drops and overloads of transformers and equipment using ETAP / EasyPower. This service will allow you to know the current condition of your network and the capacity available for future additions and loads.",
    s6_short: "Based on the IEEE 519 standard, we assess harmonic distortion (THD/TDD), compliance with limits and filtering solutions using ETAP, EasyPower and PSCAD.",
    s9_short: "During a fault, the ground itself rises in voltage. We verify that your grounding protects people.",
    s10_short: "Lightning and switching create voltage spikes. We verify that your arresters stop them in time.",
    s7_short: "Nameplates, cables, settings: we record the real state of your installation, ready to feed your studies.",
    s8_short: "A digital registry of your equipment, its condition and the next job to plan.",
    s11_title: "Preventive maintenance",
    s11_desc: "Cleaning, connection tightening and scheduled testing of breakers and transformers, to prevent failures rather than suffer them.",
    s12_title: "Infrared thermography",
    s12_desc: "A thermal camera finds overheating connections without interrupting your operations.",
    s13_title: "Commissioning and testing",
    s13_desc: "Wiring verified and protection tested before first energization.",
    s14_title: "Troubleshooting",
    s14_desc: "Unexplained trip? We find the cause, make the installation safe and propose a lasting fix.",
    iec: "IEC 60909",
    arc_s: "0.50 s",
    arc_label: "Fault clearing time",
    arc_unit: "cal/cm² of incident energy",
    arc_try: "Drag to increase or reduce the arc flash",
    arc_hint: "Calculated to IEEE 1584-2018: 600 V, 12 kA, vertical electrodes in a box (VCB), 25 mm gap. Illustrative example.",
    lb_warn: "WARNING",
    lb_danger: "DANGER",
    lb_sub: "Arc flash and shock hazard",
    lb_arc: "Arc flash hazard",
    lb_shock: "Shock hazard",
    lb_e: "Energy",
    lb_d: "Distance",
    lb_b: "Boundary",
    lb_v: "Voltage",
    lb_l: "Limited",
    lb_r: "Restricted",
    lb_m1: "1.0 m",
    lb_m2: "0.3 m",
    lb_ex: "Sample label, linked to the slider",
    fl_title: "Incident energy released in front of an electrical panel during an arc flash",
    fl_limit: "Arc flash boundary (1.2 cal/cm²):",
    arc_l0: "Below the second-degree burn threshold (1.2 cal/cm²)",
    arc_l1: "Arc-rated clothing of at least 8 cal/cm²",
    arc_l2: "Arc-rated clothing of at least 25 cal/cm²",
    arc_l3: "Arc-rated clothing of at least 40 cal/cm²",
    arc_l4: "Above 40 cal/cm²: energized work not recommended",
    a_eq: "Equipment",
    a_state: "Condition",
    a_next: "Next step",
    a_1: "Transformer T1",
    a_2: "Main breaker",
    a_3: "Panel P-3",
    a_ok: "Good",
    a_watch: "Watch",
    a_fix: "Replace",
    a_n1: "Oil analysis",
    a_n2: "Trip test",
    a_n3: "On order",
    n_2: "Rating",
    n_3: "Voltage",
    n_z: "5.75%",
    c_12: "1.2",
    n_4: "Impedance",
    n_done: "Survey verified",
    n_title: "Nameplate · T1",
    c_001: "0.01",
    c_01: "0.1",
    c_margin: "Selectivity margin",
    c_feeder: "Feeder",
    c_main: "Main",
    c_ka: "Current (kA)",
    c_s: "Time (s)",
    c_b1: "600 V board",
    c_b2: "MCC-1",
    c_b3: "Panel P-3",
    c_rating: "Gold line: interrupting rating",
    c_exceeds: "P-3 exceeds its rating: replace",
    c_t1: "T1 · 25 kV / 600 V",
    c_src: "Source",
    c_end: "End of line",
    c_band: "Acceptable range ±5%",
    c_vpct: "Voltage (%)",
    c_hd: "Distortion (%) by order",
    c_hl: "Gold line: limit",
    c_grid: "Grounding grid",
    c_step: "Step voltage",
    c_pot: "Surface potential",
    c_bil: "Insulation withstand",
    c_noarr: "Without arrester",
    c_arr: "With arrester",
    c_us: "Time (µs)",
    pr_tag: "Our process",
    pr_title: "From first visit to final report, in four steps.",
    pr_desc: "A reliable study starts on site, not in software.",
    pr1_t: "Data collection",
    pr1_d: "We record nameplates, cables and settings. What isn't on paper, we verify on site.",
    pr2_t: "Network modelling",
    pr2_d: "Your installation is reproduced in a calculation model, to test scenarios without touching it.",
    pr3_t: "Analysis",
    pr3_d: "Fault currents, ratings, selectivity and incident energy. An engineer reviews every result.",
    pr4_t: "Recommendations",
    pr4_d: "A clear report: findings, fixes ranked by priority, settings to apply and labels to post.",
    sec1: "Distribution substations",
    sec2: "Industrial and mining sites",
    sec3: "Wind and solar farms",
    sec4: "Municipal networks",
    sec5: "Remote and northern sites",
    sec6: "Data centres",
    markets_title: "Wherever an installation must stay safe and reliable.",
    mk_norms: "Reference standards",
    nm1: "Workplace electrical safety",
    nm2: "Canadian Electrical Code",
    nm3: "Quebec Construction Code, electricity",
    nm4: "Arc flash calculation",
    nm5: "Workplace electrical safety (US)",
    nm6: "Short-circuit currents",
    nm7: "Harmonic limits",
    nm8: "Diagram symbols",
    faq_tag: "Frequently asked questions",
    faq_title: "What people ask us most.",
    fq1: "What is a power system study?",
    fa1: "It is a portrait of your installation in numbers. We reproduce it in a model, then simulate a fault, an overload or an arc flash. You learn whether your breakers can interrupt a fault, whether a trip stays confined to one area, and what protection to wear at each panel.",
    fq2: "How often should an arc flash study be updated?",
    fa2: "After any significant system change, and at least every five years. A study that predates IEEE 1584-2018 should be redone.",
    fq3: "What do you need from us to get started?",
    fa3: "A single-line diagram, even an old one, any earlier studies and a list of your panels are enough for a first estimate. If you have none of these, we survey them on site.",
    fq4: "What does the final report contain?",
    fa4: "Findings, fixes ranked by priority, recommended settings, an updated single-line diagram and arc flash labels, with one revision round included.",
    sample_report: 'See a sample report',
    svc_page_link: 'Service page',
    sp_home: 'Home', sp_contact: 'Request a quote', sp_sample: 'Sample report (PDF)',
    sp_standards: 'Reference standards', sp_deliverables: 'What you receive',
    sp_process: 'Our process', sp_faq: 'Frequently asked questions',
    sp_area: "On site and remotely across Canada, in French and English.",
    sp_cta_title: "Let's talk about your installation",
    sp_cta_desc: "Send us your single-line diagram or a nameplate photo: an engineer replies within one business day.",
    sp_p1t: 'Data collection', sp_p1d: "Field survey of nameplates, cables, settings and protective devices, or review of your existing documents.",
    sp_p2t: 'Modelling', sp_p2d: "Your network is modelled in ETAP, SKM or EasyPower and validated against field data.",
    sp_p3t: 'Analysis', sp_p3d: "Calculations to the applicable standards, reviewed by an engineer before issue.",
    sp_p4t: 'Report and recommendations', sp_p4d: "Report signed by a licensed engineer (P.Eng.), corrective actions ranked by priority and one revision round included.",
    af_tag: 'Arc flash study · Across Canada',
    af_title: "CSA Z462 arc flash study",
    af_intro: "Hundreds of arc flash, short-circuit and coordination studies completed: we assess the arc flash hazard and calculate the incident energy released at each piece of equipment in the event of a fault, then provide the safety distances, required PPE and labels to install, to ensure worker protection and compliance with CSA Z462, NFPA 70E and IEEE 1584-2018.",
    af_norms: "We apply the most recent editions of these standards.",
    af_d1: "Incident energy (cal/cm²) per equipment, IEEE 1584-2018 method",
    af_d2: "Arc flash boundary and approach boundaries (limited and restricted)",
    af_d3: "PPE categories per CSA Z462 / NFPA 70E",
    af_d4: "Warning labels ready to install on every panel",
    af_d5: "Recommendations to reduce incident energy (settings, fuses, maintenance modes)",
    af_d6: "Updated single-line diagram and signed report (P.Eng.)",
    af_q1: "How often must the arc flash study be redone?",
    af_a1: "CSA Z462 and NFPA 70E require a review at least every five years, and after any major change: new transformer, utility network changes, added loads or protective devices. A study predating IEEE 1584-2018 should be redone.",
    af_q2: "Is the study mandatory in Canada?",
    af_a2: "Employers must assess electrical hazards and protect workers: CSA Z462 is the Canadian reference for electrical safety in the workplace, applied with the Canadian Electrical Code (CSA C22.1) and provincial health and safety requirements in Ontario and Quebec.",
    af_q3: "What do you need to get started?",
    af_a3: "An existing single-line diagram, the previous study and a list of your panels are enough for an estimate. With no documents, we survey everything on site across Canada.",
    cc_tag: 'Short circuit & coordination · Across Canada',
    cc_title: "Short-circuit and protective device coordination study",
    cc_intro: "We verify that every breaker and fuse can interrupt the maximum fault current, then set protective devices so a fault trips only the closest device — the rest of your installation stays in service.",
    cc_d1: "Symmetrical and asymmetrical fault currents (IEC 60909 / IEEE 242)",
    cc_d2: "Interrupting rating (Icu/Ics) verification for every device",
    cc_d3: "Time-current curves (TCC) and selectivity margins",
    cc_d4: "Recommended relay and electronic trip unit settings",
    cc_d5: "Equipment to replace or upgrade, ranked by priority",
    cc_d6: "Signed report (P.Eng.) with documented calculation model",
    cc_q1: "Why coordinate protective devices?",
    cc_a1: "Without coordination, a local fault can trip the main breaker and shut down the whole installation. Verified selectivity limits the outage to the faulted circuit and reduces downtime.",
    cc_q2: "When should the short-circuit study be redone?",
    cc_a2: "After a transformer change, an increase in utility fault current, added motors or generation, or at the five-year CSA Z462 arc flash review, since both studies share the same model.",
    cc_q3: "Which software do you use?",
    cc_a3: "ETAP, SKM and EasyPower depending on the mandate, with readable TCC curves included in the report for your maintenance teams.",
    lf_tag: "Load flow · Across Canada",
    lf_title: "Load flow study",
    lf_intro: "We calculate voltages and loading for every transformer, cable and panel in your network. You know what is overloaded today and how much capacity remains for new equipment.",
    lf_d1: "Voltage profile at every level of the network",
    lf_d2: "Transformer and cable loading",
    lf_d3: "Power factor at each node",
    lf_d4: "Overloaded equipment, ranked by priority",
    lf_d5: "Capacity available for future loads",
    lf_d6: "Recommendations: tap settings, capacitors, load distribution",
    lf_q1: "When is a load flow study needed?",
    lf_a1: "Before adding a significant load (motors, drives, data centre), integrating renewable energy or expanding the network, and when you notice voltage problems.",
    lf_q2: "Can you simulate a project before it is built?",
    lf_a2: "Yes. Once your network is modelled, we compare its current state with the planned scenario. You see whether your equipment is sufficient before you buy or build.",
    lf_q3: "Can it be combined with other studies?",
    lf_a3: "Yes. The same model is used for short-circuit, coordination and arc flash studies, so data does not have to be collected twice.",
    ha_tag: "Harmonic analysis · Across Canada",
    ha_title: "Harmonic analysis and power quality",
    ha_intro: "Variable speed drives and power electronics distort the current: transformers run hot and breakers trip for no apparent reason. We measure this distortion, compare it with IEEE 519 limits and propose the right solution.",
    ha_d1: "On-site measurements with a power quality analyzer",
    ha_d2: "Voltage and current distortion (THD and TDD)",
    ha_d3: "Comparison with IEEE 519 limits",
    ha_d4: "Identification of the loads causing harmonics",
    ha_d5: "Simulation of different load scenarios",
    ha_d6: "Recommended filtering solutions, ranked by priority",
    ha_q1: "What are the signs of a harmonics problem?",
    ha_a1: "Overheating transformers and cables, breakers tripping for no apparent reason, disturbed electronic equipment and higher energy losses.",
    ha_q2: "How do you measure harmonics?",
    ha_a2: "We install power quality analyzers on site, then model your network in ETAP or EasyPower to simulate different load scenarios.",
    ha_q3: "What solutions are available?",
    ha_a3: "Passive or active filters, line reactors for drives, zigzag transformers, or isolating the loads responsible. The choice depends on the measurements and on your network.",
    sld_tag: 'Single-line diagram · Across Canada',
    sld_title: "Up-to-date single-line diagrams, surveyed in the field",
    sld_intro: "The single-line diagram is the map of your installation: without it, no study is reliable. We survey your equipment on site and deliver a clear, compliant diagram that is easy to maintain.",
    sld_d1: "Complete field survey: transformers, breakers, cables, relays",
    sld_d2: "Single-line diagram per ANSI/IEEE Std 315",
    sld_d3: "Deliverables in PDF and editable AutoCAD DWG",
    sld_d4: "Equipment register with nameplate data",
    sld_d5: "Ready base for arc flash, short-circuit and coordination studies",
    sld_d6: "Updates after construction, from your marked-up drawings",
    sld_q1: "Why is an up-to-date diagram required?",
    sld_a1: "CSA Z462 requires up-to-date installation documentation to assess hazards and train workers. An accurate diagram is also the first document insurers and authorities ask for.",
    sld_q2: "We have no drawings at all — can you start from scratch?",
    sld_a2: "Yes. We survey nameplates and wiring on site, across Canada, then draw the complete diagram.",
    sld_q3: "Which formats do you deliver?",
    sld_a3: "PDF for distribution and editable DWG for your teams, with ratings, settings and fault currents annotated as needed.",
  }
};

/* === LANGUAGE ===
   Each language has its own page (/ and /en/), so the page sets the language.
   en/index.html is generated: run "node tools/build.mjs" after editing T. */
const lang = document.documentElement.lang === 'en' ? 'en' : 'fr';

function applyLang(code) {
  const dict = T[code] || T.fr;
  const year = new Date().getFullYear();

  // Translate all [data-i18n] elements
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    if (dict[key] === undefined) return;
    const val = dict[key].replace('{year}', year);

    const tag = el.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA') {
      el.placeholder = val;
    } else if (tag === 'OPTION') {
      el.textContent = val;
    } else {
      el.innerHTML = val;
    }
  });
}

/* === MOBILE NAV === */
function initNav() {
  const toggle = document.getElementById('nav-toggle');
  const menu   = document.getElementById('nav-menu');
  if (!toggle || !menu) return;

  toggle.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    toggle.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });

  // Close on any nav link click
  menu.querySelectorAll('.nav__link').forEach(link => {
    link.addEventListener('click', () => {
      menu.classList.remove('open');
      toggle.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });

  // Close on outside click
  document.addEventListener('click', e => {
    if (!menu.contains(e.target) && !toggle.contains(e.target)) {
      menu.classList.remove('open');
      toggle.classList.remove('open');
    }
  });
}

/* === HEADER SCROLL SHADOW === */
function initHeaderScroll() {
  const header = document.getElementById('header');
  if (!header) return;
  const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 16);
  window.addEventListener('scroll', onScroll, { passive: true });
}

/* === ACTIVE NAV LINK === */
function initActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const links    = document.querySelectorAll('.nav__link');

  const onScroll = () => {
    const top = window.scrollY + 100;
    sections.forEach(sec => {
      const active = top >= sec.offsetTop && top < sec.offsetTop + sec.offsetHeight;
      links.forEach(link => {
        if (link.getAttribute('href') === `#${sec.id}`) {
          link.classList.toggle('active', active);
        }
      });
    });
  };

  window.addEventListener('scroll', onScroll, { passive: true });
}

/* === ARC FLASH EXAMPLE ===
   IEEE 1584-2018, full arcing current: 600 V, 12 kA bolted fault, VCB, 25 mm gap,
   508 x 508 mm box (CF = 1.0), 455 mm working distance. Incident energy is then
   22.794 cal/cm² per second of arc. An example, not a study result. */
const ARC_CAL_PER_SECOND = 22.794;
const ARC_LEVELS = [1.2, 8, 25, 40]; // cal/cm²

/* Drawing: how far each energy level reaches. The energy on the slider is the one
   at the working distance; it falls with distance to the power 1.598 (IEEE 1584-2018,
   VCB at 600 V). */
const FLASH = { x: 82, unitsPerMetre: 91, workingDistance: 0.455, exponent: 1.598 };

// ─── HERO IMAGE REEL ──────────────────────────────────────────────────
// The track is a native horizontal scroller, so swiping works without this.
// Here we add the dots, the automatic advance and the pause button.
const REEL_DELAY = 4000;

function initReel() {
  const reel = document.querySelector('.reel');
  if (!reel) return;
  const track = reel.querySelector('.reel__track');
  const slides = [...track.children];
  const dots = [...reel.querySelectorAll('.reel__dot')];
  const pause = reel.querySelector('.reel__pause');
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
  let paused = calm.matches;
  let held = false; // pointer or keyboard focus is on the reel
  let visible = true;
  let timer;

  const current = () => Math.round(track.scrollLeft / track.clientWidth);
  const show = i => track.scrollTo({
    left: slides[i].offsetLeft,
    behavior: calm.matches ? 'auto' : 'smooth',
  });

  function schedule() {
    clearTimeout(timer);
    if (paused || held || !visible || document.hidden) return;
    timer = setTimeout(() => { show((current() + 1) % slides.length); schedule(); }, REEL_DELAY);
  }
  function refresh() {
    const now = current();
    dots.forEach((dot, i) => dot.setAttribute('aria-current', i === now));
    pause.setAttribute('aria-pressed', paused);
    schedule();
  }
  const hold = value => () => { held = value; schedule(); };

  dots.forEach((dot, i) => dot.addEventListener('click', () => show(i)));
  pause.addEventListener('click', () => { paused = !paused; refresh(); });
  track.addEventListener('scroll', refresh, { passive: true });
  reel.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') hold(true)(); });
  reel.addEventListener('pointerleave', hold(false));
  reel.addEventListener('pointerdown', hold(true));
  reel.addEventListener('pointerup', hold(false));
  reel.addEventListener('pointercancel', hold(false));
  reel.addEventListener('touchstart', hold(true), { passive: true });
  reel.addEventListener('touchend', hold(false), { passive: true });
  reel.addEventListener('touchcancel', hold(false), { passive: true });
  reel.addEventListener('focusin', hold(true));
  reel.addEventListener('focusout', e => { if (!reel.contains(e.relatedTarget)) hold(false)(); });
  calm.addEventListener?.('change', () => { paused = calm.matches; refresh(); });
  document.addEventListener('visibilitychange', schedule);
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; schedule(); }).observe(reel);

  reel.querySelector('.reel__controls').hidden = false;
  refresh();
}

function initArcExample() {
  const slider = document.getElementById('arc-time');
  if (!slider) return;
  const number = (value, digits) => value.toLocaleString(lang === 'fr' ? 'fr-CA' : 'en-CA',
    { minimumFractionDigits: digits, maximumFractionDigits: digits });

  const update = () => {
    const seconds = Number(slider.value);
    const energy = Math.round(seconds * ARC_CAL_PER_SECOND * 100) / 100;
    const passed = ARC_LEVELS.filter(limit => energy > limit).length;
    // Five equal bands on the scale: place the marker inside its band.
    const low = passed ? ARC_LEVELS[passed - 1] : 0;
    const high = ARC_LEVELS[passed] ?? 2 * ARC_CAL_PER_SECOND;
    const position = (passed + (energy - low) / (high - low)) * 20;

    // One decimal near 40, so that a DANGER label never reads "40".
    const shown = number(energy, energy < 10 || Math.abs(energy - 40) < 1 ? 1 : 0);
    document.getElementById('arc-energy').textContent = shown;
    document.getElementById('arc-seconds').textContent = `${number(seconds, 2)} s`;
    document.getElementById('arc-marker').style.left = `${position}%`;
    const level = document.getElementById('arc-level');
    if (level.dataset.level !== String(passed)) {
      level.dataset.level = passed;
      level.innerHTML = T[lang][`arc_l${passed}`];
    }
    const reach = limit => FLASH.workingDistance * (energy / limit) ** (1 / FLASH.exponent);
    ARC_LEVELS.forEach((limit, i) =>
      document.getElementById(`flash-z${i}`).setAttribute('r', (reach(limit) * FLASH.unitsPerMetre).toFixed(1)));
    const boundary = reach(ARC_LEVELS[0]);
    const end = (FLASH.x + boundary * FLASH.unitsPerMetre).toFixed(1);
    document.getElementById('flash-dim').setAttribute('d', `M${FLASH.x} 226v12M${FLASH.x} 232H${end}M${end} 226v12`);
    document.getElementById('flash-limit').textContent = `${number(boundary, 2)} m`;
    document.getElementById('lbl-energy').textContent = shown;
    document.getElementById('lbl-boundary').textContent = `${number(boundary, 2)} m`;
    // Same wording as the clothing line; above the last level the label turns to DANGER.
    const danger = passed === ARC_LEVELS.length;
    document.getElementById('lbl').classList.toggle('lbl--danger', danger);
    document.getElementById('lbl-word').textContent = T[lang][danger ? 'lb_danger' : 'lb_warn'];
    document.getElementById('lbl-ppe').innerHTML = T[lang][`arc_l${passed}`];
    slider.setAttribute('aria-valuetext', `${number(seconds, 2)} s`);
  };
  slider.addEventListener('input', update);
  update();
}

/* === SERVICE REQUESTS ===
   A request button opens the contact form with its service already selected. */
const SERVICE_OPTIONS = {
  s1: 'short-circuit', s2: 'coordination', s3: 'arc-flash', s4: 'sld', s5: 'load-flow',
  s6: 'harmonics', s7: 'data-collection', s8: 'asset-management', s9: 'substation-studies',
  s10: 'transient-voltage', s11: 'maintenance', s12: 'thermography',
  s13: 'commissioning', s14: 'troubleshooting',
};

function selectService(serviceKey) {
  const select = document.getElementById('f-service');
  if (!select || !SERVICE_OPTIONS[serviceKey]) return;
  select.value = SERVICE_OPTIONS[serviceKey];
  select.classList.remove('error');
}

function initRequestLinks() {
  document.querySelectorAll('[data-request]').forEach(link => {
    link.addEventListener('click', () => selectService(link.dataset.request));
  });
}

/* === CONTACT FORM === */
// Formspree address that receives the contact form (form "NorthTech - Contact").
// If it is emptied, nothing can be delivered and visitors see the error message.
const CONTACT_FORM_ENDPOINT = 'https://formspree.io/f/mvkrlloa';
const CONTACT_FORM_TIMEOUT_MS = 20000;

async function sendContactForm(form) {
  if (!CONTACT_FORM_ENDPOINT) throw new Error('CONTACT_FORM_ENDPOINT is not set in js/main.js');

  const data = new FormData(form);
  data.append('language', lang); // tells us which language to reply in

  const response = await fetch(CONTACT_FORM_ENDPOINT, {
    method: 'POST',
    body: data,
    headers: { Accept: 'application/json' },
    signal: AbortSignal.timeout(CONTACT_FORM_TIMEOUT_MS),
  });
  if (!response.ok) throw new Error(`Form service answered ${response.status}`);
}

function initForm() {
  const form    = document.getElementById('contact-form');
  const success = document.getElementById('form-success');
  const failure = document.getElementById('form-error');
  if (!form) return;

  // Remove error on user input
  form.querySelectorAll('input, select, textarea').forEach(f => {
    f.addEventListener('input', () => f.classList.remove('error'));
  });

  form.addEventListener('submit', async e => {
    e.preventDefault();
    success.hidden = true;
    failure.hidden = true;
    let valid = true;

    form.querySelectorAll('.error').forEach(f => f.classList.remove('error'));

    form.querySelectorAll('[required]').forEach(f => {
      if (!f.value.trim()) { f.classList.add('error'); valid = false; }
    });

    const emailEl = form.querySelector('#f-email');
    if (emailEl?.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailEl.value)) {
      emailEl.classList.add('error'); valid = false;
    }

    if (!valid) {
      form.querySelector('.error')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    const btn = form.querySelector('[type="submit"]');
    btn.disabled = true;
    btn.style.opacity = '.65';

    let result = success;
    try {
      await sendContactForm(form);
      form.reset();
    } catch (err) {
      console.error('Contact form not sent:', err);
      result = failure;
    }

    result.hidden = false;
    result.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    btn.disabled = false;
    btn.style.opacity = '';
  });
}


/* ============================================================
   SERVICE DETAIL MODALS
   ============================================================ */
var _modalOpener = null; // gets the focus back when the window closes

var MODALS = {
  fr: {
    s1: {
      title: "Étude de court-circuit",
      subtitle: "CSA C22.1 · IEC 60909 · IEEE Std 551",
      badge: null,
      overview: "Calcul des courants de défaut maximaux en chaque point du réseau pour vérifier que vos équipements de protection (disjoncteurs, fusibles, switchgear) sont correctement calibrés pour les interrompre en toute sécurité.",
      faq: [
        { q: "Pourquoi réaliser une étude de court-circuit ?",
          a: "Un équipement dont le pouvoir de coupure est inférieur au courant de défaut peut exploser lors d'un incident, causant des dommages majeurs et mettant en danger le personnel. Cette étude garantit la conformité de chaque équipement." },
        { q: "Quand faut-il la mettre à jour ?",
          a: "À chaque modification significative du réseau : ajout de transformateur, groupe électrogène, connexion à une nouvelle source ou modification de la topologie." },
        { q: "Quels livrables sont fournis ?",
          a: "Rapport avec courants de court-circuit en chaque noeud, vérification des calibres et recommandations de mise à niveau. Livrables en PDF et fichier ETAP/SKM/EasyPower." }
      ],
      tags: ["CSA C22.1","IEEE Std 551","IEC 60909","ETAP","SKM PowerTools","EasyPower"],
      cta: "Demander une étude"
    },
    s2: {
      title: "Coordination des protections",
      subtitle: "IEEE 242 · ETAP · EasyPower · Courbes TCC",
      badge: null,
      overview: "Analyse de la sélectivité des dispositifs de protection afin que lors d'un défaut, seul le dispositif le plus proche du défaut se déclenche — minimisant les interruptions et protégeant tout le réseau.",
      faq: [
        { q: "Qu'est-ce que la coordination des protections ?",
          a: "La coordination assure la séquence de déclenchement des protections pour que le défaut soit isolé au plus près de sa source, sans couper le reste de l'installation." },
        { q: "Quels outils et livrables ?",
          a: "Modélisation sous ETAP, SKM ou EasyPower, analyse des courbes temps-courant (TCC) et paramètres de réglage des relais. Livrable principal : rapport TCC avec réglages recommandés." },
        { q: "Pourquoi est-ce critique pour les installations industrielles ?",
          a: "Une mauvaise coordination entraîne des arrêts non planifiés, des difficultés avec les assureurs et des risques de cascade de défauts qui endommagent le réseau." }
      ],
      tags: ["IEEE 242","ETAP","SKM","EasyPower","Courbes TCC","Réglage relais"],
      cta: "Demander une étude"
    },
    s3: {
      title: "Étude arc flash",
      subtitle: "CSA Z462 · NFPA 70E · IEEE 1584-2018 · EasyPower",
      badge: "Obligation légale",
      overview: "Calcul de l'énergie incidente (cal/cm²) libérée lors d'un arc électrique, délimitation des zones de danger (arc flash boundary), détermination des EPI requis et génération des étiquettes réglementaires conformes à CSA Z462.",
      faq: [
        { q: "Qu'est-ce qu'un arc flash ?",
          a: "Un arc flash est une libération explosive d'énergie électrique à travers l'air entre deux conducteurs sous tension. Les températures atteignent 19 400 °C — plus chaudes que la surface du soleil — causant brûlures graves, explosions et décès." },
        { q: "Cette étude est-elle obligatoire ?",
          a: "Oui. La norme CSA Z462 et le Code canadien du travail exigent une évaluation du risque arc flash pour tout travail en présence de tension. Les employeurs non conformes s'exposent à des poursuites pénales et civiles." },
        { q: "Que comprend l'étude NorthTech ?",
          a: "Modélisation complète sous EasyPower/ETAP, calcul de l'énergie incidente sur chaque équipement, délimitation des zones, catégories EPI et génération des étiquettes réglementaires (voir étiquette ci-dessous)." },
        { q: "À quelle fréquence l'étude doit-elle être mise à jour ?",
          a: "Après tout changement significatif du réseau ou tous les 5 ans au minimum. Les études antérieures à la révision IEEE 1584-2018 doivent être refaites." }
      ],
      tags: ["CSA Z462","NFPA 70E","IEEE 1584-2018","EasyPower","ETAP","Étiquettes EPI"],
      cta: "Demander une étude arc flash",
      show_label: true
    },
    s4: {
      title: "Schémas unifilaires (SLD)",
      subtitle: "ANSI/IEEE Std 315 · AutoCAD · SVG",
      badge: null,
      overview: "Relevé terrain et conception des schémas unifilaires conformes ANSI/IEEE Std 315. Livrables en SVG vectoriel, PDF et AutoCAD DWG — fidèles à l'état réel de votre installation.",
      faq: [
        { q: "Pourquoi moderniser ses schémas unifilaires ?",
          a: "Des SLD obsolètes constituent un risque opérationnel et sécuritaire majeur. En cas d'urgence, le personnel et les secours s'y réfèrent pour comprendre rapidement l'architecture du réseau." },
        { q: "Quels formats livrez-vous ?",
          a: "SVG vectoriel (zoomable sans perte), PDF et AutoCAD DWG — compatibles avec tous les systèmes documentaires et prêts à imprimer à n'importe quelle échelle." },
        { q: "Réalisez-vous des relevés terrain ?",
          a: "Oui. NorthTech effectue des relevés complets : plaques signalétiques, câbles, paramètres des disjoncteurs et relais, pour que le schéma reflète l'état réel de l'installation." }
      ],
      tags: ["ANSI/IEEE Std 315","AutoCAD DWG","SVG","PDF","Relevé terrain"],
      cta: "Demander un SLD"
    },
    s5: {
      title: "Écoulement de puissance",
      subtitle: "IEEE 399 · ETAP · SKM · EasyPower",
      badge: null,
      overview: "Basée sur les normes IEEE 399 et CSA C22.1, nous validons la charge actuelle, les chutes de tension et les surcharges des transformateurs et équipements avec ETAP / EasyPower. Ce service vous permettra de connaître l'état actuel de votre réseau et la capacité disponible pour de futurs ajouts et charges.",
      faq: [
        { q: "À quoi sert une étude d'écoulement de puissance ?",
          a: "Elle vérifie que les tensions restent dans les limites acceptables selon les normes, identifie les équipements surchargés et optimise la répartition des charges pour réduire les pertes énergétiques." },
        { q: "Dans quels cas est-elle nécessaire ?",
          a: "Lors de l'ajout de charges importantes (moteurs, VFD, datacentres), d'intégration d'énergies renouvelables, d'extension du réseau ou en cas de problèmes de tension." },
        { q: "Quels livrables sont fournis ?",
          a: "Rapport load flow avec profils de tension, taux de chargement des transformateurs et câbles, facteur de puissance par noeud, et recommandations (banques de condensateurs, réglage de prises)." }
      ],
      tags: ["IEEE 399","ETAP","EasyPower","Load Flow","Profil de tension","Facteur de puissance"],
      cta: "Demander une analyse"
    },
    s6: {
      title: "Analyse harmonique",
      subtitle: "IEEE 519-2022 · IEC 61000 · IEEE 1250",
      badge: null,
      overview: "Basée sur la norme IEEE 519, nous évaluons la distorsion harmonique (THD/TDD), la conformité aux limites et les solutions de filtrage avec ETAP, EasyPower et PSCAD.",
      faq: [
        { q: "Quelles sont les conséquences des harmoniques ?",
          a: "Surchauffe des transformateurs et câbles, déclenchements intempestifs de disjoncteurs, perturbations des équipements électroniques sensibles et augmentation des pertes énergétiques." },
        { q: "Comment mesurez-vous les harmoniques ?",
          a: "Par campagne de mesure terrain avec analyseurs de qualité d'énergie (Fluke 435, 1760), combinée à la modélisation sous ETAP ou EasyPower pour simuler différents scénarios de charge." },
        { q: "Quelles solutions recommandez-vous ?",
          a: "Filtres passifs harmoniques, filtres actifs de puissance (FAP), réactances de ligne pour VFD, transformateurs zig-zag, ou isolation des charges polluantes." }
      ],
      tags: ["IEEE 519-2022","THD","VFD","Filtres harmoniques","IEC 61000"],
      cta: "Demander une analyse"
    },
    s7: {
      title: "Collecte de données terrain",
      subtitle: "Audit · Inventaire · Relevé numérique",
      badge: null,
      overview: "Inventaire complet de vos actifs électriques sur site : plaques signalétiques, paramètres de configuration, documentation photographique et saisie numérique pour alimenter vos études avec des données précises et à jour.",
      faq: [
        { q: "Qu'est-ce qui est inventorié lors du relevé terrain ?",
          a: "Transformateurs (kVA, rapport, groupe de connexion), disjoncteurs (calibre, pouvoir de coupure, réglages), câbles (section, longueur, type), relais de protection et tout équipement de distribution." },
        { q: "Utilisez-vous des outils numériques ?",
          a: "Oui. NorthTech utilise des tablettes et applications spécialisées pour la saisie terrain en temps réel avec export direct vers ETAP, SKM et EasyPower." },
        { q: "Comment ce service se connecte-t-il aux études électriques ?",
          a: "Les données collectées alimentent directement les modèles de simulation. Des données terrain précises génèrent des études fiables et des recommandations pertinentes." }
      ],
      tags: ["Audit terrain","Inventaire actifs","ETAP","EasyPower","Export numérique","Documentation"],
      cta: "Planifier un relevé"
    },
    s8: {
      title: "Gestion des actifs électriques",
      subtitle: "Registre · Maintenance · Conformité",
      badge: null,
      overview: "Registre numérique de votre infrastructure électrique, suivi de santé des équipements, planification des maintenances préventives et rapports de conformité pour maximiser fiabilité et durée de vie de vos actifs.",
      faq: [
        { q: "Qu'est-ce qu'un registre numérique d'actifs ?",
          a: "Une base de données structurée de tous vos équipements incluant caractéristiques techniques, historique de maintenance, prochaines échéances et état de conformité, accessible depuis n'importe quel appareil." },
        { q: "Comment planifiez-vous la maintenance préventive ?",
          a: "En intégrant recommandations fabricants, exigences normatives (NFPA 70B, CSA C22.1) et historique des pannes pour générer un calendrier optimisé avec alertes automatiques." },
        { q: "Quels rapports de conformité fournissez-vous ?",
          a: "Rapports d'état par équipement, tableaux de bord CSA/NFPA, historique des inspections et documentation prête pour les audits et les assureurs." }
      ],
      tags: ["Registre numérique","NFPA 70B","ISO 55001","Maintenance préventive","Dashboard"],
      cta: "Demander une démo"
    },
    s9: {
      title: "Étude GPR — Montée de potentiel de terre",
      subtitle: "IEEE Std 80 · CSA C22.3 · Sous-stations HT",
      badge: null,
      overview: "Calcul de la montée de potentiel de terre (Ground Potential Rise) lors de défauts en sous-station pour protéger le personnel, les équipements de télécommunication et les structures adjacentes, conformément à IEEE Std 80.",
      faq: [
        { q: "Qu'est-ce que la montée de potentiel de terre (GPR) ?",
          a: "Lors d'un défaut phase-terre, le courant de défaut crée une différence de potentiel pouvant atteindre plusieurs milliers de volts entre le point d'injection et la terre lointaine." },
        { q: "Quels risques le GPR crée-t-il ?",
          a: "Tensions de contact et de pas dangereuses pour le personnel, destruction des équipements de télécommunication connectés à distance et risques pour les structures et pipelines adjacents." },
        { q: "Que comprend l'étude NorthTech GPR ?",
          a: "Modélisation de la grille de mise à la terre, calcul des courants de défaut, profils de tension de pas et de contact, vérification IEEE Std 80 et recommandations de mitigation." }
      ],
      tags: ["IEEE Std 80","CSA C22.3","Grille de terre","Tension de contact","Sous-stations"],
      cta: "Demander une étude GPR"
    },
    s10: {
      title: "Étude de surtension transitoire",
      subtitle: "IEEE C62.41 · IEC 62271 · ATP/EMTP",
      badge: null,
      overview: "Simulation des surtensions de manoeuvre et de foudre pour valider la coordination des parafoudres, vérifier la tenue diélectrique des équipements et protéger votre infrastructure contre les transitoires rapides.",
      faq: [
        { q: "Qu'est-ce qu'une surtension transitoire ?",
          a: "Une pointe de tension de très courte durée (microsecondes à millisecondes) pouvant dépasser plusieurs fois la tension nominale. Causée par la foudre, les manoeuvres ou les défauts phase-terre." },
        { q: "Quels équipements sont à risque ?",
          a: "Transformateurs (surtensions d'ouverture à vide), câbles isolés (onde de choc), variateurs de fréquence (VFD) et équipements de protection et de contrôle." },
        { q: "Comment NorthTech protège-t-il votre installation ?",
          a: "Par simulation ATP/EMTP, ETAP ou EasyPower des scénarios critiques, analyse des niveaux de surtension en chaque noeud et recommandations de coordination des parafoudres et filtres RC." }
      ],
      tags: ["IEEE C62.41","IEC 62271","ATP/EMTP","Parafoudres","Onde de choc"],
      cta: "Demander une étude"
    },
    s11: {
      title: "Maintenance préventive",
      subtitle: "Inspection · Essais · Suivi",
      badge: null,
      overview: "Des inspections et des essais planifiés pour prolonger la vie de vos équipements et prévenir les pannes coûteuses.",
      faq: [
        { q: "Que comprend une visite ?",
          a: "Nettoyage, vérification du serrage des raccords, inspection et essais des disjoncteurs et des transformateurs, selon le programme convenu avec vous." },
        { q: "Faut-il arrêter les activités ?",
          a: "Certains essais exigent une mise hors tension. Nous les planifions avec vous pour limiter les interruptions." },
        { q: "Que recevez-vous ensuite ?",
          a: "Un rapport sur l'état de chaque équipement et la liste des interventions à prévoir, par priorité." }
      ],
      tags: ["Disjoncteurs", "Transformateurs", "Raccords", "Rapport d'état"],
      cta: "Planifier un entretien"
    },
    s12: {
      title: "Thermographie infrarouge",
      subtitle: "Inspection thermique · Équipements en charge",
      badge: null,
      overview: "Repérage des raccords qui surchauffent et des anomalies invisibles à l'œil nu, pendant que votre installation fonctionne.",
      faq: [
        { q: "Pourquoi inspecter sous charge ?",
          a: "Un raccord desserré chauffe seulement quand le courant y circule. L'inspection se fait donc pendant l'exploitation normale." },
        { q: "Que révèle une image thermique ?",
          a: "Une phase nettement plus chaude que les autres signale souvent un raccord desserré, une surcharge ou un déséquilibre." },
        { q: "Que recevez-vous ensuite ?",
          a: "Des images annotées et une liste de priorités d'intervention." }
      ],
      tags: ["Raccords", "Surcharge", "Déséquilibre", "Images annotées"],
      cta: "Planifier une inspection"
    },
    s13: {
      title: "Mise en service et essais d'acceptation",
      subtitle: "Câblage · Protections · Fonctionnement",
      badge: null,
      overview: "Vérification complète des équipements avant la première mise sous tension, pour prendre possession d'une installation prouvée et documentée.",
      faq: [
        { q: "Que vérifiez-vous ?",
          a: "Le câblage, le réglage et l'essai des protections, puis le fonctionnement de chaque équipement." },
        { q: "Quand nous appeler ?",
          a: "Dès la planification des travaux, pour prévoir les essais avant la date de mise sous tension." },
        { q: "Que recevez-vous ensuite ?",
          a: "Les rapports d'essais et les réglages en place, prêts pour votre dossier d'exploitation." }
      ],
      tags: ["Essais d'acceptation", "Réglage relais", "Câblage", "Documentation"],
      cta: "Planifier une mise en service"
    },
    s14: {
      title: "Dépannage",
      subtitle: "Diagnostic · Sécurisation · Solution",
      badge: null,
      overview: "Un déclenchement inexpliqué ou un équipement qui refuse de démarrer : nous cherchons la cause avant de proposer la réparation.",
      faq: [
        { q: "Comment se déroule une intervention ?",
          a: "Nous sécurisons l'installation, diagnostiquons la cause, puis effectuons la réparation ou proposons la solution la plus durable." },
        { q: "Quelles informations préparer ?",
          a: "L'heure du déclenchement, l'appareil touché, les changements récents et, si possible, le schéma unifilaire." },
        { q: "Et si le problème revient ?",
          a: "Un déclenchement répété révèle souvent un réglage ou une coordination à revoir. Une étude ciblée permet de le confirmer." }
      ],
      tags: ["Diagnostic", "Déclenchements", "Réparation", "Coordination"],
      cta: "Demander un dépannage"
    }
  },

  en: {
    s1: {
      title: "Short Circuit Study",
      subtitle: "CSA C22.1 · IEC 60909 · IEEE Std 551",
      badge: null,
      overview: "Calculate maximum fault currents at every node to verify that your protective equipment (breakers, fuses, switchgear) is properly rated to interrupt them safely.",
      faq: [
        { q: "Why conduct a short circuit study?",
          a: "Equipment with an interrupting capacity lower than the fault current can fail catastrophically during a fault. This study ensures every device is properly rated." },
        { q: "When should it be updated?",
          a: "After any significant change: adding a transformer, generator, new power source, or modifying the network topology." },
        { q: "What deliverables are provided?",
          a: "Complete report with fault currents at every node, equipment rating verification, and upgrade recommendations. Delivered in PDF and ETAP/SKM/EasyPower model files." }
      ],
      tags: ["CSA C22.1","IEEE Std 551","IEC 60909","ETAP","SKM PowerTools","EasyPower"],
      cta: "Request a Study"
    },
    s2: {
      title: "Protection Coordination",
      subtitle: "IEEE 242 · ETAP · EasyPower · TCC Curves",
      badge: null,
      overview: "Analyze the selectivity of protective devices so that during a fault, only the device closest to the fault operates — minimizing service interruptions and protecting the network.",
      faq: [
        { q: "What is protection coordination?",
          a: "It is the sequencing of protective devices (breakers, fuses, relays) so that a fault is isolated at its source without shutting down the rest of the facility." },
        { q: "What tools and deliverables are used?",
          a: "ETAP, SKM or EasyPower modelling, time-current curve (TCC) analysis, relay and breaker settings. Primary deliverable: TCC report with recommended settings." },
        { q: "Why is this critical for industrial facilities?",
          a: "Poor coordination leads to unplanned shutdowns, difficulty satisfying insurer requirements, and risk of fault cascades that can damage the entire network." }
      ],
      tags: ["IEEE 242","ETAP","SKM","EasyPower","TCC Curves","Relay Settings"],
      cta: "Request a Study"
    },
    s3: {
      title: "Arc Flash Study",
      subtitle: "CSA Z462 · NFPA 70E · IEEE 1584-2018 · EasyPower",
      badge: "Legal Requirement",
      overview: "Calculate incident energy (cal/cm²) at every point in the network, define arc flash boundaries, determine required PPE categories, and generate regulatory warning labels compliant with CSA Z462 and NFPA 70E.",
      faq: [
        { q: "What is an arc flash?",
          a: "An arc flash is a sudden explosive release of electrical energy through air between two energized conductors. Temperatures can reach 35,000°F, causing severe burns, explosions, and fatalities." },
        { q: "Is this study legally required?",
          a: "Yes. CSA Z462 and the Canada Labour Code require an arc flash hazard assessment for any energized electrical work. Non-compliant employers face criminal and civil liability." },
        { q: "What does a NorthTech arc flash study include?",
          a: "Complete network modelling in EasyPower/ETAP, incident energy calculation for each equipment item, PPE category determination, and regulatory warning labels (see below)." },
        { q: "How often must the study be updated?",
          a: "After any significant system change, or at minimum every 5 years. Studies predating IEEE 1584-2018 should be revised." }
      ],
      tags: ["CSA Z462","NFPA 70E","IEEE 1584-2018","EasyPower","ETAP","PPE Labels"],
      cta: "Request an Arc Flash Study",
      show_label: true
    },
    s4: {
      title: "Single-Line Diagrams (SLD)",
      subtitle: "ANSI/IEEE Std 315 · AutoCAD · SVG",
      badge: null,
      overview: "On-site survey and design of single-line diagrams compliant with ANSI/IEEE Std 315. Delivered in scalable SVG, PDF, and AutoCAD DWG, accurately reflecting the actual state of your installation.",
      faq: [
        { q: "Why update single-line diagrams?",
          a: "Outdated or missing SLDs are a major safety risk. During emergencies, electricians and first responders rely on them to quickly understand the network architecture." },
        { q: "What formats do you deliver?",
          a: "Scalable SVG (lossless zoom), PDF, and AutoCAD DWG, compatible with all document management systems and ready to print at any scale." },
        { q: "Do you conduct field surveys?",
          a: "Yes. NorthTech performs complete field surveys: equipment nameplates, cable configurations, breaker and relay parameters, ensuring the diagram reflects reality." }
      ],
      tags: ["ANSI/IEEE Std 315","AutoCAD DWG","SVG","PDF","Field Survey"],
      cta: "Request an SLD"
    },
    s5: {
      title: "Load Flow Analysis",
      subtitle: "IEEE 399 · ETAP · SKM · EasyPower",
      badge: null,
      overview: "Based on IEEE 399 and CSA C22.1 standards, we validate current loading, voltage drops and overloads of transformers and equipment using ETAP / EasyPower. This service will allow you to know the current condition of your network and the capacity available for future additions and loads.",
      faq: [
        { q: "What does a load flow study accomplish?",
          a: "It verifies that voltages remain within acceptable limits according to the standards, identifies overloaded equipment, and optimizes load distribution to reduce losses and energy costs." },
        { q: "When is it required?",
          a: "When adding significant loads (motors, VFDs, data centers), integrating renewables, expanding the network, or when voltage or power factor problems are observed." },
        { q: "What deliverables are provided?",
          a: "Load flow report with voltage profiles, transformer and cable loading rates, power factor per node, and optimization recommendations." }
      ],
      tags: ["IEEE 399","ETAP","EasyPower","Load Flow","Voltage Profile","Power Factor"],
      cta: "Request an Analysis"
    },
    s6: {
      title: "Harmonic Analysis",
      subtitle: "IEEE 519-2022 · IEC 61000 · IEEE 1250",
      badge: null,
      overview: "Based on the IEEE 519 standard, we assess harmonic distortion (THD/TDD), compliance with limits and filtering solutions using ETAP, EasyPower and PSCAD.",
      faq: [
        { q: "What are the consequences of harmonics?",
          a: "Overheating of transformers and cables, nuisance breaker tripping, interference with sensitive electronics, and increased energy losses, directly impacting reliability and operating costs." },
        { q: "How do you measure harmonics?",
          a: "Through field measurement campaigns using power quality analyzers (Fluke 435/1760), combined with ETAP or EasyPower network modelling to simulate different load scenarios." },
        { q: "What solutions can be recommended?",
          a: "Passive harmonic filters, active power filters (APF), line reactors for VFDs, zigzag transformers, or network restructuring to isolate harmonic-generating loads." }
      ],
      tags: ["IEEE 519-2022","THD","VFD","Harmonic Filters","IEC 61000"],
      cta: "Request an Analysis"
    },
    s7: {
      title: "Field Data Collection",
      subtitle: "Audit · Inventory · Digital Survey",
      badge: null,
      overview: "Complete on-site inventory of your electrical assets: nameplate data, configuration parameters, photographic documentation, and digital entry, providing accurate data for your electrical studies.",
      faq: [
        { q: "What is inventoried during the field survey?",
          a: "Transformers (kVA, voltage ratio, connection group), circuit breakers (rating, interrupting capacity, settings), cables (size, length, type), protective relays, and all distribution equipment." },
        { q: "Do you use digital tools?",
          a: "Yes. NorthTech uses tablets and specialized apps for real-time field data entry, with direct export to ETAP, SKM and EasyPower modelling software." },
        { q: "How does this connect to electrical studies?",
          a: "Collected data feeds directly into simulation models. Accurate field data yields reliable studies and relevant recommendations." }
      ],
      tags: ["Field Audit","Asset Inventory","ETAP","EasyPower","Digital Export","Documentation"],
      cta: "Schedule a Survey"
    },
    s8: {
      title: "Electrical Asset Management",
      subtitle: "Registry · Maintenance · Compliance",
      badge: null,
      overview: "Complete digital registry of your electrical infrastructure, equipment health tracking, preventive maintenance scheduling, and compliance reporting to maximize asset reliability and lifespan.",
      faq: [
        { q: "What is a digital asset registry?",
          a: "A structured database of all your electrical equipment including technical specs, maintenance history, upcoming inspection deadlines, and regulatory compliance status, accessible from any device." },
        { q: "How is preventive maintenance scheduled?",
          a: "By integrating manufacturer recommendations, regulatory requirements (NFPA 70B, CSA C22.1), and failure history to generate an optimized schedule with automatic alerts." },
        { q: "What compliance reports do you provide?",
          a: "Equipment status reports, CSA and NFPA compliance dashboards, inspection history, and documentation ready for regulatory audits and insurers." }
      ],
      tags: ["Digital Registry","NFPA 70B","ISO 55001","Preventive Maintenance","Dashboard"],
      cta: "Request a Demo"
    },
    s9: {
      title: "GPR Study — Ground Potential Rise",
      subtitle: "IEEE Std 80 · CSA C22.3 · HV Substations",
      badge: null,
      overview: "Calculate ground potential rise (GPR) during substation faults to protect personnel, telecommunication equipment, and adjacent metallic structures in accordance with IEEE Std 80.",
      faq: [
        { q: "What is ground potential rise (GPR)?",
          a: "During a phase-to-ground fault at a substation, fault current flowing through the grounding grid creates a voltage difference that can reach several thousand volts between the injection point and remote earth." },
        { q: "What risks does GPR create?",
          a: "Dangerous touch and step voltages for personnel, destruction of remotely connected telecommunication equipment, and risks to adjacent structures and pipelines." },
        { q: "What does a NorthTech GPR study include?",
          a: "Grounding grid modelling, fault current calculations, step and touch voltage profiles, IEEE Std 80 compliance verification, and mitigation recommendations." }
      ],
      tags: ["IEEE Std 80","CSA C22.3","Grounding Grid","Touch Voltage","Substations"],
      cta: "Request a GPR Study"
    },
    s10: {
      title: "Transient Voltage Study",
      subtitle: "IEEE C62.41 · IEC 62271 · ATP/EMTP",
      badge: null,
      overview: "Simulate switching and lightning surges to validate surge arrester coordination, verify equipment dielectric withstand, and protect your infrastructure against fast transients.",
      faq: [
        { q: "What is a transient overvoltage?",
          a: "A very short-duration voltage spike (microseconds to milliseconds) that can exceed several times nominal voltage, caused by lightning, switching operations, or phase-to-ground faults." },
        { q: "Which equipment is at risk?",
          a: "Transformers (no-load switching surges), insulated cables (impulse waves), variable frequency drives, and protection and control equipment." },
        { q: "How does NorthTech protect your installation?",
          a: "Through ATP/EMTP, ETAP or EasyPower simulation of critical scenarios, analysis of overvoltage levels at each node, and surge arrester and RC filter coordination recommendations." }
      ],
      tags: ["IEEE C62.41","IEC 62271","ATP/EMTP","Surge Arresters","Impulse Wave"],
      cta: "Request a Study"
    },
    s11: {
      title: "Preventive Maintenance",
      subtitle: "Inspection · Testing · Follow-up",
      badge: null,
      overview: "Planned inspections and tests that extend equipment life and prevent costly failures.",
      faq: [
        { q: "What does a visit include?",
          a: "Cleaning, connection tightness checks, and inspection and testing of breakers and transformers, following the program agreed with you." },
        { q: "Do operations have to stop?",
          a: "Some tests require de-energizing equipment. We schedule them with you to limit interruptions." },
        { q: "What do you receive afterwards?",
          a: "A report on the condition of each piece of equipment and a prioritized list of work to plan." }
      ],
      tags: ["Breakers", "Transformers", "Connections", "Condition Report"],
      cta: "Schedule Maintenance"
    },
    s12: {
      title: "Infrared Thermography",
      subtitle: "Thermal inspection · Equipment under load",
      badge: null,
      overview: "Finding overheating connections and faults invisible to the naked eye while your installation keeps running.",
      faq: [
        { q: "Why inspect under load?",
          a: "A loose connection only heats up when current flows through it, so the inspection takes place during normal operation." },
        { q: "What does a thermal image reveal?",
          a: "One phase much hotter than the others often points to a loose connection, an overload or an imbalance." },
        { q: "What do you receive afterwards?",
          a: "Annotated images and a prioritized list of repairs." }
      ],
      tags: ["Connections", "Overload", "Imbalance", "Annotated Images"],
      cta: "Schedule an Inspection"
    },
    s13: {
      title: "Commissioning and Acceptance Testing",
      subtitle: "Wiring · Protection · Operation",
      badge: null,
      overview: "Complete verification of equipment before first energization, so you take over an installation that is proven and documented.",
      faq: [
        { q: "What do you verify?",
          a: "Wiring, protection settings and tests, then the operation of each piece of equipment." },
        { q: "When should you call us?",
          a: "As soon as work is being planned, so testing is scheduled before the energization date." },
        { q: "What do you receive afterwards?",
          a: "Test reports and as-left settings, ready for your operating records." }
      ],
      tags: ["Acceptance Tests", "Relay Settings", "Wiring", "Documentation"],
      cta: "Schedule Commissioning"
    },
    s14: {
      title: "Troubleshooting",
      subtitle: "Diagnosis · Safety · Solution",
      badge: null,
      overview: "An unexplained trip or equipment that won't start: we look for the cause before proposing the repair.",
      faq: [
        { q: "How does a call-out work?",
          a: "We make the installation safe, diagnose the cause, then repair it or propose the most lasting solution." },
        { q: "What information should you prepare?",
          a: "The time of the trip, the device involved, recent changes and, if possible, the single-line diagram." },
        { q: "What if the problem comes back?",
          a: "Repeated trips often point to settings or coordination that need review. A targeted study can confirm it." }
      ],
      tags: ["Diagnosis", "Nuisance Trips", "Repair", "Coordination"],
      cta: "Request Troubleshooting"
    }
  }
};

function buildArcFlashLabel() {
  return '<div class="af-label">'
    + '<div class="af-label__header"><div class="af-label__warn-row">'
    + '<svg class="af-label__hazard" viewBox="0 0 30 28" fill="none" aria-hidden="true"><polygon points="15,1 29,27 1,27" fill="black"/><text x="15" y="23" text-anchor="middle" fill="#F97316" font-size="17" font-weight="900" font-family="Arial,sans-serif">!</text></svg>'
    + '<span class="af-label__warn-text">WARNING</span></div></div>'
    + '<div class="af-label__hazard-sub">Arc Flash and Shock Hazard</div>'
    + '<div class="af-label__body">'
    + '<div class="af-label__col af-label__col--left">'
    + '<div class="af-label__col-head">ARC FLASH PROTECTION</div>'
    + '<div class="af-label__row"><span>Working Distance:</span><b>18 in</b></div>'
    + '<div class="af-label__row"><span>Incident Energy:</span><b>4.02 cal/cm&#178;</b></div>'
    + '<div class="af-label__row"><span>Arc Flash Boundary:</span><b>3&#39;&#8209;2&#34;</b></div>'
    + '<div class="af-label__note">Refer to CSA Z462 for PPE requirements. Any system modifications, adjustment of protective device settings or failure to properly maintain equipment, invalidates all above values.</div>'
    + '</div>'
    + '<div class="af-label__col af-label__col--right">'
    + '<div class="af-label__col-head">SHOCK PROTECTION</div>'
    + '<div class="af-label__row"><span>Shock Hazard when<br>cover is removed:</span><b>208V</b></div>'
    + '<div class="af-label__row"><span>Limited Approach:</span><b>1&#39;&#8209;5&#34;</b></div>'
    + '<div class="af-label__row"><span>Restricted Approach:</span><b>1&#39;&#8209;5&#34;</b></div>'
    + '<div class="af-label__row"><span>Glove class:</span><b>00</b></div>'
    + '</div></div>'
    + '<div class="af-label__footer">'
    + '<div class="af-label__footer-left">'
    + '<div>Equipment Name: _______________________</div>'
    + '<div>Date: ______________</div>'
    + '<div>Flash-Analysis by NorthTech Engineering Inc.</div>'
    + '<div class="af-label__std">std. IEEE 1584-2018</div>'
    + '</div>'
    + '<div class="af-label__logo">'
    + '<div><span class="af-label__logo-north">North</span><span class="af-label__logo-tech">Tech</span></div>'
    + '</div></div></div>';
}

function buildModalHTML(serviceKey) {
  var data = MODALS[lang] && MODALS[lang][serviceKey];
  if (!data) return '';
  var html = '';
  if (data.badge) html += '<div class="modal__badge">' + data.badge + '</div>';
  html += '<h2 class="modal__title" id="modal-title">' + data.title + '</h2>';
  html += '<p class="modal__subtitle">' + data.subtitle + '</p>';
  html += '<p class="modal__overview">' + data.overview + '</p>';
  if (data.show_label) html += buildArcFlashLabel();
  if (data.faq && data.faq.length) {
    html += '<div class="modal__faq">';
    data.faq.forEach(function(item) {
      html += '<div class="modal__faq-item"><div class="modal__faq-q">&#8212; ' + item.q + '</div><div class="modal__faq-a">' + item.a + '</div></div>';
    });
    html += '</div>';
  }
  if (data.tags && data.tags.length) {
    html += '<div class="modal__tags">';
    data.tags.forEach(function(tag) { html += '<span class="modal__tag">' + tag + '</span>'; });
    html += '</div>';
  }
  html += '<div class="modal__cta"><a href="#contact" class="btn btn--primary" id="modal-cta-btn">' + data.cta + '</a></div>';
  return html;
}

function openModal(serviceKey) {
  _modalOpener = document.activeElement;
  var content = document.getElementById('modal-content');
  if (content) content.innerHTML = buildModalHTML(serviceKey);
  var overlay = document.getElementById('modal-overlay');
  if (!overlay) return;
  overlay.classList.add('is-open');
  overlay.removeAttribute('aria-hidden');
  document.body.style.overflow = 'hidden';
  var ctaBtn = document.getElementById('modal-cta-btn');
  if (ctaBtn) ctaBtn.addEventListener('click', function() {
    selectService(serviceKey);
    _modalOpener = null; // focus follows the link to the form
    closeModal();
  });
  document.getElementById('modal-box').scrollTop = 0;
  document.getElementById('modal-close').focus();
}

function closeModal() {
  var overlay = document.getElementById('modal-overlay');
  if (!overlay) return;
  overlay.classList.remove('is-open');
  overlay.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  if (_modalOpener) _modalOpener.focus();
  _modalOpener = null;
}

function initModals() {
  var overlay = document.getElementById('modal-overlay');
  var closeBtn = document.getElementById('modal-close');
  if (!overlay) return;
  overlay.addEventListener('click', function(e) { if (e.target === overlay) closeModal(); });
  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  document.addEventListener('keydown', function(e) {
    if (!overlay.classList.contains('is-open')) return;
    if (e.key === 'Escape') closeModal();
    if (e.key === 'Tab') {
      // Keep the focus inside the window: close button and request link
      var stops = overlay.querySelectorAll('button, a[href]');
      var edge = e.shiftKey ? stops[0] : stops[stops.length - 1];
      if (document.activeElement === edge) {
        e.preventDefault();
        (e.shiftKey ? stops[stops.length - 1] : stops[0]).focus();
      }
    }
  });
  document.querySelectorAll('[data-service]').forEach(function(button) {
    button.addEventListener('click', function() { openModal(button.dataset.service); });
  });
}

/* === VISIT COUNTER === */
// Cloudflare Web Analytics, without cookies. The token is public: it comes from
// the site's snippet in the Cloudflare dashboard. While it is empty, nothing loads.
const ANALYTICS_TOKEN = '';
const ANALYTICS_HOSTS = ['northtechconsulting.ca', 'www.northtechconsulting.ca'];

function initAnalytics() {
  // Previews and local copies must not count as visits.
  if (!ANALYTICS_TOKEN || !ANALYTICS_HOSTS.includes(window.location.hostname)) return;
  const beacon = document.createElement('script');
  beacon.type = 'module';
  beacon.src = 'https://static.cloudflareinsights.com/beacon.min.js';
  beacon.dataset.cfBeacon = JSON.stringify({ token: ANALYTICS_TOKEN });
  document.body.append(beacon);
}

/* === BOOT === */
document.addEventListener('DOMContentLoaded', () => {
  applyLang(lang);

  initNav();
  initHeaderScroll();
  initActiveNav();
  initReel();
  initArcExample();
  initRequestLinks();
  initForm();
  initModals();
  initAnalytics();
});

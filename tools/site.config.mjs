// Everything search engines and link previews need, in one place.
// After any change here, in index.html or in the T dictionary of js/main.js,
// run:  node tools/build.mjs

// Public address of the site, with the trailing slash.
// To move to another domain, change it here and in the CNAME file, which tells
// GitHub Pages which domain to serve, then run the build.
export const SITE_URL = 'https://northtechconsulting.ca/';

export const SHARE_IMAGE = { path: 'images/og-cover.jpg', width: 1200, height: 630 };

export const PAGES = {
  fr: {
    path: '',
    locale: 'fr_CA',
    title: 'NorthTech Engineering — Études arc flash, court-circuit et coordination',
    description: "Études de réseaux électriques à Ottawa et partout au Canada : arc flash, court-circuit, coordination des protections, schémas unifilaires. CSA Z462, IEEE 1584.",
    imageAlt: 'Pylône de transmission électrique au crépuscule',
  },
  en: {
    path: 'en/',
    locale: 'en_CA',
    title: 'NorthTech Engineering — Arc Flash, Short Circuit & Coordination Studies',
    description: 'Power system studies in Ottawa and across Canada: arc flash, short circuit, protective device coordination, single-line diagrams. CSA Z462, IEEE 1584.',
    imageAlt: 'Power transmission tower at twilight',
  },
};

// Business facts already published on the site. Add a street address, phone
// number or licence here only once they are real and shown on the page.
export const BUSINESS = {
  name: 'NorthTech Engineering',
  slogan: 'Think Beyond. Design Excellence.',
  email: 'info@northtechconsulting.ca',
  locality: 'Ottawa',
  region: 'ON',
  country: 'CA',
};

// T keys of the services listed in the structured data.
export const SERVICES = ['s1', 's2', 's3', 's4', 's5', 's6', 's7', 's8', 's9', 's10', 's11', 's12', 's13', 's14'];

// English for the French text of index.html that has no data-i18n key:
// image descriptions, screen reader labels and a few fixed captions.
export const EN_STRINGS = {
  'Marchés': 'Markets',
  'Colombie-Britannique': 'British Columbia',
  'Fermer': 'Close',
  'Nos services en images': 'Our services in pictures',
  'Mettre le défilement en pause': 'Pause the slideshow',
  "Études d'arc électrique": 'Arc flash studies',
  'Schémas unifilaires': 'Single-line diagrams',
  'Relevés sur le terrain': 'Field surveys',
  'Études de réseau': 'Power system studies',
  'Relais de protection numérique — coordination des protections': 'Digital protection relay — protection coordination',
  'Schéma unifilaire d\'une installation électrique': 'Single-line diagram of an electrical installation',
  'Caméra thermique visant des panneaux électriques': 'Thermal camera aimed at electrical panels',
  'Transformateur de puissance extérieur dans un poste électrique': 'Outdoor power transformer in a substation',
  "Salle de contrôle d'une centrale électrique": 'Power plant control room',
  'Programmation de relais de protection': 'Protection relay programming',
  'Pylône de transmission électrique au crépuscule': 'Power transmission tower at twilight',
  'Pylônes de transmission électrique au coucher du soleil': 'Power transmission towers at sunset',
  'Sous-station électrique haute tension avec lignes de transport': 'High-voltage substation with transmission lines',
  'Appareillage de commutation industriel et disjoncteurs': 'Industrial switchgear and circuit breakers',
};

// Privacy policy pages, edited by hand in each language.
export const PRIVACY_PATHS = { fr: 'confidentialite/', en: 'en/privacy/' };

export const SERVICE_PAGES = [
  { slug: 'arc-flash',
    fr: { title: 'Étude arc flash CSA Z462 partout au Canada — NorthTech', description: "Étude arc flash conforme CSA Z462 et IEEE 1584-2018 partout au Canada : énergie incidente, EPI, étiquettes réglementaires." },
    en: { title: 'CSA Z462 Arc Flash Study Across Canada — NorthTech', description: 'CSA Z462 and IEEE 1584-2018 arc flash study across Canada: incident energy, PPE, regulatory labels.' } },
  { slug: 'court-circuit-coordination',
    fr: { title: 'Court-circuit et coordination des protections — NorthTech', description: "Étude de court-circuit IEC 60909 et coordination des protections (TCC) partout au Canada." },
    en: { title: 'Short Circuit & Protective Device Coordination — NorthTech', description: 'IEC 60909 short-circuit study and protective device coordination (TCC) across Canada.' } },
  { slug: 'schema-unifilaire',
    fr: { title: 'Schémas unifilaires à jour — NorthTech, partout au Canada', description: "Relevé terrain et schémas unifilaires conformes ANSI/IEEE 315, livrés en PDF et DWG, partout au Canada." },
    en: { title: 'Up-to-Date Single-Line Diagrams — NorthTech, Across Canada', description: 'Field surveys and ANSI/IEEE 315 single-line diagrams delivered in PDF and DWG, across Canada.' } },
  { slug: 'ecoulement-puissance',
    fr: { title: "Étude d'écoulement de puissance — NorthTech, partout au Canada", description: "Étude d'écoulement de puissance partout au Canada : profils de tension, charge des transformateurs et câbles, capacité disponible." },
    en: { title: "Load Flow Study Across Canada — NorthTech", description: "Load flow study across Canada: voltage profiles, transformer and cable loading, capacity available for future loads." } },
  { slug: 'analyse-harmonique',
    fr: { title: "Analyse harmonique IEEE 519 — NorthTech, partout au Canada", description: "Analyse harmonique selon IEEE 519 partout au Canada : mesures sur place, THD et TDD, identification des causes, solutions de filtrage." },
    en: { title: "IEEE 519 Harmonic Analysis Across Canada — NorthTech", description: "IEEE 519 harmonic analysis across Canada: on-site measurements, THD and TDD, root causes and filtering solutions." } },
];

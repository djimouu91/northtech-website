// Everything search engines and link previews need, in one place.
// After any change here, in index.html or in the T dictionary of js/main.js,
// run:  node tools/build.mjs

// Public address of the site, with the trailing slash. This is where GitHub Pages
// serves it today.
// To move to another domain such as northtech.ca, change this line only, then run
// the build.
export const SITE_URL = 'https://djimouu91.github.io/northtech-website/';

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
  email: 'info@northtech.ca',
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
  'Fermer': 'Close',
  'Ingénieurs étudiant des schémas unifilaires': 'Engineers studying single-line diagrams',
  'Programmation de relais de protection': 'Protection relay programming',
  'Pylône de transmission électrique au crépuscule': 'Power transmission tower at twilight',
  'Pylônes de transmission électrique au coucher du soleil': 'Power transmission towers at sunset',
  'Sous-station électrique haute tension avec lignes de transport': 'High-voltage substation with transmission lines',
  'Panneau disjoncteurs et appareillage de commutation industriel': 'Industrial breaker panel and switchgear',
};

// Generates everything derived from index.html, js/main.js and site.config.mjs:
//   index.html     head tags and translated text refreshed in place
//   en/index.html  English page, never edited by hand
//   sitemap.xml, robots.txt
// Usage: node tools/build.mjs           write the files
//        node tools/build.mjs --check   fail if a file is out of date
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';
import { SITE_URL, SHARE_IMAGE, PAGES, SERVICE_PAGES, BUSINESS, SERVICES, EN_STRINGS, PRIVACY_PATHS } from './site.config.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = file => readFileSync(join(root, file), 'utf8');

if (!/^https:\/\/.+\/$/.test(SITE_URL)) throw new Error('SITE_URL must start with https:// and end with /');

// js/main.js is a browser script: run it with a stub document to read T.
const sandbox = vm.createContext({
  document: { documentElement: { lang: 'fr' }, addEventListener() {} },
});
vm.runInContext(read('js/main.js') + '\n;globalThis.dictionary = T;', sandbox);
const T = sandbox.dictionary;

const attr = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const markup = s => s.replace(/&(?!#?\w+;)/g, '&amp;').replace(/<(?![a-z/])/gi, '&lt;');
const url = lang => SITE_URL + PAGES[lang].path;

function replaceBlock(html, name, content) {
  const block = new RegExp(`(<!-- ${name}:start[^>]*-->)[\\s\\S]*?([ \\t]*<!-- ${name}:end -->)`);
  if (!block.test(html)) throw new Error(`index.html: "${name}" markers not found`);
  return html.replace(block, (_, start, end) => `${start}\n${content}\n${end}`);
}

function structuredData(lang) {
  const image = SITE_URL + SHARE_IMAGE.path;
  const data = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': `${SITE_URL}#business`,
    name: BUSINESS.name,
    slogan: BUSINESS.slogan,
    description: PAGES[lang].description,
    url: url(lang),
    email: BUSINESS.email,
    logo: `${SITE_URL}images/logo.svg`,
    image,
    address: {
      '@type': 'PostalAddress',
      addressLocality: BUSINESS.locality,
      addressRegion: BUSINESS.region,
      addressCountry: BUSINESS.country,
    },
    areaServed: { '@type': 'Country', name: 'Canada' },
    knowsLanguage: ['fr', 'en'],
    makesOffer: SERVICES.map(key => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name: T[lang][`${key}_title`], description: T[lang][`${key}_desc`] },
    })),
  };
  return JSON.stringify(data, null, 2).replace(/</g, '\\u003c').replace(/^/gm, '  ');
}

function head(lang) {
  const page = PAGES[lang];
  const image = SITE_URL + SHARE_IMAGE.path;
  const meta = (key, name, value) => `  <meta ${key}="${name}" content="${attr(String(value))}">`;
  const others = Object.keys(PAGES).filter(l => l !== lang);
  return [
    `  <title>${markup(page.title)}</title>`,
    meta('name', 'description', page.description),
    `  <link rel="canonical" href="${url(lang)}">`,
    ...Object.keys(PAGES).map(l => `  <link rel="alternate" hreflang="${l}" href="${url(l)}">`),
    `  <link rel="alternate" hreflang="x-default" href="${url('fr')}">`,
    meta('property', 'og:type', 'website'),
    meta('property', 'og:site_name', BUSINESS.name),
    meta('property', 'og:title', page.title),
    meta('property', 'og:description', page.description),
    meta('property', 'og:url', url(lang)),
    meta('property', 'og:locale', page.locale),
    ...others.map(l => meta('property', 'og:locale:alternate', PAGES[l].locale)),
    meta('property', 'og:image', image),
    meta('property', 'og:image:width', SHARE_IMAGE.width),
    meta('property', 'og:image:height', SHARE_IMAGE.height),
    meta('property', 'og:image:alt', page.imageAlt),
    meta('name', 'twitter:card', 'summary_large_image'),
    meta('name', 'twitter:title', page.title),
    meta('name', 'twitter:description', page.description),
    meta('name', 'twitter:image', image),
    meta('name', 'twitter:image:alt', page.imageAlt),
    '  <script type="application/ld+json">',
    structuredData(lang),
    '  </script>',
  ].join('\n');
}

function langSwitch(lang) {
  const up = lang === 'fr' ? './' : '../';
  return Object.keys(PAGES).map(l => {
    const current = l === lang;
    return `        <a class="lang-btn${current ? ' active' : ''}" href="${current ? './' : up + PAGES[l].path}"`
      + ` hreflang="${l}" lang="${l}"${current ? ' aria-current="true"' : ''}>${l.toUpperCase()}</a>`;
  }).join('\n');
}

function translate(html, lang) {
  return html.replace(
    /(<([a-z0-9]+)\b[^>]*\bdata-i18n="([^"]+)"[^>]*>)([\s\S]*?)(<\/\2>)/g,
    (_, open, tag, key, old, close) => {
      if (T[lang][key] === undefined) throw new Error(`js/main.js: "${key}" is missing in T.${lang}`);
      // {year} is filled in by the browser: keep the year already on the page here,
      // so that the files do not go out of date every January.
      const year = old.match(/\d{4}/)?.[0] ?? '';
      return open + markup(T[lang][key].replace('{year}', year)) + close;
    });
}


function headFor(lang, page, path) {
  const image = SITE_URL + SHARE_IMAGE.path;
  const meta = (key, name, value) => `  <meta ${key}="${name}" content="${attr(String(value))}">`;
  const alt = l => SITE_URL + (l === 'en' ? 'en/' : '') + path;
  return [
    `  <title>${markup(page.title)}</title>`,
    meta('name', 'description', page.description),
    `  <link rel="canonical" href="${alt(lang)}">`,
    `  <link rel="alternate" hreflang="fr" href="${alt('fr')}">`,
    `  <link rel="alternate" hreflang="en" href="${alt('en')}">`,
    `  <link rel="alternate" hreflang="x-default" href="${alt('fr')}">`,
    meta('property', 'og:type', 'website'),
    meta('property', 'og:site_name', BUSINESS.name),
    meta('property', 'og:title', page.title),
    meta('property', 'og:description', page.description),
    meta('property', 'og:url', alt(lang)),
    meta('property', 'og:locale', PAGES[lang].locale),
    meta('property', 'og:image', image),
    meta('property', 'og:image:alt', PAGES[lang].imageAlt),
    meta('name', 'twitter:card', 'summary_large_image'),
    meta('name', 'twitter:title', page.title),
    meta('name', 'twitter:description', page.description),
    meta('name', 'twitter:image', image),
  ].join('\n');
}
function serviceLangSwitch(lang, slug) {
  const fr = lang === 'fr' ? './' : `../../../services/${slug}/`;
  const en = lang === 'en' ? './' : `../../en/services/${slug}/`;
  return [
    `        <a class="lang-btn${lang === 'fr' ? ' active' : ''}" href="${fr}" hreflang="fr" lang="fr"${lang === 'fr' ? ' aria-current="true"' : ''}>FR</a>`,
    `        <a class="lang-btn${lang === 'en' ? ' active' : ''}" href="${en}" hreflang="en" lang="en"${lang === 'en' ? ' aria-current="true"' : ''}>EN</a>`,
  ].join('\n');
}
function renderService(source, page, lang) {
  let html = replaceBlock(source, 'seo', headFor(lang, page[lang], `services/${page.slug}/`));
  html = replaceBlock(html, 'lang', serviceLangSwitch(lang, page.slug));
  html = translate(html, lang);
  if (lang === 'en') {
    html = html.replace('<html lang="fr"', '<html lang="en"');
    html = html.replaceAll('../../rapports/exemple-rapport-fr.html', '../../../rapports/sample-report-en.html');
    html = html.replaceAll('../../confidentialite/', '../../privacy/');
    html = html.replaceAll('../../images/', '../../../images/')
      .replaceAll('../../css/', '../../../css/')
      .replaceAll('../../js/', '../../../js/');
    for (const [fr, en] of Object.entries(EN_STRINGS)) {
      html = html.replaceAll(`="${fr}"`, `="${attr(en)}"`).replaceAll(`${fr}<`, `${en}<`);
    }
    html = html.replace('<!DOCTYPE html>',
      '<!DOCTYPE html>\n<!-- Generated by tools/build.mjs from ../../services/' + page.slug + '/index.html. Do not edit this file. -->');
  }
  return html;
}
function renderFrench(source) {
  let html = replaceBlock(source, 'seo', head('fr'));
  html = replaceBlock(html, 'lang', langSwitch('fr'));
  return translate(html, 'fr');
}

function renderEnglish(french) {
  let html = replaceBlock(french, 'seo', head('en'));
  html = replaceBlock(html, 'lang', langSwitch('en'));
  html = translate(html, 'en');
  html = html.replace('<html lang="fr"', '<html lang="en"');
  html = html.replace(/\b(src|href)="(css|js|images)\//g, '$1="../$2/');
  for (const [fr, en] of Object.entries(EN_STRINGS)) {
    html = html.replaceAll(`="${fr}"`, `="${attr(en)}"`).replaceAll(`${fr}<`, `${en}<`);
  }
  html = html.replaceAll('href="confidentialite/', 'href="privacy/');
  html = html.replaceAll('rapports/exemple-rapport-fr.html', '../rapports/sample-report-en.html')
    .replaceAll('services/arc-flash/', 'services/arc-flash/')
    .replaceAll('href="services/', 'href="services/');
  return html.replace('<!DOCTYPE html>',
    '<!DOCTYPE html>\n<!-- Generated by tools/build.mjs from ../index.html. Do not edit this file. -->');
}

function sitemap() {
  const links = [...Object.keys(PAGES).map(l => [l, url(l)]), ['x-default', url('fr')]]
    .map(([l, href]) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${href}"/>`).join('\n');
  const home = Object.keys(PAGES)
    .map(l => `  <url>\n    <loc>${url(l)}</loc>\n${links}\n  </url>`);
  const svc = SERVICE_PAGES.flatMap(p => ['fr', 'en'].map(l => {
    const loc = SITE_URL + (l === 'en' ? 'en/' : '') + `services/${p.slug}/`;
    const alts = ['fr', 'en'].map(a => `    <xhtml:link rel="alternate" hreflang="${a}" href="${SITE_URL + (a === 'en' ? 'en/' : '')}services/${p.slug}/"/>`).join('\n');
    return `  <url>\n    <loc>${loc}</loc>\n${alts}\n  </url>`;
  }));
  // Privacy policy: both pages are written by hand, only their addresses are listed here.
  const legal = Object.values(PRIVACY_PATHS).map(path => {
    const alts = Object.entries(PRIVACY_PATHS).map(([l, p]) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${SITE_URL + p}"/>`).join('\n');
    return `  <url>\n    <loc>${SITE_URL + path}</loc>\n${alts}\n  </url>`;
  });
  const urls = [...home, ...svc, ...legal].join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}
</urlset>
`;
}

const french = renderFrench(read('index.html'));
const outputs = {
  'index.html': french,
  'en/index.html': renderEnglish(french),
  'sitemap.xml': sitemap(),
  'robots.txt': `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}sitemap.xml\n`,
};
for (const page of SERVICE_PAGES) {
  const source = read(`services/${page.slug}/index.html`);
  outputs[`services/${page.slug}/index.html`] = renderService(source, page, 'fr');
  outputs[`en/services/${page.slug}/index.html`] = renderService(source, page, 'en');
}

const stale = Object.keys(outputs).filter(f => !existsSync(join(root, f)) || read(f) !== outputs[f]);
if (process.argv.includes('--check')) {
  if (stale.length) {
    console.error(`Out of date: ${stale.join(', ')}. Run "node tools/build.mjs" and commit the result.`);
    process.exit(1);
  }
  console.log('All generated files are up to date.');
} else {
  stale.forEach(f => mkdirSync(dirname(join(root, f)), { recursive: true }));
  stale.forEach(f => writeFileSync(join(root, f), outputs[f]));
  console.log(stale.length ? `Updated: ${stale.join(', ')}` : 'Nothing to update.');
}

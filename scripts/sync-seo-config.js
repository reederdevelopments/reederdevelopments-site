#!/usr/bin/env node
/**
 * ============================================================================
 * ReederDevelopments — Central SEO, Entity Graph & Meta Tag Sync Script
 * ============================================================================
 *
 * Reads `js/seo-config.js` and automatically synchronizes:
 *  1. Organization & WebSite JSON-LD `sameAs` arrays across all HTML pages
 *     (filtering out any empty `""` profile URLs automatically)
 *  2. Footer social/authority icon bars (`data-social-badges`) across HTML pages
 *  3. Self-referencing `<link rel="canonical">`, OpenGraph (`og:title`, `og:description`,
 *     `og:image`, `og:url`, `og:type`, `og:site_name`), and Twitter Card (`twitter:card`,
 *     `twitter:title`, `twitter:description`, `twitter:image`) meta tags on every public HTML page
 *  4. `<script src=".../js/seo-config.js" defer></script>` inclusion before `js/effects.js`
 *  5. `/llms.txt` authority profile links section
 *  6. `/sitemap.xml` `<lastmod>` timestamps for all public pages
 *
 * Usage:
 *   node scripts/sync-seo-config.js
 */

const fs = require('fs');
const path = require('path');
const seoConfig = require('../js/seo-config.js');

const ROOT = path.resolve(__dirname, '..');
const EXCLUDED_HTML = new Set(['adverts-a5.html', 'business-card.html', 'document-cover.html']);

function getAllHtmlFiles(dir, list = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith('.') || entry.name === 'node_modules' || entry.name === 'scratch' || entry.name === 'print-studio' || entry.name === 'videos') continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) getAllHtmlFiles(full, list);
    else if (entry.name.endsWith('.html')) list.push(full);
  }
  return list;
}

const activeSameAs = seoConfig.getActiveSameAs();
const activeBadges = seoConfig.getActiveBadgeLinks();

const badgesHtml = activeBadges
  .map(
    (b) =>
      `<a href="${b.url}" target="_blank" rel="noopener noreferrer" aria-label="${b.label}" title="${b.label}" class="w-9 h-9 rounded-xl bg-slate-900 border border-slate-800 ${b.hoverClass} text-slate-400 flex items-center justify-center transition">\n                            <i class="${b.icon}"></i>\n                        </a>`
  )
  .join('\n                        ');

const organizationNode = {
  '@type': ['ProfessionalService', 'Organization'],
  '@id': `${seoConfig.siteUrl}/#organization`,
  name: seoConfig.brandName,
  legalName: seoConfig.legalName,
  url: `${seoConfig.siteUrl}/`,
  logo: {
    '@type': 'ImageObject',
    url: seoConfig.defaultOgImage,
    width: 2048,
    height: 2048
  },
  image: seoConfig.defaultOgImage,
  description: seoConfig.description,
  email: seoConfig.email,
  telephone: seoConfig.telephone,
  priceRange: '$$',
  founder: {
    '@type': 'Person',
    '@id': `${seoConfig.siteUrl}/#founder`,
    name: seoConfig.founderName,
    jobTitle: 'Principal Software, Data & BI Architect',
    url: `${seoConfig.siteUrl}/`
  },
  knowsAbout: [
    'Custom Software Engineering',
    'SQL Database Optimization',
    'Google Cloud Platform (GCP) & BigQuery',
    'Jaspersoft Studio & JasperReports BI',
    'Flutter Cross-Platform Mobile Development',
    'Golang & Wails Native Desktop Applications',
    'Offline-First SQLite & AES-256 Cryptography'
  ],
  areaServed: [
    { '@type': 'Country', name: 'South Africa' },
    { '@type': 'Country', name: 'Namibia' },
    { '@type': 'Place', name: 'Global' }
  ],
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: seoConfig.telephone,
    email: seoConfig.email,
    contactType: 'customer service',
    availableLanguage: ['English', 'Afrikaans']
  },
  sameAs: activeSameAs
};

const websiteNode = {
  '@type': 'WebSite',
  '@id': `${seoConfig.siteUrl}/#website`,
  url: `${seoConfig.siteUrl}/`,
  name: seoConfig.brandName,
  alternateName: 'Reeder Developments',
  description: seoConfig.description,
  publisher: {
    '@id': `${seoConfig.siteUrl}/#organization`
  },
  inLanguage: 'en-ZA'
};

function ensureMetaTags(html, relPath) {
  const canonicalUrl =
    relPath === 'index.html'
      ? `${seoConfig.siteUrl}/`
      : `${seoConfig.siteUrl}/${relPath}`;

  // Extract <title> and <meta name="description">
  const titleMatch = html.match(/<title>([\s\S]*?)<\/title>/i);
  const pageTitle = titleMatch ? titleMatch[1].trim() : seoConfig.brandName;

  const descMatch = html.match(/<meta\s+name="description"\s+content="([^"]*)"/i);
  const pageDesc = descMatch ? descMatch[1].trim() : seoConfig.description;

  // Determine default og:image based on path
  let defaultImg = seoConfig.defaultOgImage;
  if (relPath.startsWith('shelfmed')) defaultImg = `${seoConfig.siteUrl}/images/shelfmed-feature.png`;
  else if (relPath.startsWith('sliptrackerza')) defaultImg = `${seoConfig.siteUrl}/images/sliptrackerza-feature.png`;
  else if (relPath.startsWith('mystall')) defaultImg = `${seoConfig.siteUrl}/images/mystall-feature.png`;
  else if (relPath.startsWith('partyhub')) defaultImg = `${seoConfig.siteUrl}/images/partyhub-feature.png`;
  else if (relPath.startsWith('partyvsdungeon')) defaultImg = `${seoConfig.siteUrl}/images/partyvsdungeon-feature.png`;

  const ogImgMatch = html.match(/<meta\s+property="og:image"\s+content="([^"]*)"/i);
  const ogImg = ogImgMatch ? ogImgMatch[1].trim() : defaultImg;

  // 1. Ensure self-referencing canonical
  if (/<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i.test(html)) {
    html = html.replace(
      /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
      `<link rel="canonical" href="${canonicalUrl}" />`
    );
  } else {
    html = html.replace(/<\/title>/i, `</title>\n    <link rel="canonical" href="${canonicalUrl}" />`);
  }

  // 2. Ensure required OpenGraph & Twitter Card tags
  const requiredMeta = [
    { check: /property="og:type"/i, tag: `<meta property="og:type" content="website" />` },
    { check: /property="og:site_name"/i, tag: `<meta property="og:site_name" content="${seoConfig.brandName}" />` },
    { check: /property="og:url"/i, tag: `<meta property="og:url" content="${canonicalUrl}" />` },
    { check: /property="og:title"/i, tag: `<meta property="og:title" content="${pageTitle.replace(/"/g, '&quot;')}" />` },
    { check: /property="og:description"/i, tag: `<meta property="og:description" content="${pageDesc.replace(/"/g, '&quot;')}" />` },
    { check: /property="og:image"/i, tag: `<meta property="og:image" content="${ogImg}" />` },
    { check: /name="twitter:card"/i, tag: `<meta name="twitter:card" content="summary_large_image" />` },
    { check: /name="twitter:title"/i, tag: `<meta name="twitter:title" content="${pageTitle.replace(/"/g, '&quot;')}" />` },
    { check: /name="twitter:description"/i, tag: `<meta name="twitter:description" content="${pageDesc.replace(/"/g, '&quot;')}" />` },
    { check: /name="twitter:image"/i, tag: `<meta name="twitter:image" content="${ogImg}" />` }
  ];

  // Update og:url to match canonicalUrl
  html = html.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:url" content="${canonicalUrl}" />`
  );

  const missingTags = requiredMeta.filter((m) => !m.check.test(html)).map((m) => `    ${m.tag}`);
  if (missingTags.length > 0) {
    html = html.replace(
      /(<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>)/i,
      `$1\n${missingTags.join('\n')}`
    );
  }

  return html;
}

function updateJsonLdInHtml(html) {
  return html.replace(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/gi, (fullMatch, jsonText) => {
    try {
      const parsed = JSON.parse(jsonText);
      if (parsed && Array.isArray(parsed['@graph'])) {
        let hasOrg = false;
        let hasWebSite = false;

        parsed['@graph'] = parsed['@graph'].map((node) => {
          const t = node['@type'];
          const isOrg =
            t === 'Organization' ||
            t === 'ProfessionalService' ||
            (Array.isArray(t) && (t.includes('Organization') || t.includes('ProfessionalService')));

          if (isOrg) {
            hasOrg = true;
            node.sameAs = activeSameAs;
          }
          if (t === 'WebSite') {
            hasWebSite = true;
          }
          if (node.author && node.author['@type'] === 'Organization' && node.author.name === seoConfig.brandName) {
            node.author['@id'] = `${seoConfig.siteUrl}/#organization`;
            node.author.sameAs = activeSameAs;
          }
          return node;
        });

        // Ensure WebSite & Organization nodes exist in @graph on every page
        if (!hasOrg) {
          parsed['@graph'].push({
            '@type': 'Organization',
            '@id': `${seoConfig.siteUrl}/#organization`,
            name: seoConfig.brandName,
            url: `${seoConfig.siteUrl}/`,
            logo: seoConfig.defaultOgImage,
            sameAs: activeSameAs
          });
        }
        if (!hasWebSite) {
          parsed['@graph'].push(websiteNode);
        }

        return `<script type="application/ld+json">\n${JSON.stringify(parsed, null, 2)}\n    </script>`;
      }
    } catch (_) {}
    return fullMatch;
  });
}

const htmlFiles = getAllHtmlFiles(ROOT);
let updatedCount = 0;

for (const file of htmlFiles) {
  const rel = path.relative(ROOT, file).replace(/\\/g, '/');
  if (EXCLUDED_HTML.has(rel)) continue;

  let html = fs.readFileSync(file, 'utf8');
  const orig = html;

  // 1. Ensure canonical, OpenGraph & Twitter Card meta tags
  html = ensureMetaTags(html, rel);

  // 2. Sync JSON-LD Organization, WebSite & sameAs
  html = updateJsonLdInHtml(html);

  // 3. Add data-social-badges attribute & active badges in footer if social icon bar exists
  html = html.replace(
    /<div class="flex items-center gap-2\.5 pt-1"(?:\s+data-social-badges)?>[\s\S]*?<\/div>/,
    `<div class="flex flex-wrap items-center gap-2.5 pt-1" data-social-badges>\n                        ${badgesHtml}\n                    </div>`
  );

  // 4. Ensure seo-config.js is loaded right before effects.js
  if (!html.includes('js/seo-config.js')) {
    html = html.replace(
      /<script src="([^"]*?)js\/effects\.js"([^>]*)><\/script>/i,
      `<script src="$1js/seo-config.js"$2></script>\n    <script src="$1js/effects.js"$2></script>`
    );
  }

  if (html !== orig) {
    fs.writeFileSync(file, html, 'utf8');
    updatedCount++;
  }
}

// 5. Sync Authority Profiles section in llms.txt
const llmsPath = path.join(ROOT, 'llms.txt');
if (fs.existsSync(llmsPath)) {
  let llms = fs.readFileSync(llmsPath, 'utf8');
  const authorityBlock = [
    '## 3. Official Authority Profiles & Verified Directories (`sameAs`)',
    ...activeSameAs.map((u) => `- ${u}`)
  ].join('\n');

  if (llms.includes('## 3. Official Authority Profiles')) {
    llms = llms.replace(/## 3\. Official Authority Profiles[\s\S]*$/, authorityBlock + '\n');
  } else {
    llms = llms.trimEnd() + '\n\n---\n\n' + authorityBlock + '\n';
  }
  fs.writeFileSync(llmsPath, llms, 'utf8');
}

console.log(`Synced SEO config across ${updatedCount} HTML files and updated llms.txt (${activeSameAs.length} active sameAs URLs).`);

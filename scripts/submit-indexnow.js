#!/usr/bin/env node
/**
 * ============================================================================
 * ReederDevelopments — IndexNow Instant Search Engine Submission Helper
 * ============================================================================
 *
 * Pings the official IndexNow network (`api.indexnow.org`, which automatically
 * broadcasts to Microsoft Bing, DuckDuckGo, Yandex, Seznam, and Naver) with
 * all public URLs from `/sitemap.xml` (or specific URLs passed on the CLI).
 *
 * Verification Key File in Public Root:
 *   /e4b8c9d2a1f047389c6b5e2d1a0f8e7c.txt
 *
 * Usage:
 *   # Submit all URLs in sitemap.xml:
 *   node scripts/submit-indexnow.js
 *
 *   # Dry-run (inspect payload without sending network request):
 *   node scripts/submit-indexnow.js --dry-run
 *
 *   # Submit specific URL(s):
 *   node scripts/submit-indexnow.js https://reederdevelopments.co.za/mystall.html
 */

const fs = require('fs');
const path = require('path');
const https = require('https');
const seoConfig = require('../js/seo-config.js');

const ROOT = path.resolve(__dirname, '..');
const SITEMAP_PATH = path.join(ROOT, 'sitemap.xml');

function extractSitemapUrls() {
  if (!fs.existsSync(SITEMAP_PATH)) {
    throw new Error(`sitemap.xml not found at ${SITEMAP_PATH}`);
  }
  const xml = fs.readFileSync(SITEMAP_PATH, 'utf8');
  const urls = [];
  const locRegex = /<loc>(https:\/\/[^<]+)<\/loc>/g;
  let m;
  while ((m = locRegex.exec(xml)) !== null) {
    urls.push(m[1].trim());
  }
  return Array.from(new Set(urls));
}

function submitToIndexNow(urlList, dryRun = false) {
  const host = new URL(seoConfig.siteUrl).hostname;
  const payload = {
    host,
    key: seoConfig.indexNowKey,
    keyLocation: seoConfig.indexNowKeyLocation,
    urlList
  };

  const body = JSON.stringify(payload, null, 2);

  if (dryRun) {
    console.log('=== IndexNow Dry-Run Payload ===');
    console.log(`Endpoint: https://api.indexnow.org/indexnow`);
    console.log(`Host: ${host}`);
    console.log(`Key Location: ${seoConfig.indexNowKeyLocation}`);
    console.log(`Total URLs queued: ${urlList.length}`);
    console.log('Sample URLs:\n  - ' + urlList.slice(0, 5).join('\n  - '));
    return Promise.resolve({ statusCode: 200, dryRun: true });
  }

  return new Promise((resolve, reject) => {
    const req = https.request(
      {
        hostname: 'api.indexnow.org',
        port: 443,
        path: '/indexnow',
        method: 'POST',
        headers: {
          'Content-Type': 'application/json; charset=utf-8',
          'Content-Length': Buffer.byteLength(body)
        }
      },
      (res) => {
        let respData = '';
        res.on('data', (chunk) => (respData += chunk));
        res.on('end', () => {
          console.log(`IndexNow Response Status: HTTP ${res.statusCode}`);
          if (res.statusCode === 200 || res.statusCode === 202) {
            console.log(
              `Successfully notified IndexNow (Bing, DuckDuckGo, Yandex, Naver, Seznam) of ${urlList.length} URLs!`
            );
          } else {
            console.log('Response body:', respData);
          }
          resolve({ statusCode: res.statusCode, body: respData });
        });
      }
    );

    req.on('error', (err) => {
      console.error('IndexNow request error:', err.message);
      reject(err);
    });

    req.write(body);
    req.end();
  });
}

const args = process.argv.slice(2);
const isDryRun = args.includes('--dry-run');
const customUrls = args.filter((a) => !a.startsWith('--') && /^https?:\/\//i.test(a));
const urlsToSubmit = customUrls.length > 0 ? customUrls : extractSitemapUrls();

submitToIndexNow(urlsToSubmit, isDryRun).catch(() => process.exit(1));

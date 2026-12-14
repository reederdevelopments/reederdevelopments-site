# ReederDevelopments — High-DR Backlink, Entity-Linking & Directory Checklist

> **Central SEO Config File:** [`js/seo-config.js`](js/seo-config.js)
> **One-Command Sync Script:** `node scripts/sync-seo-config.js`
> **IndexNow Instant Search Ping:** `node scripts/submit-indexnow.js`
> **Copy-Paste Listing Descriptions:** [`marketing/aso-and-outreach-pack.md`](marketing/aso-and-outreach-pack.md)

---

## How to Connect New Profiles to Your Website's Entity Graph (`sameAs`)

Whenever you claim or create a profile on any of the directories below:
1. Open **[`js/seo-config.js`](js/seo-config.js)** and paste the live profile URL into the matching key inside `SEO_CONFIG.profiles` (replacing the empty string `""`).
2. Run:
   ```powershell
   node scripts/sync-seo-config.js
   ```
   This automatically injects your new profile URL into:
   - The `Organization` and `WebSite` JSON-LD `sameAs` arrays across all **81 public HTML pages** (connecting your domain to that high-authority backlink in Google's Knowledge Graph).
   - The footer authority icon bar (`data-social-badges`).
   - Your AI discovery index ([`llms.txt`](llms.txt)).
3. Commit & push to `main`, then ping Bing, DuckDuckGo, and Yandex immediately:
   ```powershell
   node scripts/submit-indexnow.js
   ```

---

## High-Authority Directory & Backlink Checklist (19 Core Platforms)

| Status | Platform / Directory | DR | Submission / Claim URL | Key in `js/seo-config.js` (`profiles.*`) | What to Link / Submit |
| :---: | :--- | :---: | :--- | :--- | :--- |
| `[x]` | **Google Search Console** | `98` | `https://search.google.com/search-console` | *(Verified via meta tag & `/sitemap.xml`)* | Submit `https://reederdevelopments.co.za/sitemap.xml` |
| `[x]` | **GitHub** | `96` | `https://github.com/reederdevelopments` | `profiles.github` | Link `https://reederdevelopments.co.za` in Org website & repo descriptions |
| `[x]` | **LinkedIn Company Page** | `98` | `https://www.linkedin.com/company/reederdevelopments` | `profiles.linkedin` | Set website URL to `https://reederdevelopments.co.za/` |
| `[x]` | **YouTube Channel** | `99` | `https://www.youtube.com/@ReederDev` | `profiles.youtube` | Link `shelfmed.html`, `sliptrackerza.html` & `mystall.html` in video descriptions |
| `[ ]` | **Bing Webmaster Tools** | `93` | `https://www.bing.com/webmasters` | *(Import 1-click from Search Console)* | Import GSC property + submit `/sitemap.xml` & test IndexNow |
| `[ ]` | **Google Business Profile** | `98` | `https://business.google.com/` | `profiles.googleBusiness` | Create South African software studio profile linking to `https://reederdevelopments.co.za/` |
| `[ ]` | **X (Twitter)** | `94` | `https://x.com/i/flow/signup` | `profiles.twitter` | Bio link to `https://reederdevelopments.co.za` + pin demo video thread |
| `[ ]` | **AlternativeTo.net** | `82` | `https://alternativeto.net/` | `profiles.alternativeTo` | Submit *ShelfMed*, *MyStall POS* & *Slip Tracker ZA* using copy in [`marketing/aso-and-outreach-pack.md`](marketing/aso-and-outreach-pack.md) |
| `[ ]` | **Product Hunt** | `91` | `https://www.producthunt.com/posts/new` | `profiles.productHunt` | Launch *MyStall POS*, *ShelfMed* & *Slip Tracker ZA* + link interactive web micro-tools |
| `[ ]` | **Crunchbase** | `91` | `https://www.crunchbase.com/` | `profiles.crunchbase` | Create Organization profile for **ReederDevelopments (PTY) LTD** |
| `[ ]` | **Trustpilot** | `93` | `https://www.trustpilot.com/review/reederdevelopments.co.za` | `profiles.trustpilot` | Claim `reederdevelopments.co.za` domain page |
| `[ ]` | **G2** | `92` | `https://www.g2.com/products/new` | `profiles.g2` | List *MyStall: POS & Inventory* under Mobile POS / Retail Software |
| `[ ]` | **Capterra** | `90` | `https://www.capterra.com/vendors/sign-up` | `profiles.capterra` | List *MyStall: POS & Inventory* under Point of Sale (POS) |
| `[ ]` | **BetaList** | `76` | `https://betalist.com/submit` | `profiles.betaList` | Submit apps & interactive calculators (`#interactive-pos-tool`, `#interactive-pao-tool`) |
| `[ ]` | **Indie Hackers** | `80` | `https://www.indiehackers.com/products/new` | `profiles.indieHackers` | Create product pages for your 3 offline-first Android apps |
| `[ ]` | **Dev.to** | `88` | `https://dev.to/` | `profiles.devTo` | Publish technical article on *Offline-First SQLite + AES-256 + ML Kit OCR Architecture* with canonical/backlink to site |
| `[ ]` | **Hashnode** | `85` | `https://hashnode.com/` | `profiles.hashnode` | Cross-post engineering & data architecture articles linking to `reederdevelopments.co.za` |
| `[ ]` | **Medium** | `95` | `https://medium.com/` | `profiles.medium` | Publish guides & link to `shelfmed/guide.html`, `sliptrackerza/guide.html`, `mystall/guide.html` |
| `[ ]` | **Reddit** | `97` | `https://www.reddit.com/` | `profiles.reddit` | Share free zero-install web calculators in `r/PersonalFinanceZA`, `r/Namibia`, `r/androidapps`, `r/smallbusiness` |

---

## Quick Verification Commands

```powershell
# 1. Sync js/seo-config.js across all 81 HTML files and llms.txt:
node scripts/sync-seo-config.js

# 2. Preview IndexNow payload (dry run):
node scripts/submit-indexnow.js --dry-run

# 3. Ping Bing, DuckDuckGo & Yandex via IndexNow after pushing to GitHub:
node scripts/submit-indexnow.js

# 4. Update Android App Links SHA-256 fingerprints in .well-known/assetlinks.json:
node scripts/update-assetlinks.js --shelfmed="AA:BB:..." --sliptrackerza="CC:DD:..." --mystallpos="EE:FF:..."
```

# ReederDevelopments — High-DR Backlink, Gaming Directory & Entity Authority Checklist

This checklist provides the highest-leverage **free, high-Domain-Rating (DR)** directories, indie game portals, software comparison hubs, and AI search citation sources for **`https://reederdevelopments.co.za`** and all 5 published Google Play apps:

1. **Party vs Dungeon: Idle RPG (`v1.0.0`)** — `https://reederdevelopments.co.za/partyvsdungeon.html` | [Google Play](https://play.google.com/store/apps/details?id=com.reederdevelopments.partyvsdungeon) | [YouTube Trailer](https://youtu.be/-OgHnN_6uQE)
2. **PartyHub: Local Party Games (`v1.0.0`)** — `https://reederdevelopments.co.za/partyhub.html` | [Google Play](https://play.google.com/store/apps/details?id=com.reederdevelopments.party_games)
3. **MyStall: POS & Inventory (`v2.0.1`)** — `https://reederdevelopments.co.za/mystall.html` | [Google Play](https://play.google.com/store/apps/details?id=com.reederdevelopments.mystallpos)
4. **Slip Tracker ZA (`v2.0.0`)** — `https://reederdevelopments.co.za/sliptrackerza.html` | [Google Play](https://play.google.com/store/apps/details?id=com.reederdevelopments.sliptrackerza)
5. **ShelfMed: Medicine Tracker (`v2.0.0`)** — `https://reederdevelopments.co.za/shelfmed.html` | [Google Play](https://play.google.com/store/apps/details?id=com.reederdevelopments.shelfmed)

---

## How to Connect Claimed Profiles to Your Website's JSON-LD `sameAs` Graph

Whenever you claim any profile below:
1. Open **[`js/seo-config.js`](js/seo-config.js)** and paste your live profile URL into the matching key inside `SEO_CONFIG.profiles` (for example `alternativeTo`, `itchIo`, `indieDb`, `tapTap`, `productHunt`, `crunchbase`, `trustpilot`, `g2`, `capterra`, `reddit`, etc.).
2. Run one command in the terminal:
   ```powershell
   node scripts/sync-seo-config.js
   ```
3. This automatically injects your new profile URL into the Schema.org `Organization` `sameAs` array across all **132 HTML pages**, updates the footer social badge bar, and updates [`llms.txt`](llms.txt).

---

## 1. Search Engines, App Stores & Core Entity Verification (Completed / Active)

- [x] **Google Play Store Developer & 5 App Listings** (`DR 99`)
  - Ensure the **Developer Website** field in Google Play Console (`Store presence -> Store settings`) is set to `https://reederdevelopments.co.za` for all 5 apps.
  - Ensure **Party vs Dungeon: Idle RPG**'s Google Play Store listing includes the official YouTube trailer (`https://youtu.be/-OgHnN_6uQE`) and links to `https://reederdevelopments.co.za/partyvsdungeon/privacy.html`.
- [x] **Google Search Console (`https://reederdevelopments.co.za/sitemap.xml`)**
- [x] **Bing Webmaster Tools & IndexNow Instant Ping** (`node scripts/submit-indexnow.js`)
- [x] **YouTube Official Channel (`@ReederDev`)** (`DR 99`)
  - In the description of **`https://youtu.be/-OgHnN_6uQE`** (*Party vs Dungeon: Idle RPG*), paste these 3 exact backlinks in the first 3 lines:
    ```text
    ⚔️ Play Party vs Dungeon: Idle RPG Free on Google Play: https://play.google.com/store/apps/details?id=com.reederdevelopments.partyvsdungeon
    🎲 Try the Live 11-Tier Chest Forge Simulator in Browser: https://reederdevelopments.co.za/partyvsdungeon.html#interactive-forge-tool
    📜 12 Idle RPG Mechanics & Rarity Drop Table Guide: https://reederdevelopments.co.za/partyvsdungeon/guide.html
    🎁 Free Launch Gift Code (Enter in Profile): PartyWelcome
    ```

---

## 2. Mobile Gaming & Indie RPG Directories (Highest Priority for `Party vs Dungeon` & `PartyHub`)

- [ ] **itch.io (`DR 92` — Dofollow Creator & Android Page)**
  - **URL:** `https://itch.io/game/new`
  - **How to list:** Create a free creator page (`reederdevelopments.itch.io/party-vs-dungeon`), set Classification to `Games -> Role Playing`, link the external **Google Play Store** download button, embed the YouTube video (`https://youtu.be/-OgHnN_6uQE`), and link back to `https://reederdevelopments.co.za/partyvsdungeon.html` and the live Chest Forge Simulator.
  - **Config key in `js/seo-config.js`:** `itchIo`
- [ ] **IndieDB (`DR 85` — High-Authority Indie Game Database)**
  - **URL:** `https://www.indiedb.com/games/add`
  - **How to list:** Add *Party vs Dungeon: Idle RPG* under Android / Role Playing / Arcade, upload the 4 promo screenshots (`images/partyvsdungeon-promo-1.jpg`..`4.jpg`), embed `https://youtu.be/-OgHnN_6uQE`, and set the Homepage link to `https://reederdevelopments.co.za/partyvsdungeon.html`.
  - **Config key in `js/seo-config.js`:** `indieDb`
- [ ] **TapTap (`DR 84` — Global Android RPG Discovery Platform)**
  - **URL:** `https://www.taptap.io/developer`
  - **How to list:** Claim or submit `com.reederdevelopments.partyvsdungeon` and link the official website `https://reederdevelopments.co.za/partyvsdungeon.html`.
  - **Config key in `js/seo-config.js`:** `tapTap`
- [ ] **AlternativeTo.net (`DR 84` — Huge SEO + LLM Citation Source)**
  - **URL:** `https://alternativeto.net/`
  - **How to list:** Use the ready-to-paste copy in [`marketing/aso-and-outreach-pack.md`](marketing/aso-and-outreach-pack.md) (Part 2) to submit all 5 apps:
    - *Party vs Dungeon: Idle RPG* (Alternative to: *Dungeon Rush, Soda Dungeon 2, Nonstop Knight, Clickpocalypse II, Idle Slayer, Pixel Dungeon*)
    - *PartyHub: Local Party Games* (Alternative to: *Jackbox Party Pack, Heads Up!, Psych!, Picolo, Out of the Loop*)
    - *MyStall: POS & Inventory* (Alternative to: *Loyverse POS, Square Point of Sale, Yoco, SumUp*)
    - *Slip Tracker ZA* (Alternative to: *22seven, Expensify, Smart Receipts*)
    - *ShelfMed* (Alternative to: *Medisafe, MyTherapy, EveryDose*)
  - **Config key in `js/seo-config.js`:** `alternativeTo`
- [ ] **Incremental Games Plaza (`plaza.dsolver.ca` — Dedicated Idle/Incremental Directory)**
  - **URL:** `https://plaza.dsolver.ca/`
  - **How to list:** Submit *Party vs Dungeon: Idle RPG* with tags `Android`, `Offline`, `RPG`, `Loot`, linking both the Google Play listing and the browser Chest Forge Simulator (`https://reederdevelopments.co.za/partyvsdungeon.html#interactive-forge-tool`).
- [ ] **TouchArcade Forums & AndroidGaming Communities (`DR 82`)**
  - **Subreddits:** `r/incremental_games`, `r/AndroidGaming`, `r/idlegames`, `r/PixelArt`
  - **How to post:** Use the ready-to-post launch template in [`marketing/aso-and-outreach-pack.md`](marketing/aso-and-outreach-pack.md) (Section 3.5) featuring promo code `PartyWelcome`, the YouTube trailer (`https://youtu.be/-OgHnN_6uQE`), and the interactive browser simulator link.
  - **Config key in `js/seo-config.js`:** `reddit`

---

## 3. SaaS, Startup & Developer Authority Directories

- [ ] **Product Hunt (`DR 91`)** — Launch *Party vs Dungeon: Idle RPG* and *MyStall POS* (`productHunt` in `js/seo-config.js`)
- [ ] **Google Business Profile (`DR 99`)** — Claim `ReederDevelopments` in Western Cape, South Africa (`googleBusiness` in `js/seo-config.js`)
- [ ] **Crunchbase (`DR 91`)** — Organization profile for `ReederDevelopments` (`crunchbase` in `js/seo-config.js`)
- [ ] **Indie Hackers (`DR 80`)** — Product & Studio profile (`indieHackers` in `js/seo-config.js`)
- [ ] **BetaList (`DR 76`)** — Startup submission (`betaList` in `js/seo-config.js`)
- [ ] **Dev.to / Hashnode / Medium (`DR 88–94`)** — Publish a technical devlog: *"How We Built a 16-Bit 3-Hero Idle RPG & 11-Tier Chest Forge in Flutter Flame (With Live Web Math Simulator)"* linking back to `https://reederdevelopments.co.za/partyvsdungeon.html` and `https://reederdevelopments.co.za/partyvsdungeon/guide.html` (`devTo`, `hashnode`, `medium` in `js/seo-config.js`).
- [ ] **G2 / Capterra / Trustpilot (`DR 90+`)** — Software studio & POS listings (`g2`, `capterra`, `trustpilot` in `js/seo-config.js`).

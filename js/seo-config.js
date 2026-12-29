/**
 * ============================================================================
 * ReederDevelopments — Central SEO, Entity-Linking & Authority Profiles Config
 * ============================================================================
 *
 * Single source of truth for:
 *  1. Brand & Website Identity (Organization, WebSite & SoftwareApplication schema)
 *  2. External High-Authority Profile URLs (`sameAs` entity graph & footer social badges)
 *  3. IndexNow Instant Search Engine Ping Configuration
 *
 * HOW TO ADD NEW AUTHORITY PROFILES AS YOU CLAIM THEM:
 *  1. Paste your live profile URL into the matching field inside `profiles` below.
 *     (Leave any unclaimed profile as an empty string `""` — empty strings are
 *      automatically filtered out of JSON-LD `sameAs` arrays and UI footer icons!)
 *  2. Run `node scripts/sync-seo-config.js` to pre-bake updated `sameAs` arrays,
 *     canonical/OpenGraph/Twitter tags, `/llms.txt`, and `/sitemap.xml` across all HTML pages
 *     (and runtime `js/effects.js` also syncs them dynamically in the browser).
 */

(function (root, factory) {
  const config = factory();
  if (typeof module === 'object' && module.exports) {
    module.exports = config;
  }
  if (root) {
    root.REEDER_SEO_CONFIG = config;
  }
})(typeof window !== 'undefined' ? window : globalThis, function () {
  const SEO_CONFIG = {
    siteUrl: 'https://reederdevelopments.co.za',
    brandName: 'ReederDevelopments',
    legalName: 'REEDERDEVELOPMENTS (PTY) LTD',
    founderName: 'Neil Reeder',
    email: 'reederdevelopments@gmail.com',
    adminEmail: 'admin@reederdevelopments.co.za',
    telephone: '+27-74-262-5644',
    whatsappUrl: 'https://wa.me/27742625644',
    defaultOgImage: 'https://reederdevelopments.co.za/images/ReederDevLogo.jpeg',
    description:
      'ReederDevelopments is a South African & global software, web design, data engineering (GCP & SQL), Jasper BI reporting, Go/Wails desktop, and Flutter mobile app studio — official publisher of ShelfMed, Slip Tracker ZA, MyStall: POS & Inventory, PartyHub: Local Party Games & Party vs Dungeon: Idle RPG.',

    // IndexNow Key (matches /e4b8c9d2a1f047389c6b5e2d1a0f8e7c.txt in public root)
    indexNowKey: 'e4b8c9d2a1f047389c6b5e2d1a0f8e7c',
    indexNowKeyLocation: 'https://reederdevelopments.co.za/e4b8c9d2a1f047389c6b5e2d1a0f8e7c.txt',

    /**
     * External Authority & Directory Profiles (`sameAs` Entity Graph)
     * - Fill in any empty string `""` once you claim the profile (see BACKLINK_CHECKLIST.md).
     * - Non-empty URLs are automatically included in JSON-LD `sameAs` and footer links.
     */
    profiles: {
      // Active Official Profiles
      github: 'https://github.com/reederdevelopments',
      linkedin: 'https://www.linkedin.com/company/reederdevelopments',
      youtube: 'https://www.youtube.com/@ReederDev',
      facebook: 'https://www.facebook.com/profile.php?id=61595062584720',
      instagram: 'https://www.instagram.com/reederdevelopments/',
      whatsapp: 'https://wa.me/27742625644',

      // Google Play Store Developer & Published App Listings
      googlePlayShelfMed: 'https://play.google.com/store/apps/details?id=com.reederdevelopments.shelfmed',
      googlePlaySlipTrackerZA: 'https://play.google.com/store/apps/details?id=com.reederdevelopments.sliptrackerza',
      googlePlayMyStallPOS: 'https://play.google.com/store/apps/details?id=com.reederdevelopments.mystallpos',
      googlePlayPartyHub: 'https://play.google.com/store/apps/details?id=com.reederdevelopments.party_games',
      googlePlayPartyVsDungeon: 'https://play.google.com/store/apps/details?id=com.reederdevelopments.partyvsdungeon',

      // High-DR Social, Launch, SaaS & Gaming Directories (Paste URLs here as you claim them — empty strings are ignored)
      twitter: '',          // e.g. 'https://x.com/reederdev'
      productHunt: '',      // e.g. 'https://www.producthunt.com/products/party-vs-dungeon-idle-rpg'
      crunchbase: '',       // e.g. 'https://www.crunchbase.com/organization/reederdevelopments'
      trustpilot: '',       // e.g. 'https://www.trustpilot.com/review/reederdevelopments.co.za'
      g2: '',               // e.g. 'https://www.g2.com/products/reederdevelopments/reviews'
      capterra: '',         // e.g. 'https://www.capterra.com/p/reederdevelopments'
      alternativeTo: '',    // e.g. 'https://alternativeto.net/software/party-vs-dungeon-idle-rpg/about/'
      itchIo: '',           // e.g. 'https://reederdevelopments.itch.io/party-vs-dungeon'
      indieDb: '',          // e.g. 'https://www.indiedb.com/games/party-vs-dungeon-idle-rpg'
      tapTap: '',           // e.g. 'https://www.taptap.io/app/party-vs-dungeon'
      betaList: '',         // e.g. 'https://betalist.com/startups/reederdevelopments'
      indieHackers: '',     // e.g. 'https://www.indiehackers.com/product/reederdevelopments'
      medium: '',           // e.g. 'https://medium.com/@reederdevelopments'
      devTo: '',            // e.g. 'https://dev.to/reederdevelopments'
      hashnode: '',         // e.g. 'https://hashnode.com/@reederdevelopments'
      reddit: '',           // e.g. 'https://www.reddit.com/user/ReederDevelopments/'
      googleBusiness: ''    // e.g. 'https://g.page/r/reederdevelopments'
    },

    /**
     * Metadata & Icon mapping for UI rendering of active social/authority badges
     */
    profileMeta: {
      github: { label: 'GitHub', icon: 'fa-brands fa-github', hoverClass: 'hover:border-slate-400/50 hover:text-white' },
      linkedin: { label: 'LinkedIn', icon: 'fa-brands fa-linkedin-in', hoverClass: 'hover:border-sky-500/50 hover:text-sky-400' },
      twitter: { label: 'X (Twitter)', icon: 'fa-brands fa-x-twitter', hoverClass: 'hover:border-slate-400/50 hover:text-white' },
      youtube: { label: 'YouTube', icon: 'fa-brands fa-youtube', hoverClass: 'hover:border-rose-500/50 hover:text-rose-400' },
      facebook: { label: 'Facebook', icon: 'fa-brands fa-facebook-f', hoverClass: 'hover:border-blue-500/50 hover:text-blue-400' },
      instagram: { label: 'Instagram', icon: 'fa-brands fa-instagram', hoverClass: 'hover:border-pink-500/50 hover:text-pink-400' },
      productHunt: { label: 'Product Hunt', icon: 'fa-brands fa-product-hunt', hoverClass: 'hover:border-orange-500/50 hover:text-orange-400' },
      crunchbase: { label: 'Crunchbase', icon: 'fa-solid fa-building-columns', hoverClass: 'hover:border-cyan-500/50 hover:text-cyan-400' },
      trustpilot: { label: 'Trustpilot', icon: 'fa-solid fa-star', hoverClass: 'hover:border-emerald-500/50 hover:text-emerald-400' },
      g2: { label: 'G2', icon: 'fa-solid fa-award', hoverClass: 'hover:border-orange-500/50 hover:text-orange-400' },
      capterra: { label: 'Capterra', icon: 'fa-solid fa-check-double', hoverClass: 'hover:border-sky-500/50 hover:text-sky-400' },
      alternativeTo: { label: 'AlternativeTo', icon: 'fa-solid fa-shuffle', hoverClass: 'hover:border-cyan-500/50 hover:text-cyan-400' },
      itchIo: { label: 'itch.io', icon: 'fa-brands fa-itch-io', hoverClass: 'hover:border-rose-500/50 hover:text-rose-400' },
      indieDb: { label: 'IndieDB', icon: 'fa-solid fa-gamepad', hoverClass: 'hover:border-amber-500/50 hover:text-amber-400' },
      tapTap: { label: 'TapTap', icon: 'fa-solid fa-mobile-screen', hoverClass: 'hover:border-cyan-500/50 hover:text-cyan-400' },
      betaList: { label: 'BetaList', icon: 'fa-solid fa-rocket', hoverClass: 'hover:border-purple-500/50 hover:text-purple-400' },
      indieHackers: { label: 'Indie Hackers', icon: 'fa-solid fa-code', hoverClass: 'hover:border-blue-500/50 hover:text-blue-400' },
      medium: { label: 'Medium', icon: 'fa-brands fa-medium', hoverClass: 'hover:border-slate-300/50 hover:text-white' },
      devTo: { label: 'Dev.to', icon: 'fa-brands fa-dev', hoverClass: 'hover:border-slate-300/50 hover:text-white' },
      hashnode: { label: 'Hashnode', icon: 'fa-brands fa-hashnode', hoverClass: 'hover:border-blue-500/50 hover:text-blue-400' },
      reddit: { label: 'Reddit', icon: 'fa-brands fa-reddit-alien', hoverClass: 'hover:border-orange-500/50 hover:text-orange-400' },
      googlePlayShelfMed: { label: 'Google Play (ShelfMed)', icon: 'fa-brands fa-google-play', hoverClass: 'hover:border-emerald-500/50 hover:text-emerald-400' },
      googlePlayPartyVsDungeon: { label: 'Google Play (Party vs Dungeon)', icon: 'fa-solid fa-dungeon', hoverClass: 'hover:border-amber-500/50 hover:text-amber-400' }
    },

    /**
     * Returns a deduplicated array of all non-empty profile URLs for Schema.org `sameAs`
     */
    getActiveSameAs() {
      return Array.from(
        new Set(
          Object.values(this.profiles)
            .map((u) => (typeof u === 'string' ? u.trim() : ''))
            .filter((u) => u.length > 0 && /^https?:\/\//i.test(u))
        )
      );
    },

    /**
     * Returns an array of `{ key, url, label, icon, hoverClass }` for non-empty UI badges
     */
    getActiveBadgeLinks() {
      const list = [];
      for (const [key, meta] of Object.entries(this.profileMeta)) {
        const url = (this.profiles[key] || '').trim();
        if (url && /^https?:\/\//i.test(url)) {
          list.push(Object.assign({ key, url }, meta));
        }
      }
      return list;
    }
  };

  return SEO_CONFIG;
});

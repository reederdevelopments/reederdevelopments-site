#!/usr/bin/env node
/**
 * ============================================================================
 * ReederDevelopments — Android App Links (assetlinks.json) Updater
 * ============================================================================
 *
 * WHERE TO COPY YOUR SHA-256 FINGERPRINTS IN GOOGLE PLAY CONSOLE:
 * 1. Open Google Play Console -> Select your app (ShelfMed, Slip Tracker ZA, or MyStall POS)
 * 2. In the left menu, go to: Grow users -> Deep links (or Test and release -> Setup -> App signing)
 * 3. Copy the "App signing key certificate" SHA-256 fingerprint
 *    (Format: 32 hex pairs separated by colons, e.g. "AB:CD:12:...:9F")
 *
 * HOW TO UPDATE .well-known/assetlinks.json IN ONE COMMAND:
 *
 * Option A — Pass flags on the command line (updates one, two, or all three apps at once):
 *   node scripts/update-assetlinks.js --shelfmed="AA:BB:..." --sliptrackerza="CC:DD:..." --mystallpos="EE:FF:..."
 *
 * Option B — Paste your 3 fingerprints directly into DEFAULT_FINGERPRINTS below and run:
 *   node scripts/update-assetlinks.js
 */

const fs = require('fs');
const path = require('path');

const ASSETLINKS_PATH = path.resolve(__dirname, '..', '.well-known', 'assetlinks.json');

// Paste your Play Console "App signing key certificate" SHA-256 fingerprints here if not passing CLI flags:
const DEFAULT_FINGERPRINTS = {
  'com.reederdevelopments.shelfmed': [
    // e.g. '12:34:56:78:90:AB:CD:EF:12:34:56:78:90:AB:CD:EF:12:34:56:78:90:AB:CD:EF:12:34:56:78:90:AB:CD:EF'
  ],
  'com.reederdevelopments.sliptrackerza': [
    // e.g. '12:34:56:78:90:AB:CD:EF:12:34:56:78:90:AB:CD:EF:12:34:56:78:90:AB:CD:EF:12:34:56:78:90:AB:CD:EF'
  ],
  'com.reederdevelopments.mystallpos': [
    // e.g. '12:34:56:78:90:AB:CD:EF:12:34:56:78:90:AB:CD:EF:12:34:56:78:90:AB:CD:EF:12:34:56:78:90:AB:CD:EF'
  ],
  'com.reederdevelopments.party_games': [
    // e.g. '12:34:56:78:90:AB:CD:EF:12:34:56:78:90:AB:CD:EF:12:34:56:78:90:AB:CD:EF:12:34:56:78:90:AB:CD:EF'
  ],
  'com.reederdevelopments.partyvsdungeon': [
    // e.g. '12:34:56:78:90:AB:CD:EF:12:34:56:78:90:AB:CD:EF:12:34:56:78:90:AB:CD:EF:12:34:56:78:90:AB:CD:EF'
  ]
};

const CLI_MAP = {
  '--shelfmed': 'com.reederdevelopments.shelfmed',
  '--sliptracker': 'com.reederdevelopments.sliptrackerza',
  '--sliptrackerza': 'com.reederdevelopments.sliptrackerza',
  '--mystall': 'com.reederdevelopments.mystallpos',
  '--mystallpos': 'com.reederdevelopments.mystallpos',
  '--partyhub': 'com.reederdevelopments.party_games',
  '--party_games': 'com.reederdevelopments.party_games',
  '--partyvsdungeon': 'com.reederdevelopments.partyvsdungeon'
};

const SHA256_REGEX = /^([0-9A-F]{2}:){31}[0-9A-F]{2}$/;

function normalizeFingerprint(raw) {
  const cleaned = String(raw || '')
    .trim()
    .replace(/^sha256:\s*/i, '')
    .toUpperCase();
  // If user pasted 64 hex chars without colons, insert colons automatically
  if (/^[0-9A-F]{64}$/.test(cleaned)) {
    return cleaned.match(/.{1,2}/g).join(':');
  }
  return cleaned;
}

function parseArgs(argv) {
  const updates = {};
  for (let i = 2; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === '--help' || arg === '-h') {
      console.log(
        'Usage:\n' +
        '  node scripts/update-assetlinks.js \\\n' +
        '    --shelfmed="AA:BB:..." \\\n' +
        '    --sliptrackerza="CC:DD:..." \\\n' +
        '    --mystallpos="EE:FF:..."\n'
      );
      process.exit(0);
    }

    const eqIdx = arg.indexOf('=');
    const flag = eqIdx !== -1 ? arg.slice(0, eqIdx) : arg;
    const val = eqIdx !== -1 ? arg.slice(eqIdx + 1) : argv[++i];
    const pkg = CLI_MAP[flag.toLowerCase()];
    if (pkg && val) {
      const fps = val
        .split(',')
        .map(normalizeFingerprint)
        .filter(Boolean);
      updates[pkg] = fps;
    }
  }
  return updates;
}

function run() {
  if (!fs.existsSync(ASSETLINKS_PATH)) {
    console.error('Error: .well-known/assetlinks.json not found at', ASSETLINKS_PATH);
    process.exit(1);
  }

  const currentJson = JSON.parse(fs.readFileSync(ASSETLINKS_PATH, 'utf8'));
  const cliUpdates = parseArgs(process.argv);

  const packageOrder = [
    'com.reederdevelopments.shelfmed',
    'com.reederdevelopments.sliptrackerza',
    'com.reederdevelopments.mystallpos',
    'com.reederdevelopments.party_games',
    'com.reederdevelopments.partyvsdungeon'
  ];

  // Index existing entries by package_name
  const existingByPkg = {};
  for (const item of currentJson) {
    if (item && item.target && item.target.package_name) {
      existingByPkg[item.target.package_name] = item.target.sha256_cert_fingerprints || [];
    }
  }

  const output = packageOrder.map((pkg) => {
    let fingerprints = cliUpdates[pkg];
    if (!fingerprints || fingerprints.length === 0) {
      const defaults = (DEFAULT_FINGERPRINTS[pkg] || []).map(normalizeFingerprint).filter(Boolean);
      fingerprints = defaults.length > 0 ? defaults : (existingByPkg[pkg] || [
        '00:00:00:00:00:00:00:00:00:00:00:00:00:00:00:00:00:00:00:00:00:00:00:00:00:00:00:00:00:00:00:00'
      ]);
    }

    for (const fp of fingerprints) {
      if (!SHA256_REGEX.test(fp)) {
        console.error(`Invalid SHA-256 fingerprint for ${pkg}: "${fp}"`);
        console.error('Expected 32 uppercase hex pairs separated by colons (or 64 hex chars).');
        process.exit(1);
      }
    }

    return {
      relation: ['delegate_permission/common.handle_all_urls'],
      target: {
        namespace: 'android_app',
        package_name: pkg,
        sha256_cert_fingerprints: Array.from(new Set(fingerprints))
      }
    };
  });

  fs.writeFileSync(ASSETLINKS_PATH, JSON.stringify(output, null, 2) + '\n', 'utf8');

  console.log('Updated .well-known/assetlinks.json (valid JSON for Google Play Deep Link Validator):');
  for (const entry of output) {
    const pkg = entry.target.package_name;
    const fps = entry.target.sha256_cert_fingerprints;
    const isPlaceholder = fps.some((f) => f.startsWith('00:00:00:00:00:00'));
    console.log(`  - ${pkg}: ${fps.join(', ')}${isPlaceholder ? '  [PLACEHOLDER — replace via CLI or DEFAULT_FINGERPRINTS]' : '  [VERIFIED FORMAT]'}`);
  }
}

run();

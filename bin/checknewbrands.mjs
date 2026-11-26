#!/usr/bin/env node

/**
 * CheckNewBrands CLI (Zero Dependencies, Node 18+)
 * Usage:
 *   npx github:GabrielSDG/checknewbrands-cli <brand> [--country=BR] [--industry=ai] [--json] [--suggest]
 */

const API_BASE = 'https://api.checknewbrands.com/api/v1';

const COLORS = {
  reset: '\x1b[0m',
  bold: '\x1b[1m',
  dim: '\x1b[2m',
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  cyan: '\x1b[36m',
};

function printHelp() {
  console.log(`
${COLORS.bold}CheckNewBrands CLI${COLORS.reset} — Instant Domain (Live RDAP) & Social Handle Checker

${COLORS.bold}Usage:${COLORS.reset}
  checknewbrands <brand> [options]

${COLORS.bold}Options:${COLORS.reset}
  --country=XX      2-letter ISO country code for local ccTLD (e.g. US, BR, PL, DE, GB)
  --industry=NAME   Industry for suggestions: general | tech | ai | ecommerce | creative | finance
  --suggest         Only generate free brand name ideas for <brand>
  --badge           Print live GitHub README SVG Markdown badge
  --json            Output raw JSON for scripting / CI pipelines
  -h, --help        Show this help message

${COLORS.bold}Examples:${COLORS.reset}
  npx github:GabrielSDG/checknewbrands-cli lumina
  npx github:GabrielSDG/checknewbrands-cli verdeshop --country=BR --industry=ecommerce
  npx github:GabrielSDG/checknewbrands-cli orbitai --industry=ai --badge

Full 73+ TLDs, 31+ social networks, Bulk CSV & REST API: https://checknewbrands.com
`);
}

function parseArgs(argv) {
  const opts = {
    brand: '',
    country: undefined,
    industry: 'general',
    suggestOnly: false,
    badgeOnly: false,
    json: false,
    help: false,
  };

  for (const arg of argv) {
    if (arg === '-h' || arg === '--help') opts.help = true;
    else if (arg === '--json') opts.json = true;
    else if (arg === '--suggest') opts.suggestOnly = true;
    else if (arg === '--badge') opts.badgeOnly = true;
    else if (arg.startsWith('--country=')) opts.country = arg.slice('--country='.length).toUpperCase();
    else if (arg.startsWith('--industry=')) opts.industry = arg.slice('--industry='.length).toLowerCase();
    else if (!arg.startsWith('-') && !opts.brand) opts.brand = arg;
  }

  return opts;
}

async function run() {
  const opts = parseArgs(process.argv.slice(2));
  if (opts.help || !opts.brand) {
    printHelp();
    process.exit(opts.help ? 0 : 1);
  }

  const clean = opts.brand.trim();

  if (opts.badgeOnly) {
    const encoded = encodeURIComponent(clean.toLowerCase());
    console.log(
      `[![${clean} Availability on CheckNewBrands](${API_BASE}/badge/${encoded}.svg)](https://checknewbrands.com/en-US/check/${encoded}?utm_source=cli_badge&utm_medium=github)`
    );
    return;
  }

  if (opts.suggestOnly) {
    const url = `${API_BASE}/public/suggestions?name=${encodeURIComponent(clean)}&industry=${encodeURIComponent(opts.industry)}`;
    const res = await fetch(url, { headers: { Accept: 'application/json' } });
    const body = await res.json();
    if (!res.ok) {
      console.error(`Error (${res.status}):`, body?.error?.message ?? 'Request failed');
      process.exit(1);
    }
    if (opts.json) {
      console.log(JSON.stringify(body.data, null, 2));
      return;
    }
    console.log(`\n${COLORS.bold}Brand Ideas for "${body.data.seed}" (${body.data.industry}):${COLORS.reset}`);
    for (const item of body.data.suggestions || []) {
      console.log(`  • ${COLORS.cyan}${item.name}${COLORS.reset} ${COLORS.dim}(${item.style})${COLORS.reset}`);
    }
    console.log(`\nCheck any candidate across 73+ domains & 31+ socials -> https://checknewbrands.com/en-US/generator\n`);
    return;
  }

  const payload = {
    name: clean,
    industry: opts.industry,
    ...(opts.country ? { countryCode: opts.country } : {}),
  };

  const res = await fetch(`${API_BASE}/public/check`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(payload),
  });
  const body = await res.json();
  if (!res.ok) {
    console.error(`Error (${res.status}):`, body?.error?.message ?? 'Request failed');
    process.exit(1);
  }

  const data = body.data;
  if (opts.json) {
    console.log(JSON.stringify(data, null, 2));
    return;
  }

  const scoreColor =
    data.score.overall >= 75 ? COLORS.green : data.score.overall >= 50 ? COLORS.cyan : COLORS.yellow;

  console.log(`\n${COLORS.bold}CheckNewBrands Report: ${data.name}${COLORS.reset} (${data.country})`);
  console.log(
    `Score: ${scoreColor}${COLORS.bold}${data.score.overall}% (${data.score.rating})${COLORS.reset} · ` +
      `${data.availableDomainsCount}/${data.totalDomains} domains · ` +
      `${data.availablePlatformsCount}/${data.totalPlatforms} socials\n`
  );

  console.log(`${COLORS.bold}Domains (Live RDAP):${COLORS.reset}`);
  for (const d of data.domains || []) {
    const status = d.available ? `${COLORS.green}✔ AVAILABLE${COLORS.reset}` : `${COLORS.red}✘ TAKEN${COLORS.reset}`;
    console.log(`  ${d.fullDomain.padEnd(26)} ${status}`);
  }

  console.log(`\n${COLORS.bold}Social Handles:${COLORS.reset}`);
  for (const p of data.platforms || []) {
    const status = p.available ? `${COLORS.green}✔ AVAILABLE${COLORS.reset}` : `${COLORS.red}✘ TAKEN${COLORS.reset}`;
    console.log(`  ${p.displayName.padEnd(26)} ${status}`);
  }

  if (Array.isArray(data.suggestions) && data.suggestions.length > 0) {
    console.log(`\n${COLORS.bold}Top Alternatives:${COLORS.reset} ${data.suggestions.slice(0, 6).map((s) => s.name).join(', ')}`);
  }

  const reportUrl = `https://checknewbrands.com/en-US/check/${encodeURIComponent(data.name)}?utm_source=cli&utm_medium=oss`;
  console.log(`\n${COLORS.dim}Full Audit & PDF Report:${COLORS.reset}  ${COLORS.cyan}${reportUrl}${COLORS.reset}`);
  console.log(
    `${COLORS.dim}Live SVG Badge:${COLORS.reset}           ${API_BASE}/badge/${encodeURIComponent(data.name)}.svg`
  );
  console.log(
    `${COLORS.dim}Unlock 73+ TLDs & 31+ Networks (+ Bulk CSV & API):${COLORS.reset} https://checknewbrands.com/en-US/precos\n`
  );
}

run().catch((err) => {
  console.error('Unexpected error:', err instanceof Error ? err.message : String(err));
  process.exit(1);
});

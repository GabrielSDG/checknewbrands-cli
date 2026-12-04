# CheckNewBrands CLI

[![CheckNewBrands Availability](https://api.checknewbrands.com/api/v1/badge/checknewbrands.svg)](https://checknewbrands.com/en-US/check/checknewbrands?utm_source=github_cli&utm_medium=readme)
[![Glama MCP connector](https://glama.ai/mcp/connectors/com.checknewbrands/mcp/badges/score.svg)](https://glama.ai/mcp/connectors/com.checknewbrands/mcp)
[![mcptry status](https://mcptry.com/badge/com.checknewbrands/mcp)](https://mcptry.com/servers/com.checknewbrands/mcp)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)
[![Node >= 18](https://img.shields.io/badge/Node.js-%3E%3D18-brightgreen.svg)](https://nodejs.org)

Check **live domain availability (RDAP)** and **social media handles** (Instagram, TikTok, YouTube, X/Twitter, GitHub) right from your terminal — **zero dependencies, zero API key, zero signup**.

Powered by [CheckNewBrands.com](https://checknewbrands.com?utm_source=github_cli&utm_medium=readme) — built for both **individuals / creators (PF)** and **startups / agencies / companies (PJ)**.

---

## Quick Start (Zero Install)

```bash
npx github:GabrielSDG/checknewbrands-cli lumina
```

Check with your country ccTLD (`.com.br`, `.de`, `.pl`, `.co.uk`, etc.) and industry suggestions:

```bash
# Brazil (.com.br + .com + socials)
npx github:GabrielSDG/checknewbrands-cli verdeshop --country=BR --industry=ecommerce

# AI Startup (.ai + .com + .io + GitHub + X)
npx github:GabrielSDG/checknewbrands-cli orbitai --industry=ai

# Generate free brand name ideas
npx github:GabrielSDG/checknewbrands-cli nova --industry=tech --suggest

# JSON output for scripts & CI
npx github:GabrielSDG/checknewbrands-cli kinetik --json

# Generate a live GitHub README SVG availability badge
npx github:GabrielSDG/checknewbrands-cli lumina --badge
```

---

## Remote MCP Server (Model Context Protocol v2.0.0 — Business Plan)

Connect **Claude Desktop, Cursor, VS Code, Windsurf, or any MCP-compatible AI agent** directly to CheckNewBrands' authoritative live RDAP + social media checker via Streamable HTTP (JSON-RPC 2.0):

- **Endpoint:** `https://api.checknewbrands.com/mcp`
- **Official MCP Registry:** `com.checknewbrands/mcp` (`v2.0.0`)
- **Discovery Manifests:** [`/.well-known/mcp.json`](https://checknewbrands.com/.well-known/mcp.json) · [`/.well-known/oauth-protected-resource`](https://api.checknewbrands.com/.well-known/oauth-protected-resource) · [`/.well-known/agent-card.json`](https://checknewbrands.com/.well-known/agent-card.json)
- **Authentication:** Requires a CheckNewBrands **Business Plan** API Token (`Authorization: Bearer cnb_live_...` or `X-API-Key: cnb_live_...`) generated at [app.checknewbrands.com/en-US/api-keys](https://app.checknewbrands.com/en-US/api-keys).

```json
{
  "mcpServers": {
    "checknewbrands": {
      "url": "https://api.checknewbrands.com/mcp",
      "headers": {
        "Authorization": "Bearer cnb_live_your_business_token"
      }
    }
  }
}
```

**Annotated Read-Only MCP Tools (`readOnlyHint: true`, `destructiveHint: false`):**
1. `check_brand_availability` — Live ICANN RDAP + DoH domain checks (73+ TLDs) and real-time social handle verification (31+ platforms) tied to your Business account quota.
2. `evaluate_brand_intelligence` — Brand Radio Test linguistic scoring, visual typosquatting risk, defensive domain recommendations, and official INPI/USPTO/EUIPO/WIPO trademark search portals.
3. `compare_brands` — Agency side-by-side comparison matrix for 2–5 naming finalists with unified ranking and winner verdict.
4. `list_supported_markets_and_pricing` — Global coverage across 62 localized editions, 27 country ccTLD checkers, and 36 billing currencies.

### Try & Inspect on Glama & MCP Directories

Browse all 4 annotated tools, review our **TDQS Grade A** quality score, or test the server online with [MCP Inspector](https://glama.ai/mcp/inspector) via our verified [Glama MCP connector listing](https://glama.ai/mcp/connectors/com.checknewbrands/mcp):

- **Glama (Healthy · TDQS Grade A):** [glama.ai/mcp/connectors/com.checknewbrands/mcp](https://glama.ai/mcp/connectors/com.checknewbrands/mcp)
- **MCPTRY (Security A 100/100 · Working):** [mcptry.com/servers/com.checknewbrands/mcp](https://mcptry.com/servers/com.checknewbrands/mcp)
- **Serverdex (95/100 · Verified):** [serverdex.io/server/com-checknewbrands-mcp](https://serverdex.io/server/com-checknewbrands-mcp)
- **SealKeeper (Owner Verified):** [sealkeeper.run/agents/checknewbrands.com/api-checknewbrands-com](https://sealkeeper.run/agents/checknewbrands.com/api-checknewbrands-com)

---

## Live SVG Badges for Your README

Embed a real-time, Cloudflare-edge-cached availability badge in any GitHub README or blog post:

```markdown
[![MyBrand Availability](https://api.checknewbrands.com/api/v1/badge/mybrand.svg)](https://checknewbrands.com/en-US/check/mybrand)
```

---

## Web Tools & Free Resources

- **Instant Web Checker (73+ TLDs & 31+ Networks):** [checknewbrands.com](https://checknewbrands.com?utm_source=github_cli&utm_medium=readme)
- **Free Brand Name Generator (6 Industries):** [checknewbrands.com/en-US/generator](https://checknewbrands.com/en-US/generator?utm_source=github_cli&utm_medium=readme)
- **Free Embeddable Widget for Blogs & Agencies:** [checknewbrands.com/en-US/embed](https://checknewbrands.com/en-US/embed?utm_source=github_cli&utm_medium=readme)
- **REST API Docs (Bulk 20-Name Check + CSV + Keys):** [checknewbrands.com/en-US/developers](https://checknewbrands.com/en-US/developers?utm_source=github_cli&utm_medium=readme)
- **Specialized Free Tools:**
  - [Instagram Username Checker](https://checknewbrands.com/en-US/tools/instagram-username-checker)
  - [GitHub Org & Username Checker](https://checknewbrands.com/en-US/tools/github-username-checker)
  - [.ai Domain Checker](https://checknewbrands.com/en-US/tools/ai-domain-checker)
  - [.com.br (Registro.br) Checker](https://checknewbrands.com/pt-BR/tools/com-br-domain-checker)
  - [Bulk Brand Name Checker (Agencies / B2B)](https://checknewbrands.com/en-US/tools/bulk-brand-name-checker)
  - [Namechk Alternative Comparison](https://checknewbrands.com/en-US/alternatives/namechk)

---

## Global Pricing & B2B Ready

Need all **73+ domain extensions**, **31+ social platforms** (LinkedIn, Threads, Bluesky, Twitch, Discord, Reddit, Pinterest...), **Bulk 20-name CSV export**, or **REST API keys**?

CheckNewBrands supports **62 languages**, **36 local billing currencies** (USD, BRL with PIX, EUR with SEPA, PLN with BLIK, GBP, JPY, INR...) and **B2B Tax ID invoices** (CNPJ, EU VAT Reverse Charge, US EIN).

See plans at [checknewbrands.com/en-US/precos](https://checknewbrands.com/en-US/precos?utm_source=github_cli&utm_medium=readme).

## License

MIT © [CheckNewBrands](https://checknewbrands.com)

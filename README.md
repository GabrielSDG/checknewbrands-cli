# CheckNewBrands CLI

[![CheckNewBrands Availability](https://api.checknewbrands.com/api/v1/badge/checknewbrands.svg)](https://checknewbrands.com/en-US/check/checknewbrands?utm_source=github_cli&utm_medium=readme)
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

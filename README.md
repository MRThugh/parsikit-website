# ParsiKit Official Website & Multilingual Documentation Hub

> **Production-Grade Pure Python Persian Data Infrastructure**  
> **Author & Project Owner:** Ali Kamrani (علی کامرانی) — [@MRThugh](https://github.com/MRThugh)  
> **Official Repository:** [https://github.com/MRThugh/ParsiKit](https://github.com/MRThugh/ParsiKit)  
> **Library Version:** 3.3.4  
> **License:** MIT  

---

## 🌟 Overview

This repository hosts the official developer website and documentation portal for **ParsiKit**, a zero-dependency, high-performance Python infrastructure library for Persian text normalization, national checksum validations (National Code Modulo 11, Bank Card Luhn algorithm, Sheba IBANs), multi-country calendar engines (`IR`, `AF`, `TJ`), universal Iranian data extraction, currency computations, and hardened PII masking.

The website is engineered as a static-first, repository-driven web platform with full support for **four official languages**, client-side search, an in-browser diagnostic studio, legacy Spanish redirect fallbacks, automated CI/CD validation workflows, and 178 prerendered static HTML files (135 active/404 pages + 43 `/es/*` redirect stubs) for technical SEO.

---

## 🌐 Supported Locales & Internationalization Architecture

ParsiKit strictly supports exactly four user-facing languages:

| Language | Internal Locale | URL Prefix | Direction | Script |
|---|---|---|---|---|
| **Persian (Iran)** | `fa-IR` | `/fa/` | RTL | Arabic/Persian |
| **English** | `en` | `/en/` | LTR | Latin |
| **Dari (Afghanistan)** | `prs-AF` | `/prs-af/` | RTL | Arabic/Dari |
| **Tajik (Tajikistan)** | `tg-TJ` | `/tg/` | LTR | Cyrillic |

### Features:
- **True Bidirectionality**: Dedicated RTL styling for Persian and Dari, and clean LTR layout for English and Tajik Cyrillic.
- **Font Stack**: Bundled local **Vazirmatn** webfonts (`.woff2`) declared via `@font-face` in `src/index.css` for instant, crisp Persian typography without CDN dependencies.
- **Documentation Parity**: Exactly 25 documentation files across all 4 languages (100 localized docs) + 13 engineering development docs = **113 total documents**.
- **Context-Preserving Language Switcher**: Retains the user's active topic when switching between languages and falls back gracefully if an equivalent topic does not exist.

---

## 🚀 Architectural Highlights

1. **Repository-Driven Content Pipeline**
   - Automatically synchronizes `repo_data/pyproject.toml` metadata (version, author, license, requirements) and `repo_data/CHANGELOG.md` into strongly typed TypeScript data manifests (`src/data/repoMetadata.ts`, `src/data/docsManifest.ts`, `src/data/changelogData.ts`).
   - Centralizes project constants to eliminate duplicate hardcoded versions and links.

2. **In-Browser Interactive Diagnostic Studio**
   - **Text Cleanser & ZWNJ**: Live Persian character normalization (e.g. Arabic Yeh/Kaf to Persian) and Zero-Width Non-Joiner formatting.
   - **National Code Modulo 11**: Weighted checksum validator with city/province code lookup.
   - **Bank Card Luhn Check**: 16-digit debit/credit card algorithm validation with issuing bank detection.
   - **Number to Words**: Bidirectional Rial/Toman conversion and verbal expansion.
   - **Astronomical Jalali Calendar**: Dual-calendar converter with 33-year astronomical leap cycle precision.
   - **PII Data Masking**: Telecom operator detector (MCI, Irancell, Rightel) and safe masking.
   - *Transparency disclosure*: All algorithms run client-side in the browser via zero-latency TypeScript implementations with zero remote backend dependencies.

3. **Technical SEO & Static Prerendering**
   - Clean, path-based routing: `/en`, `/fa`, `/prs-af`, `/tg`, `/en/docs/:slug`, `/fa/docs/:slug`, etc.
   - Prerendering pipeline (`scripts/prerender.ts`) generates **178 static HTML files** into `dist/` (135 active & 404 pages + 43 `/es/*` redirect stubs) containing crawlable semantic HTML (`<header>`, `<nav>`, `<main>`, `<article>`, `<h1>`, `<p>`, code snippets).
   - Dynamic document head manager (`src/lib/seo.ts`) injecting canonical URLs, OpenGraph, Twitter cards, and reciprocal `rel="alternate"` `hreflang` tags (including `x-default` pointing to `/en`).
   - Schema.org JSON-LD structured data (`SoftwareApplication`, `TechArticle`, and `WebSite`).
   - Auto-generated `sitemap.xml` with Google-standard `<xhtml:link rel="alternate" .../>` annotations and `robots.txt` when a verified `SITE_URL` is provided.

4. **Missing-Translation & Locale Resolution Policy**
   - Core API, guides, tutorials, and getting-started documents exist in full 4-language parity (25 documents in each language).
   - Technical architecture and audit documents under `development/` are maintained exclusively in English.
   - When a document is requested in a locale where translation is not available (such as `development/*` in Persian, Dari, or Tajik):
     - The router marks the document with explicit `fallback` status.
     - The page renders with an accessible notice banner informing the user that official translation is unavailable in their requested language and displaying the original English content.
     - The content article strictly sets `dir="ltr"` and `lang="en-US"`, preserving correct punctuation, code layout, and typography without mislabeling English as RTL.
   - Unknown document slugs or unsupported locale prefixes immediately render a localized, accessible 404 page with `noindex` directives.

5. **Markdown Security & Link Resolution Architecture**
   - **Protocol Allowlist**: Links are verified against a strict protocol allowlist permitting only case-insensitive `http:`, `https:`, and `mailto:` (handling lowercase, uppercase, and mixed-case schemes such as `HTTPS://`, `MaIlTo:`), in-page anchors (`#`), and internal relative documentation paths. Dangerous schemes (`javascript:`, `data:`, `vbscript:`, `file:`, `blob:`, `intent:`) and entity-obfuscated or control-character bypasses (`\u0000-\u001F`, `&#x61;`, etc.) are strictly blocked and rendered as `[unsafe link blocked]`.
   - **Protocol-Relative URL Rejection**: Protocol-relative links (`//example.com`) are explicitly rejected as unsafe references to prevent protocol-downgrade and domain hijacking.
   - **Defense-in-Depth HTML Sanitization**: Raw HTML tags inside Markdown are escaped prior to rendering, and the final HTML output passes through an explicit-allowlist `sanitizeHtml()` pass that strips disallowed tags/attributes (including nested bypasses, event handlers, inline styles, and unsafe URLs) while preserving safe documentation markup, code copy buttons, and disabled task-list checkboxes.
   - **Directory-Relative Resolution**: Links in Markdown (e.g. `../tutorials/datetime.md?mode=basic#setup`) are resolved against the directory of the current document, preserving query parameters and anchors, while blocking path traversals that escape the documentation root namespace.

6. **Legacy Spanish Route Migration & Hosting Limitations**
   - 43 static HTML redirect stubs are generated in `dist/es/*` utilizing client-side `<meta http-equiv="refresh">` and `window.location.replace` while preserving URL query parameters and fragments.
   - Stubs declare `<link rel="canonical">` pointing to the canonical English counterpart and `<meta name="robots" content="noindex, follow">`.
   - **Hosting Platform Limitation**: The deployment target is GitHub Pages, which serves static assets and does not support server-side HTTP 301 headers. Consequently, redirect stubs are labeled as *verified client-side HTML redirect fallbacks*. Server-level rules (`public/_redirects`) are maintained for reverse-proxy and edge-compatible hosts (Cloudflare Pages, Netlify).
   - Spanish is completely removed from active locales, sitemaps, and navigation.

7. **Comprehensive Production Artifact Validator**
   - `scripts/validate-production.ts` performs a 100% comprehensive audit of all generated HTML files across `dist/` (rather than a sample), validating document metadata, lang/dir attributes, unique canonical tags matching expected origin and route, robots directives, and all asset and link references.
   - Strict custom XML parser (`parseXml`) audits `dist/sitemap.xml` for well-formedness, root `<urlset>` declaration, absolute URL consistency, uniqueness, absence of 404/Spanish routes, and matching generated files in `dist/`.
   - Validates reciprocal `hreflang` alternate links across all active pages.
   - Audits local assets (`<script src>`, `<link href>`, `<img src>`, media) and internal anchors (`<a href>`) with directory index resolution, URL decoding, and traversal protection outside `dist/`.
   - Accompanied by a 26-test regression and fixture suite covering 24 distinct positive and negative failure modes.

8. **Accessibility & Purposeful Motion**
   - WCAG 2.2 AA compliant contrast and minimum 44×44px touch targets.
   - Full `prefers-reduced-motion` compliance across all animations using Motion for React (`motion/react` v12).
   - Keyboard accessible modals (`Cmd+K` documentation search) with Arrow Key navigation.

---

## 🛠️ Technology Stack

| Layer | Technology |
|---|---|
| **Runtime & UI** | React 19, TypeScript |
| **Bundler** | Vite 8 |
| **CSS Framework** | Tailwind CSS 4 |
| **Motion & Animation** | Motion (`motion/react` v12) |
| **Icons** | Lucide React |
| **Test Runner** | Node.js built-in test runner (`tsx --test`) |
| **Prerender Engine** | Node.js / TypeScript custom static site generator |

---

## 💻 Development & Build Commands

```bash
# 1. Reproducible dependency installation (requires committed package-lock.json)
npm ci

# 2. Start local development server (runs on port 3000)
npm run dev

# 3. Synchronize upstream repo (managed-file manifest, strict 4-locale parity, coordinated abort)
npm run sync:upstream -- --dry-run

# 4. Regenerate documentation manifests & search bundle from repo_data/
npm run sync:docs

# 5. Run automated unit, security, i18n, routing, sync, and validator regression tests
npm test

# 5. Type-check codebase with strict TypeScript
npm run lint

# 6. Build local distribution (without requiring a production domain)
npm run build

# 7. Audit distribution integrity for local build
npm run validate

# 8. Build and validate for production deployment (with verified origin)
# Standard GitHub Pages project site:
SITE_URL=https://mrthugh.github.io BASE_PATH=/parsikit-website npm run build
SITE_URL=https://mrthugh.github.io BASE_PATH=/parsikit-website npm run validate:production

# Optional custom domain deployment (if apex/root domain configured):
SITE_URL=https://your-custom-domain.example BASE_PATH= npm run build
SITE_URL=https://your-custom-domain.example BASE_PATH= npm run validate:production

# 9. Preview production build locally
npm run preview
```

---

## ⚙️ Environment Configuration & Deployment Architecture

### 1. Authoritative Configuration: `SITE_URL` vs `BASE_PATH`

| Variable | Description | Standard GitHub Pages Example | Custom Domain (Optional) |
|---|---|---|---|
| `SITE_URL` | The verified public **ORIGIN** (scheme + hostname + port). Never includes subpaths. Never use unverified domains. | `https://mrthugh.github.io` | `https://your-custom-domain.example` |
| `BASE_PATH` | The subpath under which the application is mounted. | `/parsikit-website` | `""` (empty for root) |

- **Local Development & Offline Builds**: When `SITE_URL` is omitted, the build and dev server function with 100% feature completeness. Domain-dependent production SEO artifacts (`sitemap.xml`, absolute `canonicalUrl`, absolute `og:url`) are safely omitted to prevent publishing fabricated or incorrect URLs.
- **Strict Production Enforcement**: `npm run validate:production` rejects builds that lack a verified production origin, ensuring that unconfigured environments never deploy silent regressions.
- **Conflict Prevention**: If both standard and Vite-prefixed variables are set (e.g., `SITE_URL` and `VITE_SITE_URL`), their normalized values must match or the build system halts with a configuration error.

### 2. GitHub Pages Project Site Setup (Owner Action)

To enable automated deployments via GitHub Actions (`.github/workflows/deploy.yml`), set the following repository variables in **GitHub Settings > Secrets and variables > Actions > Variables**:

- **Repository Variable**: `SITE_URL` = `https://mrthugh.github.io`
- **Repository Variable**: `BASE_PATH` = `/parsikit-website`

*(If and only if you configure an apex custom domain in GitHub Pages settings, set `SITE_URL=https://your-custom-domain.example` and `BASE_PATH=`)*.

### 3. Hosting Limitations, Robots File & Sitemap Deployment Guidance

When deploying as a GitHub Pages project site (`https://mrthugh.github.io/parsikit-website/`), understand the following distinctions:

- **Domain-Root Robots File (`https://mrthugh.github.io/robots.txt`)**:
  Search engine crawlers (Googlebot, Bingbot, Yandex) request robots instructions **strictly from the origin root** (`https://mrthugh.github.io/robots.txt`). This file is governed exclusively by the owner's root GitHub Pages repository (`MRThugh/MRThugh.github.io`), not by this project-site repository.
- **Project-Level Robots File (`https://mrthugh.github.io/parsikit-website/robots.txt`)**:
  Generated by this repository's static prerender pipeline into `dist/robots.txt`. While it correctly contains `User-agent: *`, `Allow: /`, and `Sitemap: https://mrthugh.github.io/parsikit-website/sitemap.xml`, crawlers do **not** automatically query subpaths for robots directives.
- **Standard XML Sitemap (`https://mrthugh.github.io/parsikit-website/sitemap.xml`)**:
  Generated dynamically during static prerendering when `SITE_URL` is configured. The generated file is a **standard XML sitemap** (using the root `<urlset>` schema with 110 indexable `<url>` nodes and `<xhtml:link rel="alternate" .../>` entries; it is **not** a sitemap index `<sitemapindex>`).

#### Search Console Setup Instructions (Owner Action):
Because crawlers do not automatically discover the sitemap via the project-level robots file, the owner should submit it directly:
1. Open [Google Search Console](https://search.google.com/search-console).
2. Add a **URL-prefix property** for `https://mrthugh.github.io/parsikit-website/`.
3. Verify ownership (via HTML file/tag or GitHub Pages metadata).
4. Navigate to **Indexing > Sitemaps** and submit the relative sitemap path: `sitemap.xml` (full URL: `https://mrthugh.github.io/parsikit-website/sitemap.xml`).
5. *(Optional note)*: If an apex custom domain is ever mapped to the repository in GitHub Pages settings, GitHub Pages serves `dist/robots.txt` directly at the domain root (`/robots.txt`), making the `Sitemap:` line automatically discoverable. No custom domain is required, however.

### 4. Machine-Readable LLM Summary (`public/llms.txt`)

The repository maintains an authoritative, up-to-date `public/llms.txt` file detailing ParsiKit's architectural capabilities, Python standard library parity, module APIs (`parsikit.text`, `parsikit.validators`, `parsikit.calendar`, `parsikit.extraction`, `parsikit.datetime`, `parsikit.number`, `parsikit.currency`, `parsikit.models`, `parsikit.reshaper`, `parsikit.gui`, `parsikit.dev`, `parsikit.cache`), and official multilingual documentation links without any unverified website domains.

---

## 📄 License & Attribution

Distributed under the **MIT License**.  
Crafted with dedication for the Persian open-source developer ecosystem by **Ali Kamrani (علی کامرانی)**.  
Official Repository: [https://github.com/MRThugh/ParsiKit](https://github.com/MRThugh/ParsiKit)


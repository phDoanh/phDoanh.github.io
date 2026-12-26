# AGENTS.md

This file is the single source of truth for the project. `BRIEF.md` and `IMPLEMENTATION_PLAN.md` were distilled into this file and removed; do not look for them. The original prototype files (`prototype.html`, `proto-script.js`, `blog.png`) are stored in git history only (commit `b44105c`, then removed in `13f6990`); the working tree must not contain a `prototype/` directory. The canonical copies are `src/data/tree.txt` and `src/data/images/blog.png`.

## Source of truth & guardrails

- This is a strict-spec portfolio, not an open-ended app. Do not add pages, sections, effects, or libraries. The file tree in this document is the allowed tree.
- Do not modify `src/data/tree.txt` (verbatim ASCII tree, 120 columns × 30 lines; never regenerate, reformat, or trim it), `src/data/images/blog.png` (verbatim prototype image), or the physics constants in `src/scripts/leaves.ts`.
- Do not create/push a git repo or change GitHub settings without owner consent. The repo is `phDoanh/phDoanh.github.io`, branch `main`, deploying GitHub Pages through Actions on push. (The initial push was explicitly requested by the owner.)
- If a command/check fails, fix that failure before moving on. If this document does not cover something, stop and ask the owner.

### Project goal & audience

- Main goal: find clients (individuals and organization representatives) who need business problems solved. Secondary: job seeking.
- Primary action: view projects. Secondary action: contact.
- Clearly distinguish full-time work at Sun*JP from freelance/independent client work (currently open to freelance projects).
- Traffic sources: LinkedIn, Facebook, YouTube, TopCV, Upwork. Mobile-first.
- Languages: English (default, `/`), Vietnamese (`/vi/`), Japanese (`/ja/`). The old "English only" rule was replaced by the 24/12/2026 i18n requirement.

### Out of scope / DO NOT

- No backend, database, CMS, blog engine, contact form, auth, chatbot, analytics, cookie banner, pricing, or testimonials.
- No Tailwind, React/Vue/Svelte, animation libraries, Three.js, or GSAP.
- No sections or effects not documented here. No footer, hamburger menu, sticky header, `ClientRouter`, `astro:page-load`, or Content Collections.
- Never display: education, birth date, gender, phone, school email, company start month, school awards, certificates, VIA Strengths, or CV photo.
- Never invent stats, dates, links, or descriptions. Never show `[...]` placeholder text.
- Never add `<style>` blocks to `.astro` files; all CSS lives in `src/styles/global.css`.
- Never add `base` to the Astro config. Never create routes or a `blog/` directory (`/blog` belongs to another repo).
- Never fetch content at build/runtime or request external assets when loading the page.
- Never hand-draw SVG icon paths, use Unicode glyphs as icons, or add icon libraries/fonts/CDNs.
- No new files outside the file tree below except generated `node_modules/`, `.astro/`, `dist/`.

### If late / cutting scope

Cut in this order, only with owner agreement: (1) ASCII tree, (2) timeline effect, (3) auto-running Services cycle. **Keep falling leaves.**

## Commands

- Node `>=22.23.4` is required. On this machine system `node` is v12; prefix commands with `export PATH="$HOME/.nvm/versions/node/v24.18.1/bin:$PATH"`.
- `npm run check` — `astro check` (fast type/Astro check).
- `npm run build` — `astro check && astro build`; required gate after edits. Build downloads font metadata (network) for locally self-hosted fonts.
- `npm run preview` / `npm run dev` — serve built output / dev server on port 4321.
- `npm run og` — regenerate `public/og.png` (1200×630) and `public/favicon.png` (180×180) from `scripts/make-og.mjs`.
- No lint/test/formatter scripts exist. Verify with `npm run build` plus the acceptance checklist below.
- JS budget check (limit 20480 bytes gzip):
  ```bash
  node -e "const fs=require('fs'),z=require('zlib');let s=[...fs.readFileSync('dist/index.html','utf8').matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)].map(m=>m[1]).join('');for(const f of fs.readdirSync('dist',{recursive:true}))if(String(f).endsWith('.js'))s+=fs.readFileSync('dist/'+f,'utf8');console.log(z.gzipSync(s).length)"
  ```
- Lighthouse 13.9.1 in this WSL environment: launch Chrome with `--headless=new --no-sandbox --remote-debugging-port=9222 --user-data-dir=/tmp/opencode/chrome-lh` and pass `--port=9222` (chrome-launcher's WSL temp-dir detection fails). Example:
  ```bash
  npx lighthouse@13.9.1 http://127.0.0.1:4321/ --port=9222 --form-factor=mobile --screenEmulation.mobile --throttling-method=simulate --only-categories=performance,accessibility,best-practices,seo
  ```
  If driving the site with Playwright, use `waitUntil: 'domcontentloaded'` and wait for `document.readyState === 'complete'`; the first `goto(waitUntil: 'load')` can race the load event in this environment.

## Stack, config & deployment

- Versions are pinned: Astro `7.5.3`, `@astrojs/sitemap` `3.7.8`, `@astrojs/check` `0.9.12`, TypeScript `6.0.3` (not 7.x), `sharp` `0.35.6`, Node `>=22.23.4` (CI uses 24). Do not upgrade or regenerate the project with `npm create astro`. Commit `package-lock.json`.
- `output: 'static'`, `compressHTML: true` (Astro 7's `'jsx'` default strips inline whitespace), `site: 'https://phdoanh.github.io'`, no `base`.
- i18n config: `defaultLocale: 'en'`, `locales: ['en', 'vi', 'ja']`, `routing: { prefixDefaultLocale: false }`. `@astrojs/sitemap` configured with `i18n: { defaultLocale: 'en', locales: { en: 'en', vi: 'vi', ja: 'ja' } }`.
- Fonts use the Astro Fonts API (`fontProviders.fontsource()`), self-hosted at build with `styles: ['normal']`, `subsets: ['latin', 'vietnamese']`, `formats: ['woff2']`, `display: 'swap'`:
  - Space Grotesk 600 → `--font-heading`
  - IBM Plex Sans 400, 600 → `--font-body`
  - JetBrains Mono 400 → `--font-mono`
  - Montserrat Underline 700 → `--font-logo`, fallback `sans-serif`
  - heading/body fallbacks: `Hiragino Sans`, `Yu Gothic UI`, `Noto Sans JP`, `sans-serif`; mono fallbacks: same Japanese stack + `monospace`. Japanese uses system fallbacks; do not self-host a Japanese font.
- `tsconfig.json` extends `astro/tsconfigs/strict`, includes `.astro/types.d.ts` and `**/*`, excludes `dist` and legacy `prototype` (kept harmless while prototype files live only in git history).
- `public/robots.txt`: allow all, sitemap `https://phdoanh.github.io/sitemap-index.xml`.
- `public/ghava.jpg`: owner-supplied avatar source (460×460). `public/favicon.png` (180×180) is a circular crop with a `#7db582` ring; `Layout.astro` links it as `<link rel="icon" type="image/png" href="/favicon.png" />`.
- `scripts/make-og.mjs` renders the dark 1200×630 SVG (`#161b14` background; `#7db582` name `Phạm Gia Doanh (phDoanh)`; `#ecf2e4` heading `I automate the repetitive` / `work in your business` at 52px) plus the 240px circular `ghava.jpg` avatar with a `#7db582` ring on the right, and also writes circular `public/favicon.png`, with sharp.
- `.github/workflows/deploy.yml`: on push to `main` and `workflow_dispatch`; permissions `contents: read`, `pages: write`, `id-token: write`; build job uses `actions/checkout@v7` + `withastro/action@v6` with `node-version: 24`; deploy job uses `actions/deploy-pages@v5` with `github-pages` environment. Owner must set repo Settings → Pages → Source: **GitHub Actions**.

## Architecture & file tree

Astro 7.5.3 static MPA with three locale routes rendering a shared `Home` layout. Sections always render in this order: Header, Hero, Projects, Services, Articles, About, Contact.

```text
/
├── AGENTS.md
├── .github/workflows/deploy.yml
├── .gitignore                      # node_modules/, .astro/, dist/
├── package.json
├── package-lock.json
├── astro.config.mjs
├── tsconfig.json
├── scripts/make-og.mjs
├── public/
│   ├── favicon.png               # circular crop of ghava.jpg
│   ├── ghava.jpg                 # avatar source for favicon + og
│   ├── og.png
│   └── robots.txt
└── src/
    ├── styles/global.css           # all tokens and styles
    ├── layouts/
    │   ├── Layout.astro            # <head>, locale SEO, fonts, theme inline script, canvas + leaves
    │   └── Home.astro              # shared home template
    ├── pages/
    │   ├── index.astro             # / (en)
    │   ├── vi/index.astro          # /vi/
    │   └── ja/index.astro          # /ja/
    ├── components/
    │   ├── Header.astro            # logo, anchors, theme + language + leaves
    │   ├── Hero.astro              # H1, lead, CTAs, stats
    │   ├── Projects.astro          # project list
    │   ├── ProjectCard.astro       # project card + dialog
    │   ├── Services.astro          # bar, 4 phase buttons, input/output card
    │   ├── Articles.astro          # article list
    │   ├── ArticleItem.astro       # article item, locale date
    │   ├── About.astro             # intro, chips, timeline
    │   ├── TimelineEvent.astro     # one milestone
    │   └── Contact.astro           # H2, ASCII tree, 5 icon links
    ├── data/
    │   ├── types.ts                # base + *Source localized shapes
    │   ├── site.ts                 # localized SEO + anchors
    │   ├── hero.ts                 # title, lead, stats
    │   ├── projects.ts             # projects
    │   ├── services.ts             # 4 phases
    │   ├── articles.ts             # 3 articles
    │   ├── about.ts                # intro, chips, timeline
    │   ├── icons.ts                # single SVG path registry
    │   ├── contact.ts              # 5 channels
    │   ├── tree.txt                # verbatim ASCII tree
    │   └── images/blog.png         # verbatim project image
    ├── i18n/
    │   ├── en.json                 # UI strings (source of UIKey)
    │   ├── vi.json                 # UI strings (draft, pending owner review)
    │   ├── ja.json                 # UI strings (draft, pending owner review)
    │   └── index.ts                # locales, getLocale, nextLocale, localizedPath, getT, Localized
    └── scripts/
        ├── theme.ts
        ├── language.ts
        ├── cycle.ts
        ├── timeline.ts
        └── leaves.ts
```

### Routing, locale & SEO

- Locale is determined only by URL (`Astro.currentLocale` → `getLocale()`). No browser-language redirect and no locale in `localStorage`; only `localStorage.theme` is persisted. `src/scripts/language.ts` copies `location.hash` onto `#language-toggle` at load and on `hashchange` so the hash survives locale switches.
- Pages are `/` (en), `/vi/` (vi), `/ja/` (ja); `src/layouts/Home.astro` passes localized `site.title` / `site.description` to `Layout`. Never add `base` or a `/blog` route.
- `Layout.astro`: `<html lang={lang}>`; localized `<title>`, meta description, `og:title`, `og:description`, `og:type=website`, `og:locale` (`en_US`/`vi_VN`/`ja_JP`), `og:locale:alternate` for the other two locales, `og:url`, `og:image` (shared `/og.png`, 1200×630), Twitter card/title/description/image. Canonical is `new URL(Astro.url.pathname, Astro.site)`. Alternate links: `hreflang` `en`, `vi`, `ja` plus `x-default` → `/`.
- `localeInfo` in `src/i18n/index.ts`: `en` label English/code EN/date `en-US`/OG `en_US`; `vi` Tiếng Việt/VI/`vi-VN`/`vi_VN`; `ja` 日本語/JA/`ja-JP`/`ja_JP`.
- Dates in `ArticleItem.astro` use `Intl.DateTimeFormat(localeInfo[lang].dateLocale, { timeZone: 'UTC', month: 'short', day: 'numeric', year: 'numeric' })`.
- Theme init inline script in `Layout.astro` `<head>` avoids flash: read `localStorage.theme`, else `matchMedia('(prefers-color-scheme: dark)')`.
- `index.ts` i18n: `locales = ['en','vi','ja'] as const`, `defaultLocale = 'en'`, `UIKey = keyof typeof en`, `Localized<T> = Record<Locale, T>`; `getLocale` falls back to `en`; `nextLocale` cycles `en → vi → ja → en`; `localizedPath` strips `/vi`/`/ja` prefix and prefixes non-default locales; `getT(lang)` returns `(key, vars)` replacing `{name}` placeholders in `ui[lang][key]`.
- `src/i18n/{en,vi,ja}.json` must always share the same key set and `{name}` placeholders. Add new keys to all three. `vi`/`ja` are agent drafts awaiting owner review; keep the English source copy as the semantic base.

## Data & content contracts

### Localization model

- `src/data/types.ts` keeps base interfaces `Link`, `Stat`, `Project`, `Phase`, `Article`, `TimelineItem`, `Social` and localized input shapes `*Source` where text is `Localized<string>` (or `Localized<string[]>` for article tags).
- Shared fields stay plain: URLs, images, icons, anchors, colors, coordinates, dates, tech names. Getters `getSite/getHero/getProjects/getPhases/getArticles/getAbout/getTimeline/getSocials(lang)` return the base shapes so components do not depend on locale details.
- Content lives in `src/data/*.ts`; UI strings in `src/i18n/{en,vi,ja}.json`. Do not hardcode UI copy in components (only `phDoanh` and brand/platform names such as `Sun*JP`, `LinkedIn`, `GitHub`).
- Components have no props except `Layout`, `ProjectCard`, `ArticleItem`, `TimelineEvent`. IDs, classes, and `data-*` attributes are CSS/JS contracts; never rename them. Components read `const lang = getLocale(Astro.currentLocale); const t = getT(lang);` and data via `get*(lang)`.
- Add projects by editing `src/data/projects.ts` only (images imported from `src/data/images/`, all text wrapped in `Localized<string>` for en/vi/ja). Video pattern: put the file in `src/data/videos/`, import in `projects.ts` with `import demo from './videos/demo.mp4?url'`, set `video: demo`; `ProjectCard` uses `image` as poster, `controls`, `preload="none"`, no autoplay.

### Section content spec (English is the semantic source; update vi/ja in the same files)

**Header**
- Logo is `<a href="/" class="logo">ph/Doanh</a>` (owner-approved wording and home link); nav anchor links for `site.anchors = ['projects','services','articles','about','contact']`; labels from `t('nav.<id>')`.
- Actions in `.nav-actions`, in order: `#theme-toggle` (button), `#language-toggle` (`<a>`), `#leaves-toggle` (button). All `.icon-btn` are `44×44px`, SVG `24×24px`, no border, `aria-label` present. No hamburger; header wraps naturally and is not sticky.
- Theme toggle shows `sun` in light and `moon` in dark. Leaves toggle has `aria-pressed`; when off opacity `.4` and `aria-pressed="false"`.
- Language toggle: Bootstrap `translate` icon + `<span class="lang-code">` showing current `EN`/`VI`/`JA`; `href` points to the next locale for the same path; `hreflang` is next locale; `aria-label`/`title` from `header.language` (`{code}. Switch language to {language}` etc., passing current code and next locale label). No menu/popover. `.nav-actions` flex `gap: 4px`; `.lang-code` uses `--font-mono` 12px. `.site-nav > a` selects only nav links.
- At 768px `/` and `/vi/` keep the header on one row (84px); `/ja/` wraps to two rows because its labels are longer (accepted).

**Hero**
- H1: `I automate the repetitive work in your business`
- Lead: `I’m Phạm Gia Doanh, an AI-Driven Fullstack and Forward-Deployed Engineer. I research, design, build and maintain automation workflows, with AI where it helps. Open to freelance projects.` (source file uses ASCII apostrophe in `I'm`).
- CTAs: `View project` → `#projects` (`.btn`, primary fill style), `Contact me` → `#contact`; both use `chevronRight` arrows from the icon registry.
- Stats (`hero.ts`): labels `workflows automated`, `articles published`, `commits on my blog`, `typical reply time`, each `{ value?, label }`. Owner fills `value` later. Any item without truthy `value` is hidden; if no item has `value`, the whole `.stats` block is hidden. Stats block margin-top 56px. Localized labels for all 3 locales are kept even while hidden.

**Projects** (`projects.ts`, currently 1 item)
- Title `Static web blog`; description `A home for evergreen IT insights on full-stack, automation and AI-driven development. Built on Quartz, with custom features such as local article backup, sharing and friendlier article management.`
- Tags `TypeScript`, `HTML + SCSS`, `Node.js`.
- Image `src/data/images/blog.png` (exported WebP, width ≤1100, responsive widths `[480, 800, 1100]`, sizes `(max-width: 900px) 100vw, 600px`); alt `An article page on the blog, light theme`.
- Links: `Visit the blog` → `https://phdoanh.github.io/blog/`; `Source code` → `https://github.com/phDoanh/blog`.
- Article: `How I built it` → `https://phdoanh.github.io/blog/beyond-code/obsidian-to-blog`.
- Thumbnail is a `<button class="thumb">` opening a `<dialog>`; image dialog closes on any click or Esc. Video dialog (when `video` exists) uses image poster, `controls`, `preload="none"`, no autoplay; only closes on backdrop click or Esc, and pauses on close. Thumbnail hover/focus glow: `box-shadow: 0 0 0 1px rgba(95,224,160,.35), 0 0 24px 3px rgba(95,224,160,.34)` over 300ms.

**Services** (`services.ts`, 4 phases)

| Phase | Description | What goes in (`input`) | What you get (`output`) |
|---|---|---|---|
| Research | Map how the work is done today and find what is worth automating. | Three months of customer messages | A ranked list of repeated complaints |
| Design | Plan the workflow, including where a person checks or approves. | That list and your team’s routine | A flow: collect, group with AI, a person approves |
| Build | Connect your tools and write the code the workflow needs. | Your inbox and task board | A working workflow that drafts tasks |
| Maintain | Fix and adjust it as your process changes. | New kinds of complaints | Adjusted rules and a fresh list |

- Heading `What I can do for you`; subline `One loop, shown on customer feedback.`
- Layout: 2px progress bar (`.bar > i#cycle-bar`), 4 phase buttons `.step` (aria-pressed, `data-in`, `data-out`), then `.bench` card with 1px border, no background, 2 columns and a thin diagonal divider; left column label on top/content below; right column content on top/label below, right-aligned.
- ≤600px: 4 buttons in one row, only the selected phase’s description is shown (`.step-desc` hidden except `.step.on`). Inactive description keeps opacity 1 (do not copy prototype's `.7`, contrast was only 4.32:1).

**Articles** (`articles.ts`, hand-written, no build/runtime fetch)
- Base URL `https://phdoanh.github.io/blog`; item order: `Updated {date}` → title link → description → tags as chips.

| Date (ISO) | Title | Path | Description | Tags |
|---|---|---|---|---|
| 2026-05-09 | How I chose a tool to turn an Obsidian vault into a blog | /beyond-code/obsidian-to-blog | Why I picked Quartz: not the most powerful, but one I can grow with. | Intermediate, web-development, obsidian |
| 2026-02-21 | How to contribute an article | /contribution | Share your expertise in full-stack, automation and AI-driven development. | explorable |
| 2026-02-10 | Curated IT resources | /resources-hub | The personal collection that simplifies my workflow. | automation, productivity, ai-agents |

**About** (`about.ts`)
- Heading `About`. Intro (above chips): `I work full-time as an AI-Driven Fullstack Engineer at Sun*JP, and take on client projects independently. I speak Vietnamese natively, with Japanese at JLPT N3.` Link `Sun*JP` → `https://sun-asterisk.com/`.
- Chips: `TypeScript`, `Node.js`, `Ruby on Rails`, `MySQL`, `PostgreSQL`, `Docker`, `n8n`, `Git`, `Linux`.
- Timeline shape `{ when, title, description, image?, imageAlt?, proofUrl? }`. Only render items with non-empty `when`, `title`, `description`; render timeline only when ≥2 valid items (currently 1 item `Now` / `AI-Driven Fullstack Engineer at Sun*JP` with empty description → hidden). Localized strings for all 3 locales exist even while hidden; when owner fills description, strings are ready.
- Timeline spacing 56px below chips. <900px: single column with left line. ≥900px: centered line, items alternate left/right, 14px dot centered on line, `box-sizing: border-box`; `.event` width `90.9%` (1/1.1) so `scale(1.1)` cannot create horizontal scroll. Optional image 16:9 centered max width 420px. `proofUrl` renders `See proof` link with arrow.
- Extra timeline items can include optional image and proof URL; keep localized fields for en/vi/ja.

**Contact** (`contact.ts`, `Contact.astro`)
- Heading `Tell me which task takes too much of your time`.
- `<pre aria-hidden="true">` renders `src/data/tree.txt` verbatim (120 cols × 30 lines; do not regenerate/trim leading spaces).
- `.tree` frame: `position: relative; container-type: inline-size; max-width: 1100px`; pre `font-size: calc(100cqw / 72.3); line-height: 1.2; overflow: hidden; font-family: var(--font-mono); color: var(--accent)`, ligatures disabled.
- 5 social icons absolutely positioned with `transform: translate(-50%, -50%)`; inline SVG only, no text, `aria-label`, size `clamp(36px, 7cqw, 56px)`, no background/border, monochrome; hover/focus color `--accent` + `drop-shadow(0 0 5px rgba(125,181,130,.45))`.

| Channel | left | top | URL | icon registry key |
|---|---|---|---|---|
| Email | 14.17% | 41.67% | `mailto:phdoanh285@gmail.com` | `email` |
| LinkedIn | 28.75% | 23.33% | `https://www.linkedin.com/in/phdoanh` | `linkedin` |
| Facebook | 50% | 15% | `https://www.facebook.com/techiesGarden/` | `facebook` |
| YouTube | 71.25% | 23.33% | `https://www.youtube.com/@callmephd` | `youtube` |
| GitHub | 85.83% | 41.67% | `https://github.com/phDoanh` | `github` |

### Site metadata defaults (`site.ts`)
- English title `phDoanh / Business workflow automation`, description `I research, design, build and maintain automation workflows for individuals and businesses, with AI where it helps.` (vi/ja localized in the same file; `og.png` stays shared English for now).
- Anchors `['projects','services','articles','about','contact']`.

## Design tokens & CSS rules

All CSS is in `src/styles/global.css`; no `<style>` blocks in `.astro`. Do not use CSS variables inside media queries.

| Token | Light | Dark |
|---|---|---|
| `--bg` | `#fbfaf5` | `#161b14` |
| `--fg` | `#1a1c14` | `#ecf2e4` |
| `--muted` | `#3c4030` | `#d1dcc7` |
| `--line` | `#cbd1bc` | `#2d362a` |
| `--accent` | `#3b7049` | `#7db582` |
| `--highlight` | `rgba(71,133,89,.12)` | `rgba(125,181,130,.15)` |

- Baseline body 17px/1.65 IBM Plex Sans; H1 `clamp(40px, 6.5vw, 76px)` / 1.15, max-width 15em; H2 32px; H3 22px; hero lead 21px muted max-width 36em; logo Montserrat Underline 700, 26px; chips JetBrains Mono 400 14px.
- Spacing: `.wrap` content max-width 1120px plus 24px horizontal padding each side; `.section` padding 72px 0 with 1px top border; hero padding 96px 0; section rhythm 56px between related blocks as specified.
- Radius: chips 6px, buttons 8px, cards/images 12px; focus outline 2px solid `--accent`, offset 3px.
- Breakpoints: `≤600px` Services (CSS), `<640px` leaf count 12 vs 36 (JS), `≥900px` timeline (CSS).
- Reduced-motion block must stay last: disable all transitions/animations and `a:hover .arrow { transform: none; }`.
- `html`/`body` theme color transition 200ms; link underline background-size 150ms ease-out; arrow translateX(4px) 150ms ease-out; `.btn` hover/focus background `--fg`; social icon transition color/filter 200ms; thumb glow 300ms.

## Icons

- Single registry `src/data/icons.ts` outputs `{ viewBox, paths: [{ d, fillRule? }] }`, rendered inline with `fill="currentColor"`; never hand-draw paths or use Unicode icons.
- Bootstrap Icons `1.13.2`: `sun`, `moon`, `translate` (language toggle), `power`, `chevronRight`, `leaf` (`leaf-fill`, used by canvas leaves), `email` (`envelope-fill`), `linkedin`.
- Simple Icons `16.41.0`: `facebook`, `youtube`, `github` (package has no LinkedIn).
- `contact.ts` stores only `icon: IconName`, never path data. Theme toggle shows `sun` in light, `moon` in dark; all arrows use `chevronRight`.

## Scripts, animation & lifecycle

All client scripts live in `src/scripts/{theme,language,cycle,timeline,leaves}.ts` and run once per page via Astro-processed `<script>import '../scripts/...'</script>` (never `is:inline` for these imports):
- `theme` + `language` at end of `Header.astro`
- `cycle` in `Services.astro`
- `timeline` in `About.astro`
- `leaves` immediately after `<canvas id="leaves">` in `Layout.astro`

No `astro:page-load` / ClientRouter; this is a plain MPA.

- **Theme:** `#theme-toggle` toggles `document.documentElement.dataset.theme` `dark`/`light`, persists `localStorage.theme` in try/catch; initial inline script chooses OS preference when unset.
- **Language:** `#language-toggle` gets `location.hash` assigned at load and on `hashchange`; navigation is the `<a>` href (no JS routing).
- **Services cycle (`cycle.ts`):** constants `PHASE_SECONDS = 4.5`, `JUMP_MS = 900`. `t` runs 0→4 with `t += dt / 4.5` (dt clamped at 0.05s); current phase = `floor(t) % 4`; bar width = `t * 25%`. Hover/focus/click phase `k` pauses at `t = k`, bar target `(k+1)*25%`; pointerleave/blur resumes from that phase. Phase jumps animate via JS `requestAnimationFrame` tween over 900ms with sine ease-in-out (`-(cos(pi*p)-1)/2`) instead of CSS transitions (avoids restart glitches). Reduced motion: no auto-run, bar static at 25% for current phase, no tween; `transition: none`. On ≤600px only active step's description visible.
- **Timeline (`timeline.ts`):** `.timeline` uses IntersectionObserver (`rootMargin: '100% 0px'`, `threshold: 0`) only to attach/remove passive `scroll`/`resize` listeners; no extra effects. `d = min(1, |center − innerHeight/2| / (innerHeight/2))`; `scale = 1.1 − 0.35d`; `opacity = 1 − 0.4d` (**min opacity 0.4**, updated from 0.55 for Lighthouse contrast; keep 0.4). Under reduced motion no listener is attached and no transform/opacity changes.
- **Leaves (`leaves.ts`):** port of original `prototype/proto-script.js`; **never change numeric physics constants**. `G = 600`, `COLORS = ['#478559','#7db582','#a3c9a8','#8a9a3b','#2f6b45']`, `LEAF_CENTER = 8`, `LEAF_SCALE = 2.2`, single `Path2D` from `icons.leaf.paths[0].d`.
  - Fixed full-viewport canvas `#leaves`, `pointer-events: none`, `z-index: 9`, DPR-aware; coordinates in page space. Starts after `load` (or immediately if complete).
  - Count: 36 at `≥640px`, 12 at `<640px`; scale 0.7–1.2; spawn beside container if `(vw − 1120)/2 ≥ 60` (side strips) else full width; first 8 spawn above H1.
  - Physics: terminal velocity 55–100 px/s; gravity 600 px/s²; quadratic drag `k = 0.002` when moving upward else `G/(v*v)`; `vx *= exp(−1.1 dt)`; `dt ≤ 0.05`; sway/sway rotation from phase; free state prevents settling for 0.4s after release/throw or 3s after swipe.
  - Settle on each H1 text line, max 22 directly settled leaves; settled leaves stack in settle order, stop moving/rotating; leaf pile collisions; recycle when below page height.
  - Pointer: grab/grabbing cursors; hit radius `11*scale + 3`; drag, throw with velocity clamped ±900 px/s; swipe only when held leaf moves >10px; settled leaves within 24px fly sideways with vx ±(320–500), vy −120. A tap without movement must not disturb other leaves.
  - Touch: `preventDefault` only when touch starts on a leaf; empty-area touch scrolls page; clicking a leaf must not activate link below (capture click, only suppress when `e.detail !== 0` so keyboard activation is never swallowed).
  - Leaves ignore hits while a `dialog[open]` exists and are disabled while reduced motion is active by default.
  - `#leaves-toggle`: off = draw nothing but preserve positions; on = resume from same state; when off opacity `.4`, `aria-pressed="false"`. Recalculate H1 lines on resize and `document.fonts.ready`.

## Verification & acceptance checklist

Run `npm run build` after edits; it must exit 0 with 0 errors, 0 warnings, 0 hints and no browser console errors.

- [ ] Three pages built: `/`, `/vi/`, `/ja/`; `sitemap-index.xml` and `sitemap-0.xml` include alternate links for 3 locales; `robots.txt`, `favicon.png`, `ghava.jpg`, `og.png` exist.
- [ ] JS total ≤ 20480 bytes gzip (last verified ~5266 bytes).
- [ ] Every request on page load is same-origin; `package-lock.json` present; `src/data/tree.txt` / `src/data/images/blog.png` untouched.
- [ ] Layout at 320, 360, 768, 1280, 1920px for all 3 locales: `document.documentElement.scrollWidth <= innerWidth`, no overlapping text, 3 header buttons all 44×44, no button overlap, `.lang-code` not clipped. 768px: EN/VI header 84px one row, JA two rows accepted.
- [ ] Per locale: `<html lang>`, localized title/description/OG/Twitter, canonical URL, `hreflang` en/vi/ja + `x-default` → `/`, `og:locale` + 2 alternates; nav/section/date formatting (`Updated May 9, 2026` / `Cập nhật 9 thg 5, 2026` / `2026年5月9日更新`), language toggle code/href/hreflang/aria, `#theme-toggle → #language-toggle → #leaves-toggle` order, clicking cycles `EN → VI → JA → EN`, hash preserved, theme preserved, only `localStorage.theme` key.
- [ ] Keyboard: tab through nav links → theme → language → leaves; focus-visible outline visible; Enter activates language link; Enter opens project dialog, Esc closes; project dialog video rules hold.
- [ ] Normal text contrast ≥4.5:1 in both light and dark themes (except far-away timeline items); first visit follows OS theme, reload remembers choice, no flash.
- [ ] Reduced motion: leaves off (`aria-pressed="false"`), cycle bar static at 25%, no timeline listener/scale, no transitions, arrows don't move.
- [ ] Languages/translations: UI strings and data content present for all 3 locales; hidden Hero stats / About timeline strings exist for all 3 locales. To verify hidden components, temporarily add `value`/timeline description, build/check all locales, restore exact source files, rebuild (no `stats`/`timeline` in dist afterward).
- [ ] Content checks: `document.body.innerText.match(/\[[^\]]*\]/g)` is `null`; no forbidden personal data; five social icons use correct URLs/positions at 360px and 1280px; service bar returns to start in one smooth motion; ≤600px only active phase description visible; timeline desktop dots centered on line (when ≥2 valid items).
- [ ] Lighthouse mobile ≥95 in all four categories (Performance, Accessibility, Best Practices, SEO), LCP < 2.5s, CLS < 0.1. Last measured 26/12/2026: `/` 100/100/100/100, `/vi/` 100/100/100/100, `/ja/` 99/100/100/100; LCP ~0.76s, CLS ≤0.0001.
- [ ] Leaves checks (including touch on real device): 36/12 count, 5 colors, tap without drag doesn't disturb others, thrown onto pile stays stacked, swipe through H1 knocks settled leaves aside, power off/on restores positions and opacity `.4`/`aria-pressed="false"`, links/buttons under canvas still work, empty touch scrolls, leaf drag doesn't scroll.

## Accepted technical decisions

1. Services bar tweened in JS rAF (900ms sine in-out) rather than CSS transition to avoid restart glitches; inactive phase description stays opacity 1 for contrast ≥4.5:1.
2. Timeline `.event` width 90.9% so scale(1.1) cannot overflow horizontally; minimum opacity 0.4.
3. Leaves don't catch while dialog open; keyboard clicks are never swallowed; fonts.ready recalculation doesn't block initialization.
4. Video dialog closes only on backdrop/Esc (controls remain clickable); image dialog closes on any click; pause video on close.
5. All icons come from `src/data/icons.ts` (Bootstrap Icons 1.13.2 + Simple Icons 16.41.0); no hand-drawn SVG.
6. IntersectionObserver only attaches/removes timeline listeners; no new visual effect.
7. Container is 1120px content + 24px padding each side (matches prototype).
8. i18n decisions: URL-only locale, no auto-redirect, no localized storage; 3-button 44×44 header; language toggle as `<a>` with icon + current code; system Japanese fallbacks; locale date formatting; localized hidden stats/timeline; hreflang + i18n sitemap; shared English `og.png`.
9. Owner-approved visual exceptions (26/12/2026): logo is linked `ph/Doanh`; favicon and OG image feature a circular crop of `public/ghava.jpg` with a `#7db582` ring, regenerated by `npm run og`.

## Owner to-do / pending approvals

- Review and approve Vietnamese draft: `src/i18n/vi.json` and the `vi` fields in `src/data/{site,hero,projects,services,articles,about,contact}.ts` (including hidden stats/timeline labels).
- Review and approve Japanese draft: `src/i18n/ja.json` and the `ja` fields in the same data files (terminology used: プロジェクト, サービス, 記事, 自己紹介, お問い合わせ, リサーチ/設計/構築/保守).
- Decide whether `/vi/` and `/ja/` need their own OG image or keep shared English `og.png`.
- Check the employment contract about freelance work and naming Sun*JP; the owner must approve that copy.
- Supply real data: Hero stats `value`s, About timeline descriptions/additional milestones, optional images, proof URLs, and optional project videos. Never invent these.
- In GitHub repo `phDoanh/phDoanh.github.io`: Settings → Pages → Source: **GitHub Actions**; approve/verify the first deploy and subsequent pushes.
- (Historical deadline note: original launch target 31/12/2026.)

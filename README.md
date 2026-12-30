<h1 align="center">Yura Yurev</h1>
<p align="center"><strong>Senior Full-Stack Engineer</strong> · London, SE22 · 10+ years</p>
<p align="center">
  <a href="https://yurev.uk">yurev.uk</a> ·
  <a href="mailto:mail@yurev.uk">mail@yurev.uk</a> ·
  <a href="https://www.linkedin.com/in/yura-yurev-67a685182/">LinkedIn</a> ·
  <a href="./cv_yura_yurev_2026.pdf">Download CV (PDF)</a>
</p>

<p align="center"><em>This repository is my business card — an interactive terminal you can actually type into.</em><br>
👉 <a href="https://yurev.uk"><strong>Open the live terminal</strong></a> and run <code>help</code>, or read on.</p>

---

## Profile

Senior full-stack developer with 10+ years designing and building business-critical
internal web applications — CRM platforms, dashboards, back-office systems and third-party
integrations for organisations across the **US, UAE and UK**. Fluent across the modern
stack — PHP (Symfony), JavaScript (React/Next.js), AWS and CI/CD — with a strong track
record modernising legacy applications and turning complex, evolving requirements into
scalable, reliable, maintainable software. A background spanning both business and
engineering means I translate business needs into robust technical solutions that deliver
measurable value.

## Skills

| Area | Tools |
|------|-------|
| **Languages** | PHP · Go · JavaScript (ES6+) · TypeScript |
| **Frameworks** | Symfony · Laravel · Filament · Livewire · Horizon · Octane · Bitrix24 · React · Next.js · Electron |
| **CRM & business** | Bitrix24 · CRM customisation · Telephony in CRM · WhatsApp in CRM · Lead generation · Business processes · RPA · Ontraport · 1C ERP · DocsVision EDMS |
| **Cloud / AWS** | EC2 · RDS · SQS · EventBridge · CloudWatch · Lambda · Step Functions |
| **DevOps & Infra** | Docker · Cloudflare · Linux · Nginx · GitLab CI/CD · Git/GitFlow · Asterisk/FreePBX · WebRTC |
| **Data** | MySQL · PostgreSQL (pgvector) · Redis |
| **Testing** | PHPUnit · Pest · Playwright (e2e) · Architecture tests · Mutation · Property-based · Contract tests · X-Debug |
| **E-commerce & SEO** | Stripe · WhatsApp Business API (Twilio) · Technical SEO · schema.org/JSON-LD · AEO/GEO · llms.txt · Google Merchant Center |
| **Practices** | OOP · SOLID · DDD · ORM · TDD · CI/CD · Refactoring · Legacy modernisation · Blue/Green · REST API · Agile/Scrum |
| **AI & LLM** | LLM integration · MCP servers · Multi-provider model routing · AI planning, review & verification (Claude Code, Codex) |

## Selected experience

- **Telephony & integrations** — rebuilt company telephony end-to-end (Asterisk + PBX) into
  a unified in-house app; integrated WhatsApp Business via the Twilio API with template &
  24-hour-window compliance; two-way CRM↔Ontraport sync.
- **Architecture & modernisation** — established Symfony as the CRM core (DI, queues,
  service layer), replacing procedural code with tested modules; built a custom job queue
  in pure PHP on Redis plus a task-queue + RPA module.
- **Cloud & DevOps** — migrated core systems to AWS (EC2, RDS, SQS, EventBridge, CloudWatch)
  with zero-downtime blue/green releases on GitLab CI; Go service on AWS Lambda automating
  cross-system file transfers.
- **Frontend & leadership** — built a standalone React/Next.js dashboard (TypeScript, MUI)
  with real-time KPIs used across a 500-person company; led a team of 4 developers and
  designers.

## Projects

- [Sport Adviser](https://sportadviser.co.uk/): Garmin data for your AI assistant: an MCP server that reads workouts, sleep and recovery and sends workouts to the watch; web portal and Telegram bot.
- [Novella](https://novella.observer/): EU legislation monitoring: a library of laws with every edition archived, translation and a view of what changed.
- [Specchietto.store](https://specchietto.store/): Online store for car mirrors in Italy with a WhatsApp sales channel: an AI assistant identifies the car and matches the right part.

## Open source

- [Editorial rules for website texts](https://github.com/yurievyuri/website-editorial-rules): Free writing rules and a Claude Code plugin for articles, landing pages and social posts: fact-checking, SEO, GEO, AEO and localization. They work with any AI model or without one.
- [Claude Starter](https://github.com/yurievyuri/claude-starter): Free engineering rules for teams that write code with Claude Code, from architecture and tests to security and releases. Rules are named by the damage they prevent. A short main file loads in every session, and lists of the other rules load with the code they apply to.
- [PHP address parser](https://github.com/yurievyuri/php-address-parser): A PHP library that splits free-form postal addresses, typed by people, into street lines, city, postcode and country. Rules do the work first; libpostal or an LLM is asked only when something is still wrong.
- [MacProxy](https://github.com/yurievyuri/macproxy): A local HTTP gateway that lets several apps and AI agents share the Calendar and Reminders of one Mac. Each gets its own key and permissions and can delete only its own records.

## Education

- **MBA** — Moscow International Higher Business School (MIRBIS)
- **BA**, Public & Business Administration — RANEPA
- **BSc**, Economics — Saratov Socio-Economic Institute (Plekhanov)
- Project Management with Oracle Primavera P6

<br>

---

# About this project

The card above is a self-contained single-page app: an interactive, terminal-style
business card. Type commands (or click the menu) to explore experience, skills, projects
and contacts, or download the CV as a PDF.

🔗 **Live:** [yurev.uk](https://yurev.uk) · [yurievyuri.github.io](https://yurievyuri.github.io)

## Features

- ⌨️ Real terminal UX — command input, boot sequence, blinking cursor
- 🧭 Commands: `about`, `skills`, `experience`, `projects`, `education`, `contacts`, `cv`, `help`, `home`, `clear`
- 🔢 Shortcuts — `0` home, `1`–`8` run menu items, `↑`/`↓` history, `Tab` autocomplete
- 📄 One-command CV download (PDF)
- 🔎 Readable HTML under the terminal, plus `/projects/` and `/cv/` — works without JavaScript, for people, search engines and AI assistants
- ♻️ ES5 build with polyfills for broad browser support

## Tech stack

- **UI:** React 18 (loaded as a UMD global, no JSX — `React.createElement`)
- **Build:** Rollup + Babel (`@babel/preset-env`) + core-js
- **Output:** minified & obfuscated ES5 bundle

## Project structure

```
index.html                 Shell: fonts, React UMD, styles, bundle; text between gen markers is generated
styles.css                 Terminal + readable page styles
src/content.mjs            Texts: profile, projects, skills, experience, FAQ — edit here
src/app.js                 Terminal UI
scripts/build-pages.mjs    Generates the HTML pages, JSON-LD, sitemap and llms files
scripts/indexnow.mjs       Notifies Bing/Yandex after every deploy (run by CI)
dist/app.js                Built bundle (ES5 + polyfills, minified, obfuscated) — generated
cv_yura_yurev_2026.pdf      CV served by the `cv` command
projects/, crm/, cv/       Static pages — generated
sitemap.xml, llms*.txt     For search engines and AI assistants — generated
CNAME                      Custom domain for GitHub Pages (yurev.uk)
.nojekyll                  Serve files as-is (disable Jekyll processing)
rollup.config.mjs          Build pipeline
babel.config.json          ES5 transpile + core-js usage
```

## Getting started

```bash
npm install        # install build tooling (once)
npm run build      # dist/app.js + static pages
npm run pages      # static pages only
npm run watch      # rebuild on change
```

Serve the static files with any HTTP server:

```bash
python3 -m http.server 8731
# open http://localhost:8731/
```

> **Note:** after editing `src/`, run `npm run build` and commit the result. CI rebuilds only `dist/`,
> not the static pages. Bump `site.updated` in `src/content.mjs` when texts change.

## Build pipeline

`npm run build` runs Rollup over `src/app.js`:

1. **`@babel/preset-env`** — transpiles to ES5 and injects only the core-js polyfills
   actually used (`useBuiltIns: "usage"`).
2. **`rollup-plugin-obfuscator`** — obfuscates **our code only** (`src/**`): base64 string
   array + identifier renaming. core-js is left untouched; heavy transforms
   (control-flow flattening, dead-code injection) are off to keep the boot animation fast.
3. **`@rollup/plugin-terser`** — minifies the final bundle (`ecma: 5`).

React and ReactDOM stay external — they are provided as UMD globals in `index.html`.

## Deployment (GitHub Pages)

The site is served from the default branch root of the `yurievyuri.github.io` repo.
`dist/` is committed so no build runs on GitHub. The custom domain is configured via the
`CNAME` file.

### Custom domain (`yurev.uk`) — DNS on Hetzner

Add these records in the Hetzner DNS console for the `yurev.uk` zone:

| Type  | Name  | Value                       |
|-------|-------|-----------------------------|
| A     | `@`   | `185.199.108.153`           |
| A     | `@`   | `185.199.109.153`           |
| A     | `@`   | `185.199.110.153`           |
| A     | `@`   | `185.199.111.153`           |
| AAAA  | `@`   | `2606:50c0:8000::153`       |
| AAAA  | `@`   | `2606:50c0:8001::153`       |
| AAAA  | `@`   | `2606:50c0:8002::153`       |
| AAAA  | `@`   | `2606:50c0:8003::153`       |
| CNAME | `www` | `yurievyuri.github.io.`     |

Then in the repo: **Settings → Pages → Custom domain** → `yurev.uk`, and enable
**Enforce HTTPS** once the certificate is issued (a few minutes to an hour after DNS
propagates).

## Browser support

Modern browsers and their older versions (roughly 2016+). **IE11 is not supported** —
React 18 (`createRoot`) dropped IE support; the ES5 build widens compatibility but cannot
bring React 18 back to IE11.

## License

[MIT](LICENSE) © Yura Yurev

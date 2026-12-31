// Single source of truth for everything that is published as text: the terminal
// (src/app.js) and the static pages, JSON-LD, sitemap and llms files
// (scripts/build-pages.mjs). Edit here, then run `npm run build`.
// Phone and email are left out on purpose: the terminal protects them from scrapers.

export const site = {
  url: 'https://yurev.uk',
  updated: '2026-12-31',               // bump when the content changes
  pdf: '/cv_yura_yurev_2027.pdf',
};

export const person = {
  name: 'Yura Yurev',
  altNames: ['Yuri Yuriev', 'Юрий Юрьев'],
  role: 'Senior Full-Stack Engineer',
  stack: 'PHP (Symfony · Laravel) · JavaScript · AWS',
  linkedin: 'https://www.linkedin.com/in/yura-yurev-67a685182/',
  github: 'https://github.com/yurievyuri',
  summary: 'Yura Yurev is a senior full-stack engineer and CRM specialist based in London, UK, with 10+ years of experience building CRM platforms, fitting them into how a business works, and connecting them with telephony, messaging, ERP and back-office systems for organisations across the US, UAE and UK.',
  detail: 'The core stack is PHP (Symfony, Laravel), JavaScript and TypeScript (React, Next.js), Go and AWS. Recent work centres on AI products: MCP servers, LLM integration and multi-provider model routing. An MBA and an economics degree back the engineering with a business view.',
  facts: [
    ['Name', 'Yura Yurev, also spelled Yuri Yuriev; in Russian, Юрий Юрьев'],
    ['Role', 'Senior Full-Stack Engineer'],
    ['Location', 'London, UK (SE22)'],
    ['Experience', '10+ years'],
    ['Current job', 'Senior Developer at Currency Solutions, since July 2023'],
    ['Specialism', 'CRM development and integration: Bitrix24, telephony, WhatsApp, ERP, process automation'],
    ['Core stack', 'PHP, Symfony, Laravel, JavaScript, TypeScript, React, Next.js, Go, AWS'],
    ['Own products', 'Sport Adviser, Novella'],
    ['Languages', 'English (full working proficiency), Russian (native)'],
  ],
  knowsAbout: ['PHP', 'Symfony', 'Laravel', 'JavaScript', 'TypeScript', 'React', 'Next.js', 'Go', 'Amazon Web Services', 'Bitrix24', 'Customer relationship management (CRM)', 'CRM development', 'CRM integration', 'Business process automation', '1C ERP', 'Asterisk telephony', 'Model Context Protocol (MCP)', 'LLM integration', 'Legacy modernisation', 'Domain-Driven Design', 'Technical SEO'],
};

export const projects = [
  {
    id: 'sport-adviser', name: 'Sport Adviser', url: 'https://sportadviser.co.uk/', domain: 'sportadviser.co.uk',
    kind: 'Own product', what: 'Garmin MCP server for AI assistants',
    short: 'Garmin data for your AI assistant: an MCP server that reads workouts, sleep and recovery and sends workouts to the watch; web portal and Telegram bot',
    tags: ['Laravel', 'MCP', 'LLM'],
    intro: 'Sport Adviser is an MCP server that connects Garmin data to ChatGPT, Claude, Gemini and other AI assistants. Athletes and coaches ask about workouts, sleep and recovery, and send new workouts to the watch.',
    points: [
      'MCP server built from scratch: about 70 tools behind access control and a versioned contract, with a consent-scoped coach mode.',
      'Model-routing layer with provider failover, a model per task, budgets, bring-your-own-key and a redacted call log.',
      'Session reviews scored by a second model, and training hypotheses checked against the athlete\'s own data.',
      'Workouts generated in Garmin\'s format and pushed to the device only after the athlete confirms.',
      'About 16,000 automated tests, mutation testing and a live run before every release.',
    ],
  },
  {
    id: 'novella', name: 'Novella', url: 'https://novella.observer/', domain: 'novella.observer',
    kind: 'Own product, since September 2026', what: 'EU legislation monitoring platform',
    short: 'EU legislation monitoring: a library of laws with every edition archived, translation and a view of what changed',
    tags: ['Laravel', 'pgvector', 'AI'],
    intro: 'Novella tracks the laws of European Union countries and how EU directives are put into them. It keeps every edition of a document, translates it and shows what changed. It is made for compliance specialists, lawyers and companies working in several EU countries.',
    points: [
      'AI in the document pipeline: translation, semantic search, and links between documents checked by AI with quoted evidence.',
      'Built single-handedly, from first commit to working production in 3 months, on Laravel 13, PostgreSQL with pgvector and Filament.',
      'Architecture boundaries enforced by automated tests rather than agreements.',
      'Unit, property-based, mutation, integration and contract tests chosen by risk zone.',
    ],
  },
  {
    id: 'specchietto', name: 'Specchietto.store', url: 'https://specchietto.store/', domain: 'specchietto.store',
    kind: 'Built for Tutto Per Quattro, Turin, September to November 2026', what: 'Car mirror store with a WhatsApp AI assistant',
    short: 'online store for car mirrors in Italy with a WhatsApp sales channel: an AI assistant identifies the car and matches the right part',
    tags: ['Laravel', 'Stripe', 'Twilio'],
    intro: 'Specchietto.store sells car mirrors, mirror glass and covers across Italy. Its WhatsApp sales channel uses an AI assistant that identifies the car from a plate number or a photo of the registration document, matches the mirror, creates the order and sends a payment link.',
    points: [
      'Unified WhatsApp inbox (Twilio) for operators, with a customer card and an order builder; complex cases go to a person.',
      'Part-to-vehicle matching data extracted with LLMs for about 7,700 parts, with human review of AI suggestions.',
      '10,000-page store in three languages with server-side rendering, schema.org data, llms.txt and a Google Merchant Center feed.',
      'Stripe checkout, shipping rates, click-and-collect and Italian and EU compliance.',
    ],
  },
];

// Open work: the home page, /projects/ and the llms files.
export const openSource = [
  {
    id: 'website-editorial-rules', name: 'Editorial rules for website texts', url: 'https://github.com/yurievyuri/website-editorial-rules',
    what: 'writing rules and a Claude Code plugin',
    intro: 'Free writing rules and a Claude Code plugin for articles, landing pages and social posts: fact-checking, SEO, GEO, AEO and localization. They work with any AI model or without one.',
    license: 'https://creativecommons.org/licenses/by/4.0/',
  },
  {
    id: 'claude-starter', name: 'Claude Starter', url: 'https://github.com/yurievyuri/claude-starter',
    what: 'CLAUDE.md rules for Claude Code',
    intro: 'Free engineering rules for teams that write code with Claude Code, from architecture and tests to security and releases. Rules are named by the damage they prevent. A short main file loads in every session, and lists of the other rules load with the code they apply to.',
    license: 'https://creativecommons.org/licenses/by/4.0/',
  },
];

// The /crm/ page and the CRM section on the home page.
export const crm = {
  title: 'CRM development and integration',
  intro: 'Yura Yurev has worked on CRM systems for more than 10 years as a developer and, before that, on the business side of implementing them. An MBA and years in management roles mean the work starts from the sales and service process, and the code follows.',
  areas: [
    ['Custom CRM modules', 'Modules and components on self-hosted CRM platforms such as Bitrix24, built without changing the vendor core, so that updates stay possible.'],
    ['Telephony in the CRM', 'Asterisk and PBX rebuilt and joined with the CRM: call routing, customer records and a desktop softphone with live CRM data on the call card.'],
    ['WhatsApp and messaging', 'WhatsApp Business through the Twilio API inside the CRM, with approved templates and the 24-hour window; open-line chat for Viber, Facebook and Instagram.'],
    ['ERP and data exchange', 'Exchange with 1C ERP, two-way sync with Ontraport, MSSQL sources joined to the CRM and an API for PowerBI.'],
    ['Leads and sales pipeline', 'Facebook lead generation straight into the CRM and a pipeline from first contact to closed deal.'],
    ['Process automation', 'Business processes, task queues and RPA that replace manual back-office work, with tests so that failures are visible.'],
    ['Rescue and modernisation', 'Years of core hacks replaced with supported code; Symfony introduced as the base for new CRM features; migration to AWS with zero-downtime releases.'],
  ],
  industries: [
    ['Currency exchange', 'Currency Solutions, London: CRM platform, telephony, WhatsApp, AWS'],
    ['Real estate', 'StoneHedge, Moscow: project management, telephony, chat, viewing tracker and price lists driven by CRM data'],
    ['Medical supply', 'Medical Solutions, Moscow: custom CRM features, WhatsApp Business, 1C ERP exchange'],
    ['Home care', 'All Heart Homecare Agency, Brooklyn: Facebook leads and an improved incoming-call popup'],
    ['Industrial safety', 'Interunis, Moscow: CRM modules for labour-safety control'],
    ['Services', 'ViDa Select, USA: task queue with RPA, Ontraport sync, upgrade-safe rewrite'],
  ],
};

export const skills = [
  ['Languages', ['PHP', 'Go', 'JavaScript (ES6+)', 'TypeScript']],
  ['Frameworks', ['Symfony', 'Laravel', 'Filament', 'Livewire', 'Horizon', 'Octane', 'Bitrix24', 'React', 'Next.js', 'Electron']],
  ['CRM & business', ['Bitrix24', 'CRM customisation', 'Telephony in CRM', 'WhatsApp in CRM', 'Lead generation', 'Business processes', 'RPA', 'Ontraport', '1C ERP', 'DocsVision EDMS']],
  ['Cloud / AWS', ['EC2', 'RDS', 'SQS', 'EventBridge', 'CloudWatch', 'Lambda', 'Step Functions']],
  ['DevOps & Infra', ['Docker', 'Cloudflare', 'Linux', 'Nginx', 'GitLab CI/CD', 'Git/GitFlow', 'Asterisk/FreePBX', 'WebRTC']],
  ['Data', ['MySQL', 'PostgreSQL (pgvector)', 'Redis']],
  ['Testing', ['PHPUnit', 'Pest', 'Playwright (e2e)', 'Architecture tests', 'Mutation', 'Property-based', 'Contract tests', 'X-Debug']],
  ['E-commerce & SEO', ['Stripe', 'WhatsApp Business API (Twilio)', 'Technical SEO', 'schema.org/JSON-LD', 'AEO/GEO', 'llms.txt', 'Google Merchant Center']],
  ['Practices', ['OOP', 'SOLID', 'DDD', 'ORM', 'TDD', 'CI/CD', 'Refactoring', 'Legacy modernisation', 'Blue/Green', 'REST API', 'Agile/Scrum']],
  ['AI & LLM', ['LLM integration', 'MCP servers', 'Multi-provider model routing', 'AI planning, review & verification (Claude Code, Codex)']],
];

export const experience = [
  {
    role: 'Senior Developer', company: 'Currency Solutions', url: 'https://currencysolutions.com', place: 'London, UK', dates: 'Jul 2023 – Present',
    points: [
      "Modernised a procedural PHP CRM by making Symfony its core framework. New features use tested services, dependency injection and queues.",
      "Mentored two developers on the Symfony architecture and worked directly with the business on requirements.",
      "Migrated core systems to AWS (EC2, RDS, SQS, EventBridge), centralising maintenance and backups. Implemented blue/green deployments through GitLab CI/CD, completing releases in minutes without downtime.",
      "Automated the setup of servers for testing new features with AWS Step Functions. It takes about 10 minutes, down from more than an hour by hand.",
      "Moved all calling features out of the CRM into CS Phone, a desktop app I built with Electron and WebRTC for Windows, macOS and Linux. I redesigned the interface from scratch. The app displays live customer records during calls and includes per-call media diagnostics and automatic updates.",
      "Rebuilt the Asterisk phone system and linked call routing to customer records. More than 100 staff use the CRM and phone system.",
      "Connected WhatsApp Business to the CRM through Twilio, so staff can manage client chats there and stay within WhatsApp’s template and 24-hour reply rules.",
      "Managed production and staging environments and introduced a shared Docker Compose setup. Instrumented Symfony services with OpenTelemetry tracing in Grafana, structured logs (Monolog) and email and Telegram alerts.",
      "Wrote a Go service on AWS Lambda that took over manual file transfers between systems.",
    ],
  },
  {
    role: 'Team Lead / Senior Developer (part-time)', company: 'Provident Estate', url: 'https://providentestate.com', place: 'Dubai, UAE (remote)', dates: 'Feb 2024 – Jun 2026',
    points: [
      "Led a team of four developers and designers, ran sprint planning sessions, reviewed code and set engineering standards.",
      "Built a React/Next.js dashboard in TypeScript, with its REST API, for live staff KPIs across a company of 500.",
      "Migrated the platform from DigitalOcean to AWS (EC2, RDS, SQS) with automated backups. Blue/green releases put an end to deployment downtime.",
      "Built a telemetry system that automatically routes logs and metrics from each application component to AWS CloudWatch.",
      "Chose Symfony for new modules and built Go tooling to set up platform copies, replacing manual work.",
    ],
  },
  {
    role: 'Full-Stack Developer (PHP/JS)', company: 'ViDa Select', url: 'https://vidaselect.com', place: 'USA (remote), part-time alongside Currency Solutions from Jul 2023', dates: 'May 2022 – May 2024',
    points: [
      "Replaced fragile core customisations with upgrade-safe PHP code.",
      "Built a task queue that took over manual back-office work. Added command-line tools and tests to business processes that used to break silently.",
      "Set up a two-way sync between the CRM and Ontraport, and connected Microsoft SQL Server data to the platform’s ORM.",
    ],
  },
  {
    role: 'Full-Stack Developer (PHP/JS)', company: 'Medical Solutions JSC', place: 'Moscow, Russia', dates: 'Sep 2019 – May 2022',
    points: [
      "Led the move to WhatsApp Business: chat, broadcasts and CRM integration, with a JavaScript client and a PHP backend.",
      "Managed the launch of a multilingual online store and cleared a large backlog of bugs.",
      "Wrote a Redis job queue in plain PHP, so background work did not need a heavy framework.",
      "Connected the CRM to the 1C ERP and built the sales pipeline from new lead to closed deal.",
    ],
  },
  {
    role: 'IT Specialist (PHP/JS, project)', company: 'All Heart Homecare Agency', place: 'Brooklyn, USA (remote)', dates: 'Dec 2019 – Mar 2020',
    points: ['Built Facebook lead generation into the CRM through Zapier hooks and a custom REST layer.'],
  },
  {
    role: 'CRM Developer (PHP/JS)', company: 'Interunis JSC', place: 'Moscow, Russia', dates: 'Feb 2019 – Sep 2019',
    points: ['Developed modules for a self-hosted CRM platform for labour-safety control in the extractive industry.'],
  },
  {
    role: 'CRM Programmer', company: 'StoneHedge JSC', place: 'Moscow, Russia', dates: 'Jul 2015 – Oct 2018',
    points: ['Built CRM modules for a real-estate developer: telephony, omni-channel chat, business processes, a PowerBI API and PDF/SVG price lists.'],
  },
  {
    role: 'Business-Systems Implementation & IT', company: 'various organisations', place: 'Moscow, Russia', dates: '2009 – 2015',
    points: ['Implemented 1C ERP, first 1C-Bitrix CRM projects and a full DocsVision document-management system.'],
  },
  {
    role: 'Sound Producer', company: 'Extraphone', place: 'Moscow, Russia', dates: '2001 – 2009',
    points: ['Ran the hardware and software of a major record label\'s in-house studio.'],
  },
];

export const education = [
  ['MBA', 'Moscow International Higher Business School (MIRBIS)'],
  ['BA, Public & Business Administration', 'RANEPA (Russian Presidential Academy)'],
  ['BSc, Economics', 'Saratov Socio-Economic Institute (Plekhanov Russian University of Economics)'],
];

export const faq = [
  ['Who is Yura Yurev?', person.summary],
  ['What does Yura Yurev specialise in?', 'Business-critical web applications in PHP (Symfony, Laravel) and JavaScript (React, Next.js): CRM platforms, telephony and WhatsApp integrations, AWS migrations and the modernisation of legacy code. Recent projects add MCP servers and LLM integration.'],
  ['What CRM experience does Yura Yurev have?', 'More than 10 years of CRM development since 2015, after CRM and ERP implementation work that began in 2009. It covers custom CRM modules, telephony, WhatsApp Business, lead generation, ERP exchange and business-process automation for companies in currency exchange, real estate, medical supply and home care.'],
  ['Does Yura Yurev work with Bitrix24?', 'Yes. Bitrix24 is part of the core skill set, and the first 1C-Bitrix projects date from the 2009 to 2015 period. The approach is upgrade-safe: custom modules and supported APIs instead of changes to the vendor core.'],
  ['Which AI products has Yura Yurev built?', 'Sport Adviser (sportadviser.co.uk), a Garmin MCP server for AI assistants; Novella (novella.observer), an EU legislation monitoring platform; and the WhatsApp AI assistant of Specchietto.store, a car mirror store in Italy built for Tutto Per Quattro.'],
  ['Does Yura Yurev have experience with MCP servers?', 'Yes. The MCP server behind Sport Adviser was built from scratch in Laravel and PHP. It has about 70 tools, access control, a versioned contract and a consent-scoped coach mode.'],
  ['Where is Yura Yurev based, and is remote work possible?', 'Yura Yurev lives in London, UK, and has worked remotely with companies in the US, the UAE and Italy.'],
  ['Is Yura Yurev available for work?', 'Yes, for senior full-stack and backend roles. The quickest way to get in touch is LinkedIn (yurev.uk/in); phone and email are in the PDF CV and under the contacts command in the terminal.'],
];

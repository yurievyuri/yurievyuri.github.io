// Generates every crawlable file from src/content.mjs: the readable part of
// index.html (between the gen markers), /projects/, /crm/, /cv/, sitemap.xml, llms.txt,
// llms-full.txt and the skills/projects blocks of README.md.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { site, person, projects, openSource, crm, skills, experience, education, faq } from '../src/content.mjs';

const U = site.url;
const ME = { '@id': `${U}/#me` };
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const cap = (s) => s[0].toUpperCase() + s.slice(1) + '.';
const ul = (items) => `<ul>\n${items.map((i) => `  <li>${esc(i)}</li>`).join('\n')}\n</ul>`;
const ld = (graph) => `<script type="application/ld+json">\n${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }, null, 1).replace(/</g, '\\u003c')}\n</script>`;

/* ---------- structured data ---------- */
const personLd = {
  '@type': 'Person', ...ME, name: person.name, alternateName: person.altNames, givenName: 'Yura', familyName: 'Yurev', url: `${U}/`,
  jobTitle: person.role, description: person.summary,
  address: { '@type': 'PostalAddress', addressLocality: 'London', addressCountry: 'GB' },
  worksFor: { '@type': 'Organization', name: experience[0].company, url: experience[0].url },
  alumniOf: education.map(([, name]) => ({ '@type': 'CollegeOrUniversity', name })),
  knowsLanguage: ['en', 'ru'], knowsAbout: person.knowsAbout,
  sameAs: [person.linkedin, person.github],
};
const websiteLd = { '@type': 'WebSite', '@id': `${U}/#website`, url: `${U}/`, name: person.name, inLanguage: 'en', author: ME };
const projectLd = projects.map((p) => ({
  '@type': 'WebSite', '@id': `${U}/projects/#${p.id}`, name: p.name, url: p.url, description: p.intro,
  creator: ME, keywords: p.tags.join(', '), sameAs: p.sameAs,
}));
const crumbs = (name, path) => ({
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: person.name, item: `${U}/` },
    { '@type': 'ListItem', position: 2, name, item: U + path },
  ],
});

/* ---------- shared HTML ---------- */
const openLd = openSource.map((o) => ({
  ...(o.code ? { '@type': 'SoftwareSourceCode', programmingLanguage: o.code, codeRepository: o.url } : { '@type': 'CreativeWork' }),
  '@id': `${U}/projects/#${o.id}`, name: o.name, url: o.url, description: o.intro, author: ME, license: o.license,
}));
const nav = (current) => '<nav class="doc-nav" aria-label="Pages">' + [['/', 'Home'], ['/projects/', 'Projects'], ['/crm/', 'CRM'], ['/cv/', 'CV'], [site.pdf, 'PDF']]
  .map(([href, t]) => (href === current ? `<span aria-current="page">${t}</span>` : `<a href="${href}">${t}</a>`)).join(' ') + '</nav>';
const skillsTable = `<table>\n${skills.map(([k, v]) => `  <tr><th scope="row">${esc(k)}</th><td>${esc(v.join(', '))}</td></tr>`).join('\n')}\n</table>`;
const educationHtml = ul(education.map(([d, s]) => `${d}: ${s}`));
const footer = `<footer class="doc-foot">Updated <time datetime="${site.updated}">${new Date(site.updated).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })}</time> · <a rel="me" href="${person.linkedin}">LinkedIn</a> · <a rel="me" href="${person.github}">GitHub</a></footer>`;

const metaTags = ({ title, desc, path, type }) => `<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="author" content="${person.name}">
<meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large">
<link rel="canonical" href="${U}${path}">
<link rel="alternate" type="text/plain" href="/llms-full.txt" title="Plain-text version for AI assistants">
<meta property="og:type" content="${type}">
<meta property="og:site_name" content="${person.name}">
<meta property="og:locale" content="en_GB">
<meta property="og:url" content="${U}${path}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:image" content="${U}/og.png">
<meta property="og:image:secure_url" content="${U}/og.png">
<meta property="og:image:type" content="image/png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${person.name}, ${person.role}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(desc)}">
<meta name="twitter:image" content="${U}/og.png">`;

/* ---------- home: head + readable section ---------- */
let index = readFileSync('index.html', 'utf8');
const fill = (name, body) => {
  const re = new RegExp(`<!-- gen:${name} -->[\\s\\S]*?<!-- /gen:${name} -->`);
  if (!re.test(index)) throw new Error(`index.html: marker gen:${name} is missing`);
  index = index.replace(re, () => `<!-- gen:${name} -->\n${body}\n<!-- /gen:${name} -->`);
};
fill('head', metaTags({
  title: `${person.name}: ${person.role} and CRM Specialist, London`,
  desc: `${person.role} and CRM specialist in London. 10+ years of CRM development and integration, PHP, JavaScript, AWS, MCP servers and AI products.`,
  path: '/', type: 'profile',
}) + '\n' + ld([
  websiteLd,
  { '@type': 'ProfilePage', '@id': `${U}/#page`, url: `${U}/`, name: `${person.name}, ${person.role}`, dateModified: site.updated, isPartOf: { '@id': websiteLd['@id'] }, mainEntity: ME },
  personLd, ...projectLd, ...openLd,
  { '@type': 'FAQPage', '@id': `${U}/#faq`, mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
]));
fill('main', `<main class="doc" id="profile">
${nav('/')}
<h1>${person.name}, ${person.role} and CRM Specialist in London</h1>
<p class="lead">${esc(person.summary)}</p>
<p>${esc(person.detail)}</p>
<h2 id="facts">At a glance</h2>
<table>
${person.facts.map(([k, v]) => `  <tr><th scope="row">${k}</th><td>${esc(v)}</td></tr>`).join('\n')}
</table>
<h2 id="crm">${crm.title}</h2>
<p>${esc(crm.intro)}</p>
${ul(crm.areas.slice(0, 4).map(([k, v]) => `${k}: ${v}`))}
<p><a href="/crm/">All CRM work, by area and industry</a></p>
<h2 id="projects">Projects</h2>
${projects.map((p) => `<h3><a href="${p.url}">${p.name}</a>: ${esc(p.what)}</h3>\n<p>${esc(p.intro)} <a href="/projects/#${p.id}">How ${p.name} was built</a></p>`).join('\n')}
<h2 id="open-source">Open source</h2>
${openSource.map((o) => `<h3><a href="${o.url}">${o.name}</a>: ${esc(o.what)}</h3>\n<p>${esc(o.intro)}</p>`).join('\n')}
<h2 id="experience">Experience</h2>
<ul>
${experience.slice(0, 5).map((e) => `  <li><b>${esc(e.role)}, ${esc(e.company)}</b> (${e.dates}). ${esc(e.points[0])}</li>`).join('\n')}
</ul>
<p><a href="/cv/">Full CV with all roles</a> or <a href="${site.pdf}">the PDF version</a>.</p>
<h2 id="skills">Skills</h2>
${skillsTable}
<h2 id="faq">Questions and answers</h2>
${faq.map(([q, a]) => `<h3>${esc(q)}</h3>\n<p>${esc(a)}</p>`).join('\n')}
${footer}
</main>`);
writeFileSync('index.html', index);

/* ---------- standalone pages ---------- */
const between = (a, b) => index.slice(index.indexOf(a), index.indexOf(b));
const icons = between('<!-- Favicons / PWA -->', '<meta name="apple-mobile-web-app-title"');
const ga = between('<!-- Google Analytics', '<link rel="stylesheet" href="./styles.css">');
const page = ({ meta, graph, body }) => `<!DOCTYPE html>
<!-- Generated by scripts/build-pages.mjs from src/content.mjs. Do not edit by hand. -->
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
${metaTags(meta)}
${ld(graph)}
${icons}<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;700&display=swap" rel="stylesheet">
${ga}<link rel="stylesheet" href="/styles.css">
</head>
<body>
<main class="doc">
${nav(meta.path)}
${body}
${footer}
</main>
</body>
</html>
`;

mkdirSync('projects', { recursive: true });
writeFileSync('projects/index.html', page({
  meta: { title: `Projects by ${person.name}: ${projects.map((p) => p.name).join(', ')}`, desc: `Live products by ${person.name}: a Garmin MCP server for AI assistants, EU legislation monitoring, and a car mirror store with a WhatsApp AI assistant.`, path: '/projects/', type: 'website' },
  graph: [
    { '@type': 'CollectionPage', '@id': `${U}/projects/`, url: `${U}/projects/`, name: `Projects by ${person.name}`, dateModified: site.updated, isPartOf: { '@id': websiteLd['@id'] }, about: ME,
      mainEntity: { '@type': 'ItemList', itemListElement: projectLd.map((p, i) => ({ '@type': 'ListItem', position: i + 1, item: { '@id': p['@id'] } })) } },
    websiteLd, personLd, ...projectLd, ...openLd, crumbs('Projects', '/projects/')],
  body: `<h1>Projects by ${person.name}</h1>
<p class="lead">Three live products designed and built by ${person.name}, ${person.role.toLowerCase()} in London: ${projects.map((p) => p.name).join(', ').replace(/, ([^,]*)$/, ' and $1')}.</p>
${projects.map((p) => `<section id="${p.id}">
<h2>${p.name}: ${esc(p.what)}</h2>
<p>${esc(p.intro)}</p>
${ul(p.points)}
<p class="meta">${esc(p.kind)} · ${p.tags.join(', ')} · <a href="${p.url}">${p.domain}</a></p>
</section>`).join('\n')}
${openSource.map((o) => `<section id="${o.id}">
<h2>${o.name}: ${esc(o.what)}</h2>
<p>${esc(o.intro)}</p>
<p class="meta">Open source · <a href="${o.url}">GitHub</a></p>
</section>`).join('\n')}`,
}));

mkdirSync('cv', { recursive: true });
writeFileSync('cv/index.html', page({
  meta: { title: `CV of ${person.name}, ${person.role} (PHP, Symfony, Laravel, AWS)`, desc: `CV of ${person.name}, ${person.role} in London: work experience since 2001, skills, projects and education. PHP, Symfony, Laravel, React, Go, AWS.`, path: '/cv/', type: 'profile' },
  graph: [
    { '@type': 'ProfilePage', '@id': `${U}/cv/`, url: `${U}/cv/`, name: `CV of ${person.name}`, dateModified: site.updated, isPartOf: { '@id': websiteLd['@id'] }, mainEntity: ME },
    websiteLd, personLd, crumbs('CV', '/cv/')],
  body: `<h1>CV: ${person.name}</h1>
<p class="meta">Also spelled ${person.altNames.join(', ')}</p>
<p class="lead">${person.role} · ${person.stack}</p>
<p>${esc(person.summary)} ${esc(person.detail)}</p>
<p><a href="${site.pdf}">Download the CV as PDF</a></p>
<h2 id="experience">Experience</h2>
${experience.map((e) => `<h3>${esc(e.role)}, ${e.url ? `<a href="${e.url}">${esc(e.company)}</a>` : esc(e.company)}</h3>
<p class="meta">${e.dates} · ${esc(e.place)}</p>
${ul(e.points)}`).join('\n')}
<h2 id="projects">Projects</h2>
<ul>
${projects.map((p) => `  <li><a href="/projects/#${p.id}">${p.name}</a>: ${esc(cap(p.short))}</li>`).join('\n')}
</ul>
<h2 id="skills">Skills</h2>
${skillsTable}
<h2 id="education">Education</h2>
${educationHtml}`,
}));

const crmFaq = faq.filter(([q]) => /CRM|Bitrix24/.test(q));
mkdirSync('crm', { recursive: true });
writeFileSync('crm/index.html', page({
  meta: { title: `CRM and Bitrix24 developer in London: ${person.name}`, desc: 'CRM development and integration by Yura Yurev, London: Bitrix24 modules, telephony, WhatsApp Business, ERP exchange, lead generation and process automation.', path: '/crm/', type: 'website' },
  graph: [
    { '@type': 'WebPage', '@id': `${U}/crm/`, url: `${U}/crm/`, name: crm.title, dateModified: site.updated, isPartOf: { '@id': websiteLd['@id'] }, about: ME },
    { '@type': 'Service', '@id': `${U}/crm/#service`, name: crm.title, serviceType: 'CRM development and integration', provider: ME, description: crm.intro },
    websiteLd, personLd, crumbs('CRM', '/crm/')],
  body: `<h1>CRM and Bitrix24 development by ${person.name}</h1>
<p class="lead">${esc(crm.intro)}</p>
<h2 id="areas">What the work covers</h2>
${crm.areas.map(([k, v]) => `<h3>${esc(k)}</h3>\n<p>${esc(v)}</p>`).join('\n')}
<h2 id="industries">Industries and companies</h2>
<table>
${crm.industries.map(([k, v]) => `  <tr><th scope="row">${esc(k)}</th><td>${esc(v)}</td></tr>`).join('\n')}
</table>
<h2 id="faq">Questions and answers</h2>
${crmFaq.map(([q, a]) => `<h3>${esc(q)}</h3>\n<p>${esc(a)}</p>`).join('\n')}
<p>Dates and details of every role are in <a href="/cv/">the CV</a>. To talk about a CRM project, write on <a href="${person.linkedin}">LinkedIn</a>.</p>`,
}));

/* ---------- sitemap and llms files ---------- */
writeFileSync('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${['/', '/projects/', '/crm/', '/cv/', site.pdf].map((p) => `  <url><loc>${U}${p}</loc><lastmod>${site.updated}</lastmod></url>`).join('\n')}
</urlset>
`);
const list = (items) => items.map((i) => `- ${i}`).join('\n');
const head = `# ${person.name}\n\n> ${person.summary}\n\n${person.detail}\n`;
const skillsMd = list(skills.map(([k, v]) => `${k}: ${v.join(', ')}`));
writeFileSync('llms.txt', `${head}
## Pages

- [Profile](${U}/): summary, key facts, questions and answers
- [Projects](${U}/projects/): what each product does and how it was built
- [CRM](${U}/crm/): CRM and Bitrix24 development, integrations and industries
- [CV](${U}/cv/): all roles, skills and education
- [Full text](${U}/llms-full.txt): everything above in one plain-text file

## Projects

${list(projects.map((p) => `[${p.name}](${p.url}): ${cap(p.short)}`))}

## Open source

${list(openSource.map((o) => `[${o.name}](${o.url}): ${o.intro}`))}

## Skills

${skillsMd}

## Optional

- [CV as PDF](${U}${site.pdf})
- [LinkedIn](${person.linkedin})
- [GitHub](${person.github})
`);
writeFileSync('llms-full.txt', `${head}
Source: ${U}/ · Updated: ${site.updated}

## Key facts

${list(person.facts.map(([k, v]) => `${k}: ${v}`))}

## Projects

${projects.map((p) => `### ${p.name}: ${p.what}\n\n${p.url}\n${p.kind}. Stack: ${p.tags.join(', ')}.\n\n${p.intro}\n\n${list(p.points)}`).join('\n\n')}

## Open source

${openSource.map((o) => `### ${o.name}: ${o.what}\n\n${o.url}\n\n${o.intro}`).join('\n\n')}

## ${crm.title}

${crm.intro}

${list(crm.areas.map(([k, v]) => `${k}: ${v}`))}

Industries:

${list(crm.industries.map(([k, v]) => `${k}: ${v}`))}

## Experience

${experience.map((e) => `### ${e.role}, ${e.company}\n\n${e.dates}, ${e.place}\n\n${list(e.points)}`).join('\n\n')}

## Skills

${skillsMd}

## Education

${list(education.map(([d, s]) => `${d}: ${s}`))}

## Questions and answers

${faq.map(([q, a]) => `### ${q}\n\n${a}`).join('\n\n')}
`);

/* ---------- README blocks ---------- */
let readme = readFileSync('README.md', 'utf8');
const block = (re, body) => { if (!re.test(readme)) throw new Error(`README.md: ${re} not found`); readme = readme.replace(re, () => body); };
block(/\| Area \| Tools \|\n(\|.*\n)+/, `| Area | Tools |\n|------|-------|\n${skills.map(([k, v]) => `| **${k}** | ${v.join(' · ')} |\n`).join('')}`);
block(/## Projects\n\n(- .*\n)+/, `## Projects\n\n${projects.map((p) => `- [${p.name}](${p.url}): ${cap(p.short)}\n`).join('')}`);
block(/## Open source\n\n(- .*\n)+/, `## Open source\n\n${openSource.map((o) => `- [${o.name}](${o.url}): ${o.intro}\n`).join('')}`);
writeFileSync('README.md', readme);
console.log('pages, sitemap and llms files generated');

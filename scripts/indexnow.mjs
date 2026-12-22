// Tells Bing, Yandex and other IndexNow engines that the pages changed.
// Run after a deploy: npm run indexnow
import { readFileSync } from 'node:fs';

const key = 'c581b976d5842f57df84deafcb0269ed';            // public by design: served at /<key>.txt
const urlList = [...readFileSync('sitemap.xml', 'utf8').matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: 'yurev.uk', key, urlList }),
});
console.log(res.status, res.statusText, urlList.join(' '));
if (!res.ok) process.exit(1);

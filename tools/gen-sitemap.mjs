// Regenerates sitemap.xml: keeps the existing static pages, then appends
// every /sportsbooks/{id}, /sportsbooks/{id}/complaints, and /complaints/
// {slug} URL from data.json. Re-run this after re-running extract-data.mjs
// whenever dashboard.html's operator/complaint data changes.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");
const DATA = JSON.parse(fs.readFileSync(path.join(root, "data.json"), "utf8"));

const SITE = 'https://cryptobetgrade.com';
const STATIC_PATHS = ['/complaints',
  '/research-sharp-player-limits-vs-confiscation',
  '/research-degen-weak-lines-value-betting',
  '/file-a-complaint',
  '/write-a-review',
  '/research-crypto-sportsbook-withdrawal-evidence',
  '/research-house-bet-risk',
  '/research-crypto-sportsbook-withdrawal-disputes',
  '/research-1win-bet-settlement-disputes',
  '/research-resolved-withdrawal-complaints',
  '/research-cloudbet-betting-integrity-reviews',
  '/research-rainbet-visits-deposits-complaints',
  '/',
  '/dashboard',
  '/analytics',
  '/methodology',
  '/research',
  '/research-verifying-sportsbook-complaints',
  '/research-confiscated-winnings-value-betting',
  '/research-betby-sportsbook-complaints',
  '/research-arbitrage-vs-value-betting',
  '/research-no-kyc-sportsbooks-requested-kyc',
  '/research-bcgame-vs-500casino-same-bet-different-outcome',
  '/about',
  '/privacy-policy',
  '/cookies'];

const paths = new Set(STATIC_PATHS);
for (const op of DATA.operators) {
  const profile = `/sportsbooks/${op.id}`;
  if (!op.directoryHidden) {
    paths.add(profile);
    // Visitor-only review tabs remain accessible but are not part of the
    // generated sitemap, which cannot know if they have approved reviews.
    if (op.reviewsHtml) paths.add(profile + "/reviews");
  }
  if (op.complaints.length) paths.add(profile + "/complaints");
  for (const c of op.complaints) paths.add(`/complaints/${c.slug}`);
}
const escape = s => String(s).replace(/[&<>"']/g, ch =>
  ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[ch]);
const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${[...paths]
  .map(url => `  <url><loc>${escape(SITE + url)}</loc></url>`)
  .join("\n")}\n</urlset>\n`;
fs.writeFileSync(path.join(root, "sitemap.xml"), xml);

// Useful navigation even before JavaScript runs. Keep it compact in the
// normal UI and keep both hub lists in sync with the same data as the sitemap.
const ordered = [...DATA.operators].sort((a,b) => a.name.localeCompare(b.name, "en"));
function writeLinks(file, operators, title, suffix) {
  const start = "<!--CRAWL_LINKS:START-->";
  const end = "<!--CRAWL_LINKS:END-->";
  const target = path.join(root,file);
  let page = fs.readFileSync(target,"utf8");
  const i = page.indexOf(start), j = page.indexOf(end);
  if (i < 0 || j < i) throw new Error(`Missing crawl links markers: ${file}`);
  const links = operators.map(op => `<li><a href="/sportsbooks/${escape(op.id)}${suffix}">${escape(op.name)}</a></li>`);
  const markup = `<nav class="wrap cbg-crawl-nav" aria-label="${title}"><details><summary>${title}</summary><ul>${links.join("")}</ul></details></nav>`;
  page = page.slice(0, i + start.length) + markup + page.slice(j);
  fs.writeFileSync(target,page);
}
writeLinks("dashboard.html", ordered.filter(op => !op.directoryHidden), "Browse sportsbook profiles A–Z", "");
writeLinks("complaints.html", ordered.filter(op => op.complaints.length), "Browse complaints by sportsbook A–Z", "/complaints");
console.log(`sitemap.xml written with ${paths.size} URLs; hub links refreshed.`);

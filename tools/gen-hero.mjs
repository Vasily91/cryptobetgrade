// Regenerates hero-operator.json: a snapshot of whichever operator
// currently has the highest Trust Score in data.json. index.html fetches
// /hero-operator.json client-side on every load (see its own hero-card
// script), so the homepage hero card always shows the real current #1 —
// but only if this file is regenerated (and redeployed) every time scores
// change. Easy to forget because nothing else in the pipeline touches the
// homepage — that's exactly what caused the hero card to go stale twice
// (kept showing "BC.Game 9.0" after the score had already changed) before
// this script existed. Run after every score change — see
// tools/README.md step 6. Idempotent — safe to re-run any time.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");
const DATA = JSON.parse(fs.readFileSync(path.join(root, "data.json"), "utf8"));

function fmtUsdShort(amount) {
  if (typeof amount !== "number" || !isFinite(amount)) return undefined;
  if (amount >= 1e6) return `$${(amount / 1e6).toFixed(2)}M`;
  if (amount >= 1e3) return `$${Math.round(amount / 1e3)}K`;
  return `$${amount}`;
}

// Pulls "25+ sports" style fragments out of stats.markets, e.g.
// "Casino (5,000+ slots), live casino, sportsbook (25+ sports)".
function sportsShortOf(op) {
  const markets = op.stats && op.stats.markets;
  if (!markets) return undefined;
  const m = markets.match(/(\d+\+?\s*sports?)/i);
  return m ? m[1].replace(/\s+/, " ") : undefined;
}

// sidebar.cryptocurrencies is a comma-separated list, e.g. "BTC, ETH, LTC,
// ...". Reported as "{count}+ coins" (an "at least" figure, same convention
// as the sportsShort fragment) since the listed set is rarely exhaustive.
function cryptoShortOf(op) {
  const list = op.sidebar && op.sidebar.cryptocurrencies;
  if (!list) return undefined;
  const count = list.split(",").map(s => s.trim()).filter(Boolean).length;
  return count ? `${count}+ coins` : undefined;
}

const withScore = DATA.operators.filter(op => typeof op.score === "number");
if (!withScore.length) {
  console.error("No operators with a numeric score in data.json — aborting.");
  process.exit(1);
}
// Retain the previous editorial order only when scores tie.
const tieOrder = ["500casino", "cloudbet", "duelbits", "shuffle", "gamdom"];
function tieRank(op) { const i = tieOrder.indexOf(op.id); return i < 0 ? tieOrder.length : i; }
const leaders = withScore.sort((a, b) => b.score - a.score || tieRank(a) - tieRank(b) || a.id.localeCompare(b.id)).slice(0, 5);
const [top] = leaders;

const hero = {
  generatedAt: DATA.generatedAt,
  id: top.id,
  name: top.name,
  logoDomain: top.logoDomain,
  jurisdictionShort: top.jurisdictionShort,
  score: top.score,
  gradeLabel: top.gradeLabel,
  breakdown: top.breakdown,
  deposits24hShort: top.onchain ? fmtUsdShort(top.onchain.deposits24h) : undefined,
  depositsRank: top.onchain ? top.onchain.rank : undefined,
  annualVolumeShort: top.annualVolume ? fmtUsdShort(top.annualVolume.amount) : undefined,
  annualVolumeYoy: top.annualVolume ? top.annualVolume.yoy : undefined,
  payoutShort: top.payoutTimeShort,
  sportsShort: sportsShortOf(top),
  cryptoShort: cryptoShortOf(top),
  kycLabelShort: top.kycLabelShort,
};

// Drop undefined keys so the JSON stays clean (matches the hand-written
// file's shape — it never carried explicit nulls for missing fields).
for (const k of Object.keys(hero)) if (hero[k] === undefined) delete hero[k];

const htmlPath = path.join(root, "index.html");
let html = fs.readFileSync(htmlPath, "utf8");
const escape = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const url = value => {
  try { const u = new URL(value); return u.protocol === "https:" ? escape(u.href) : ""; }
  catch { return ""; }
};
const logoDomain = value => /^[a-z0-9.-]+$/i.test(value || "") ? value : "";
const initials = name => name.replace(/[^a-z0-9]/gi, "").slice(0, 2).toUpperCase();
function replaceOne(pattern, replacement) {
  if (!pattern.test(html)) throw new Error(`Homepage marker not found: ${pattern}`);
  html = html.replace(pattern, replacement);
}
function setText(id, value) {
  const pattern = new RegExp(`(id="${id}"[^>]*>)[^<]*(<)`);
  replaceOne(pattern, (_, open, close) => open + escape(value) + close);
}
function setBar(id, score) {
  const pattern = new RegExp(`(id="${id}" style="width:)[^%]+(%)`);
  replaceOne(pattern, (_, open, close) => open + (Number.isFinite(score) ? score * 10 : 0) + close);
}
const heroValues = {
  heroMiniName:hero.name, heroName:hero.name, heroMiniScore:hero.score.toFixed(1), heroScore:hero.score.toFixed(1),
  heroMiniDeposits:`${hero.deposits24hShort || "—"} · 24h`, heroMiniSports:hero.sportsShort || "",
  heroJurisdiction:hero.jurisdictionShort, heroStatusBadge:hero.gradeLabel === "Trusted" ? "Highly rated" : hero.gradeLabel,
  heroDeposits24h:hero.deposits24hShort || "—", heroDepositsRank:hero.depositsRank ? "rank " + hero.depositsRank : "",
  heroAnnualDeposits:hero.annualVolumeShort || "—", heroAnnualYoy:hero.annualVolumeYoy || " ", heroPayout:hero.payoutShort || "—",
  heroSports:hero.sportsShort || "—", heroCrypto:hero.cryptoShort || "—", heroKyc:hero.kycLabelShort || "Unclear",
  heroLicenceVal:hero.breakdown?.licence ?? "—", heroPayoutVal:hero.breakdown?.payout ?? "—", heroComplaintsVal:hero.breakdown?.complaintsRec ?? "—"
};
for (const [id, value] of Object.entries(heroValues)) setText(id, value);
setBar("heroMiniBar", hero.score);
for (const [label, key] of Object.entries({Licence:"licence", Payout:"payout", Complaints:"complaintsRec"})) setBar(`hero${label}Bar`, hero.breakdown?.[key]);
for (const id of ["heroMiniCardLink", "heroCardLink"]) {
  replaceOne(new RegExp(`<a href="[^"]+" id="${id}"([^>]*?)aria-label="[^"]*"([^>]*?)>`),
    (_, before, after) => `<a href="/sportsbooks/${encodeURIComponent(hero.id)}" id="${id}"${before}aria-label="View ${escape(hero.name)}'s full trust score profile"${after}>`);
}
for (const id of ["heroMiniLogo", "heroLogo"]) {
  replaceOne(new RegExp(`<img id="${id}"[^>]*>`), tag => {
    const domain = logoDomain(hero.logoDomain);
    return tag.replace(/src="[^"]*"/, `src="${domain ? "https://" + domain + "/favicon.ico" : "/logo-mark.svg"}"`)
      .replace(/data-domain="[^"]*"/, `data-domain="${domain}"`).replace(/data-initials="[^"]*"/, `data-initials="${initials(hero.name)}"`)
      .replace(/alt="[^"]*"/, `alt="${id === "heroLogo" ? escape(hero.name) + " logo" : ""}"`);
  });
}

const leaderboard = leaders.map((op,i) => {
  const domain = logoDomain(op.logoDomain);
  const external = url(op.affiliateUrl) || (domain ? `https://${domain}/` : "");
  const image = domain ? `https://${domain}/favicon.ico` : "/logo-mark.svg";
  const deposit = typeof op.onchain?.deposits24h === "number" ? fmtUsdShort(op.onchain.deposits24h) : "—";
  return `      <div class="top5-card${i === 0 ? " rank-1" : ""}" data-operator="${escape(op.id)}">
        ${i === 0 ? '<div class="leader-badge">Highest rated</div>' : ''}
        <div class="op-logo"><img src="${image}" data-domain="${domain}" data-stage="direct" data-initials="${initials(op.name)}" alt="${escape(op.name)} logo" decoding="async" loading="${i === 0 ? "eager" : "lazy"}" onerror="handleLogoError(this)"></div>
        <span class="name">${escape(op.name)}</span>
        <div class="trust-score-main"><strong>${op.score.toFixed(1)}</strong><span>/10</span></div>
        <div class="trust-label">Trust Score</div>
        <div class="score-track"><i style="width:${op.score * 10}%"></i></div>
        <div class="secondary-stat"><span>24h deposits</span><b>${escape(deposit)}</b></div>
        <div class="card-actions">
          <a href="/sportsbooks/${encodeURIComponent(op.id)}" class="btn-mini btn-mini-primary">View profile</a>
          ${external ? `<a href="${external}" target="_blank" rel="${op.affiliateUrl ? "noopener sponsored" : "noopener"}" class="btn-mini btn-mini-secondary">View sportsbook</a>` : ""}
        </div>
      </div>`;
}).join("\n\n").replace(/^ +$/gm, "");
replaceOne(/(<div class="top5-grid" id="top5Grid">)[\s\S]*?(\n    <\/div>\s*\n\s*<div class="method-line">)/, (_, open, close) => open + "\n" + leaderboard + "\n" + close);
fs.writeFileSync(htmlPath, html);
fs.writeFileSync(path.join(root, "hero-operator.json"), JSON.stringify(hero, null, 2) + "\n");
console.log(`hero-operator.json written: ${hero.name} (score ${hero.score}).`);

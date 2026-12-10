// Source: Similarweb public domain reports. See tools/README-website-traffic.md.
export const period = "November 2026";
export const periodId = "2026-11";
export const estimates = Object.freeze({
  "stake.com": "55.5M",
  "gamba.com": "616.2K",
  "bc.game": "3.3M",
  "rainbet.com": "20.6M",
  "roobet.com": "2.6M",
  "500.casino": "251K",
  "betpanda.io": "7.1K",
  "gamdom.com": "1.7M",
  "duelbits.com": "404.8K",
  "winna.com": "999.3K",
  "razed.com": "231K",
  "thrill.com": "1.7M",
  "bets.io": "95.3K",
  "cloudbet.com": "387.4K",
  "rakebit.com": "36.6K",
  "fresh.casino": "19.3K",
  "sol.casino": "20.7K",
  "jet.casino": "137.4K",
  "starda.casino": "63.2K",
  "1go.casino": "116.5K",
  "legzo.casino": "1.7K",
  "shuffle.com": "3.9M",
  "duel.com": "1.7M",
  "1win.com": "8.8M",
  "betfury.io": "331.2K",
  "bet105.ag": "184.1K",
  "rollbit.com": "673K",
  "stake.us": "38.8M",
  "sportsbet.io": "428.3K",
  "goated.com": "86.1K",
  "chips.gg": "25.1K",
  "acebet.com": "41.6K",
  "wild.io": "129.5K",
  "degen.com": "223K",
  "sportbet.one": "130.1K",
  "luckyblock.com": "161.1K",
  "nv.casino": "822.3K",
  "hitnspin.com": "118.2K",
  "fortunejack.com": "265.7K",
  "duckdice.io": "332.7K",
  "tower.bet": "284.8K",
  "icecasino.com": "301.7K",
  "gg.bet": "399.2K",
  "slotoro.bet": "202.6K",
  "whale.io": "18.1K",
  "riobet.com": "195.7K",
  "betcoin.ag": "101.5K",
  "bspin.io": "165.4K",
  "megapari.com": "430.1K",
  "wintomato.com": "89.1K",
  "thunderpick.io": "745K",
  "bookmaker.eu": "1.1M",
  "metawin.com": "431.5K",
  "toshi.bet": "49.3K",
  "qzino.com": "585.8K",
  "96.com": "9.2K",
  "winwin.bet": "79.3K",
  "kings.game": "317.1K",
  "jack.com": "626.8K",
  "vega.bet": "12.2K",
  "trustdice.win": "2.1M",
  "jb.com": "194.1K",
  "sportmarket.com": "556.5K",
  "bookie.ag": "4.1K",
  "bitz.io": "43.8K"
});

// Signed Previous Month Change from the same worldwide report. Do not mix periods.
export const changePeriodId = "2026-11";
export const monthlyChange = Object.freeze({
  "1win.com": 10,
  "500.casino": 0.25,
  "96.com": 6.16,
  "acebet.com": -67.17,
  "bc.game": -3.45,
  "bet105.ag": -30.63,
  "betcoin.ag": 52.47,
  "betfury.io": -7.55,
  "betpanda.io": -25.17,
  "bets.io": -28.17,
  "bitz.io": -64.57,
  "bookie.ag": -48.81,
  "bookmaker.eu": 2.38,
  "bspin.io": -50.89,
  "chips.gg": -38.36,
  "cloudbet.com": -15.26,
  "degen.com": -6,
  "duckdice.io": -0.85,
  "duel.com": -3.49,
  "duelbits.com": 72.12,
  "fortunejack.com": 300,
  "fresh.casino": -54.65,
  "gamba.com": -43.23,
  "gamdom.com": -28.21,
  "gg.bet": -21.06,
  "goated.com": -19.04,
  "hitnspin.com": -1.39,
  "icecasino.com": -29.21,
  "jack.com": -10.42,
  "jb.com": -79.1,
  "jet.casino": 13.5,
  "kings.game": -64.6,
  "legzo.casino": -45.55,
  "luckyblock.com": 61.54,
  "megapari.com": -12.35,
  "metawin.com": -12.05,
  "nv.casino": 118.9,
  "qzino.com": 25.32,
  "rainbet.com": 1.39,
  "rakebit.com": -49.17,
  "razed.com": 12.7,
  "riobet.com": 55.68,
  "rollbit.com": -7.17,
  "roobet.com": -17.86,
  "shuffle.com": -35.45,
  "slotoro.bet": 16.84,
  "sol.casino": 2.19,
  "sportbet.one": -16.85,
  "sportmarket.com": -40.87,
  "sportsbet.io": -66.62,
  "stake.com": -7.67,
  "stake.us": -19.78,
  "starda.casino": -68.34,
  "thrill.com": 110.2,
  "thunderpick.io": 13.52,
  "toshi.bet": 12.14,
  "tower.bet": 55.02,
  "trustdice.win": 58.48,
  "vega.bet": -38.09,
  "whale.io": 3.91,
  "wild.io": 34.77,
  "winna.com": -21.48,
  "wintomato.com": 10.47,
  "winwin.bet": 57.22,
  "1go.casino": ">5000"
});

export function escapeTrafficText(value){
  return String(value).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
}

// Resolve verified report domains separately from existing operator/logo keys.
const reportDomains = Object.freeze({ "razedcasino.com": "razed.com" });

export function trafficSourceDomain(domain){
  return Object.hasOwn(reportDomains, domain) ? reportDomains[domain] : domain;
}

export function similarwebReport(domain){
  return "https://www.similarweb.com/website/" + encodeURIComponent(trafficSourceDomain(domain)) + "/";
}

export function visitsNumber(value){
  const match = /^(\d+(?:\.\d+)?)([KMB])?$/.exec(value ?? "");
  return match ? Math.round(Number(match[1]) * ({K:1000,M:1000000,B:1000000000}[match[2]] || 1)) : null;
}

const icon = (shape) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${shape}</svg>`;
const globe = icon('<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/>');
const calendar = icon('<rect x="4" y="6" width="16" height="14" rx="2"/><path d="M8 3v5m8-5v5M4 10h16"/>');

function changeBadge(domain){
  if (changePeriodId !== periodId || !Object.hasOwn(monthlyChange, domain)) return "";
  const change = monthlyChange[domain];
  const comparison = typeof change === "string" && change.startsWith(">") ? ">" : "";
  const value = Number(comparison ? change.slice(1) : change);
  // Profile cards retain the plot and month figures for declines, without
  // a red change badge. The Analytics and directory columns are unchanged.
  if (!Number.isFinite(value) || value < 0) return "";
  const direction = value > 0 ? "up" : "flat";
  const formatted = new Intl.NumberFormat("en-US", { maximumFractionDigits:2 }).format(value);
  const figure = `${comparison || (value > 0 ? "+" : "")}${formatted}%`;
  const arrow = direction === "up" ? '↗' : '→';
  return `<span class="wt-change is-${direction}" aria-label="${escapeTrafficText(figure)} versus previous month"><b><span aria-hidden="true">${arrow}</span> ${escapeTrafficText(figure)}</b><small aria-hidden="true">vs previous month</small></span>`;
}

// Two points share a zero-based index (previous month = 100).
// Do not interpolate a trend or invent regional proportions.
function monthComparison(domain){
  if (changePeriodId !== periodId) return null;
  const change=monthlyChange[domain], latest=visitsNumber(estimates[domain]);
  if (typeof change !== "number" || change <= -100 || !Number.isFinite(change) || !(latest>0)) return null;
  const factor=1+change/100;
  const current=new Date(`${periodId}-01T00:00:00Z`);
  if(!Number.isFinite(+current)) return null;
  const previous=new Date(current);
  previous.setUTCMonth(previous.getUTCMonth()-1);
  const label=new Intl.DateTimeFormat("en-US",{month:"short",timeZone:"UTC"});
  const number=new Intl.NumberFormat("en-US",{notation:"compact",maximumSignificantDigits:3});
  const old=number.format(latest/factor);
  const max=Math.max(1,factor);
  // Fixed zero line at the bottom; proportional volume, not arbitrary slope.
  const y0=+(103-80/max).toFixed(2);
  const y1=+(103-80*factor/max).toFixed(2);
  const share=+(100/(1+factor)).toFixed(2);
  return {old, y0, y1, share, prior:label.format(previous), current:label.format(current), tone:change<0?"down":"up"};
}
function comparisonChart(c){
  if(!c) return "";
  return `<div class="wt-chart is-${c.tone}">
    <svg viewBox="0 0 220 112" fill="none" aria-hidden="true">
      <path class="wt-chart-area" d="M8 ${c.y0} L212 ${c.y1} V104 H8 Z"/>
      <path class="wt-chart-axis" d="M8 104H212 M212 ${c.y1}V104"/>
      <path class="wt-chart-line" d="M8 ${c.y0}L212 ${c.y1}"/>
      <circle cx="212" cy="${c.y1}" r="5"/>
    </svg>
    <div class="wt-chart-label"><span>${c.prior}</span><span>${c.current}</span></div>
  </div>`;
}
function comparisonBar(c, value){
  if(!c) return `<div class="wt-mix"><div class="wt-mix-track" aria-hidden="true"></div><p>Two-month comparison unavailable</p></div>`;
  return `<div class="wt-mix" aria-label="Estimated visits by month" title="Previous-month visits are estimated from the reported month-over-month change.">
    <div class="wt-mix-track" aria-hidden="true" style="--wt-prior:${c.share}%"><span></span><span></span></div>
    <div class="wt-mix-labels">
      <span><i></i>${c.prior} <strong>≈${c.old}</strong></span>
      <span><i></i>${c.current} <strong>${escapeTrafficText(value)}</strong></span>
    </div>
  </div>`;
}

// Related domains are profile-only, never part of the directory/Analytics totals.
const bcMirrorPeriod = "November 2026";
const bcMirrors = Object.freeze({
  "hash.game": "338.5K",
  "bc.fun": "116.1K",
  "bcgame.top": "85.4K",
  "bcgame.st": "61.5K",
  "bcgame.sk": "49.5K",
  "bcgame.lu": "47K",
  "bc.co": "44.1K",
  "bcgame.nz": "30.3K",
  "bc.casino": "22.3K",
  "bcgame.ai": "2K",
  "bc.app": "1.5K",
  "bcgame.ph": null,
  "bcigra.com": null,
  "bcgame.im": null,
  "bckm.top": null,
  "blaze.game": null
});
const bcLocalSites = Object.freeze({ "bcgame.mx": "22.7M", "bcbet.ng": null });

function domainTrafficRows(entries){
  return entries.map(([domain,value]) => `<tr data-traffic-domain-row="${escapeTrafficText(domain)}">
    <th scope="row">${value ? `<a href="${similarwebReport(domain)}" target="_blank" rel="noopener noreferrer" aria-label="Similarweb report for ${escapeTrafficText(domain)}">${escapeTrafficText(domain)} ↗</a>` : escapeTrafficText(domain)}</th>
    <td>${value ? `<strong>${escapeTrafficText(value)}</strong>` : '<span>No verified estimate</span>'}</td>
  </tr>`).join("");
}

function renderBcDomainTraffic(){
  const mirrors = Object.entries(bcMirrors).sort(([a,x],[b,y]) => (visitsNumber(y) ?? -1) - (visitsNumber(x) ?? -1) || a.localeCompare(b));
  const measured = mirrors.filter(([,x]) => x);
  const summedVisits = measured.reduce((sum,[,x]) => sum + visitsNumber(x), 0);
  const rounded = new Intl.NumberFormat("en-US",{notation:"compact",maximumSignificantDigits:3}).format(summedVisits);
  return `<details class="wt-domain-breakdown" id="traffic-by-domain">
    <summary><span>Traffic by domain</span><small>${measured.length}/${mirrors.length} mirrors with data</small></summary>
    <p>Worldwide · ${bcMirrorPeriod}. About <strong>${rounded}</strong> visits summed across the ${measured.length} measured mirrors, excluding the main domain and local operations.</p>
    <table aria-label="BC.GAME mirror traffic estimates">
      <thead><tr><th scope="col">Mirror</th><th scope="col">Monthly visits</th></tr></thead>
      <tbody>${domainTrafficRows(mirrors)}</tbody>
    </table>
    <table aria-label="Separately operated BC.GAME sites">
      <thead><tr><th scope="col">Local operation</th><th scope="col">Monthly visits</th></tr></thead>
      <tbody>${domainTrafficRows(Object.entries(bcLocalSites))}</tbody>
    </table>
    <p>Source: Similarweb (linked reports). Estimates count whole-domain visits, not individual users or sportsbook visits. The same visitor or redirect can appear on multiple domains.</p>
    <p>Domain references: <a href="https://help.bc.support/en/articles/10751982-official-mirrors" target="_blank" rel="noopener noreferrer">BC.GAME Help Center</a>, <a href="https://anjouangaming.com/license-register/?search=bc.game" target="_blank" rel="noopener noreferrer">Anjouan register</a> and <a href="https://bc.game/licenses" target="_blank" rel="noopener noreferrer">operator disclosures</a>.</p>
  </details>`;
}


// Use both reports only when they cover the same month. Rankings and share
// count the combined estimate once, under the canonical operator.
const csgo500PeriodId = "2026-11";
const csgo500Visits = "333.1K";

export function combinedTraffic(domain){
  if (domain !== "500.casino" || periodId !== csgo500PeriodId) return null;
  const domains = [[domain, estimates[domain]], ["csgo500.com", csgo500Visits]];
  const numbers = domains.map(([,value]) => visitsNumber(value));
  if (numbers.some(value => value === null)) return null;
  const total = numbers.reduce((sum,value) => sum + value, 0);
  return { domains, total, value: new Intl.NumberFormat("en-US",{notation:"compact",maximumFractionDigits:2}).format(total) };
}

export function operatorTrafficEstimate(domain){
  const source = trafficSourceDomain(domain);
  return combinedTraffic(source)?.value ?? estimates[source] ?? null;
}

function render500DomainTraffic(){
  const combined = combinedTraffic("500.casino");
  if (!combined) return "";
  const {domains, value} = combined;
  return `<details class="wt-domain-breakdown" id="traffic-by-domain" open>
    <summary><span>Traffic by domain</span><small>${escapeTrafficText(value)} combined</small></summary>
    <p>Worldwide · ${escapeTrafficText(period)}. Approximately <strong>${escapeTrafficText(value)}</strong> estimated visits summed across both domains.</p>
    <table aria-label="500Casino traffic estimates by domain">
      <thead><tr><th scope="col">Domain</th><th scope="col">Monthly visits</th></tr></thead>
      <tbody>${domainTrafficRows(domains)}</tbody>
    </table>
    <p>Source: Similarweb (linked reports). This sum is not deduplicated and may include overlapping visits. The directory and Analytics count the combined estimate once under 500Casino.</p>
  </details>`;
}

export function renderTrafficProfile(domain){
  domain = trafficSourceDomain(domain);
  if (!Object.hasOwn(estimates,domain)) return "";
  const combined=combinedTraffic(domain);
  const value=operatorTrafficEstimate(domain);
  const comparison=combined ? null : monthComparison(domain);
  return `<aside class="wt-profile wt-feature" aria-label="Website traffic" data-website-traffic-card>
    <div class="wt-profile-head">
      <div class="wt-eyebrow"><span class="wt-globe">${globe}</span> Website traffic</div>
      ${combined ? "" : changeBadge(domain)}
    </div>
    <div class="wt-feature-body">
      <div>
        <strong class="wt-value">${escapeTrafficText(value)}</strong>
        <p class="wt-estimate">${combined ? "Estimated monthly visits across 2 domains" : "Estimated monthly visits"}</p>
        <p class="wt-profile-meta"><span>${globe} Worldwide</span><span>${calendar} <time datetime="${periodId}">${period}</time></span></p>
      </div>
      ${comparisonChart(comparison)}
    </div>
    ${combined ? "" : comparisonBar(comparison,value)}
    ${domain === "bc.game" ? renderBcDomainTraffic() : domain === "500.casino" ? render500DomainTraffic() : ""}
    <div class="wt-credit"><a href="${similarwebReport(domain)}" target="_blank" rel="noopener noreferrer">Source: <b>Similarweb ↗</b></a>${periodId==="2026-11" ? domain==="razed.com" ? '<span>Checked <time datetime="2026-12-10">Dec 10</time></span>' : '<span>Checked <time datetime="2026-12-09">Dec 9</time></span>' : ''}</div>
  </aside>`;
}

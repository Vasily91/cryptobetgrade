import { readFileSync, writeFileSync } from "node:fs";
import { monthlyChange, changePeriodId, combinedTraffic, operatorTrafficEstimate, estimates, escapeTrafficText as esc, period, periodId, similarwebReport, trafficSourceDomain, visitsNumber } from "../website-traffic.mjs";

const { operators } = JSON.parse(readFileSync(new URL("../data.json",import.meta.url),"utf8"));
const analytics = new URL("../analytics.html",import.meta.url);
const file = readFileSync(analytics, "utf8");
const literal = /    <!-- website-traffic:start -->[\s\S]*?    <!-- website-traffic:end -->/;
if (!literal.test(file)) throw new Error("Cannot locate Analytics traffic markers");
const validDomains = new Set(operators.map(o=>trafficSourceDomain(o.logoDomain)));
for (const [domain, value] of Object.entries(estimates)){
  if (!validDomains.has(domain) || visitsNumber(value) === null) throw new Error("Invalid traffic entry: " + domain);
}
const rows = operators.map(o => ({...o, sourceDomain:trafficSourceDomain(o.logoDomain), value:operatorTrafficEstimate(o.logoDomain), combined:combinedTraffic(o.logoDomain)}));
rows.sort((a,b)=>(visitsNumber(b.value)??-1)-(visitsNumber(a.value)??-1) || a.name.localeCompare(b.name));
const ranks = new Map(rows.filter(o=>o.value!==null).map((o,i)=>[o.id,i+1]));
const covered = ranks.size, total = rows.reduce((sum,o)=>sum+(visitsNumber(o.value) ?? 0),0);
const top = rows[0], topShare = total ? visitsNumber(top.value) / total * 100 : 0;
const formatNumber = new Intl.NumberFormat("en-US",{notation:"compact",maximumFractionDigits:1});
const formatShare = new Intl.NumberFormat("en-US",{maximumFractionDigits:1});
const coverage = covered / (rows.length || 1) * 100;
const icon = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const globe=icon('<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/>');
const calendar=icon('<rect x="4" y="6" width="16" height="14" rx="2"/><path d="M8 3v5m8-5v5M4 10h16"/>');
const trendIcon=icon('<path d="M3 17l5-5 4 3 8-8m-5 0h5v5"/>');
const database=icon('<ellipse cx="12" cy="6" rx="8" ry="3"/><path d="M4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>');
const filter=icon('<path d="M3 4h18l-7 8v6l-4 2v-8z"/>');
const download=icon('<path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/>');

// Match the existing operator directory logo (including its manual mark).
function logo(o){
  const domain = encodeURIComponent(o.logoDomain);
  const initials = o.name.replace(/[^A-Za-z0-9 ]/g, "").split(/\s+/).filter(Boolean).map(w=>w[0]).join("").slice(0,2).toUpperCase();
  const custom = /<div class="detail-logo"><img src="(data:image\/(?:svg\+xml|png|webp|jpeg);base64,[A-Za-z0-9+/=]+)"/.exec(o.overviewHtml || "")?.[1];
  const src = custom || `https://www.google.com/s2/favicons?domain=${domain}&amp;sz=64`;
  return `<span class="wt-logo" aria-hidden="true"><span>${esc(initials)}</span><img src="${src}" data-fallback="https://icons.duckduckgo.com/ip3/${domain}.ico" alt="" width="34" height="34" loading="lazy" decoding="async" referrerpolicy="no-referrer"></span>`;
}

function rowChange(domain){
  if (changePeriodId !== periodId || !Object.hasOwn(monthlyChange,domain)) return null;
  const raw = monthlyChange[domain], bound = typeof raw === "string" && raw.startsWith(">");
  const n = Number(bound ? raw.slice(1) : raw);
  if (!Number.isFinite(n)) return null;
  const sign = n > 0 ? "+" : n < 0 ? "−" : "";
  const tone=n<0?"down":n>0?"up":"flat";
  const delta=`${bound?">":sign}${new Intl.NumberFormat("en-US",{maximumFractionDigits:2}).format(Math.abs(n))}%`;
  const arrow=n<0?"↘":n>0?"↗":"→";
  // A two-point relative comparison. No invented intra-month observations.
  const baseline=100, current=100+n, ceiling=Math.max(baseline,current);
  const y0=+(23-16*baseline/ceiling).toFixed(2), y1=+(23-16*current/ceiling).toFixed(2);
  return {badge:`<small class="wt-row-delta is-${tone}" title="Compared with the previous month">${esc(delta)} <span aria-hidden="true">${arrow}</span></small>`,line:bound||current<=0?"":`<svg class="wt-row-line is-${tone}" width="65" height="25" viewBox="0 0 65 25" aria-hidden="true"><path class="wt-row-area" d="M2 ${y0} L63 ${y1} V24 H2 Z"/><path class="wt-row-stroke" d="M2 ${y0}L63 ${y1}"/><circle cx="63" cy="${y1}" r="2"/></svg>`};
}

const rendered = rows.map(o=>{
  const amount=visitsNumber(o.value), c=amount===null||o.combined?null:rowChange(o.sourceDomain);
  const share=amount===null||!total?0:amount/total*100, rank=ranks.get(o.id);
  return `          <tr data-name="${esc([o.name.toLowerCase(), ...(o.combined ? o.combined.domains.slice(1).map(([domain])=>domain) : [])].join(" "))}" data-domain="${esc(o.sourceDomain.toLowerCase())}" data-visits="${amount ?? ""}">
            <td class="wt-rank">${rank?String(rank).padStart(2,"0"):"—"}</td>
            <td><a class="wt-operator" href="/sportsbooks/${encodeURIComponent(o.id)}">${logo(o)}<span class="wt-operator-title"><b>${esc(o.name)}</b><small>${esc(o.sourceDomain)}</small></span></a></td>
            <td class="wt-visits">${amount===null?'<span class="wt-none" aria-label="Not available">—</span>':`<strong>${esc(o.value)}</strong>${o.combined ? `<small><a href="/sportsbooks/${encodeURIComponent(o.id)}#traffic-by-domain" title="Sum of domain estimates; overlapping visits may be counted twice">2 domains combined</a></small>` : c?.badge ?? ""}`}</td>
            <td class="wt-share-cell">${amount===null?'<span class="wt-none">—</span>':`<div class="wt-row-share">${c?.line||'<span class="wt-row-line-placeholder" aria-hidden="true"></span>'}<div><b>${share<0.1&&share>0?"&lt;0.1":formatShare.format(share)}%</b><div class="wt-share-track" aria-hidden="true"><i style="width:${share.toFixed(3)}%"></i></div></div></div>`}</td>
            <td class="wt-report">${amount===null?'<span class="wt-none">Not available</span>':`<a href="${similarwebReport(o.logoDomain)}" target="_blank" rel="noopener noreferrer" aria-label="Similarweb report for ${esc(o.sourceDomain)}">View report ↗</a>`}</td>
          </tr>`;
}).join("\n");
const heroMarker = /<!-- traffic-hero:start -->[\s\S]*?<!-- traffic-hero:end -->/;
if (!heroMarker.test(file)) throw new Error("Cannot locate Analytics traffic hero markers");
const hero = `<!-- traffic-hero:start -->
<header id="website-traffic" class="desk-hero desk-traffic-hero" data-desk-panel="traffic">
  <div class="wrap desk-hero-grid">
    <div class="desk-copy">
      <span class="desk-pill"><i aria-hidden="true"></i> Market analytics <span aria-hidden="true">·</span> Website traffic</span>
      <h1>See who gets<br><em>the visits.</em></h1>
      <p>Compare estimated monthly visits to crypto sportsbook websites. The estimates cover entire domains, not just sportsbook activity or unique visitors.</p>
      <div class="desk-facts"><span><b>${covered} of ${rows.length}</b> with data</span><span><b><time datetime="${periodId}">${esc(period)}</time></b></span><span>Worldwide</span></div>
      <a class="desk-jump" href="#traffic-explorer">Browse the traffic table <span aria-hidden="true">↓</span></a>
    </div>
    <aside class="desk-snapshot" aria-label="Website traffic snapshot">
      <div class="desk-snapshot-top">
        <div><span>Total estimated visits</span><strong>${formatNumber.format(total)}</strong></div>
        <span class="desk-period">Monthly</span>
      </div>
      <div class="desk-distribution" aria-label="Share of visits to domains with estimates">
        <div class="desk-distribution-title">Share of covered visits</div>
        <div class="desk-distribution-bar" style="grid-template-columns:${topShare.toFixed(2)}fr ${(100-topShare).toFixed(2)}fr" aria-hidden="true"><span></span><span></span></div>
        <div class="desk-distribution-labels"><span><i></i>${covered ? esc(top.name) : "Top domain"} <b>${formatShare.format(topShare)}%</b></span><span><i></i>Rest <b>${formatShare.format(100-topShare)}%</b></span></div>
      </div>
      <div class="desk-snapshot-foot">
        <div><span>Most estimated visits</span><b>${covered ? `${esc(top.name)} (${esc(top.value)})` : "—"}</b></div>
        <div><span>Source</span><a class="desk-source" href="https://www.similarweb.com/website/" target="_blank" rel="noopener noreferrer">Similarweb ↗</a></div>
      </div>
    </aside>
  </div>
</header>
<!-- traffic-hero:end -->`;
const block = `    <!-- website-traffic:start -->
    <section id="traffic-explorer" class="wt-section wt-board" aria-labelledby="website-traffic-title" data-period="${periodId}">
      <div class="wt-header">
        <div><div class="wt-title-line"><h2 id="website-traffic-title">Traffic explorer</h2></div><p>Find an operator or sort by estimated monthly visits.</p></div>
        <div class="wt-board-meta"><div class="wt-badges"><time class="wt-period" datetime="${periodId}">${calendar}${esc(period)}</time><span class="wt-coverage">${covered} of ${rows.length} with data</span></div><span class="wt-result" aria-live="polite">${rows.length} of ${rows.length} operators match</span></div>
      </div>
      <div class="wt-controls" hidden>
        <label>Find an operator <input type="search" placeholder="Name or domain…"></label>
        <div class="wt-board-actions">
          <details class="wt-filter">
            <summary>${filter} Filters</summary>
            <label>Data coverage <select aria-label="Data coverage"><option value="all">All operators</option><option value="covered">With traffic data</option><option value="missing">Without traffic data</option></select></label>
          </details>
          <button type="button" class="wt-export" title="Download operator names, domains and source links (no traffic figures)">${download} Export sources CSV</button>
        </div>
      </div>
      <div class="wt-scroll" tabindex="0" role="region" aria-label="Website traffic table">
        <table class="wt-table">
          <thead><tr><th scope="col" class="wt-rank">Rank</th><th scope="col">Operator</th><th scope="col" class="wt-visits" aria-sort="descending"><button type="button" class="wt-sort" disabled>Monthly visits <span aria-hidden="true">↓</span></button></th><th scope="col" class="wt-share-cell">Traffic share &amp; trend</th><th scope="col" class="wt-report">Report</th></tr></thead>
          <tbody>
${rendered}
          </tbody>
        </table>
      </div>
      <p class="wt-empty" hidden>No matching operators.</p>
      <div class="wt-board-footer">
        <p class="wt-source"><a href="https://www.similarweb.com/website/" target="_blank" rel="noopener noreferrer">Source: Similarweb ↗</a> · ${esc(period)}<br>Share is of visits to domains with estimates. ${rows.some(o=>o.combined) ? "Combined estimates can count overlapping visits. " : ""}Missing data does not mean zero.</p>
        <div class="wt-pager" aria-label="Website traffic pages" hidden>
          <button type="button" data-page="prev">Prev</button><span class="wt-page-status" aria-live="polite"></span><button type="button" data-page="next">Next</button>
        </div>
      </div>
    </section>
    <!-- website-traffic:end -->`;
writeFileSync(analytics, file.replace(heroMarker,()=>hero).replace(literal,()=>block));
console.log(`Rendered website traffic: ${covered}/${rows.length} for ${period}; ${total} total; ${top.name} share ${topShare.toFixed(1)}%`);

import { readFileSync, writeFileSync } from "node:fs";
import { estimates, escapeTrafficText as esc, period, periodId, similarwebReport, visitsNumber } from "../website-traffic.mjs";

const { operators } = JSON.parse(readFileSync(new URL("../data.json",import.meta.url),"utf8"));
const analytics = new URL("../analytics.html",import.meta.url);
const file = readFileSync(analytics, "utf8");
const literal = /    <!-- website-traffic:start -->[\s\S]*?    <!-- website-traffic:end -->/;
if (!literal.test(file)) throw new Error("Cannot locate Analytics traffic markers");
const validDomains = new Set(operators.map(o=>o.logoDomain));
for (const [domain, value] of Object.entries(estimates)){
  if (!validDomains.has(domain) || visitsNumber(value) === null) throw new Error("Invalid traffic entry: " + domain);
}
const rows = operators.map(o => ({...o, value:Object.hasOwn(estimates,o.logoDomain) ? estimates[o.logoDomain] : null}));
const covered = rows.filter(r=>r.value!==null).length;
rows.sort((a,b)=>(visitsNumber(b.value)??-1)-(visitsNumber(a.value)??-1) || a.name.localeCompare(b.name));
// Match the existing operator directory logo (including its manual mark), with
// a lazy favicon and a two-letter fallback when an icon is unavailable.
function logo(o){
  const domain = encodeURIComponent(o.logoDomain);
  const initials = o.name.replace(/[^A-Za-z0-9 ]/g, "").split(/\s+/).filter(Boolean).map(w=>w[0]).join("").slice(0,2).toUpperCase();
  const custom = /<div class="detail-logo"><img src="(data:image\/(?:svg\+xml|png|webp|jpeg);base64,[A-Za-z0-9+/=]+)"/.exec(o.overviewHtml || "")?.[1];
  const src = custom || `https://www.google.com/s2/favicons?domain=${domain}&amp;sz=64`;
  return `<span class="wt-logo" aria-hidden="true"><span>${esc(initials)}</span><img src="${src}" data-fallback="https://icons.duckduckgo.com/ip3/${domain}.ico" alt="" width="34" height="34" loading="lazy" decoding="async" referrerpolicy="no-referrer"></span>`;
}
const rendered = rows.map(o=>`          <tr data-name="${esc(o.name.toLowerCase())}" data-domain="${esc(o.logoDomain.toLowerCase())}" data-visits="${visitsNumber(o.value) ?? ""}">
            <td><a class="wt-operator" href="/sportsbooks/${encodeURIComponent(o.id)}">${logo(o)}<span class="wt-operator-title"><b>${esc(o.name)}</b><small>${esc(o.logoDomain)}</small></span></a></td>
            <td${o.value===null?' class="wt-none"':''}>${o.value===null?'<span aria-label="Not available">—</span>':esc(o.value)}</td>
            <td>${o.value===null?'<span class="wt-none">Not available</span>':`<a href="${similarwebReport(o.logoDomain)}" target="_blank" rel="noopener noreferrer" aria-label="Similarweb report for ${esc(o.name)}">View report ↗</a>`}</td>
          </tr>`).join("\n");
const block = `    <!-- website-traffic:start -->
    <section id="website-traffic" class="wt-section" aria-labelledby="website-traffic-title">
      <div class="wt-header">
        <div><h2 id="website-traffic-title">Website traffic</h2><p>Estimated monthly visits to each operator’s website.</p></div>
        <div class="wt-badges"><time class="wt-period" datetime="${periodId}">${esc(period)}</time><span class="wt-coverage">${covered} of ${rows.length} with data</span></div>
      </div>
      <div class="wt-controls" hidden><label>Find an operator <input type="search" placeholder="Name or domain"></label><span class="wt-result" aria-live="polite"></span></div>
      <div class="wt-scroll" tabindex="0" role="region" aria-label="Website traffic table">
        <table class="wt-table">
          <thead><tr><th scope="col">Operator</th><th scope="col" aria-sort="descending"><button type="button" class="wt-sort" disabled>Monthly visits <span aria-hidden="true">↓</span></button></th><th scope="col">Report</th></tr></thead>
          <tbody>
${rendered}
          </tbody>
        </table>
      </div>
      <p class="wt-empty" hidden>No matching operators.</p>
      <p class="wt-source"><a href="https://www.similarweb.com/website/" target="_blank" rel="noopener noreferrer">Source: Similarweb ↗</a><br>Estimated global website visits, not unique visitors or sportsbook-only activity. Missing figures do not mean zero visits.</p>
    </section>
    <!-- website-traffic:end -->`;
writeFileSync(analytics, file.replace(literal,()=>block));
console.log(`Rendered website traffic: ${covered}/${rows.length} for ${period}`);

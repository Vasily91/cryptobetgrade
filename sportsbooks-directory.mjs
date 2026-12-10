import { period, periodId, combinedTraffic, operatorTrafficEstimate, changePeriodId, monthlyChange, trafficSourceDomain, visitsNumber, similarwebReport } from './website-traffic.mjs';

export { period, periodId };
export function directoryVisits(domain) {
  return visitsNumber(operatorTrafficEstimate(domain));
}

const formatChange = new Intl.NumberFormat('en-US', {maximumFractionDigits:2});
export function directoryTrafficHtml(domain) {
  domain = trafficSourceDomain(domain);
  if (directoryVisits(domain) === null) {
    return '<div class="directory-visit-number" aria-label="Monthly visits unavailable">—</div><div class="directory-visit-caption">No traffic data</div>';
  }
  const combined = combinedTraffic(domain);
  const value = operatorTrafficEstimate(domain);
  if (combined) {
    return `<div class="directory-visit-top"><a class="directory-visit-number" href="/sportsbooks/500casino#traffic-by-domain" aria-label="${value} estimated visits in ${period} across two domains; view breakdown">${value}</a></div><div class="directory-visit-caption" title="Sum of domain estimates; overlapping visits may be counted twice">2 domains combined</div>`;
  }
  const change = periodId === changePeriodId && Object.hasOwn(monthlyChange, domain) ? monthlyChange[domain] : null;
  const threshold = change === '>5000';
  const bounded = typeof change === 'number' && Number.isFinite(change) && change > -100;
  const direction = threshold || change > 0 ? 'up' : change < 0 ? 'down' : 'flat';
  const badgeLabel = threshold ? '&gt;5,000%' : bounded ? (change > 0 ? '+' : change < 0 ? '−' : '') + formatChange.format(Math.abs(change)) + '%' : '';
  const arrow = direction === 'up' ? 'M2 10 10 2M5 2h5v5' : direction === 'down' ? 'M2 2l8 8m-5 0h5V5' : 'M1 6h10M7 2l4 4-4 4';
  let chart = '';
  if (bounded) {
    // One segment between the preceding month (derived from the reported
    // change) and the displayed month. No invented intra-month points.
    const ratio = 1 + change / 100;
    const top = Math.max(1, ratio);
    const y0 = (28 - 23 / top).toFixed(2);
    const y1 = (28 - 23 * ratio / top).toFixed(2);
    chart = `<svg class="directory-spark is-${direction}" viewBox="0 0 160 30" preserveAspectRatio="none" aria-hidden="true"><path class="spark-fill" d="M2 ${y0} L156 ${y1} V30 H2 Z"/><path class="spark-line" d="M2 ${y0} L156 ${y1}"/><circle cx="156" cy="${y1}" r="2.6"/></svg>`;
  }
  return `<div class="directory-visit-top"><a class="directory-visit-number" href="${similarwebReport(domain)}" target="_blank" rel="noopener noreferrer" aria-label="${value} estimated visits in ${period}; Similarweb report">${value}</a>
    ${badgeLabel ? `<span class="directory-visit-change is-${direction}" title="Compared with the previous month" aria-label="${badgeLabel} versus previous month">${badgeLabel}<svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${arrow}"/></svg></span>` : ''}
    </div><div class="directory-visit-caption">Estimated monthly visits</div>${chart}`;
}

import { period, periodId, operatorTrafficEstimate, trafficSourceDomain, visitsNumber, similarwebReport } from './website-traffic.mjs';

export { period, periodId };
export function directoryVisits(domain) {
  return visitsNumber(operatorTrafficEstimate(domain));
}

export function directoryTrafficHtml(domain) {
  domain = trafficSourceDomain(domain);
  if (directoryVisits(domain) === null) {
    return '<div class="directory-visit-number" aria-label="Monthly visits unavailable">—</div><div class="directory-visit-caption">No traffic data</div>';
  }
  const value = operatorTrafficEstimate(domain);
  return `<div class="directory-visit-top"><a class="directory-visit-number" href="${similarwebReport(domain)}" target="_blank" rel="noopener noreferrer" aria-label="${value} estimated visits in ${period}; Similarweb report">${value}</a></div><div class="directory-visit-caption">Estimated monthly visits</div>`;
}

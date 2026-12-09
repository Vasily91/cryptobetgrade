// Source: Similarweb public domain reports. See tools/README-website-traffic.md.
export const period = "November 2026";
export const periodId = "2026-11";
export const estimates = Object.freeze({
  "stake.com": "55.5M",
  "bc.game": "3.3M",
  "rainbet.com": "20.6M",
  "roobet.com": "2.6M",
  "500.casino": "251K",
  "betpanda.io": "7.1K",
  "gamdom.com": "1.7M",
  "duelbits.com": "404.8K",
  "winna.com": "999.3K",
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

export function similarwebReport(domain){
  return "https://www.similarweb.com/website/" + encodeURIComponent(domain) + "/";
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
  if (!Number.isFinite(value)) return "";
  const direction = value > 0 ? "up" : value < 0 ? "down" : "flat";
  const formatted = new Intl.NumberFormat("en-US", { maximumFractionDigits:2 }).format(Math.abs(value));
  const figure = `${comparison || (value > 0 ? "+" : value < 0 ? "−" : "")}${formatted}%`;
  const arrow = direction === "up" ? '↗' : direction === "down" ? '↘' : '→';
  return `<span class="wt-change is-${direction}" aria-label="${escapeTrafficText(figure)} versus previous month"><b><span aria-hidden="true">${arrow}</span> ${escapeTrafficText(figure)}</b><small aria-hidden="true">vs previous month</small></span>`;
}

export function renderTrafficProfile(domain){
  if (!Object.hasOwn(estimates,domain)) return "";
  return `<aside class="wt-profile" aria-label="Website traffic" data-website-traffic-card>
    <div class="wt-profile-head">
      <div class="wt-eyebrow"><span class="wt-globe">${globe}</span> Website traffic</div>
      ${changeBadge(domain)}
    </div>
    <strong class="wt-value">${escapeTrafficText(estimates[domain])}</strong>
    <p class="wt-estimate">Estimated monthly visits</p>
    <p class="wt-profile-meta"><span>${globe} Worldwide</span><span>${calendar} <time datetime="${periodId}">${period}</time></span></p>
    <div class="wt-credit"><a href="${similarwebReport(domain)}" target="_blank" rel="noopener noreferrer">Source: <b>Similarweb ↗</b></a></div>
  </aside>`;
}

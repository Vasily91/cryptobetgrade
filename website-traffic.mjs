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

export function renderTrafficProfile(domain){
  if (!Object.hasOwn(estimates,domain)) return "";
  return `<aside class="wt-profile" aria-label="Website traffic" data-website-traffic-card>
    <div class="wt-eyebrow">Website traffic</div>
    <strong class="wt-value">${escapeTrafficText(estimates[domain])}</strong>
    <p>Estimated monthly visits</p>
    <p>Worldwide · <time datetime="${periodId}">${period}</time></p>
    <footer><a href="${similarwebReport(domain)}" target="_blank" rel="noopener noreferrer">Source: Similarweb ↗</a></footer>
  </aside>`;
}

import { renderTrafficProfile } from "./website-traffic.mjs";

const view = document.getElementById("view");
if (view){
  const narrow = matchMedia("(max-width: 820px)");
  const mount = () => {
    const analytics = view.querySelector("[data-analytics-traffic-domain]");
    if (analytics && !analytics.firstElementChild){
      const card = renderTrafficProfile(analytics.dataset.analyticsTrafficDomain);
      analytics.insertAdjacentHTML("afterbegin", card ||
        '<section aria-label="Website traffic"><div class="section-title" style="margin-top:0;">Website traffic</div><p class="wt-profile-unavailable">No Similarweb estimate available for this operator.</p></section>');
    }

    const grid = view.querySelector(".ov-grid");
    const rail = grid?.querySelector(":scope > .ov-side[data-traffic-domain]");
    if (!rail) return;
    let card = grid.querySelector(":scope > [data-website-traffic-card]") ||
      rail.querySelector(":scope > [data-website-traffic-card]");
    if (!card){
      const html = renderTrafficProfile(rail.dataset.trafficDomain);
      if (!html) return;
      rail.insertAdjacentHTML("afterbegin", html);
      card = rail.firstElementChild;
    }
    // Move rather than clone so there's one card (and one domain breakdown).
    if (narrow.matches && card.parentElement !== grid) grid.prepend(card);
    else if (!narrow.matches && card.parentElement !== rail) rail.prepend(card);
  };
  mount();
  narrow.addEventListener("change", mount);
  new MutationObserver(mount).observe(view, { childList: true });
}

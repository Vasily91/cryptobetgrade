import { renderTrafficProfile } from "./website-traffic.mjs";

const view = document.getElementById("view");
if (view){
  const mount = () => {
    const rail = view.querySelector(".ov-side[data-traffic-domain]");
    if (!rail || rail.querySelector("[data-website-traffic-card]")) return;
    const card = renderTrafficProfile(rail.dataset.trafficDomain);
    if (card) rail.insertAdjacentHTML("afterbegin", card);
  };
  mount();
  new MutationObserver(mount).observe(view, { childList: true });
}

import { renderTrafficProfile } from "./website-traffic.mjs";

const view = document.getElementById("view");
if (view){
  const mount = () => {
    const rail = view.querySelector(".ov-side[data-traffic-domain]");
    const heading = [...view.querySelectorAll(".ov-main > .section-title")].find(el => el.textContent.trim() === "Bonuses, withdrawals & KYC");
    if (!rail || !heading || view.querySelector("[data-website-traffic-card]")) return;
    const card = renderTrafficProfile(rail.dataset.trafficDomain);
    if (card) heading.insertAdjacentHTML("beforebegin", card);
  };
  mount();
  new MutationObserver(mount).observe(view, { childList: true });
}

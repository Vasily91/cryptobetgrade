// Anchor-based views also work without JS. Synchronize accessible selection.
const links = [...document.querySelectorAll("[data-desk-mode]")];
function sync(){
  const view = ["#website-traffic", "#traffic-explorer"].includes(location.hash) ? "traffic" : "chain";
  for (const link of links){
    if (link.dataset.deskMode === view) link.setAttribute("aria-current","true");
    else link.removeAttribute("aria-current");
  }
}
sync();
window.addEventListener("hashchange",sync);

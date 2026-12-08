// Shared across every page: who's logged in (real accounts, via a
// one-time email link — see /api/auth/*), and the small nav/modal
// widget that goes with it. Loaded with <script src="/site.js"></script>.
//
// This is separate from the older client-side "admin" password gate
// some pages still have for editing the curated operator dataset —
// that's a different, unrelated thing from real user accounts.

let CBG_USER = null; // { email, is_admin, operator_slug } | null, filled in by checkSession()

async function cbgCheckSession(){
  try{
    const res = await fetch("/api/me");
    const data = await res.json();
    CBG_USER = data.user || null;
  }catch(e){
    CBG_USER = null;
  }
  cbgRenderNavAuth();
  return CBG_USER;
}

function cbgRenderNavAuth(){
  const slot = document.getElementById("navAuthSlot");
  if(!slot) return;
  if(CBG_USER){
    slot.innerHTML = `
      ${CBG_USER.is_admin ? `<a href="admin-complaints.html" class="link-muted">Admin</a>` : ""}
      <div class="nav-user-menu" id="cbgUserMenu">
        <button type="button" class="nav-user-trigger" onclick="cbgToggleUserMenu()" aria-haspopup="true" aria-expanded="false" aria-controls="cbgUserMenuPanel" title="${CBG_USER.email}">
          <span class="nav-user-email">${cbgTruncateEmail(CBG_USER.email)}</span>
          <svg class="nav-user-caret" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
        </button>
        <div class="nav-user-menu-panel" id="cbgUserMenuPanel">
          <button type="button" class="nav-user-menu-item" onclick="return cbgUserMenuFileComplaint()">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/></svg>
            File a complaint
          </button>
        </div>
      </div>
      <button class="btn btn-outline btn-sm" onclick="cbgLogout()">Log out</button>
    `;
    cbgBindUserMenuListeners();
  } else {
    slot.innerHTML = `
      <a href="#" class="link-muted" onclick="return cbgOpenAuthModal()">Log in</a>
      <a href="#" class="btn btn-outline btn-sm" onclick="return cbgOpenAuthModal()">Sign up</a>
    `;
  }
  // Some pages also carry a duplicate "File a complaint" entry inside the
  // mobile hamburger panel (hidden by default in markup) — keep it in sync
  // with login state too. The top-bar dropdown above is desktop-only (see
  // #cbgUserMenu's mobile breakpoint rule in each page's own stylesheet);
  // this is how mobile users reach the same feature.
  const mobileItem = document.getElementById("mobileNavFileComplaint");
  if(mobileItem) mobileItem.style.display = CBG_USER ? "" : "none";
}

// ---- Nav "<email> ▾" dropdown (desktop) — currently just "File a
// complaint", more items expected here later. --------------------------

function cbgToggleUserMenu(){
  const panel = document.getElementById("cbgUserMenuPanel");
  const trigger = document.querySelector(".nav-user-trigger");
  if(!panel || !trigger) return;
  const isOpen = panel.classList.toggle("open");
  trigger.setAttribute("aria-expanded", isOpen ? "true" : "false");
}
function cbgCloseUserMenu(){
  const panel = document.getElementById("cbgUserMenuPanel");
  const trigger = document.querySelector(".nav-user-trigger");
  if(panel) panel.classList.remove("open");
  if(trigger) trigger.setAttribute("aria-expanded", "false");
}
let cbgUserMenuListenersBound = false;
function cbgBindUserMenuListeners(){
  if(cbgUserMenuListenersBound) return;
  cbgUserMenuListenersBound = true;
  document.addEventListener("click", e => {
    const menu = document.getElementById("cbgUserMenu");
    if(menu && !menu.contains(e.target)) cbgCloseUserMenu();
  });
  document.addEventListener("keydown", e => {
    if(e.key === "Escape") cbgCloseUserMenu();
  });
}
function cbgUserMenuFileComplaint(){
  cbgCloseUserMenu();
  return cbgFileComplaintNavClick();
}

// "File a complaint" click handler, shared by the nav dropdown item and the
// mobile-panel duplicate. Always navigates to the crawlable
// file-a-complaint.html landing page — including from dashboard.html
// itself — rather than opening the picker/modal in place, so every entry
// point into this feature goes through the same URL search engines and
// LLM crawlers can find and index. That landing page's own "File a
// complaint" button is the one that goes on to dashboard.html?file=1 and
// auto-opens the picker there (see the inline script after site.js in
// dashboard.html).
//
// NOTE: this has to navigate explicitly with location.href rather than just
// `return true` — that trick only works for an <a href> (the mobile-panel
// duplicate), where "true" lets the browser's own default action run. The
// desktop dropdown item is a <button> with no href, so there is no default
// navigation for "true" to allow, and the click silently did nothing there.
// Fixed 2026-09-12; changed 2026-09-24 to always route through the landing
// page instead of skipping it on dashboard.html.
function cbgFileComplaintNavClick(){
  window.location.href = "file-a-complaint.html";
  return false;
}

function cbgTruncateEmail(email){
  return email.length > 22 ? email.slice(0, 19) + "…" : email;
}

// ---- Auth modal: email in, magic link out -------------------------------

function cbgOpenAuthModal(){
  const modal = document.getElementById("authModal");
  if(!modal) return false;
  document.getElementById("authStep1").style.display = "";
  document.getElementById("authStep2").style.display = "none";
  document.getElementById("authEmail").value = "";
  document.getElementById("authError").style.display = "none";
  modal.classList.add("open");
  return false;
}
function cbgCloseAuthModal(){
  document.getElementById("authModal").classList.remove("open");
}
async function cbgSubmitAuthEmail(){
  const input = document.getElementById("authEmail");
  const email = input.value.trim();
  const errorEl = document.getElementById("authError");
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){
    errorEl.textContent = "Enter a valid email address.";
    errorEl.style.display = "block";
    input.focus();
    return;
  }
  errorEl.style.display = "none";
  const btn = document.getElementById("authSubmitBtn");
  btn.disabled = true;
  btn.textContent = "Sending…";
  try{
    const res = await fetch("/api/auth/request-link", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, redirect: location.pathname + location.hash }),
    });
    if(!res.ok){
      const data = await res.json().catch(() => ({}));
      throw new Error(data.error || "Couldn't send the link. Try again.");
    }
    document.getElementById("authStep1").style.display = "none";
    document.getElementById("authStep2").style.display = "";
    document.getElementById("authStep2Email").textContent = email;
  }catch(e){
    errorEl.textContent = e.message;
    errorEl.style.display = "block";
  }finally{
    btn.disabled = false;
    btn.textContent = "Send login link";
  }
}
async function cbgLogout(){
  await fetch("/api/auth/logout", { method: "POST" });
  location.reload();
}

// The auth modal markup itself — injected once per page so every page
// only needs the <div id="navAuthSlot"></div> placeholder and this
// script tag, not the full modal HTML copy-pasted everywhere.
function cbgInjectAuthModal(){
  if(document.getElementById("authModal")) return;
  const div = document.createElement("div");
  div.innerHTML = `
<div class="modal-bg" id="authModal">
  <div class="modal">
    <div id="authStep1">
      <h3>Log in or sign up</h3>
      <p class="hint">No password — enter your email and we'll send a one-time login link. New here? The same box creates your account.</p>
      <input type="email" id="authEmail" placeholder="you@example.com" style="width:100%;padding:11px 14px;border:1.5px solid var(--line);border-radius:10px;font-size:14px;margin-bottom:10px;box-sizing:border-box;" onkeydown="if(event.key==='Enter')cbgSubmitAuthEmail()">
      <p id="authError" style="display:none;color:var(--critical-ink);font-size:13px;margin:0 0 10px;"></p>
      <div class="modal-actions">
        <button class="btn btn-outline btn-sm" onclick="cbgCloseAuthModal()">Cancel</button>
        <button class="btn btn-sm" id="authSubmitBtn" onclick="cbgSubmitAuthEmail()">Send login link</button>
      </div>
    </div>
    <div id="authStep2" style="display:none;">
      <h3>Check your email</h3>
      <p class="hint">We sent a login link to <b id="authStep2Email"></b>. It's valid for 15 minutes — click it on this device to finish logging in.</p>
      <div class="modal-actions">
        <button class="btn" onclick="cbgCloseAuthModal()">Got it</button>
      </div>
    </div>
  </div>
</div>`;
  document.body.appendChild(div.firstElementChild);
}

// Social links share the public footer across static and dashboard-backed
// pages. Do not mount them on admin pages, which have no public footer.
function cbgMountSocialFooter(){
  const footer = document.querySelector("footer .footer-bottom");
  if(!footer || footer.querySelector(".cbg-footer-socials")) return;

  const style = document.createElement("style");
  style.textContent = `
    .cbg-footer-socials { display:flex; flex-wrap:wrap; gap:8px; margin:14px 0 0; }
    footer .cbg-footer-socials .cbg-social-link {
      display:inline-flex; align-items:center; justify-content:center;
      box-sizing:border-box; inline-size:44px; block-size:44px;
      border:1px solid var(--line,#a6b0aa); border-radius:50%;
      color:var(--ink,#17261e)!important; text-decoration:none;
    }
    footer .cbg-footer-socials .cbg-social-link:hover,
    footer .cbg-footer-socials .cbg-social-link:focus-visible {
      border-color:currentColor; color:var(--brand-dark,#166534)!important;
    }
    html[data-theme="dark"] footer .cbg-footer-socials .cbg-social-link { color:#b7c8be!important; }
    html[data-theme="dark"] footer .cbg-footer-socials .cbg-social-link:hover,
    html[data-theme="dark"] footer .cbg-footer-socials .cbg-social-link:focus-visible { color:#72e6a1!important; }
    footer .cbg-footer-socials .cbg-social-link:focus-visible { outline:2px solid currentColor; outline-offset:2px; }
    .cbg-footer-socials svg { display:block; inline-size:20px; block-size:20px; fill:currentColor; }
  `;
  document.head.appendChild(style);

  const links = document.createElement("nav");
  links.className = "cbg-footer-socials";
  links.setAttribute("aria-label", "CryptoBetGrade social media");
  links.innerHTML = `
    <a class="cbg-social-link" href="https://t.me/cryptobetgradechannel" aria-label="Telegram channel" title="Telegram channel">
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M22 3.8 18.7 20c-.24 1.14-.9 1.42-1.82.87l-5.06-3.74-2.44 2.35c-.27.27-.5.5-1.03.5l.37-5.15L18.1 6.7c.4-.35-.09-.55-.61-.21L5.88 13.8l-5-1.57c-1.08-.34-1.1-1.08.23-1.6l19.55-7.54c.91-.33 1.7.21 1.34.71Z"/></svg>
    </a>
    <a class="cbg-social-link" href="https://www.facebook.com/1537797106078278" aria-label="Facebook page" title="Facebook page">
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M14 21v-8h2.7l.4-3H14V8c0-.9.25-1.5 1.55-1.5h1.65V3.8a22 22 0 0 0-2.4-.13c-2.4 0-4.05 1.46-4.05 4.12V10H8v3h2.75v8H14Z"/></svg>
    </a>
  `;
  footer.appendChild(links);
}


function cbgMountSharedNav(){
  const nav = document.querySelector("nav > .wrap .logo")?.closest("nav");
  if(!nav || nav.classList.contains("cbg-site-nav")) return;
  nav.classList.add("cbg-site-nav");
  nav.setAttribute("aria-label","Main navigation");
  const section = pathname => {
    const p = pathname.replace(/\.html$/,"").replace(/\/$/,"") || "/";
    if(p === "/" || p === "/index") return "home";
    if(p === "/dashboard" || /^\/sportsbooks(?:\/|$)/.test(p) || p === "/write-a-review") return "sportsbooks";
    if(/^\/research(?:[-\/]|$)/.test(p)) return "research";
    if(/^\/analytics(?:\/|$)/.test(p)) return "analytics";
    if(/^\/complaints(?:\/|$)/.test(p) || p === "/file-a-complaint") return "complaints";
    return "";
  };
  const path = location.pathname;
  const current = section(path);
  if(current){
    for(const a of nav.querySelectorAll(".navlinks a,.mobile-nav-panel a")){
      if(!a.hasAttribute("href") || a.id === "mobileNavFileComplaint") continue;
      const active = section(a.pathname) === current;
      a.classList.toggle("active",active);
      if(active) a.setAttribute("aria-current", "location");
      else a.removeAttribute("aria-current");
    }
  }
  const styles = document.createElement("style");
  styles.id = "cbg-shared-header";
  styles.textContent = "\n.cbg-nav-search{display:none;}\nhtml[data-theme=\"dark\"] nav.cbg-site-nav{\n  --cbg-nav-stroke:#2d4438;\n  --cbg-nav-text:#b6c7bd;\n  background:transparent!important;\n  border-bottom:0!important;\n  box-shadow:none!important;\n  backdrop-filter:none!important;\n  -webkit-backdrop-filter:none!important;\n  padding:0;\n}\nhtml[data-theme=\"dark\"] nav.cbg-site-nav > .wrap{\n  box-sizing:border-box;\n  width:calc(100% - clamp(24px,4vw,86px));\n  max-width:1920px!important;\n  margin:12px auto;\n  padding:9px clamp(12px,1.5vw,25px)!important;\n  gap:clamp(8px,1vw,17px)!important;\n  background:radial-gradient(ellipse at 10% 0%,rgba(54,143,97,.10),transparent 60%),#101914!important;\n  border:1px solid var(--cbg-nav-stroke)!important;\n  border-radius:15px;\n  box-shadow:0 10px 24px #0005,inset 0 1px 0 #eaffee0a;\n}\nhtml[data-theme=\"dark\"] nav.cbg-site-nav .logo{flex:none;white-space:nowrap;}\nhtml[data-theme=\"dark\"] nav.cbg-site-nav .logo .mark svg{filter:drop-shadow(0 0 7px #48d99455);}\nhtml[data-theme=\"dark\"] nav.cbg-site-nav .logo .wordmark-bold{color:#5be3a7!important;}\nhtml[data-theme=\"dark\"] nav.cbg-site-nav .navlinks{\n  gap:clamp(4px,.65vw,12px)!important;\n}\nhtml[data-theme=\"dark\"] nav.cbg-site-nav .navlinks a{\n  border:1px solid transparent!important; border-radius:8px;\n  padding:7px 9px!important; min-height:34px;\n  display:inline-flex; align-items:center;gap:6px; white-space:nowrap;\n  color:var(--cbg-nav-text)!important;\n}\nhtml[data-theme=\"dark\"] nav.cbg-site-nav .navlinks a::after{display:none;}\nhtml[data-theme=\"dark\"] nav.cbg-site-nav .navlinks a:hover,\nhtml[data-theme=\"dark\"] nav.cbg-site-nav .navlinks a.active{\n  background:#163025!important;border-color:#315645!important;color:#ecf8f1!important;\n}\nhtml[data-theme=\"dark\"] nav.cbg-site-nav .navlinks a.active{\n  box-shadow:inset 0 -2px 0 #42cb8c;\n}\nhtml[data-theme=\"dark\"] nav.cbg-site-nav .navlinks a.active svg{color:#7be4b4!important;}\nhtml[data-theme=\"dark\"] nav.cbg-site-nav .theme-toggle,\nhtml[data-theme=\"dark\"] nav.cbg-site-nav .nav-hamburger,\nhtml[data-theme=\"dark\"] nav.cbg-site-nav .nav-user-trigger{\n  border-color:#354d40!important;background:#17241e!important;color:#dcece3!important;\n}\nhtml[data-theme=\"dark\"] nav.cbg-site-nav .nav-actions .btn{\n  background:linear-gradient(125deg,#75e4b0,#55d49b)!important;border-color:#5bd49f!important;\n  color:#092017!important;border-radius:8px!important;box-shadow:0 3px 12px #2ce3a325!important;\n}\nhtml[data-theme=\"dark\"] nav.cbg-site-nav .nav-actions a.link-muted{color:#bfcec6!important;}\nhtml[data-theme=\"dark\"] nav.cbg-site-nav .nav-user-menu-panel,\nhtml[data-theme=\"dark\"] nav.cbg-site-nav .mobile-nav-panel{\n  background:#111c16!important;border-color:#354b3f!important;\n}\nhtml[data-theme=\"dark\"] nav.cbg-site-nav .mobile-nav-panel a.active{\n  background:#183328!important;color:#d4f7e3!important;\n}\nhtml[data-theme=\"dark\"] nav.cbg-site-nav :is(a,button,input):focus-visible{\n  outline:2px solid #80e6b3;outline-offset:3px;\n}\n@media(min-width:1450px){\n  html[data-theme=\"dark\"] nav.cbg-site-nav .cbg-nav-search{\n    display:flex;align-items:center;flex:0 1 184px;min-width:132px;\n    background:#15231d;border:1px solid #344d41;border-radius:8px;\n  }\n  nav.cbg-site-nav .cbg-nav-search button{\n    display:grid;place-items:center;flex:none;width:32px;height:34px;padding:0;\n    background:none;border:0;color:#a6c1b2;cursor:pointer;\n  }\n  nav.cbg-site-nav .cbg-nav-search button svg{width:15px;height:15px;}\n  nav.cbg-site-nav .cbg-nav-search input{\n    min-width:0;width:100%;margin:0;padding:7px 7px 7px 0;\n    color:#e4f2e9;background:none;border:0;font:inherit;font-size:12px;\n  }\n  nav.cbg-site-nav .cbg-nav-search input::placeholder{color:#a6c1b2}\n  html[data-theme=\"dark\"] body:has(#view > .op-list) nav.cbg-site-nav .cbg-nav-search{display:none;}\n}\n@media(max-width:900px){\n  html[data-theme=\"dark\"] nav.cbg-site-nav > .wrap{\n    width:calc(100% - 14px);margin:7px auto;\n    border-radius:12px;padding:7px 9px!important;gap:7px!important;\n  }\n}\n";
  document.head.appendChild(styles);

  const searchAnchor = nav.querySelector(".theme-toggle");
  if(searchAnchor && current !== "home"){
    const form = document.createElement("form");
    form.className = "cbg-nav-search";
    form.method = "get";
    form.action = "/dashboard";
    form.setAttribute("role","search");
    form.setAttribute("aria-label","Sportsbook search");
    form.innerHTML = '<button type="submit" aria-label="Search"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4 4"/></svg></button><input type="search" name="q" aria-label="Search sportsbooks" placeholder="Search sportsbooks…" maxlength="150">';
    searchAnchor.before(form);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  cbgMountSharedNav();
  cbgMountSocialFooter();
  cbgInjectAuthModal();
  // Stashed on window so a page can `await window.cbgSessionReady` to know
  // CBG_USER has been resolved (e.g. dashboard.html deciding whether a
  // ?file=1 link should auto-open the complaint picker or the login modal).
  window.cbgSessionReady = cbgCheckSession();
  const bg = document.getElementById("authModal");
  if(bg) bg.addEventListener("click", e => { if(e.target === bg) cbgCloseAuthModal(); });
});

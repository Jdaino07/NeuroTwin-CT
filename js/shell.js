// NeuroTwin-CT Release 1.0 — Shared Multipage Editorial Shell (Header, Nav, Breadcrumbs, Cross-Links, Footer, KaTeX)
import { NAV_ROUTES, UI_STRINGS, getLang, setLang, getTier, setTier } from "./i18n.js";

export function typesetMath(root = document.body) {
  const run = () => {
    if (typeof window.renderMathInElement === "function") {
      window.renderMathInElement(root, {
        delimiters: [
          { left: "$$", right: "$$", display: true },
          { left: "$", right: "$", display: false }
        ],
        throwOnError: false
      });
    }
  };
  run();
  window.addEventListener("load", run, { once: true });
}

export function initShell(routeId, renderPageFn) {
  const applyChrome = () => {
    const lang = getLang();
    const tier = getTier();
    const t = UI_STRINGS[lang];
    document.documentElement.lang = lang;
    document.body.dataset.tier = tier;

    const idx = NAV_ROUTES.findIndex((r) => r.id === routeId);
    const cur = NAV_ROUTES[idx] || NAV_ROUTES[0];
    const prev = idx > 0 ? NAV_ROUTES[idx - 1] : null;
    const next = idx >= 0 && idx < NAV_ROUTES.length - 1 ? NAV_ROUTES[idx + 1] : null;
    document.title = `NeuroTwin-CT · ${cur[lang]}`;

    // Top chrome (skip link + governance strip + sticky header + breadcrumb)
    const headerHost = document.getElementById("aurora-header-host");
    if (headerHost) {
      headerHost.innerHTML = `
        <a class="skip-link" href="#main-content">${t.skip}</a>
        <div class="gov-strip" role="region" aria-label="Scientific governance">
          <div>
            <span class="gov-tag">${t.govTag}</span>
            &nbsp;<code>clinical_ready = false</code> · <code>validated_on_3t_scanner = false</code> · <code>Zero-PHI</code>
          </div>
          <div>${t.govRight}</div>
        </div>
        <header class="site-header">
          <div class="header-top">
            <a href="index.html" class="brand-block">
              <div class="brand-mark" aria-hidden="true">NT</div>
              <div>
                <div class="brand-title">NeuroTwin-CT</div>
                <div class="brand-sub">${t.brandSub}</div>
              </div>
            </a>
            <div class="header-controls">
              <div class="pill-group" role="group" aria-label="${t.langLabel}">
                <span class="pill-label">${t.langLabel}</span>
                <button type="button" class="pill-btn lang-btn ${lang === "en" ? "active" : ""}" data-lang="en" aria-pressed="${lang === "en"}">EN</button>
                <button type="button" class="pill-btn lang-btn ${lang === "es" ? "active" : ""}" data-lang="es" aria-pressed="${lang === "es"}">ES</button>
              </div>
              <div class="pill-group" role="group" aria-label="${t.tierLabel}">
                <span class="pill-label">${t.tierLabel}</span>
                <button type="button" class="pill-btn tier-btn ${tier === "general" ? "active" : ""}" data-tier="general" aria-pressed="${tier === "general"}">${t.tierGeneral}</button>
                <button type="button" class="pill-btn tier-btn ${tier === "engineer" ? "active" : ""}" data-tier="engineer" aria-pressed="${tier === "engineer"}">${t.tierEngineer}</button>
                <button type="button" class="pill-btn tier-btn ${tier === "research" ? "active" : ""}" data-tier="research" aria-pressed="${tier === "research"}">${t.tierResearch}</button>
              </div>
              <button type="button" id="mobile-nav-toggle" class="mobile-menu-btn" aria-expanded="false" aria-controls="primary-nav">${t.menuBtn}</button>
            </div>
          </div>
          <nav id="primary-nav" class="site-nav-bar" aria-label="Primary navigation">
            ${NAV_ROUTES.map((r) => `<a href="${r.href}" class="${r.id === routeId ? "active" : ""}" ${r.id === routeId ? 'aria-current="page"' : ""}>${r[lang]}</a>`).join("")}
          </nav>
        </header>
        <div class="breadcrumb-bar" aria-label="Breadcrumb">
          <div class="breadcrumb-inner">
            <div>
              <a href="index.html">${t.breadcrumbHome}</a>
              ${routeId !== "home" ? ` &rsaquo; <strong>${cur[lang]}</strong>` : ""}
            </div>
            <div style="font-size:0.74rem;">${t.tierBanner[tier]}</div>
          </div>
        </div>
      `;

      headerHost.querySelectorAll(".lang-btn").forEach((b) =>
        b.addEventListener("click", () => setLang(b.dataset.lang))
      );
      headerHost.querySelectorAll(".tier-btn").forEach((b) =>
        b.addEventListener("click", () => setTier(b.dataset.tier))
      );
      const mobBtn = document.getElementById("mobile-nav-toggle");
      const navEl = document.getElementById("primary-nav");
      if (mobBtn && navEl) {
        mobBtn.addEventListener("click", () => {
          const open = navEl.classList.toggle("open");
          mobBtn.setAttribute("aria-expanded", String(open));
        });
      }
    }

    // Cross-links bar
    const crossHost = document.getElementById("aurora-crosslinks-host");
    if (crossHost) {
      crossHost.innerHTML = `
        <div class="crosslinks-bar">
          <div>${prev ? `<a class="btn-outline" href="${prev.href}">${t.prevPage}: ${prev[lang]}</a>` : ""}</div>
          <div>${next ? `<a class="btn-primary" href="${next.href}">${next[lang]} ${t.nextPage}</a>` : ""}</div>
        </div>
      `;
    }

    // Footer
    const footerHost = document.getElementById("aurora-footer-host");
    if (footerHost) {
      footerHost.innerHTML = `
        <footer class="site-footer">
          <div class="footer-inner">
            <div>${t.footerLeft}</div>
            <div style="text-align:right;font-family:var(--font-mono);font-size:0.75rem;color:#94a3b8;">${t.footerRight}</div>
          </div>
        </footer>
      `;
    }

    if (typeof renderPageFn === "function") {
      renderPageFn(lang, tier);
    }
    typesetMath(document.getElementById("main-content") || document.body);
  };

  window.addEventListener("aurora:langchange", applyChrome);
  window.addEventListener("aurora:tierchange", applyChrome);
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      document.querySelectorAll(".modal-backdrop.open").forEach((m) => m.classList.remove("open"));
      const navEl = document.getElementById("primary-nav");
      if (navEl) navEl.classList.remove("open");
    }
  });

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", applyChrome);
  } else {
    applyChrome();
  }
}

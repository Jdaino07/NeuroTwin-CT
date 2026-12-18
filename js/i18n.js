// NeuroTwin-CT Release 1.0 — Bilingual Internationalization Engine (EN / ES)

export const NAV_ROUTES = [
  { id: "home", href: "index.html", es: "Portada", en: "Home" },
  { id: "overview", href: "research-overview.html", es: "Panorama", en: "Research Overview" },
  { id: "hydra", href: "hydra.html", es: "HYDRA", en: "HYDRA" },
  { id: "zoe", href: "zoe-aegis.html", es: "ZOE y AEGIS", en: "ZOE & AEGIS" },
  { id: "aletheia", href: "aletheia.html", es: "ALETHEIA R05.1", en: "ALETHEIA R05.1" },
  { id: "vascular", href: "vascular-modeling.html", es: "Modelado Vascular", en: "Vascular Modeling" },
  { id: "explorer", href: "explorer.html", es: "Scientific Explorer 3D", en: "Scientific Explorer 3D" },
  { id: "verification", href: "verification.html", es: "Verificación", en: "Verification" },
  { id: "foundations", href: "foundations.html", es: "Foundations", en: "Foundations" },
  { id: "atlas", href: "atlas.html", es: "Atlas", en: "Scientific Atlas" },
  { id: "open", href: "open-problems.html", es: "Problemas Abiertos", en: "Open Problems" },
  { id: "library", href: "library.html", es: "Biblioteca", en: "Scientific Library" },
  { id: "researcher", href: "researcher.html", es: "Investigador", en: "Researcher & Contact" }
];

export const UI_STRINGS = {
  es: {
    skip: "Saltar al contenido principal",
    govTag: "SOLO INVESTIGACIÓN · NO APTO PARA DIAGNÓSTICO CLÍNICO",
    govRight: "Versión 1.0 · Portal Científico Independiente (Diciembre 2026) · Sin respaldo institucional",
    brandSub: "Hemodinámica Conservativa H(div) · Física Bloch–TOF R05.1 · Inferencia Fail-Closed",
    langLabel: "Idioma",
    tierLabel: "Nivel",
    tierGeneral: "General",
    tierEngineer: "Ingenieros",
    tierResearch: "Especialistas",
    menuBtn: "Menú ☰",
    breadcrumbHome: "Inicio",
    prevPage: "← Anterior",
    nextPage: "Siguiente →",
    footerLeft:
      "<strong style='color:#fff'>NeuroTwin-CT · Portal Científico Bilingüe (Versión 1.0)</strong><br>" +
      "Desarrollador independiente: José Daniel Jiménez Castellanos (Estudiante de Ingeniería Biomédica, Universidad La Salle México — afiliación educativa únicamente, sin respaldo institucional).<br>" +
      "<code>clinical_ready = false</code> · <code>validated_on_3t_scanner = false</code> · <code>HYPOTHESIS_FOR_SPECIALIST_REVIEW_NOT_DIAGNOSIS</code> · <code>Zero-PHI</code>.",
    footerRight:
      "Dependencias 100% locales (Three.js 0.168 + KaTeX 0.16.11)<br>" +
      "Cero archivos médicos crudos en el paquete público<br>" +
      "<a href='researcher.html'>ORCID 0009-0005-2670-1977</a> · <a href='verification.html'>Verificación</a> · <a href='THIRD_PARTY_LICENSES.txt'>Licencias</a>",
    tierBanner: {
      general: "<strong>Nivel de lectura: Público general</strong> — Enfoque en el problema científico, visualizaciones 3D reales, laboratorios interactivos y separación transparente entre verificación computacional e hipótesis pendientes.",
      engineer: "<strong>Nivel de lectura: Ingenieros y estudiantes</strong> — Incluye formulaciones numéricas, arquitectura H(div)-HDG, condiciones de frontera, simuladores interactivos y telemetría reproducible.",
      research: "<strong>Nivel de lectura: Investigadores especialistas</strong> — Profundidad íntegra: derivaciones KaTeX, auditoría P0, pipeline de precisión float64→WebGL float32, presupuesto GUM, FIM/EIG y referencias verificadas R05.1."
    }
  },
  en: {
    skip: "Skip to main content",
    govTag: "RESEARCH ONLY · NOT FOR CLINICAL DIAGNOSIS",
    govRight: "Release 1.0 · Independent Open Research Portal (December 2026) · No institutional endorsement",
    brandSub: "Conservative H(div) Hemodynamics · Bloch–TOF R05.1 Physics · Fail-Closed Inference",
    langLabel: "Lang",
    tierLabel: "Depth",
    tierGeneral: "General",
    tierEngineer: "Engineers",
    tierResearch: "Specialists",
    menuBtn: "Menu ☰",
    breadcrumbHome: "Home",
    prevPage: "← Previous",
    nextPage: "Next →",
    footerLeft:
      "<strong style='color:#fff'>NeuroTwin-CT · Bilingual Scientific Portal (Release 1.0)</strong><br>" +
      "Independent researcher & developer: José Daniel Jiménez Castellanos (Undergraduate Biomedical Engineering Student, Universidad La Salle México — educational affiliation only; no institutional endorsement).<br>" +
      "<code>clinical_ready = false</code> · <code>validated_on_3t_scanner = false</code> · <code>HYPOTHESIS_FOR_SPECIALIST_REVIEW_NOT_DIAGNOSIS</code> · <code>Zero-PHI</code>.",
    footerRight:
      "100% vendored local libraries (Three.js 0.168 + KaTeX 0.16.11)<br>" +
      "Zero raw medical files in the public web bundle<br>" +
      "<a href='researcher.html'>ORCID 0009-0005-2670-1977</a> · <a href='verification.html'>Verification</a> · <a href='THIRD_PARTY_LICENSES.txt'>Licenses</a>",
    tierBanner: {
      general: "<strong>Reading depth: General public</strong> — Focuses on the scientific problem, real 3D simulations, interactive labs, and transparent distinction between computational verification and open experimental hypotheses.",
      engineer: "<strong>Reading depth: Engineers & students</strong> — Exposes numerical architecture (H(div)-HDG, Woodbury Robin elimination, 2D Bloch–TOF), boundary conditions, interactive labs, and reproducible telemetry.",
      research: "<strong>Reading depth: Specialist researchers</strong> — Full technical depth: KaTeX derivations, P0 audit ledger, float64→WebGL float32 precision lineage, GUM uncertainty budget, FIM/EIG, and R05.1 verified citations."
    }
  }
};

export function getLang() {
  try {
    const u = new URLSearchParams(window.location.search).get("lang");
    if (u === "en" || u === "es") {
      localStorage.setItem("aurora_lang", u);
      return u;
    }
    const saved = localStorage.getItem("aurora_lang");
    if (saved === "en" || saved === "es") return saved;
  } catch (_) {}
  return "en";
}

export function setLang(lang) {
  const clean = lang === "es" ? "es" : "en";
  try { localStorage.setItem("aurora_lang", clean); } catch (_) {}
  document.documentElement.lang = clean;
  window.dispatchEvent(new CustomEvent("aurora:langchange", { detail: { lang: clean } }));
}

export function getTier() {
  try {
    const saved = localStorage.getItem("aurora_tier");
    if (saved === "general" || saved === "engineer" || saved === "research") return saved;
  } catch (_) {}
  return "research";
}

export function setTier(tier) {
  const clean = (tier === "general" || tier === "engineer") ? tier : "research";
  try { localStorage.setItem("aurora_tier", clean); } catch (_) {}
  document.body.dataset.tier = clean;
  window.dispatchEvent(new CustomEvent("aurora:tierchange", { detail: { tier: clean } }));
}

export function pick(obj, lang = getLang()) {
  if (obj == null) return "";
  if (typeof obj === "string") return obj;
  return obj[lang] ?? obj.en ?? obj.es ?? "";
}

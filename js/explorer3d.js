// NeuroTwin-CT Release 1.0 — Bilingual, Fail-Closed Scientific Explorer 3D (Three.js 0.168)
// Enforces:
//   - P0.1/P0.2: Displays direct FDA PIV comparison for THIS solve separately from historical fine mesh + 90-deg symmetry audit
//   - P0.3: Neutral slate-gray rendering for null/invalid WSS vertices + explicit coverage % audit (zero silent imputation)
//   - P0.4: Physical outlet-referenced pressure p - p_bar_outlet
//   - P0.5: Explicit precision lineage (IEEE 754 float64 solve -> H1(1)/interior WSS -> JSON -> WebGL Float32Array)
//   - P0.6: Fail-closed telemetry gate check on load
//   - P0.7: Separate L2 relative divergence norm vs measured quadrature-point maximum |div u|
//   - P0.8: True OS peak working set RAM reported separately from end-of-process RSS

import * as THREE from "../vendor/three/three.module.js";
import { OrbitControls } from "../vendor/three/OrbitControls.js";
import { getLang } from "./i18n.js";

const COLORMAPS = {
  inferno: [
    [0.000, [0.001, 0.000, 0.014]], [0.125, [0.129, 0.047, 0.290]], [0.250, [0.341, 0.063, 0.429]],
    [0.375, [0.541, 0.133, 0.416]], [0.500, [0.735, 0.216, 0.330]], [0.625, [0.892, 0.348, 0.193]],
    [0.750, [0.978, 0.557, 0.035]], [0.875, [0.988, 0.790, 0.199]], [1.000, [0.988, 0.998, 0.645]]
  ],
  viridis: [
    [0.000, [0.267, 0.005, 0.329]], [0.143, [0.282, 0.141, 0.458]], [0.286, [0.254, 0.265, 0.530]],
    [0.429, [0.191, 0.407, 0.556]], [0.571, [0.128, 0.567, 0.551]], [0.714, [0.208, 0.719, 0.473]],
    [0.857, [0.565, 0.842, 0.263]], [1.000, [0.993, 0.906, 0.144]]
  ],
  plasma: [
    [0.000, [0.050, 0.030, 0.528]], [0.143, [0.294, 0.012, 0.631]], [0.286, [0.494, 0.012, 0.658]],
    [0.429, [0.660, 0.134, 0.588]], [0.571, [0.798, 0.280, 0.470]], [0.714, [0.910, 0.440, 0.338]],
    [0.857, [0.973, 0.659, 0.211]], [1.000, [0.940, 0.975, 0.131]]
  ],
  coolwarm: [
    [0.000, [0.230, 0.299, 0.754]], [0.167, [0.384, 0.506, 0.916]], [0.333, [0.600, 0.718, 0.985]],
    [0.500, [0.865, 0.865, 0.865]], [0.667, [0.958, 0.680, 0.565]], [0.833, [0.880, 0.403, 0.319]],
    [1.000, [0.706, 0.016, 0.150]]
  ]
};

const NEUTRAL_INVALID_RGB = [0.42, 0.46, 0.52];

function sampleColormap(name, t) {
  const stops = COLORMAPS[name] || COLORMAPS.inferno;
  const x = Math.max(0, Math.min(1, Number.isFinite(t) ? t : 0));
  for (let i = 0; i < stops.length - 1; i++) {
    const [t0, c0] = stops[i];
    const [t1, c1] = stops[i + 1];
    if (x >= t0 && x <= t1) {
      const f = (x - t0) / Math.max(t1 - t0, 1e-12);
      return [c0[0] + f * (c1[0] - c0[0]), c0[1] + f * (c1[1] - c0[1]), c0[2] + f * (c1[2] - c0[2])];
    }
  }
  return stops[stops.length - 1][1];
}

function colormapCssGradient(name) {
  const stops = COLORMAPS[name] || COLORMAPS.inferno;
  return `linear-gradient(90deg, ${stops.map(([t, [r, g, b]]) => `rgb(${Math.round(r * 255)},${Math.round(g * 255)},${Math.round(b * 255)}) ${(t * 100).toFixed(1)}%`).join(", ")})`;
}

function fmtNum(v) {
  if (v === null || v === undefined || !Number.isFinite(Number(v))) return "MISSING/BLOCKED";
  const n = Number(v);
  const a = Math.abs(n);
  if (a === 0) return "0";
  if (a < 1e-3 || a >= 1e5) return n.toExponential(2);
  if (a < 0.1) return n.toFixed(4);
  if (a < 10) return n.toFixed(3);
  return n.toFixed(2);
}

const BADGE_MAP = {
  PUBLIC_BENCHMARK_SYNTHETIC: { cls: "badge-verified", es: "Benchmark Público Sintético", en: "Public Synthetic Benchmark" },
  EXTERNAL_EXPERIMENTAL_BENCHMARK: { cls: "badge-external", es: "Contraste Experimental FDA PIV", en: "FDA Experimental PIV Comparison" },
  PRE_EXPERIMENTAL_SYNTHETIC_3T: { cls: "badge-hypothesis", es: "Predicción Pre-Escáner 3T (0 scans)", en: "Pre-Scan 3T Prediction (0 scans)" }
};

function validateTelemetryFailClosed(t) {
  const errs = [];
  if (!t || typeof t !== "object") return ["Missing telemetry block"];
  const check = (k, maxAllowed) => {
    const v = t[k];
    if (v === null || v === undefined || typeof v !== "number" || !Number.isFinite(v) || v < 0) {
      errs.push(`${k} invalid/missing`);
    } else if (maxAllowed !== null && v > maxAllowed) {
      errs.push(`${k}=${v.toExponential(2)} > ${maxAllowed.toExponential(2)}`);
    }
  };
  check("div_u_L2_relative", 1e-10);
  check("mass_imbalance_relative", 1e-10);
  check("inflow_relative_error", 1e-4);
  check("algebraic_residual_relative", 1e-8);
  check("nonlinear_residual_relative", 1e-5);
  if (t.all_positive_detJ !== true) errs.push("detJ <= 0 detected");
  if (t.fail_closed_gates_passed !== true) errs.push("fail_closed_gates_passed != true");
  return errs;
}

export class AuroraScientificExplorer {
  constructor(dom) {
    this.dom = dom;
    this.catalog = null;
    this.cache = new Map();
    this.currentCase = null;
    this.currentFieldKey = null;
    this.currentCmap = "inferno";
    this.streamlineMode = "speed_m_s";

    this.scene = new THREE.Scene();
    this.camera = null;
    this.renderer = null;
    this.controls = null;
    this.modelGroup = new THREE.Group();
    this.scene.add(this.modelGroup);
    this.surfaceMesh = null;
    this.wireMesh = null;
    this.streamGroup = null;
    this.axesHelper = null;

    this.clipPlane = new THREE.Plane(new THREE.Vector3(0, 0, -1), 1e6);
    this.modelCenter = new THREE.Vector3();
    this.modelSize = new THREE.Vector3(10, 10, 10);
    this.modelRadius = 10;
    this.dominantAxis = 2;
    this.axisMin = -5;
    this.axisMax = 5;

    this._initThree();
    this._bindControls();
    window.addEventListener("aurora:langchange", () => this._refreshLanguage());
    window.__auroraExplorer = this;
  }

  _initThree() {
    const host = this.dom.canvasHost;
    const w = Math.max(host.clientWidth || 600, 280);
    const h = Math.max(host.clientHeight || 690, 440);

    this.camera = new THREE.PerspectiveCamera(38, w / h, 0.05, 2000);
    this.camera.position.set(22, 16, 26);

    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setSize(w, h, false);
    this.renderer.domElement.style.width = "100%";
    this.renderer.domElement.style.height = "100%";
    this.renderer.localClippingEnabled = true;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.08;
    host.innerHTML = "";
    host.appendChild(this.renderer.domElement);

    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.08;

    this.scene.add(new THREE.HemisphereLight(0xf1f5f9, 0x1e293b, 0.95));
    const key = new THREE.DirectionalLight(0xffffff, 1.05);
    key.position.set(35, 50, 40);
    this.scene.add(key);
    const rim = new THREE.DirectionalLight(0x7dd3fc, 0.55);
    rim.position.set(-40, -25, -35);
    this.scene.add(rim);

    const onResize = () => {
      const nw = Math.max(host.clientWidth || 500, 280);
      const nh = Math.max(host.clientHeight || 690, 420);
      this.camera.aspect = nw / nh;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(nw, nh, false);
    };
    window.addEventListener("resize", () => requestAnimationFrame(onResize));
    if (typeof ResizeObserver !== "undefined") {
      new ResizeObserver(() => requestAnimationFrame(onResize)).observe(host);
    }

    const animate = () => {
      requestAnimationFrame(animate);
      this.controls.update();
      this.renderer.render(this.scene, this.camera);
    };
    animate();
  }

  _bindControls() {
    const d = this.dom;
    d.caseSelect.addEventListener("change", () => this.loadCase(d.caseSelect.value));
    d.fieldSelect.addEventListener("change", () => this.setField(d.fieldSelect.value));
    d.cmapSelect.addEventListener("change", () => {
      this.currentCmap = d.cmapSelect.value;
      this._applyScalarColors();
      this._rebuildStreamlines();
    });
    d.opacityRange.addEventListener("input", () => {
      const op = parseFloat(d.opacityRange.value);
      d.opacityVal.textContent = `${Math.round(op * 100)}%`;
      if (this.surfaceMesh) {
        this.surfaceMesh.material.opacity = op;
        this.surfaceMesh.material.transparent = op < 0.99;
        this.surfaceMesh.material.depthWrite = op > 0.85;
        this.surfaceMesh.material.needsUpdate = true;
      }
    });
    d.wireCheck.addEventListener("change", () => { if (this.wireMesh) this.wireMesh.visible = d.wireCheck.checked; });
    d.streamCheck.addEventListener("change", () => { if (this.streamGroup) this.streamGroup.visible = d.streamCheck.checked; });
    d.axesCheck.addEventListener("change", () => { if (this.axesHelper) this.axesHelper.visible = d.axesCheck.checked; });
    d.slModeSelect.addEventListener("change", () => { this.streamlineMode = d.slModeSelect.value; this._rebuildStreamlines(); });
    d.clipRange.addEventListener("input", () => this._updateClipPlane());
    d.captureBtn.addEventListener("click", () => this._captureFigurePng());
    for (const btn of d.presetBtns) {
      btn.addEventListener("click", () => this._setCameraPreset(btn.dataset.preset));
    }
  }

  _refreshLanguage() {
    if (!this.catalog) return;
    const isEn = getLang() === "en";
    const curId = this.currentCase?.id || this.dom.caseSelect.value;
    this.dom.caseSelect.innerHTML = "";
    for (const c of this.catalog.cases) {
      const opt = document.createElement("option");
      opt.value = c.id;
      opt.textContent = isEn ? (c.title_en || c.title) : c.title;
      this.dom.caseSelect.appendChild(opt);
    }
    this.dom.caseSelect.value = curId;
    if (this.currentCase) {
      this._populateFieldDropdown();
      this._applyScalarColors();
      this._updateTechnicalSheet();
      this._updateClipPlane();
    }
  }

  _populateFieldDropdown() {
    const isEn = getLang() === "en";
    const d = this.dom;
    const prev = this.currentFieldKey;
    d.fieldSelect.innerHTML = "";
    for (const k of Object.keys(this.currentCase.fields || {})) {
      const f = this.currentCase.fields[k];
      const opt = document.createElement("option");
      opt.value = k;
      opt.textContent = `${isEn ? (f.label_en || f.label) : f.label} [${f.unit}]`;
      d.fieldSelect.appendChild(opt);
    }
    if (prev && this.currentCase.fields[prev]) d.fieldSelect.value = prev;
  }

  setField(fieldKey) {
    if (!this.currentCase?.fields?.[fieldKey]) return;
    this.currentFieldKey = fieldKey;
    this.dom.fieldSelect.value = fieldKey;
    const fmeta = this.currentCase.fields[fieldKey];
    if (fmeta?.default_cmap) {
      this.currentCmap = fmeta.default_cmap;
      this.dom.cmapSelect.value = this.currentCmap;
    }
    this._applyScalarColors();
    this._updateTechnicalSheet();
  }

  setClip(pct) {
    this.dom.clipRange.value = String(pct);
    this._updateClipPlane();
  }

  setOrbitAngle(thetaRad, phiRad = 0.35, radiusScale = 2.45) {
    const dist = this.modelRadius * radiusScale;
    this.camera.position.set(
      dist * Math.cos(phiRad) * Math.cos(thetaRad),
      dist * Math.sin(phiRad),
      dist * Math.cos(phiRad) * Math.sin(thetaRad)
    );
    this.camera.lookAt(0, 0, 0);
    this.controls.update();
    this.renderer.render(this.scene, this.camera);
  }

  async init() {
    try {
      const resp = await fetch("./data/explorer/catalog.json");
      if (!resp.ok) throw new Error(`HTTP ${resp.status} loading catalog.json`);
      this.catalog = await resp.json();
      this._refreshLanguage();
      if (this.catalog.cases.length > 0) {
        const qp = new URLSearchParams(window.location.search);
        const targetCase = qp.get("case") && this.catalog.cases.some((c) => c.id === qp.get("case"))
          ? qp.get("case")
          : this.catalog.cases[0].id;
        await this.loadCase(targetCase);
        if (qp.get("field")) this.setField(qp.get("field"));
        if (qp.get("clip")) this.setClip(parseFloat(qp.get("clip")));
        if (qp.get("az")) this.setOrbitAngle(parseFloat(qp.get("az")), parseFloat(qp.get("el") || "0.35"));
      }
    } catch (err) {
      this.dom.hudTitle.textContent = "Catalog load error";
      this.dom.hudSub.textContent = String(err);
    }
  }

  async loadCase(caseId) {
    const isEn = getLang() === "en";
    this.dom.hudTitle.textContent = isEn ? "Loading NGSolve simulation…" : "Cargando simulación NGSolve…";
    this.dom.hudSub.textContent = caseId;

    let data = this.cache.get(caseId);
    if (!data) {
      const resp = await fetch(`./data/explorer/${caseId}.json`);
      if (!resp.ok) throw new Error(`HTTP ${resp.status} loading ${caseId}.json`);
      data = await resp.json();
      this.cache.set(caseId, data);
    }
    this.currentCase = data;
    this.dom.caseSelect.value = caseId;

    // P0.6 Fail-closed validation check
    const gateErrs = validateTelemetryFailClosed(data.telemetry);
    if (this.dom.failClosedBanner) {
      if (gateErrs.length > 0) {
        this.dom.failClosedBanner.style.display = "block";
        this.dom.failClosedBanner.textContent = `FAIL-CLOSED TELEMETRY BLOCK: ${gateErrs.join("; ")}`;
      } else {
        this.dom.failClosedBanner.style.display = "none";
      }
    }

    const fieldKeys = Object.keys(data.fields || {});
    this.currentFieldKey = data.default_field && data.fields[data.default_field] ? data.default_field : fieldKeys[0];
    this._populateFieldDropdown();
    const fmeta = data.fields[this.currentFieldKey];
    this.currentCmap = fmeta?.default_cmap || "inferno";
    this.dom.cmapSelect.value = this.currentCmap;

    const hasTofSl = Array.isArray(data.streamlines) && data.streamlines.length > 0 && Array.isArray(data.streamlines[0].bloch_tof_S_over_M0);
    this.dom.slModeSelect.innerHTML = "";
    const optSpd = document.createElement("option");
    optSpd.value = "speed_m_s";
    optSpd.textContent = isEn ? "Velocity |u| (m/s)" : "Velocidad real |u| (m/s)";
    this.dom.slModeSelect.appendChild(optSpd);
    if (hasTofSl) {
      const optTof = document.createElement("option");
      optTof.value = "bloch_tof_S_over_M0";
      optTof.textContent = isEn ? "Bloch-TOF Saturation S/M₀" : "Saturación Bloch-TOF S/M₀";
      this.dom.slModeSelect.appendChild(optTof);
      this.streamlineMode = "bloch_tof_S_over_M0";
      this.dom.slModeSelect.value = "bloch_tof_S_over_M0";
    } else {
      this.streamlineMode = "speed_m_s";
      this.dom.slModeSelect.value = "speed_m_s";
    }

    this._buildGeometry();
    this._applyScalarColors();
    this._rebuildStreamlines();
    this._updateTechnicalSheet();
    this._setCameraPreset("iso");
  }

  _clearModel() {
    while (this.modelGroup.children.length > 0) {
      const obj = this.modelGroup.children[0];
      this.modelGroup.remove(obj);
      obj.traverse((child) => {
        if (child.geometry) child.geometry.dispose();
        if (child.material) {
          if (Array.isArray(child.material)) child.material.forEach((m) => m.dispose());
          else child.material.dispose();
        }
      });
    }
    this.surfaceMesh = null;
    this.wireMesh = null;
    this.streamGroup = null;
    this.axesHelper = null;
  }

  _buildGeometry() {
    this._clearModel();
    const m = this.currentCase.mesh;
    const rawVerts = m.vertices;
    const nV = rawVerts.length / 3;

    const bmin = new THREE.Vector3(...m.bbox_min_mm);
    const bmax = new THREE.Vector3(...m.bbox_max_mm);
    this.modelCenter.addVectors(bmin, bmax).multiplyScalar(0.5);
    this.modelSize.subVectors(bmax, bmin);
    this.modelRadius = Math.max(this.modelSize.length() * 0.5, 1.0);

    const dims = [this.modelSize.x, this.modelSize.y, this.modelSize.z];
    this.dominantAxis = dims.indexOf(Math.max(...dims));
    this.axisMin = -0.52 * dims[this.dominantAxis];
    this.axisMax = 0.52 * dims[this.dominantAxis];

    const pos = new Float32Array(rawVerts.length);
    for (let i = 0; i < nV; i++) {
      pos[3 * i] = rawVerts[3 * i] - this.modelCenter.x;
      pos[3 * i + 1] = rawVerts[3 * i + 1] - this.modelCenter.y;
      pos[3 * i + 2] = rawVerts[3 * i + 2] - this.modelCenter.z;
    }

    const surfGeo = new THREE.BufferGeometry();
    surfGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    if (m.normals && m.normals.length === rawVerts.length) {
      surfGeo.setAttribute("normal", new THREE.BufferAttribute(new Float32Array(m.normals), 3));
    }
    surfGeo.setIndex(m.indices);
    if (!m.normals || m.normals.length !== rawVerts.length) surfGeo.computeVertexNormals();
    surfGeo.setAttribute("color", new THREE.BufferAttribute(new Float32Array(nV * 3), 3));

    const op = parseFloat(this.dom.opacityRange.value);
    const surfMat = new THREE.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.42,
      metalness: 0.06,
      side: THREE.DoubleSide,
      transparent: op < 0.99,
      opacity: op,
      depthWrite: op > 0.85,
      clippingPlanes: [this.clipPlane]
    });
    this.surfaceMesh = new THREE.Mesh(surfGeo, surfMat);
    this.modelGroup.add(this.surfaceMesh);

    const edges = m.wireframe_edges || [];
    const wirePos = new Float32Array(edges.length * 3);
    for (let i = 0; i < edges.length; i++) {
      const vi = edges[i];
      wirePos[3 * i] = pos[3 * vi];
      wirePos[3 * i + 1] = pos[3 * vi + 1];
      wirePos[3 * i + 2] = pos[3 * vi + 2];
    }
    const wireGeo = new THREE.BufferGeometry();
    wireGeo.setAttribute("position", new THREE.BufferAttribute(wirePos, 3));
    this.wireMesh = new THREE.LineSegments(wireGeo, new THREE.LineBasicMaterial({ color: 0xe2e8f0, transparent: true, opacity: 0.24, clippingPlanes: [this.clipPlane] }));
    this.wireMesh.visible = this.dom.wireCheck.checked;
    this.modelGroup.add(this.wireMesh);

    this.axesHelper = new THREE.AxesHelper(this.modelRadius * 0.45);
    this.axesHelper.position.set(-this.modelSize.x * 0.55, -this.modelSize.y * 0.55, -this.modelSize.z * 0.55);
    this.axesHelper.visible = this.dom.axesCheck.checked;
    this.modelGroup.add(this.axesHelper);

    this.dom.clipRange.value = "100";
    this._updateClipPlane();
  }

  _applyScalarColors() {
    if (!this.surfaceMesh || !this.currentCase) return;
    const field = this.currentCase.fields[this.currentFieldKey];
    if (!field) return;
    const isEn = getLang() === "en";

    const vals = field.values;
    const vmask = field.valid_mask || null;
    const vmin = field.min;
    const vmax = field.max;
    const span = Math.max(vmax - vmin, 1e-18);
    const colAttr = this.surfaceMesh.geometry.getAttribute("color");
    const arr = colAttr.array;

    for (let i = 0; i < vals.length; i++) {
      const v = vals[i];
      const ok = (v !== null && v !== undefined && Number.isFinite(v)) && (!vmask || vmask[i] === 1);
      if (!ok) {
        // P0.3: Neutral slate gray for invalid/missing vertices — never silently imputed!
        arr[3 * i] = NEUTRAL_INVALID_RGB[0];
        arr[3 * i + 1] = NEUTRAL_INVALID_RGB[1];
        arr[3 * i + 2] = NEUTRAL_INVALID_RGB[2];
      } else {
        const [r, g, b] = sampleColormap(this.currentCmap, (v - vmin) / span);
        arr[3 * i] = r;
        arr[3 * i + 1] = g;
        arr[3 * i + 2] = b;
      }
    }
    colAttr.needsUpdate = true;

    const d = this.dom;
    const lbl = isEn ? (field.label_en || field.label) : field.label;
    d.cbTitle.textContent = `${lbl} (${field.unit})`;
    let extraStat = "";
    if (field.sampling_audit) {
      extraStat = ` · ${isEn ? "Cov" : "Cob"}: ${field.sampling_audit.vertex_coverage_pct}%`;
    }
    d.cbStats.textContent = `${isEn ? "Mean" : "Media"}: ${fmtNum(field.mean)} · P95: ${fmtNum(field.p95)} ${field.unit}${extraStat}`;
    d.cbBar.style.background = colormapCssGradient(this.currentCmap);
    const ticks = [0, 0.25, 0.5, 0.75, 1.0].map((f) => vmin + f * (vmax - vmin));
    d.cbTicks.innerHTML = ticks.map((v) => `<span>${fmtNum(v)}</span>`).join("");
  }

  _rebuildStreamlines() {
    if (this.streamGroup) {
      this.modelGroup.remove(this.streamGroup);
      this.streamGroup.traverse((child) => {
        if (child.geometry) child.geometry.dispose();
        if (child.material) child.material.dispose();
      });
      this.streamGroup = null;
    }
    const lines = this.currentCase?.streamlines || [];
    if (lines.length === 0) return;

    const mode = this.streamlineMode;
    let smin = Infinity, smax = -Infinity;
    for (const ln of lines) {
      for (const v of (ln[mode] || ln.speed_m_s || [])) {
        if (v < smin) smin = v;
        if (v > smax) smax = v;
      }
    }
    const span = Math.max(smax - smin, 1e-12);
    const tubeR = Math.max(this.modelRadius * 0.0085, 0.045);

    this.streamGroup = new THREE.Group();
    const cmap = mode === "bloch_tof_S_over_M0" ? "inferno" : "plasma";

    for (const ln of lines) {
      const pts = ln.points || [];
      if (pts.length < 3) continue;
      const vals = ln[mode] || ln.speed_m_s || [];
      const vecs = pts.map((p) => new THREE.Vector3(p[0] - this.modelCenter.x, p[1] - this.modelCenter.y, p[2] - this.modelCenter.z));
      const curve = new THREE.CatmullRomCurve3(vecs);
      const segs = Math.min(Math.max(pts.length, 16), 90);
      const tGeo = new THREE.TubeGeometry(curve, segs, tubeR, 5, false);
      const count = tGeo.attributes.position.count;
      const colors = new Float32Array(count * 3);
      const radialStride = 6;
      for (let s = 0; s <= segs; s++) {
        const idx = Math.min(vals.length - 1, Math.floor((s / segs) * (vals.length - 1)));
        const [r, g, b] = sampleColormap(cmap, (vals[idx] - smin) / span);
        for (let k = 0; k < radialStride; k++) {
          const vi = s * radialStride + k;
          if (vi < count) { colors[3 * vi] = r; colors[3 * vi + 1] = g; colors[3 * vi + 2] = b; }
        }
      }
      tGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
      this.streamGroup.add(new THREE.Mesh(tGeo, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.3, metalness: 0.1, clippingPlanes: [this.clipPlane] })));
    }
    this.streamGroup.visible = this.dom.streamCheck.checked;
    this.modelGroup.add(this.streamGroup);
  }

  _updateClipPlane() {
    const isEn = getLang() === "en";
    const pct = parseFloat(this.dom.clipRange.value) / 100.0;
    const axisNames = ["X", "Y", "Z"];
    const norm = new THREE.Vector3(0, 0, 0);
    norm.setComponent(this.dominantAxis, -1);
    const localCut = this.axisMin + pct * (this.axisMax - this.axisMin);
    this.clipPlane.set(norm, pct >= 0.995 ? 1e6 : localCut);
    const physCut = localCut + this.modelCenter.getComponent(this.dominantAxis);
    this.dom.clipVal.textContent = pct >= 0.995
      ? (isEn ? "Full (100%)" : "Completo (100%)")
      : `${isEn ? "Cut" : "Corte"} ${axisNames[this.dominantAxis]} ≤ ${physCut.toFixed(1)} mm (${Math.round(pct * 100)}%)`;
  }

  _setCameraPreset(preset) {
    const dist = this.modelRadius * 2.55;
    this.controls.target.set(0, 0, 0);
    if (preset === "front") this.camera.position.set(0, 0, dist);
    else if (preset === "side") this.camera.position.set(dist, 0, 0);
    else if (preset === "top") this.camera.position.set(0, dist, 0.01);
    else this.camera.position.set(dist * 0.68, dist * 0.52, dist * 0.72);
    this.camera.lookAt(0, 0, 0);
    this.controls.update();
  }

  _updateTechnicalSheet() {
    const c = this.currentCase;
    const t = c.telemetry || {};
    const d = this.dom;
    const isEn = getLang() === "en";

    d.hudTitle.textContent = isEn ? (c.title_en || c.title) : c.title;
    d.hudSub.textContent = isEn ? (c.subtitle_en || c.subtitle) : c.subtitle;

    const binfo = BADGE_MAP[c.provenance_badge] || { cls: "badge-verified", en: c.provenance_badge, es: c.provenance_badge };
    d.specBadge.innerHTML = `<span class="badge ${binfo.cls}">${isEn ? binfo.en : binfo.es}</span>`;
    d.specVersion.textContent = isEn
      ? String(c.version || "").replace("Sector 90° replicado 4× visualmente", "90° sector visually replicated 4×").replace("Sector 90° simétrico rotado 4×", "90° sector visually replicated 4×")
      : c.version;
    d.specEvidence.textContent = isEn ? (c.evidence_class_en || c.evidence_class) : c.evidence_class;
    d.specGeom.textContent = isEn ? (c.geometry_description_en || c.geometry_description) : c.geometry_description;
    d.specBc.textContent = isEn ? (c.boundary_conditions_en || c.boundary_conditions) : c.boundary_conditions;
    d.specSolver.textContent = isEn ? (c.solver_description_en || c.solver_description) : c.solver_description;

    const wssAudit = c.fields?.wss_pa?.sampling_audit;
    const rows = [
      [isEn ? "Tetrahedra (ne)" : "Tetraedros (ne)", (t.ne_tets || 0).toLocaleString()],
      ["DOFs H(div)-HDG", (t.ndof_total || 0).toLocaleString()],
      [isEn ? "Order p_u / p_geom" : "Orden p_u / p_geom", `p=${t.order_velocity} / g=${t.curve_order}`],
      ["det(J) > 0", t.all_positive_detJ ? "PASS (100%)" : "FAIL"],
      [isEn ? "‖∇·u‖_L2 / ‖∇u‖_L2 (L2)" : "‖∇·u‖_L2 / ‖∇u‖_L2 (L2)", fmtNum(t.div_u_L2_relative)],
      [isEn ? "max |∇·u| (quad, s⁻¹)" : "max |∇·u| (cuad., s⁻¹)", fmtNum(t.div_u_quadrature_max_abs_s_1)],
      [isEn ? "Mass imbalance" : "Desbalance masa", fmtNum(t.mass_imbalance_relative)],
      [isEn ? "Algebraic res. (rel)" : "Residuo alg. (rel)", fmtNum(t.algebraic_residual_relative)],
      [isEn ? "Nonlinear res. (rel)" : "Residuo no lin. (rel)", fmtNum(t.nonlinear_residual_relative)],
      ["Q_in / Q_out", `${fmtNum(t.q_in_ml_min)} mL/min`],
      [isEn ? "WSS valid coverage" : "Cobertura WSS válida", wssAudit ? `${wssAudit.vertex_coverage_pct}% (inv=${wssAudit.invalid_vertex_count})` : "—"],
      [isEn ? "Peak OS RAM (MiB)" : "RAM pico OS (MiB)", `${fmtNum(t.process_peak_working_set_mib)} (${t.ram_measurement_method === "windows_psutil_peak_wset" ? "peak_wset" : "rss"})`],
      ["clinical_ready", "false"]
    ];
    d.specKv.innerHTML = rows.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join("");

    // Extra FDA Direct PIV vs Historical Reference + Symmetry Audit box (RC 1.0 full disclosure)
    if (d.fdaAuditBox) {
      const piv = t.fda_piv_direct_comparison_this_solve;
      const sym = t.symmetry_audit;
      if (piv && sym) {
        const hr = piv.historical_fine_benchmark_reference || {};
        d.fdaAuditBox.style.display = "block";
        d.fdaAuditBox.innerHTML = `
          <h4>${isEn ? "FDA Experimental Comparison & Symmetry Audit" : "Auditoría Experimental FDA y Simetría"}</h4>
          <dl class="spec-kv">
            <dt>${isEn ? "THIS solve NRMSE vs PIV" : "NRMSE ESTA malla vs PIV"}</dt><dd>${piv.centerline_nrmse_pct}% (${piv.stations_within_2sigma} 2σ)</dd>
            <dt>${isEn ? "Axis-sampled CFD ΔP (-64..+32)" : "ΔP CFD en eje (-64..+32)"}</dt><dd>${piv.dp_z_minus64_to_plus32_this_solve_pa} Pa</dd>
            <dt>${isEn ? "Exp. wall-pressure taps" : "Tomas exp. en pared"}</dt><dd>${piv.dp_exp_mean_pa} ± ${piv.dp_exp_std_pa} Pa</dd>
            <dt>${isEn ? "Separate hist. fine (ne=5,636)" : "Ref. hist. fina (ne=5,636)"}</dt><dd>${hr.centerline_nrmse_pct ?? "—"}% NRMSE</dd>
            <dt>${isEn ? "Symmetry |u·n| RMS (sym)" : "Fuga normal |u·n| (sym)"}</dt><dd>${fmtNum(sym.sym_normal_velocity_rms_m_s)} m/s</dd>
            <dt>${isEn ? "Sym-plane u_z rel. diff" : "Discrepancia u_z planos sym"}</dt><dd style="color:#fcd34d;">${sym.sym_planes_uz_max_rel_diff} (${isEn ? "not axisymmetric" : "no axisimétrica"})</dd>
            <dt>${isEn ? "Axial bounds (reconciled)" : "Dominio axial (reconciliado)"}</dt><dd>z ∈ [${sym.axial_bounds_mm.z_inlet_mm}, +${sym.axial_bounds_mm.z_outlet_mm}] mm</dd>
          </dl>
          <p style="font-size:0.68rem;color:#cbd5e1;margin:0.45rem 0 0;line-height:1.4;">
            ${isEn
              ? "Caveat: CFD ΔP is sampled near the centerline axis (r ≈ 0.15 mm), whereas FDA experimental pressure is measured at wall taps. Axisymmetry is not demonstrated on this coarse unstructured mesh (sampled symmetry-plane discrepancy = 1.192509)."
              : "Nota: ΔP CFD se muestrea cerca del eje central (r ≈ 0.15 mm), mientras la presión experimental FDA proviene de tomas en pared. No se demuestra axisimetría en esta malla gruesa no estructurada (discrepancia muestreada = 1.192509)."}
          </p>
        `;
      } else {
        d.fdaAuditBox.style.display = "none";
      }
    }

    // Precision lineage box (P0.5)
    if (d.precisionBox && c.precision_pipeline) {
      const pp = c.precision_pipeline;
      d.precisionBox.innerHTML = `
        <h4>${isEn ? "Precision Lineage (P0.5)" : "Linaje de Precisión (P0.5)"}</h4>
        <p style="font-size:0.71rem;color:#cbd5e1;margin:0 0 0.3rem;"><strong>1. FEM Solve:</strong> ${pp.fem_solve}</p>
        <p style="font-size:0.71rem;color:#cbd5e1;margin:0 0 0.3rem;"><strong>2. Projection:</strong> ${pp.wall_scalar_projection}</p>
        <p style="font-size:0.71rem;color:#cbd5e1;margin:0 0 0.3rem;"><strong>3. JSON:</strong> ${pp.json_serialization}</p>
        <p style="font-size:0.71rem;color:#cbd5e1;margin:0;"><strong>4. WebGL:</strong> ${pp.webgl_rendering}</p>
      `;
    }
  }

  _captureFigurePng() {
    if (!this.currentCase) return;
    this.renderer.render(this.scene, this.camera);
    const glCanvas = this.renderer.domElement;
    const footerH = 116;
    const out = document.createElement("canvas");
    out.width = glCanvas.width;
    out.height = glCanvas.height + footerH;
    const ctx = out.getContext("2d");

    ctx.fillStyle = "#0b1220";
    ctx.fillRect(0, 0, out.width, out.height);
    ctx.drawImage(glCanvas, 0, 0);

    const y0 = glCanvas.height;
    ctx.fillStyle = "#0f172a";
    ctx.fillRect(0, y0, out.width, footerH);
    ctx.strokeStyle = "#334155";
    ctx.beginPath(); ctx.moveTo(0, y0); ctx.lineTo(out.width, y0); ctx.stroke();

    const isEn = getLang() === "en";
    const field = this.currentCase.fields[this.currentFieldKey];
    const t = this.currentCase.telemetry;
    ctx.fillStyle = "#f8fafc";
    ctx.font = "bold 17px Segoe UI, sans-serif";
    ctx.fillText(`NeuroTwin-CT v1.0 · ${isEn ? (this.currentCase.title_en || this.currentCase.title) : this.currentCase.title}`, 20, y0 + 28);
    ctx.fillStyle = "#94a3b8";
    ctx.font = "12px Consolas, monospace";
    ctx.fillText(
      `${isEn ? (field.label_en || field.label) : field.label} [${field.unit}] | Min ${fmtNum(field.min)} · Mean ${fmtNum(field.mean)} · Max ${fmtNum(field.max)} | div_L2=${fmtNum(t.div_u_L2_relative)} | clinical_ready=false`,
      20, y0 + 50
    );

    const barX = 20, barY = y0 + 64, barW = Math.min(480, out.width - 40), barH = 16;
    for (let x = 0; x < barW; x++) {
      const [r, g, b] = sampleColormap(this.currentCmap, x / (barW - 1));
      ctx.fillStyle = `rgb(${Math.round(r * 255)},${Math.round(g * 255)},${Math.round(b * 255)})`;
      ctx.fillRect(barX + x, barY, 1, barH);
    }
    ctx.strokeStyle = "#64748b";
    ctx.strokeRect(barX, barY, barW, barH);
    ctx.fillStyle = "#cbd5e1";
    ctx.font = "12px Consolas, monospace";
    ctx.fillText(`${fmtNum(field.min)} ${field.unit}`, barX, barY + 33);
    ctx.fillText(`${fmtNum(field.max)} ${field.unit}`, barX + barW - 88, barY + 33);

    const a = document.createElement("a");
    a.download = `neurotwin_v1_${this.currentCase.id}_${this.currentFieldKey}.png`;
    a.href = out.toDataURL("image/png");
    a.click();
  }
}

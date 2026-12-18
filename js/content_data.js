// NeuroTwin-CT Release 1.0 — Bilingual (EN / ES) Verified Scientific Content Data
// Reconciled with ALETHEIA R05.1 (parker1991 DOI 10.1002/mrm.1910170215, boudreau2024 official authors,
// exact 0.153879, kinematic WSS delimitation, frozen-prior-to-acquisition wording) and Release 1.0 scientific audit.

export const SCIENTIFIC_CONTRIBUTIONS = [
  {
    id: "CONTRIB-01",
    badge_type: "adaptation",
    epistemic_class: {
      en: "Implementation & adaptation of established mixed FEM methods",
      es: "Implementación y adaptación de métodos FEM mixtos conocidos"
    },
    title: {
      en: "Discrete H(div)-HDG mass conservation on curved vessels via contravariant Piola mapping",
      es: "Conservación discreta H(div)-HDG de masa en vasos curvos mediante mapeo contravariante de Piola"
    },
    problem: {
      en: "Standard H¹ finite elements lose exact discrete divergence freedom (∇·u ≠ 0) on curved arterial domains, polluting discrete energy balances and pressure-drop estimates.",
      es: "Los elementos finitos estándar H¹ pierden divergencia discreta nula (∇·u ≠ 0) sobre dominios arteriales curvos, contaminando el balance energético discreto y la estimación de caída de presión."
    },
    prior_methods: {
      en: "SUPG/PSPG stabilized H¹ formulations, weakly divergence-free Taylor–Hood (P₂–P₁) pairs, and the Lehrenfeld–Schöberl (2016) H(div)-HDG scheme.",
      es: "Formulaciones H¹ estabilizadas SUPG/PSPG, elementos Taylor–Hood (P₂–P₁) con conservación solo débil y el esquema H(div)-HDG de Lehrenfeld–Schöberl (2016)."
    },
    approach: {
      en: "Reproducible NGSolve implementation using H(div)×TangentialFacet×L2 spaces, contravariant Piola mapping, enforced isoparametric guard p_geom ≤ p_u, anisotropic facet penalty h_F^⊥ = 3|K|/|F|, and Carreau–Yasuda rheology.",
      es: "Implementación reproducible en NGSolve con espacios H(div)×TangentialFacet×L2, mapeo contravariante de Piola, guardia isoparamétrica p_geom ≤ p_u, penalización anisotrópica h_F^⊥ = 3|K|/|F| y reología Carreau–Yasuda."
    },
    evidence: {
      en: "Relative L² divergence norm ‖∇·u_h‖_L2/‖∇u_h‖_L2 ≤ 6.23×10⁻¹³ (historical fine FDA Re=500) and 2.49×10⁻¹⁴ (Womersley α=3.0); Womersley L² velocity error 0.458%; historical fine FDA axial NRMSE 3.93% (ne=5,636) vs coarse interactive Explorer mesh NRMSE 12.059% (ne=1,734, 4/13 within 2σ, symmetry-plane discrepancy 1.192509, axis-sampled CFD ΔP vs experimental wall taps; DOI 10.17917/C78G69); 123/123 HYDRA/ZOE tests in v5.2.",
      es: "Norma L² relativa de divergencia ‖∇·u_h‖_L2/‖∇u_h‖_L2 ≤ 6.23×10⁻¹³ (FDA fina histórica Re=500) y 2.49×10⁻¹⁴ (Womersley α=3.0); error L² de velocidad 0.458% en Womersley; NRMSE axial 3.93% en malla fina FDA (ne=5,636) frente a 12.059% en la malla interactiva gruesa (ne=1,734, 4/13 en 2σ, discrepancia entre planos de simetría 1.192509, ΔP CFD en eje vs tomas experimentales en pared; DOI 10.17917/C78G69); 123/123 pruebas HYDRA/ZOE en v5.2."
    },
    limitations: {
      en: "Spatial convergence of Wall Shear Stress (WSS) on complex curved geometries remains > 5% within the ≤ 3.5 GiB workstation RAM budget (recorded transparently as HONEST_LIMIT).",
      es: "La convergencia espacial del esfuerzo cortante parietal (WSS) en arterias curvas complejas sigue > 5% dentro del presupuesto local de ≤ 3.5 GiB de RAM (registrado como HONEST_LIMIT)."
    },
    reproducibility: {
      en: "Reproducible in IEEE 754 float64 on standard CPU hardware via deterministic scripts and SHA-256 verification manifests (v5.2_MATH_CLOSED).",
      es: "Reproducible en IEEE 754 float64 sobre CPU estándar mediante scripts deterministas y manifiestos SHA-256 (v5.2_MATH_CLOSED)."
    },
    next_experiment: {
      en: "Two-mesh WSS convergence study on graded anisotropic boundary-layer synthetic bifurcations and memory-bounded high-order wall discretizations.",
      es: "Estudio de convergencia 2-mallas de WSS en bifurcaciones sintéticas graduadas con capa límite anisotrópica y discretizaciones parietales de orden alto acotadas en memoria."
    }
  },
  {
    id: "CONTRIB-02",
    badge_type: "adaptation",
    epistemic_class: {
      en: "Original software adaptation & computational result",
      es: "Adaptación original y resultado computacional"
    },
    title: {
      en: "Matrix-free 3D–0D Robin–Woodbury outlet coupling and Zero-PARDISO low-memory linear engine (≤ 3.5 GiB)",
      es: "Acoplamiento bidireccional 3D–0D Robin–Woodbury matrix-free y motor lineal ligero Zero-PARDISO (≤ 3.5 GiB)"
    },
    problem: {
      en: "Assembling Windkessel (RCR) distal resistances directly into CSR sparse matrices densifies outlet faces and inflates RAM; global sparse direct solvers (PARDISO) exceed 8 GiB on p=3 3D vascular meshes.",
      es: "Ensamblar impedancias distales Windkessel (RCR) directamente en matrices dispersas CSR densifica las caras de salida y dispara la RAM; los solvers directos globales (PARDISO) exceden 8 GiB en mallas 3D p=3."
    },
    prior_methods: {
      en: "Global sparse direct factorizations (PARDISO/MUMPS), explicit loosely coupled 3D–0D iterations, and scalar-viscosity Schur preconditioners.",
      es: "Factorizaciones directas dispersas globales (PARDISO/MUMPS), acoplamiento explícito 3D–0D y precondicionadores de complemento de Schur con viscosidad escalar fija."
    },
    approach: {
      en: "Exact Sherman–Morrison–Woodbury rank-m elimination applied matrix-free to the velocity block, paired with Ruiz-equilibrated fp32 edge-patch smoothers (-50% RAM) inside float64 FGMRES and local-viscosity μ̄_K-weighted Schur preconditioning.",
      es: "Eliminación exacta de rango m mediante Sherman–Morrison–Woodbury aplicada sin rellenar CSR, junto con suavizadores edge-patch equilibrados por Ruiz en fp32 (-50% RAM) dentro de FGMRES float64 y Schur ponderado por μ̄_K."
    },
    evidence: {
      en: "Schur complement spectral spread bounded in κ ∈ [2.70, 2.99] across four decades of outlet resistance R ∈ [10⁷, 10¹⁰] Pa·s/m³; workstation RAM kept ≤ 3.5 GiB while matching direct float64 solutions within ≤ 10⁻⁹ on control cases.",
      es: "Dispersión espectral del complemento de Schur acotada en κ ∈ [2.70, 2.99] en cuatro órdenes de magnitud R ∈ [10⁷, 10¹⁰] Pa·s/m³; pico de RAM ≤ 3.5 GiB manteniendo acuerdo ≤ 10⁻⁹ frente a solver directo float64 en controles."
    },
    limitations: {
      en: "Iteration growth during polynomial p-sweeps on high-Reynolds curved domains remains open; vertex-star patches were permanently retired after measuring 6.11× RAM overhead.",
      es: "El crecimiento de iteraciones en barridos polinomiales p-sweep en geometrías curvas de alto Reynolds sigue abierto; los parches vertex-star fueron descartados (6.11× RAM)."
    },
    reproducibility: {
      en: "Verified via regression suites, Lab 3 historical convergence explorer, and the live 3D synthetic bifurcation in Scientific Explorer.",
      es: "Verificado en suites de regresión, el Laboratorio 3 histórico de convergencia y la bifurcación sintética 3D en el Scientific Explorer."
    },
    next_experiment: {
      en: "Nested geometric h-multigrid cycle benchmarking on nonlinear curved Carreau–Yasuda Navier–Stokes flows across Re ∈ [250, 500].",
      es: "Evaluación sistemática de ciclos h-multigrid geométricos anidados en Navier–Stokes no lineal curvo Carreau–Yasuda para Re ∈ [250, 500]."
    }
  },
  {
    id: "CONTRIB-03",
    badge_type: "verified",
    epistemic_class: {
      en: "Analytical & computational verification (reconciled with ALETHEIA R05.1)",
      es: "Verificación analítica y computacional (reconciliada con ALETHEIA R05.1)"
    },
    title: {
      en: "3-method verified 2D Hagen–Poiseuille Bloch–TOF forward operator, flip-angle non-monotonicity, and ALETHEIA-MRI-001 audit",
      es: "Operador Bloch–TOF 2D Hagen–Poiseuille verificado en 3 métodos, no monotonía en α y auditoría ALETHEIA-MRI-001"
    },
    problem: {
      en: "3D-TOF angiography confounds lumen narrowing with slow-flow RF saturation; additionally, an independent audit detected normalization and 1D/2D discrepancies in early tables.",
      es: "La angiografía 3D-TOF confunde estenosis anatómica con saturación RF por flujo lento; además, una auditoría externa detectó confusión entre normalizaciones y modelos 1D/2D en tablas preliminares."
    },
    prior_methods: {
      en: "Classical inflow physics of Bloch (1946), Ernst (1966), Gao–Holland–Gore (1988), Parker–Yuan–Blatter (1991, DOI 10.1002/mrm.1910170215), Blatter (1991), Bernstein (2004), and Brown (2014).",
      es: "Física clásica de saturación por entrada de Bloch (1946), Ernst (1966), Gao–Holland–Gore (1988), Parker–Yuan–Blatter (1991, DOI 10.1002/mrm.1910170215), Blatter (1991), Bernstein (2004) y Brown (2014)."
    },
    approach: {
      en: "Independent 3-method verifier (closed-form analytic, pulse-by-pulse recurrence, 3D Bloch ODE RK45), strict separation of 5 non-interchangeable normalizations, 2D Poiseuille quadrature, GUM metrology, and R05.1 bibliographic & statistical reconciliation.",
      es: "Verificador independiente en 3 métodos (analítico cerrado, recurrencia discreta pulso a pulso, EDO Bloch 3D RK45), separación estricta de 5 normalizaciones, cuadratura 2D Poiseuille, metrología GUM y reconciliación R05.1."
    },
    evidence: {
      en: "Max cross-method discrepancy |A−B| = 7.77×10⁻¹⁶ and |A−C_ODE| = 1.62×10⁻¹³ (incl. α=120°); 10/10 pytest; frozen-prior-to-acquisition prediction at Q=45 mL/min, z=17.5 mm: S(20°)/M₀ = 0.1845 > S(30°) = 0.1616 > S(12°) = 0.153879; GUM proves unmapped B₁⁺ (±8%) drives 65.7% of variance at Q=15 mL/min.",
      es: "Error máximo cruzado |A−B| = 7.77×10⁻¹⁶ y |A−C_ODE| = 1.62×10⁻¹³ (incl. α=120°); 10/10 pytest; predicción congelada antes de la adquisición a Q=45 mL/min, z=17.5 mm: S(20°)/M₀ = 0.1845 > S(30°) = 0.1616 > S(12°) = 0.153879; GUM demuestra que B₁⁺ sin mapear (±8%) explica 65.7% de la varianza a Q=15 mL/min."
    },
    limitations: {
      en: "Zero physical 3T scanner acquisitions performed yet (validated_on_3t_scanner = false); ideal rectangular slab profile, perfect spoiling, and high-SNR Gaussian GLS approximation (SNR_est ≥ 15) with provisional calibration thresholds.",
      es: "Cero adquisiciones físicas en escáner 3T todavía (validated_on_3t_scanner = false); asume perfil rectangular ideal de losa, spoiling perfecto, aproximación gaussiana en alta SNR (SNR_est ≥ 15) bajo covarianza completa GLS y umbrales provisionales."
    },
    reproducibility: {
      en: "100% reproducible in < 10 s on standard CPU via aletheia_bloch_tof_verifier.py, 10/10 pytest, and interactive Lab 2 on this portal.",
      es: "100% reproducible en < 10 s en CPU estándar mediante aletheia_bloch_tof_verifier.py, 10/10 pytest y el Laboratorio 2 interactivo de este portal."
    },
    next_experiment: {
      en: "Staged 3.0 T straight-tube phantom pilot (Level A ≈ 42 min [contingency ~25–30 min, n=1], Level B ≈ 58 min) with mandatory independent T₁, B₁⁺, T₂* mapping and parallel static control tube.",
      es: "Piloto escalonado en fantoma recto 3.0 T (Nivel A ≈ 42 min [contingencia ~25–30 min, n=1], Nivel B ≈ 58 min) con mapeo obligatorio de T₁, B₁⁺, T₂* y tubo estático paralelo."
    }
  },
  {
    id: "CONTRIB-04",
    badge_type: "verified",
    epistemic_class: {
      en: "Kinematic analytical counterexample & synthetic OED ranking (R05.1 delimited)",
      es: "Contraejemplo analítico cinemático y ranking OED sintético (delimitado en R05.1)"
    },
    title: {
      en: "Exact 2× WSS non-uniqueness under idealized mean 3D-TOF and scanner-time efficiency of 2D-PC MRI",
      es: "No unicidad exacta 2× de WSS bajo 3D-TOF medio idealizado y eficiencia por minuto de 2D-PC MRI"
    },
    problem: {
      en: "Quantify which hemodynamic quantities are identifiable from cross-sectionally averaged 3D-TOF intensity and which MRI modality yields the highest information gain per scanner minute.",
      es: "Determinar matemáticamente qué propiedades hemodinámicas son identificables desde intensidad media 3D-TOF y qué modalidad RM maximiza la información por minuto de escáner."
    },
    prior_methods: {
      en: "Bayesian optimal experimental design (Chaloner & Verdinelli 1995), 2D phase-contrast velocimetry (Pelc et al. 1991), and 4D-Flow consensus (Dyverfeldt et al. 2015).",
      es: "Diseño experimental óptimo bayesiano (Chaloner & Verdinelli 1995), velocimetría 2D-PC (Pelc et al. 1991) y consenso 4D-Flow (Dyverfeldt et al. 2015)."
    },
    approach: {
      en: "Equimeasurable velocity construction in area coordinate x=(r/R)² (v₁(x)=U sin(πx) vs v₂(x)=U cos(πx/2)) combined with FIM/CRLB/EIG analysis marginalizing nuisance parameters (T₁, B₁⁺, gain G).",
      es: "Construcción equimedible en coordenada de área x=(r/R)² (v₁(x)=U sin(πx) vs v₂(x)=U cos(πx/2)) combinada con análisis FIM/CRLB/EIG marginalizando molestias (T₁, B₁⁺, ganancia G)."
    },
    evidence: {
      en: "Both kinematic profiles yield identical flow Q and identical idealized mean 3D-TOF signal for all (α, TR, z) while WSS₁ = 2·WSS₂ exactly. Under the synthetic SNR model, 2D-PC leads in scanner-time efficiency at 2.28 bits/min vs 3D-TOF (1.11), Dual-FA TOF (0.59), and 4D-Flow (0.54).",
      es: "Ambos perfiles cinemáticos generan idéntico caudal Q e idéntica señal media 3D-TOF idealizada para todo (α, TR, z) con WSS₁ = 2·WSS₂ exacto. Bajo el modelo sintético de ruido, 2D-PC lidera con 2.28 bits/min frente a 3D-TOF (1.11), Dual-FA (0.59) y 4D-Flow (0.54)."
    },
    limitations: {
      en: "Strictly delimited in R05.1 to the idealized cross-sectional mean 3D-TOF operator (no radial resolution, no transverse diffusion/intravoxel dephasing, uniform B₁⁺) and smooth axisymmetric no-slip kinematic profiles without imposing steady Navier–Stokes (v₁(0)=0 is annular and non-monotonic). EIG rankings are synthetic and depend on scanner noise and calibration.",
      es: "Delimitado estrictamente en R05.1 al operador idealizado de señal media transversal 3D-TOF (sin resolución radial, difusión transversal ni desfase intravóxel, B₁⁺ uniforme) y a perfiles cinemáticos axisimétricos suaves sin imponer Navier–Stokes estacionario (v₁(0)=0 es anular y no monótono). El ranking EIG es sintético y depende del SNR real."
    },
    reproducibility: {
      en: "Numerically verified in test_09 of test_aletheia_bloch_tof_verification.py and automatically tabulated in ALETHEIA R05.1.",
      es: "Verificado numéricamente en test_09 de test_aletheia_bloch_tof_verification.py y tabulado automáticamente en ALETHEIA R05.1."
    },
    next_experiment: {
      en: "Level C phantom calibration (~50 min) contrasting blind caliber–flow inference across 3D-TOF, Dual-FA TOF, and 2D-PC MRI on D=2 vs 3 mm tubes.",
      es: "Experimento Nivel C (~50 min) comparando inferencia ciega de calibre–flujo entre 3D-TOF, Dual-FA TOF y 2D-PC MRI en tubos de D=2 vs 3 mm."
    }
  },
  {
    id: "CONTRIB-05",
    badge_type: "hypothesis",
    epistemic_class: {
      en: "Original software adaptation & synthetic-cohort evaluation",
      es: "Adaptación original y evaluación en cohorte sintética"
    },
    title: {
      en: "Consistent P₁ PU-DWR error estimation and rule-based fail-closed abstention (AEGIS + ZOE-EVOLVE)",
      es: "Estimador a posteriori PU-DWR P₁ consistente y abstención fail-closed basada en reglas (AEGIS + ZOE-EVOLVE)"
    },
    problem: {
      en: "Conventional predictive pipelines output point estimates even when FEM discretization error exceeds signal contrast or inputs violate physical/statistical domain bounds.",
      es: "Los pipelines predictivos convencionales emiten estimaciones incluso cuando el error de discretización FEM supera el contraste de la señal o las entradas violan el dominio físico/estadístico."
    },
    prior_methods: {
      en: "Dual-Weighted Residuals (Becker & Rannacher), Split Conformal Prediction (Vovk; Lei et al.), and Ensemble Kalman Filtering (Evensen).",
      es: "Dual-Weighted Residuals (Becker & Rannacher), Split Conformal Prediction (Vovk; Lei et al.) y filtros de Kalman por conjuntos (Evensen)."
    },
    approach: {
      en: "P₁ Partition-of-Unity DWR localization with consistent quadrature coupled to ZOE-Gates, importance reweighting across fidelity levels without observation double-counting, fail-closed rule-based AEGIS checks (8/8 Red-Team mutations), and pure-CPU surrogate (1.28 ms, 142.9 MiB).",
      es: "Localización PU-DWR nodal P₁ con cuadratura consistente conectada a ZOE-Gates, reponderación multifidelidad sin doble conteo de observaciones, compuertas fail-closed AEGIS (8/8 mutaciones Red-Team) y surrogate CPU puro (1.28 ms, 142.9 MiB)."
    },
    evidence: {
      en: "PU-DWR clears ΔP (≤ 2.33%) while honestly blocking WSS (> 5%); marginal Split Conformal coverage 88.3%–90.7% on synthetic held-out N=300; synthetic longitudinal EnKF reduces forecast MAE by -63.6%; AEGIS blocks 8/8 corrupted inputs.",
      es: "PU-DWR desbloquea ΔP (≤ 2.33%) mientras bloquea honestamente WSS (> 5%); cobertura Split Conformal marginal 88.3%–90.7% en cohorte sintética N=300; EnKF sintético reduce MAE futuro -63.6%; AEGIS bloquea 8/8 entradas corruptas."
    },
    limitations: {
      en: "Conformal coverage is strictly marginal under exchangeability on the synthetic generator (not guaranteed conditionally or on real patients); OOD detection degrades under unmodeled scanner gain drift; zero clinical longitudinal validation.",
      es: "La cobertura conformal es estrictamente marginal bajo intercambiabilidad sintética (sin garantía condicional ni en pacientes reales); el detector OOD se degrada ante deriva de ganancia no modelada; sin validación clínica longitudinal."
    },
    reproducibility: {
      en: "Verified across automated test suites: 123/123 HYDRA/ZOE tests (v5.1 AION-02, v5.2, v5.3 ZOE-EVOLVE) independently of the 10/10 ALETHEIA R05.1 Bloch–TOF tests.",
      es: "Verificado en suites automatizadas: 123/123 pruebas HYDRA/ZOE (v5.1 AION-02, v5.2, v5.3 ZOE-EVOLVE) de forma independiente a las 10/10 pruebas Bloch–TOF de ALETHEIA R05.1."
    },
    next_experiment: {
      en: "Evaluate uncertainty calibration and abstention rules on real physical 3T phantom acquisitions prior to any observational clinical cohort.",
      es: "Evaluar calibración de incertidumbre y reglas de abstención sobre adquisiciones físicas reales en fantoma 3T antes de considerar cualquier cohorte observacional."
    }
  }
];

export const MATHEMATICAL_FOUNDATIONS_NODES = [
  {
    tone: "blue",
    step: { en: "01 · Real & Functional Analysis", es: "01 · Análisis Real y Funcional" },
    desc: {
      en: "Hilbert & Sobolev spaces (L², H¹, H(div), H(curl)), trace theorems, Korn's inequality, compactness, and Ladyzhenskaya–Babuška–Brezzi (LBB) inf-sup stability.",
      es: "Espacios de Hilbert y Sobolev (L², H¹, H(div), H(curl)), teoremas de trazas, desigualdad de Korn, compacidad y condición inf-sup de Ladyzhenskaya–Babuška–Brezzi (LBB)."
    }
  },
  {
    tone: "teal",
    step: { en: "02 · Numerical Linear Algebra", es: "02 · Álgebra Lineal Numérica" },
    desc: {
      en: "Schur complements, Ruiz diagonal equilibration in mixed precision (fp64/fp32), exact Sherman–Morrison–Woodbury rank-m updates, FGMRES, and nested geometric multigrid.",
      es: "Complemento de Schur, equilibrado diagonal de Ruiz en precisión mixta (fp64/fp32), identidad exacta de Sherman–Morrison–Woodbury, FGMRES y multigrid geométrico anidado."
    }
  },
  {
    tone: "blue",
    step: { en: "03 · PDEs & Fluid Mechanics", es: "03 · EDPs y Mecánica de Fluidos" },
    desc: {
      en: "Incompressible Navier–Stokes, symmetric strain-rate tensor D(u), Carreau–Yasuda shear-thinning rheology, directional backflow dissipation, and pulsatile Womersley flow.",
      es: "Ecuaciones de Navier–Stokes incompresibles, tensor de deformación D(u), reología no newtoniana Carreau–Yasuda, disipación direccional de reflujo y solución pulsátil de Womersley."
    }
  },
  {
    tone: "purple",
    step: { en: "04 · Mixed Finite Elements (FEM)", es: "04 · Elementos Finitos Mixtos (FEM)" },
    desc: {
      en: "Contravariant Piola mapping on curved simplices, H(div)-HDG (Lehrenfeld–Schöberl), weakly symmetric stress formulations (MCS), static condensation, and PU-DWR adjoints.",
      es: "Transformación contravariante de Piola en elementos curvos, H(div)-HDG (Lehrenfeld–Schöberl), esfuerzos débilmente simétricos (MCS), condensación estática y adjunto PU-DWR."
    }
  },
  {
    tone: "teal",
    step: { en: "05 · MRI Physics & Transport", es: "05 · Física de RM y Transporte" },
    desc: {
      en: "Bloch equations with Lagrangian spin transport, SO(3) RF rotations, SPGR steady-state recurrence, Ernst angle, 2D Hagen–Poiseuille wall saturation, and Rician noise.",
      es: "Ecuaciones de Bloch con transporte lagrangiano, rotaciones SO(3), recurrencia SPGR, ángulo de Ernst, saturación parietal 2D Hagen–Poiseuille y distribución riciana."
    }
  },
  {
    tone: "amber",
    step: { en: "06 · Probability, UQ & Optimal Design", es: "06 · Probabilidad, UQ y Diseño Óptimo" },
    desc: {
      en: "GUM metrology (JCGM 100:2008), Fisher Information Matrix (FIM), Cramér–Rao bounds, Expected Information Gain (EIG), Split Conformal calibration, and EnKF.",
      es: "Propagación GUM (JCGM 100:2008), matriz de información de Fisher (FIM), cotas Cramér–Rao, ganancia esperada de información (EIG), Split Conformal y filtro EnKF."
    }
  }
];

export const AUTHORIZED_DERIVATIONS = [
  {
    tier: "tier-engineer",
    level: { en: "Researchers / Engineers", es: "Investigadores / Ingenieros" },
    title: {
      en: "1. Discrete divergence preservation under contravariant Piola mapping",
      es: "1. Preservación discreta de divergencia bajo mapeo contravariante de Piola"
    },
    body: {
      en: "Let $\\Phi_K : \\hat{K} \\to K$ be a curved polynomial diffeomorphism of degree $p_{\\mathrm{geom}} \\le p_u$ with Jacobian $F_K = D\\Phi_K$ and $J_K = \\det(F_K) > 0$. Defining $H(\\mathrm{div}, K)$ velocities via the contravariant Piola transform yields:",
      es: "Sea $\\Phi_K : \\hat{K} \\to K$ un difeomorfismo polinomial curvo de grado $p_{\\mathrm{geom}} \\le p_u$ con jacobiano $F_K = D\\Phi_K$ y $J_K = \\det(F_K) > 0$. Al definir las velocidades en $H(\\mathrm{div}, K)$ mediante la transformación contravariante de Piola:"
    },
    latex: "\\mathbf{u}(x) = \\frac{1}{J_K(\\hat{x})}\\,F_K(\\hat{x})\\,\\hat{\\mathbf{u}}(\\hat{x}) \\quad\\Longrightarrow\\quad (\\nabla_x \\cdot \\mathbf{u})(x) = \\frac{1}{J_K(\\hat{x})}\\,(\\widehat{\\nabla}\\cdot\\hat{\\mathbf{u}})(\\hat{x}).",
    note: {
      en: "Because $\\nabla\\cdot V_h = Q_h$ on the reference simplex, discrete continuity yields relative $L^2$ norm $\\|\\nabla\\cdot\\mathbf{u}_h\\|_{L^2}/\\|\\nabla\\mathbf{u}_h\\|_{L^2} \\le 10^{-12}$ (reported alongside measured quadrature-point maxima in the Explorer).",
      es: "Dado que $\\nabla\\cdot V_h = Q_h$ en el elemento de referencia, la continuidad discreta produce una norma $L^2$ relativa $\\|\\nabla\\cdot\\mathbf{u}_h\\|_{L^2}/\\|\\nabla\\mathbf{u}_h\\|_{L^2} \\le 10^{-12}$ (reportada separadamente del máximo en puntos de cuadratura)."
    }
  },
  {
    tier: "tier-engineer",
    level: { en: "Researchers / Engineers", es: "Investigadores / Ingenieros" },
    title: {
      en: "2. Matrix-free Windkessel outlet elimination via Sherman–Morrison–Woodbury",
      es: "2. Eliminación matrix-free de salidas Windkessel por Sherman–Morrison–Woodbury"
    },
    body: {
      en: "With $m$ outlet ports coupled through an SPD tangent impedance matrix $Z_d \\in \\mathbb{R}^{m\\times m}$ and normal flux vectors $C = [c_1, \\dots, c_m]$, the perturbed velocity block $\\widehat{A}_{vv} + C Z_d C^T$ is inverted without adding CSR fill-in:",
      es: "Con $m$ puertos de salida acoplados por impedancia tangente SPD $Z_d \\in \\mathbb{R}^{m\\times m}$ y vectores de flujo normal $C = [c_1, \\dots, c_m]$, el bloque de velocidad $\\widehat{A}_{vv} + C Z_d C^T$ se invierte sin rellenar la matriz dispersa CSR:"
    },
    latex: "(\\widehat{A}_{vv} + C Z_d C^T)^{-1} = \\widehat{A}_{vv}^{-1} - \\widehat{A}_{vv}^{-1} C\\Big(Z_d^{-1} + C^T \\widehat{A}_{vv}^{-1} C\\Big)^{-1} C^T \\widehat{A}_{vv}^{-1}.",
    note: {
      en: "Only $m$ solves with $\\widehat{A}_{vv}^{-1}$ and an $m\\times m$ dense inverse ($m\\le 4$) are needed, keeping the Schur spectral spread in $\\kappa \\in [2.70, 2.99]$ over $R \\in [10^7, 10^{10}]\\;\\mathrm{Pa\\cdot s/m^3}$.",
      es: "Solo requiere $m$ aplicaciones de $\\widehat{A}_{vv}^{-1}$ y una inversa densa $m\\times m$ ($m\\le 4$), manteniendo $\\kappa \\in [2.70, 2.99]$ en $R \\in [10^7, 10^{10}]\\;\\mathrm{Pa\\cdot s/m^3}$."
    }
  },
  {
    tier: "",
    level: { en: "All levels", es: "Todos los niveles" },
    title: {
      en: "3. SPGR Bloch recurrence, exact Ernst angle, and five non-interchangeable normalizations",
      es: "3. Recurrencia SPGR de Bloch, ángulo de Ernst exacto y cinco normalizaciones no intercambiables"
    },
    body: {
      en: "Under ideal transverse spoiling and longitudinal relaxation $E_1 = e^{-TR/T_1}$, pre-pulse magnetization before the $(N+1)$-th RF pulse and echo signal at $TE$ satisfy:",
      es: "Bajo spoiling ideal de coherencias transversales y relajación longitudinal $E_1 = e^{-TR/T_1}$, la magnetización previa al pulso $(N+1)$-ésimo y la señal en eco $TE$ satisfacen:"
    },
    latex: "\\frac{M_z^-(N)}{M_0} = m_{\\mathrm{ss}} + (1 - m_{\\mathrm{ss}})(E_1\\cos\\alpha)^N, \\qquad \\frac{S(N)}{M_0} = \\sin\\alpha\\,e^{-TE/T_2^*}\\frac{M_z^-(N)}{M_0} \\le \\sin\\alpha\\,e^{-TE/T_2^*}.",
    note: {
      en: "In steady state ($N\\to\\infty$), $\\frac{d}{d\\alpha}\\big[\\frac{\\sin\\alpha}{1-E_1\\cos\\alpha}\\big] = 0 \\iff \\alpha_E = \\arccos(E_1) = 9.3356^\\circ$ ($TR=22\\;\\mathrm{ms}, T_1=1.65\\;\\mathrm{s}$). Dividing by $S_{\\mathrm{fresh}}(\\alpha)$ removes $\\sin\\alpha\\,e^{-TE/T_2^*}$ and explains ALETHEIA-MRI-001.",
      es: "En estado estacionario ($N\\to\\infty$), $\\alpha_E = \\arccos(E_1) = 9.3356^\\circ$ ($TR=22\\;\\mathrm{ms}, T_1=1.65\\;\\mathrm{s}$). Dividir por $S_{\\mathrm{fresca}}(\\alpha)$ elimina $\\sin\\alpha\\,e^{-TE/T_2^*}$ y explica exactamente ALETHEIA-MRI-001."
    }
  },
  {
    tier: "tier-engineer",
    level: { en: "Researchers / Engineers (R05.1 delimited)", es: "Investigadores / Ingenieros (delimitado R05.1)" },
    title: {
      en: "4. 2D Hagen–Poiseuille integral and kinematic 2× WSS counterexample",
      es: "4. Integral laminar 2D de Hagen–Poiseuille y contraejemplo cinemático 2× de WSS"
    },
    body: {
      en: "With area variable $u = 1 - r^2/R^2 \\in (0, 1]$, the 2D laminar cross-sectional mean reduces to a smooth 1D integral. In area coordinate $x = (r/R)^2 \\in [0, 1]$, the equimeasurable smooth no-slip kinematic profiles $v_1(x) = U\\sin(\\pi x)$ (annular, non-monotonic, $v_1(0)=0$) and $v_2(x) = U\\cos(\\frac{\\pi}{2}x)$ satisfy:",
      es: "Con cambio de variable de área $u = 1 - r^2/R^2 \\in (0, 1]$, el promedio laminar 2D se reduce a una integral 1D suave. En coordenada $x = (r/R)^2 \\in [0, 1]$, los perfiles cinemáticos suaves equimedibles con no deslizamiento $v_1(x) = U\\sin(\\pi x)$ (anular, no monótono, $v_1(0)=0$) y $v_2(x) = U\\cos(\\frac{\\pi}{2}x)$ satisfacen:"
    },
    latex: "\\frac{\\langle S_{\\mathrm{2D}}(z)\\rangle}{M_0} = \\sin\\alpha\\,e^{-TE/T_2^*}\\!\\left[m_{\\mathrm{ss}} + (1-m_{\\mathrm{ss}})\\int_0^1 q^{z/(2\\bar{v}TR\\,u)}\\,du\\right], \\qquad \\frac{\\mathrm{WSS}_1}{\\mathrm{WSS}_2} = \\frac{|dv_1/dx|_{x=1}}{|dv_2/dx|_{x=1}} = \\frac{\\pi}{\\pi/2} = 2.",
    note: {
      en: "R05.1 Delimitation: This non-uniqueness applies specifically to the idealized cross-sectional mean 3D-TOF operator (no radial resolution, no transverse diffusion or intravoxel dephasing, uniform $B_1^+$) on kinematic axisymmetric profiles without imposing steady Navier–Stokes.",
      es: "Delimitación R05.1: Esta no unicidad aplica específicamente al operador idealizado de señal media transversal 3D-TOF (sin resolución radial, difusión transversal ni desfase intravóxel, $B_1^+$ uniforme) sobre perfiles cinemáticos axisimétricos sin imponer Navier–Stokes estacionario."
    }
  }
];

// Reconciled 100% with ALETHEIA R05.1 (aletheia_refs_r05_1.bib)!
export const VERIFIED_REFERENCES = [
  { cite: "Bloch, F. (1946)", title: "Nuclear induction. Physical Review, 70(7–8), 460–474.", doi: "10.1103/PhysRev.70.460" },
  { cite: "Womersley, J. R. (1955)", title: "Method for the calculation of velocity, rate of flow and viscous drag in arteries when the pressure gradient is known. J. Physiol., 127(3), 553–563.", doi: "10.1113/jphysiol.1955.sp005276" },
  { cite: "Ernst, R. R. & Anderson, W. A. (1966)", title: "Application of Fourier transform spectroscopy to magnetic resonance. Rev. Sci. Instrum., 37(1), 93–102.", doi: "10.1063/1.1719961" },
  { cite: "Gao, J.-H., Holland, S. K. & Gore, J. C. (1988)", title: "Nuclear magnetic resonance signal from flowing nuclei in rapid imaging using gradient echoes. Medical Physics, 15(6), 809–814.", doi: "10.1118/1.596197" },
  { cite: "Parker, D. L., Yuan, C. & Blatter, D. D. (1991)", title: "MR angiography by multiple thin slab 3D acquisition. Magn. Reson. Med., 17(2), 434–451.", doi: "10.1002/mrm.1910170215" },
  { cite: "Blatter, D. D., Parker, D. L. & Robison, R. O. (1991)", title: "Cerebral MR angiography with multiple overlapping thin slab acquisition. Part I. Radiology, 179(3), 805–811.", doi: "10.1148/radiology.179.3.2027996" },
  { cite: "Pelc, N. J., Bernstein, M. A., Shimakawa, A. & Glover, G. H. (1991)", title: "Encoding strategies for three-direction phase-contrast MR imaging of flow. JMRI, 1(4), 405–413.", doi: "10.1002/jmri.1880010404" },
  { cite: "Insko, E. K. & Bolinger, L. (1993)", title: "Mapping of the radiofrequency field. J. Magn. Reson. A, 103(1), 82–85.", doi: "10.1006/jmra.1993.1133" },
  { cite: "Gudbjartsson, H. & Patz, S. (1995)", title: "The Rician distribution of noisy MRI data. Magn. Reson. Med., 34(6), 910–914.", doi: "10.1002/mrm.1910340618" },
  { cite: "Chaloner, K. & Verdinelli, I. (1995)", title: "Bayesian experimental design: A review. Statistical Science, 10(3), 273–304.", doi: "10.1214/ss/1177009939" },
  { cite: "Stollberger, R. & Wach, P. (1996)", title: "Imaging of the active B₁ field in vivo. Magn. Reson. Med., 35(2), 246–251.", doi: "10.1002/mrm.1910350217" },
  { cite: "Lu, H., Clingman, C., Golay, X. & van Zijl, P. C. M. (2004)", title: "Determining the longitudinal relaxation time (T₁) of blood at 3.0 Tesla. Magn. Reson. Med., 52(3), 679–682.", doi: "10.1002/mrm.20178" },
  { cite: "JCGM 100:2008 (BIPM)", title: "Evaluation of measurement data — Guide to the expression of uncertainty in measurement (GUM).", doi: "" },
  { cite: "Hariharan, P. et al. (2011) & Stewart, S. F. C. et al. (2012)", title: "Multilaboratory PIV & CFD Interlaboratory Study of the FDA Benchmark Nozzle Model (SE_exp_0500).", doi: "10.17917/C78G69" },
  { cite: "Dyverfeldt, P., Bissell, M., Barker, A. J., ..., Markl, M. (2015)", title: "4D flow cardiovascular magnetic resonance consensus statement. J. Cardiovasc. Magn. Reson., 17(1), 72.", doi: "10.1186/s12968-015-0174-5" },
  { cite: "Boudreau, M., Karakuzu, A., Cohen-Adad, J., ..., Concha, L., ..., Pasaye, E., Ramirez-Manzanares, A., ..., Stikov, N. & ISMRM Study Groups (2024)", title: "Repeat it without me: Crowdsourcing the T₁ mapping common ground via the ISMRM reproducibility challenge. Magn. Reson. Med., 92(3), 1115–1127.", doi: "10.1002/mrm.30111" }
];

export const PUBLIC_FIGURES = [
  { file: "figures/hero_aurora_vascular_render.png", cat: "cfd", version: "HYDRA v5.2", badge: { en: "Direct 3D NGSolve Render", es: "Render 3D NGSolve Directo" }, caption: { en: "3D synthetic arterial bifurcation (Robin–Woodbury) and 45% focal stenosis (Carreau–Yasuda) showing verified WSS and 29 RK4 streamlines.", es: "Bifurcación arterial sintética 3D (Robin–Woodbury) y estenosis focal 45% (Carreau–Yasuda) con WSS verificado y 29 streamlines RK4." } },
  { file: "figures/fig_hydra_fda_womersley_benchmarks.png", cat: "cfd", version: "HYDRA v5.2", badge: { en: "External PIV + Analytical", es: "PIV Externo + Analítico" }, caption: { en: "Historical fine-mesh FDA Re=500 benchmark vs 5 PIV labs (DOI 10.17917/C78G69) and 3D pulsatile Womersley verification (α=3.0).", es: "Benchmark histórico en malla fina FDA Re=500 vs 5 laboratorios PIV (DOI 10.17917/C78G69) y verificación analítica pulsátil 3D Womersley (α=3.0)." } },
  { file: "figures/fig_hydra_gp_matrix.png", cat: "cfd", version: "HYDRA II-B v4.2", badge: { en: "CPU float64", es: "CPU float64" }, caption: { en: "Complete geometry–order (g, p) matrix comparing H(div)-HDG vs MCS on a 3D curved Carreau–Yasuda pipe.", es: "Matriz completa geometría–orden (g, p) comparando H(div)-HDG frente a MCS sobre tubo curvo 3D Carreau–Yasuda." } },
  { file: "figures/fig_hydra_hp_amr.png", cat: "cfd", version: "HYDRA II-B v4.2", badge: { en: "Goal-Oriented AMR", es: "AMR Orientado a Metas" }, caption: { en: "Mixed hp-AMR refinement driven by adjoint error indicators on curved synthetic vessels.", es: "Refinamiento adaptativo mixto hp-AMR orientado a metas en geometrías vasculares curvas." } },
  { file: "figures/fig_atlas_f2_rom_antidiscard.png", cat: "cfd", version: "AION-02 v5.1", badge: { en: "Multifidelity ROM", es: "ROM Multifidelidad" }, caption: { en: "Out-of-sample multifidelity F2 ROM accuracy and anti-discard verification on physical PDE solutions.", es: "ROM multifidelidad F2 independiente fuera de muestra y verificación anti-descarte sobre soluciones físicas reales." } },
  { file: "figures/fig_atlas_llr_adjoint_refinement.png", cat: "cfd", version: "AION-02 v5.1", badge: { en: "LLR Adjoint", es: "Adjunto LLR" }, caption: { en: "Discriminative log-likelihood ratio (LLR) adjoint driving real FEM mesh refinement.", es: "Adjunto discriminativo de razón de verosimilitud logarítmica (LLR) con refinamiento real de malla FEM." } },
  { file: "figures/fig_aletheia_01_mri001_reconciliation.png", cat: "mri", version: "ALETHEIA R05.1", badge: { en: "Open Forensic Audit", es: "Auditoría Forense Abierta" }, caption: { en: "Exact quantitative reconciliation of ALETHEIA-MRI-001 (0.0000 reproduction error) and 2D Poiseuille vs 1D plug-flow sign reversal.", es: "Reconciliación cuantitativa exacta de ALETHEIA-MRI-001 (reproducción 0.0000) y cambio de signo 2D Poiseuille vs 1D pistón." } },
  { file: "figures/fig_aletheia_02_3methods_and_pulse_discreteness.png", cat: "mri", version: "ALETHEIA R05.1", badge: { en: "3 Independent Methods", es: "3 Métodos Independientes" }, caption: { en: "Cross-method Bloch–TOF verification (analytic, discrete recurrence, 3D ODE RK45; max diff < 1.62×10⁻¹³) and RF arrival phase averaging.", es: "Verificación cruzada Bloch–TOF en 3 implementaciones independientes (< 1.62×10⁻¹³) y promediado discreto de fase RF." } },
  { file: "figures/fig_aletheia_03_2d_poiseuille_radial_and_axial.png", cat: "mri", version: "ALETHEIA R05.1", badge: { en: "2D Laminar Physics", es: "Física 2D Laminar" }, caption: { en: "Saturated near-wall annulus in 2D Hagen–Poiseuille flow (D=3 mm, 3T) and axial saturation profiles.", es: "Formación de corona parietal saturada en flujo laminar 2D Hagen–Poiseuille (D=3 mm, 3T) y perfiles axiales." } },
  { file: "figures/fig_aletheia_04_fa_nonmonotonicity_ernst_map.png", cat: "mri", version: "ALETHEIA R05.1", badge: { en: "Frozen Pre-Scan Prediction", es: "Predicción Congelada 3T" }, caption: { en: "Flip-angle non-monotonicity α*(z, Q) and signal-inversion boundary above the stationary Ernst angle (9.34°).", es: "No monotonía en ángulo de excitación α*(z, Q) y frontera de inversión respecto al ángulo de Ernst (9.34°)." } },
  { file: "figures/fig_aletheia_05_gum_uncertainty_and_sensitivity.png", cat: "mri", version: "ALETHEIA R05.1", badge: { en: "GUM Metrology", es: "Metrología GUM" }, caption: { en: "GUM uncertainty budget (JCGM 100:2008): unmapped B₁⁺ (±8%) accounts for 65.7% of variance at Q=15 mL/min.", es: "Presupuesto de incertidumbre GUM (JCGM 100:2008): B₁⁺ sin mapear (±8%) explica 65.7% de la varianza a Q=15 mL/min." } },
  { file: "figures/fig_aletheia_06_identifiability_fim_and_wss_counterexample.png", cat: "mri", version: "ALETHEIA R05.1", badge: { en: "Kinematic Counterexample", es: "Contraejemplo Cinemático" }, caption: { en: "2× WSS kinematic counterexample under idealized mean 3D-TOF (R05.1 delimited) and synthetic EIG/min ranking.", es: "Contraejemplo cinemático 2× de WSS bajo 3D-TOF medio idealizado (delimitado R05.1) y ranking sintético EIG/min." } },
  { file: "figures/fig_aletheia_07_3level_phantom_circuit.png", cat: "mri", version: "ALETHEIA R05.1", badge: { en: "Proposed 3T Pilot", es: "Protocolo 3T Propuesto" }, caption: { en: "Proposed 3T flow-phantom circuit setup (subject to institutional MRI safety review prior to any scan) and staged validation architecture (Level A ≈ 42 min, B ≈ 58 min, C ≈ 50 min).", es: "Diseño propuesto de circuito hidráulico en fantoma 3T (sujeto a revisión institucional de seguridad en RM antes de cualquier escaneo) y arquitectura escalonada (Nivel A ≈ 42 min, B ≈ 58 min, C ≈ 50 min)." } },
  { file: "figures/fig_bloch3d_streamlines_vs_reduced.png", cat: "mri", version: "HYDRA II-C v4.3", badge: { en: "CFD–Bloch Coupling", es: "Acoplamiento CFD–Bloch" }, caption: { en: "Lagrangian 3D magnetization transport integrated along real CFD streamlines compared against reduced parabolic models.", es: "Transporte lagrangiano 3D de magnetización sobre líneas de corriente CFD reales frente a aproximación reducida." } },
  { file: "figures/fig_aion02_closed_loop_aegis.png", cat: "zoe", version: "AION-02 v5.1", badge: { en: "3D CFD Closed Loop", es: "Lazo Cerrado CFD 3D" }, caption: { en: "Closed-loop multifidelity Bayesian reweighting on real 3D CFD plant outputs and rule-based AEGIS abstention bounds.", es: "Lazo cerrado multifidelidad sobre planta CFD 3D real: reponderación sin doble conteo y reglas de abstención AEGIS." } },
  { file: "figures/fig_zoe_selective_risk_coverage.png", cat: "zoe", version: "AION-02 v5.1", badge: { en: "Selective Risk", es: "Riesgo Selectivo" }, caption: { en: "Selective risk vs abstention rate and Clopper–Pearson calibrated coverage on frozen synthetic cohort (N=100 ID + 20 OOD).", es: "Riesgo selectivo vs abstención y cobertura Clopper–Pearson en cohorte sintética congelada (N=100 ID + 20 OOD)." } },
  { file: "figures/fig_zoe_evolve_surrogate_conformal_ood.png", cat: "zoe", version: "ZOE-EVOLVE v5.3", badge: { en: "Pure CPU 1.28 ms", es: "CPU Puro 1.28 ms" }, caption: { en: "Pure-CPU surrogate (142.9 MiB), marginal Split Conformal coverage (88.3%–90.7%), and OOD sensitivity diagnostics.", es: "Surrogate CPU puro (142.9 MiB), cobertura Split Conformal marginal (88.3%–90.7%) y diagnóstico OOD." } },
  { file: "figures/fig_zoe_evolve_longitudinal_enkf.png", cat: "zoe", version: "ZOE-EVOLVE v5.3", badge: { en: "Synthetic Longitudinal", es: "Sintético Longitudinal" }, caption: { en: "Synthetic ODE + EnKF longitudinal stenosis tracking (-63.6% forecast error vs persistence; clinical validation pending).", es: "Seguimiento longitudinal sintético ODE + EnKF (-63.6% error futuro; validación clínica longitudinal pendiente)." } }
];

export const FAILURES_AND_LIMITS = [
  { id: "FAIL-01", badge: "badge-verified", status: { en: "FIXED (R05.1)", es: "CORREGIDO (R05.1)" }, claim: { en: "Table 2.1 R04 violated S/M₀ ≤ sin α (0.6224 at 12°)", es: "Tabla 2.1 R04 violaba S/M₀ ≤ sin α (0.6224 a 12°)" }, evidence: { en: "Code output S_2D/S_fresh = ⟨M_z⁻⟩/M₀ while text labeled it S_1D/M₀ omitting e^(-TE/T2*). R05.1 also fixed 0.1301 → 0.153879 and parker1991 DOI.", es: "El código calculó S_2D/S_fresca = ⟨M_z⁻⟩/M₀ y el texto lo etiquetó como S_1D/M₀ omitiendo e^(-TE/T2*). R05.1 corrigió también 0.1301 → 0.153879 y el DOI de parker1991." }, action: { en: "5 explicit normalizations, 3-method verifier (< 1.62×10⁻¹³), and reconciled R05.1 bibliography.", es: "5 normalizaciones explícitas, verificador en 3 métodos (< 1.62×10⁻¹³) y bibliografía R05.1 reconciliada." } },
  { id: "FAIL-02", badge: "badge-verified", status: { en: "FIXED (S0.1)", es: "CORREGIDO (S0.1)" }, claim: { en: "Superparametric meshes (p_geom = 3 > p_u = 2) on curved vessels", es: "Mallas superparamétricas (p_geom = 3 > p_u = 2) en curvas" }, evidence: { en: "Introduced spurious +251.6 Pa pressure jump and degraded curved-pipe MMS convergence.", es: "Introducían salto espurio de presión (+251.6 Pa) y degradaban convergencia MMS." }, action: { en: "Mandatory isoparametric guard p_geom ≤ p_u in mesh_io.py & HDGFlowSolver (raises ValueError).", es: "Guardia obligatoria p_geom ≤ p_u en mesh_io.py y HDGFlowSolver (lanza ValueError)." } },
  { id: "FAIL-03", badge: "badge-limit", status: { en: "RETIRED", es: "DESCARTADO" }, claim: { en: "Vertex-star multigrid smoother patches in 3D p=3", es: "Suavizador multigrid por parches vertex-star en 3D p=3" }, evidence: { en: "Consumed 6.11× more RAM and 50.9 s build time, violating the ≤ 3.5 GiB workstation budget.", es: "Consumió 6.11× más RAM y 50.9 s de armado, excediendo el presupuesto local." }, action: { en: "Permanently banned; replaced by Ruiz-equilibrated fp32 edge-patch smoother (-50% RAM).", es: "Prohibido permanentemente; sustituido por edge-patch equilibrado fp32 (-50% RAM)." } },
  { id: "FAIL-04", badge: "badge-limit", status: { en: "OPEN LIMIT", es: "LÍMITE ABIERTO" }, claim: { en: "Spatial WSS convergence on complex curved vessels within ≤ 3.5 GiB", es: "Convergencia espacial de WSS en arterias curvas bajo ≤ 3.5 GiB" }, evidence: { en: "ΔP converges (≤ 2.33%), whereas PU-DWR WSS error remains 5.25%–5.74% (> 5%).", es: "ΔP converge (≤ 2.33%), pero el error PU-DWR en WSS permanece en 5.25%–5.74% (> 5%)." }, action: { en: "Recorded as HONEST_LIMIT; blocks automatic WSS promotion in ZOE–AEGIS.", es: "Registrado como HONEST_LIMIT; bloquea promoción automática de WSS en ZOE–AEGIS." } },
  { id: "FAIL-05", badge: "badge-hypothesis", status: { en: "REFUTED → TEST", es: "REFUTADA → PRUEBA" }, claim: { en: "Assumed global monotonicity of S(z)/M₀ with respect to flip angle α", es: "Supuesta monotonía global de S(z)/M₀ respecto a α" }, evidence: { en: "At Q=45 mL/min, z=17.5 mm: α* = 20.8° ⇒ S(20°)=0.1845 > S(30°)=0.1616 > S(12°)=0.153879.", es: "A Q=45 mL/min y z=17.5 mm: α* = 20.8° ⇒ S(20°)=0.1845 > S(30°)=0.1616 > S(12°)=0.153879." }, action: { en: "Converted into falsifiable frozen-prior-to-acquisition hypothesis H₂ for 3T Pilot Level B.", es: "Convertida en hipótesis falsable congelada pre-adquisición H₂ del Nivel B en 3T." } },
  { id: "FAIL-06", badge: "badge-hypothesis", status: { en: "DELIMITED (R05.1)", es: "DELIMITADA (R05.1)" }, claim: { en: "Direct WSS inference from cross-sectionally averaged 3D-TOF signal", es: "Inferencia directa de WSS desde señal promedio 3D-TOF" }, evidence: { en: "Exact kinematic counterexample v₁(x)=U sin(πx) vs v₂(x)=U cos(πx/2) (no Navier–Stokes imposed; v₁(0)=0 annular) gives identical Q & idealized mean TOF with 2× WSS.", es: "Contraejemplo cinemático exacto v₁(x)=U sin(πx) vs v₂(x)=U cos(πx/2) (sin Navier–Stokes; v₁(0)=0 anular) produce igual Q y señal media idealizada con 2× WSS." }, action: { en: "All claims of estimating WSS from mean 3D-TOF without radial resolution or physical constraints withdrawn.", es: "Retirada toda afirmación de inferir WSS desde 3D-TOF medio sin resolución radial o restricciones físicas." } },
  { id: "FAIL-07", badge: "badge-verified", status: { en: "RETIRED", es: "RETIRADO" }, claim: { en: "Universal 5% L² threshold for declaring non-identifiability", es: "Umbral universal del 5% en norma L² para no identificabilidad" }, evidence: { en: "Arbitrarily sensitive to ROI geometry, slab depth z, normalization, and scanner SNR.", es: "Depende arbitrariamente de la ROI, profundidad z, normalización y SNR del escáner." }, action: { en: "Replaced by full-covariance GLS Mahalanobis distance, FIM, and Cramér–Rao bounds.", es: "Sustituido por distancia de Mahalanobis bajo covarianza completa GLS, FIM y cotas Cramér–Rao." } },
  { id: "FAIL-08", badge: "badge-verified", status: { en: "FIXED (v1.0)", es: "CORREGIDO (v1.0)" }, claim: { en: "Permissive metadata checks, silent WSS fallback_mean, IEEE-754 0*NaN face accumulation, and favorable default residuals", es: "Validadores permisivos, fallback_mean silencioso en WSS, propagación IEEE-754 0*NaN y residuos por defecto favorables" }, evidence: { en: "Independent audits detected fallback_mean imputation, p−min(p) mislabeling, 1e-11 default residual fallback, and 0.0*NaN poisoning risk during face-to-vertex WSS accumulation.", es: "Auditorías independientes detectaron imputación fallback_mean, etiqueta p−min(p), residuo por defecto 1e-11 y riesgo de propagación 0.0*NaN al acumular WSS por cara." }, action: { en: "Resolved in Release 1.0: index-filtered NaN-safe WSS accumulation with regression test, valid_mask/null, true outlet p reference, direct FDA PIV + symmetry-discrepancy audit, and fail-closed gates.", es: "Corregido en Versión 1.0: acumulación WSS por índice libre de propagación NaN con test de regresión, valid_mask/null, referencia real en salida, auditoría FDA directa y bloqueo fail-closed." } },
  { id: "FAIL-09", badge: "badge-verified", status: { en: "FIXED (S0.3)", es: "CORREGIDO (S0.3)" }, claim: { en: "Vacuous backflow test with backflow_area_pct = 0.0%", es: "Prueba de reflujo trivial donde backflow_area_pct = 0.0%" }, evidence: { en: "Insufficient adverse dipole never produced reverse flow, leaving β=1 untested.", es: "Dipolo insuficiente nunca generaba reflujo real, dejando β=1 sin prueba real." }, action: { en: "Mandatory gate assert backflow_area_pct >= 15% verifying non-negative discrete backflow dissipation.", es: "Compuerta obligatoria assert backflow_area_pct >= 15% verificando disipación discreta no negativa." } },
  { id: "FAIL-10", badge: "badge-limit", status: { en: "ACTIVE BLOCK", es: "BLOQUEO ACTIVO" }, claim: { en: "Public release of un-defaced human MRI slices or clinical-readiness claims", es: "Divulgación pública de RM humana sin defacing o afirmación clínica" }, evidence: { en: "Privacy audit identified visible craniofacial profile in a legacy sagittal T1-MPRAGE slice; 0 physical 3T scans conducted.", es: "La auditoría de privacidad detectó perfil craneofacial visible en un corte sagital T1-MPRAGE histórico; 0 adquisiciones físicas 3T realizadas." }, action: { en: "Zero raw medical files or human imaging slices in the public bundle; clinical_ready = false permanent until independent experimental & regulatory validation.", es: "Cero archivos médicos crudos ni imágenes humanas en el portal público; clinical_ready = false permanente." } }
];

export const OPEN_RESEARCH_PROBLEMS = [
  {
    code: "OPEN-01",
    title: { en: "Formal separation of observational non-identifiability, model misspecification, and PDE error", es: "Separación formal entre imposibilidad observacional, defecto de modelo y error numérico" },
    question: { en: "How can an inverse solver distinguish whether hemodynamic ambiguity stems from intrinsic imaging physics (unresolvable by mesh refinement) versus finite-element discretization error or constitutive misspecification?", es: "¿Cómo distinguir rigurosamente cuándo una discrepancia en inferencia hemodinámica proviene de ambigüedad física intrínseca de la imagen (irresoluble refinando la malla) frente a error de discretización o sesgo constitutivo?" },
    status: { en: "Active theoretical research question.", es: "Pregunta de investigación teórica en curso." }
  },
  {
    code: "OPEN-02",
    title: { en: "Goal-oriented adjoint coupling (DWR) under multiport distal impedance boundaries", es: "Acoplamiento entre adjuntos orientados a metas (DWR) y fronteras con impedancias multipuerto" },
    question: { en: "Which cross-coupling dual terms must be preserved in the discrete adjoint operator when multiple vascular outlets are implicitly coupled via 0D Windkessel networks?", es: "¿Qué términos cruzados duales deben conservarse en el operador adjunto discreto cuando las salidas vasculares se acoplan implícitamente mediante redes 0D Windkessel?" },
    status: { en: "Active numerical verification question.", es: "Línea activa de verificación numérica en dominios curvos." }
  },
  {
    code: "OPEN-03",
    title: { en: "Selective-risk bounds under multimodal posterior mixtures", es: "Cotas de riesgo selectivo y abstención bajo mezclas posteriores multimodales" },
    question: { en: "What finite-sample criteria reliably control misclassification risk when competing hemodynamic hypotheses produce multimodal posteriors where centroid separation fails?", es: "¿Qué criterios de muestra finita controlan el riesgo cuando hipótesis hemodinámicas rivales generan posteriores multimodales donde la distancia entre centroides falla?" },
    status: { en: "Open research frontier in uncertainty quantification.", es: "Frontera abierta en cuantificación de incertidumbre." }
  },
  {
    code: "OPEN-04",
    title: { en: "Algebraic Jacobian positivity certification on curved P₂ tetrahedral meshes", es: "Certificación algebraica de positividad del jacobiano en mallas tetraédricas curvas P₂" },
    question: { en: "How can local curved-element inversions missed by standard Gauss quadrature rules be certified algebraically (e.g., via Bézier–Bernstein polynomial bounds) at low memory cost?", es: "¿Cómo detectar inversiones locales de elementos curvos inadvertidas en puntos de cuadratura estándar mediante cotas polinomiales (p. ej. bases de Bézier–Bernstein) con bajo costo de memoria?" },
    status: { en: "Open methodological problem for high-order curved meshing.", es: "Problema metodológico abierto en mallado curvo de alto orden." }
  }
];

export const P0_AUDIT_RESOLUTIONS = [
  { id: "A-01", topic: { en: "FDA Nozzle Direct PIV & Pressure Sampling Interpretation", es: "Boquilla FDA: Interpretación PIV Directa y Presión Eje vs. Pared" }, fix: { en: "Directly evaluates THIS coarse interactive mesh (ne=1,734) against the 5-lab U.S. FDA OSEL PIV ensemble (DOI 10.17917/C78G69): centerline NRMSE = 12.059%, 4/13 stations within 2σ, and explicitly distinguishes near-axis CFD ΔP (314.23 Pa at r ≈ 0.15 mm) from experimental wall-pressure tap measurements (348.91 ± 72.24 Pa). Separate historical fine mesh (ne=5,636, 3.929% NRMSE) is reported distinctly.", es: "Evalúa directamente ESTA malla interactiva gruesa (ne=1,734) contra los 5 laboratorios PIV FDA (DOI 10.17917/C78G69): NRMSE axial = 12.059%, 4/13 estaciones en 2σ, y distingue explícitamente ΔP CFD muestreada cerca del eje (314.23 Pa en r ≈ 0.15 mm) frente a las tomas experimentales de presión en pared (348.91 ± 72.24 Pa). La referencia histórica fina (ne=5,636, NRMSE 3.929%) se reporta por separado." } },
  { id: "A-02", topic: { en: "FDA 90° Sector Symmetry & Axial Bounds", es: "Sector FDA 90°, Discrepancia de Simetría y Coordenadas Axiales" }, fix: { en: "Enforces strong u·n=0 normal leakage on sector planes (RMS = 0.00e+00 m/s) and reconciles axial bounds z ∈ [-88.0, +65.0] mm, while explicitly disclosing the sampled symmetry-plane axial velocity discrepancy of 1.192509 (swirl ratio 0.032095) and stating that axisymmetry is NOT demonstrated on this coarse unstructured mesh.", es: "Impone fuga normal fuerte u·n=0 en planos del sector (RMS = 0.00e+00 m/s) y reconcilia z ∈ [-88.0, +65.0] mm, declarando explícitamente la discrepancia muestreada de velocidad axial entre planos de simetría de 1.192509 (swirl 0.032095) y que no se demuestra axisimetría en esta malla gruesa no estructurada." } },
  { id: "A-03", topic: { en: "WSS Zero Silent Imputation & NaN-Safe Accumulation", es: "WSS sin Imputación Silenciosa y Acumulación Segura ante NaN" }, fix: { en: "Removed fallback_mean completely, fixed the IEEE-754 0.0*NaN face-to-vertex accumulation bug via index-filtered valid-face aggregation (verified by regression test), and exported valid_mask, coverage %, and neutral-gray rendering for null vertices.", es: "Eliminado fallback_mean por completo, corregido el riesgo IEEE-754 0.0*NaN al acumular caras inválidas mediante filtrado previo por índice (con prueba de regresión), exportando valid_mask, % de cobertura y gris neutro WebGL para nodos null." } },
  { id: "A-04", topic: { en: "Physical Outlet Pressure Reference", es: "Referencia Física de Presión en Salida" }, fix: { en: "Replaced p − min(p) with exact area-weighted outlet mean pressure reference p − p̄_outlet computed via metrics.sample_boundary_mean_pressure_pa().", es: "Sustituido p − min(p) por la presión media ponderada por área en las salidas p − p̄_salida calculada vía metrics.sample_boundary_mean_pressure_pa()." } },
  { id: "A-05", topic: { en: "Precision Pipeline Differentiation", es: "Diferenciación del Pipeline de Precisión" }, fix: { en: "Explicitly separates IEEE 754 float64 FEM solve, interior WSS / H1(1) surface projection, rounded ASCII JSON serialization, and WebGL Float32Array display buffers.", es: "Separa explícitamente solución FEM float64, proyección WSS interior / H1(1), redondeo ASCII JSON y buffers Float32Array de WebGL." } },
  { id: "A-06", topic: { en: "Fail-Closed Telemetry Gates", es: "Compuertas de Telemetría Fail-Closed" }, fix: { en: "Removed all favorable default residuals (e.g. 1e-11 fallback); aborts export and blocks UI on any missing, non-finite, or out-of-gate residual, conservation, or det(J) check.", es: "Eliminados residuos predeterminados favorables (p. ej. 1e-11); aborta exportación y bloquea UI ante cualquier métrica ausente, no finita o fuera de compuerta." } },
  { id: "A-07", topic: { en: "L² Divergence vs Pointwise Max", es: "Norma L² de Divergencia vs Máximo Puntual" }, fix: { en: "Relabeled div_u_L2_relative strictly as integrated relative L² norm and added separate measured quadrature-point maximum |∇·u_h| [s⁻¹].", es: "Reetiquetado div_u_L2_relative estrictamente como norma L² relativa integrada y añadido el máximo medido en puntos de cuadratura |∇·u_h| [s⁻¹]." } },
  { id: "A-08", topic: { en: "True OS Peak Memory Measurement", es: "Medición Real de Memoria Pico" }, fix: { en: "Reports true OS-tracked peak working set (windows_psutil_peak_wset / POSIX ru_maxrss) separately from end-of-process RSS.", es: "Reporta el pico real del sistema operativo (windows_psutil_peak_wset / POSIX ru_maxrss) separado del RSS al finalizar el proceso." } },
  { id: "A-09", topic: { en: "ALETHEIA R05.1 Reconciliation & MRI Safety Wording", es: "Reconciliación ALETHEIA R05.1 y Lenguaje de Seguridad en RM" }, fix: { en: "Reconciled parker1991 DOI (10.1002/mrm.1910170215), official boudreau2024 authors, exact 0.153879 signal, Level A ≈ 42 min, frozen-prior-to-acquisition wording, GLS covariance, kinematic WSS delimitation, and removed unverified MRI safety certification claims (phantom described strictly as a proposed setup subject to institutional MRI safety review).", es: "Reconciliados DOI parker1991 (10.1002/mrm.1910170215), autores oficiales boudreau2024, señal 0.153879, Nivel A ≈ 42 min, predicciones congeladas pre-adquisición, covarianza GLS, delimitación cinemática WSS y retirada de afirmaciones no verificadas de certificación en RM (fantoma propuesto sujeto a revisión institucional de seguridad en RM)." } },
  { id: "A-10", topic: { en: "Overclaiming Language Purge", es: "Purga de Lenguaje Sobredimensionado" }, fix: { en: "Replaced unqualified abstention, exact-field, clinical-tier, and unconditional stability claims with scope-accurate technical statements.", es: "Sustituidas afirmaciones absolutas sobre abstención, campos exactos o garantías incondicionales por formulaciones acotadas al alcance demostrado." } }
];

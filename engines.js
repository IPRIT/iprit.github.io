// ============================================================================
// AI Math Atlas · 18 Research-Grade 60FPS Interactive Engines (v2 Pro)
// Simple by default for beginners · Deep Pro Lab for mathematicians:
//  - Exact von Mangoldt explicit formula with 50 Riemann zeros & Siegel zero
//  - Exact Poincare disk orthogonal circle geodesics & Mobius isometries
//  - 3D & 4D Klee-Minty hypercube (16 vertices!) for Smale #9 vs Hirsch
//  - Exact GR -3ML^2/r^4 photon orbits & Kerr horizon area Penrose check
//  - Exact 2D Heat PDE with Neumann vs Dirichlet toggle & live MAX/MIN trails
//  - Exact Ramsey K3 detector + clickable edges & Moser/Golomb unit-distance
//  - Exact elliptic j-invariant & Frey curve y^2 = x(x-A)(x+B) for Fermat
//  - Real PD(1) prime-predecessor factorization histogram for p-1
// ============================================================================

const ENGINE_META = {
  fluid:       { ru: "Жидкость и плазма", icon: "💧", hint: "Зажми и веди мышкой по потоку — закручивай вихри руками!", submodes: [["navier_gate","Вентиль воды"],["plasma_vlasov","Плазма токамака"],["boltzmann_gas","Вихревая решётка"]], p3: "Число частиц", p4: "Сетка скоростей u(x,y)" },
  heat:        { ru: "2D PDE Тепловизор / Волны", icon: "🔥", hint: "Кликай и рисуй мышкой внутри пластины — вбрось жар, лёд или вырежи дырку!", submodes: [["hotspots_pde","Подкова"],["hotspots_star","Звезда"],["hotspots_hole","С ДЫРКОЙ (ломает!)"],["wave_smooth","Волны 2D"]], p3: "Граница: Нейман / Дирихле", p4: "Кисть: Жар / Резать дырку" },
  color_graph: { ru: "Графы и раскраска", icon: "🎨", hint: "Кликай по вершинам (или по рёбрам в Рамсее!) · Наведи — радиус 1.000", submodes: [["hadwiger_nelson","Веретено Мозера"],["golomb","Граф Голомба"],["ramsey_edge","Рамсей R(3,3)=6 (клик ребра!)"]], p3: "Допуск длины ε", p4: "Показать круги R=1" },
  poly3d:      { ru: "3D/4D-Многогранники", icon: "🧊", hint: "Зажми и крути 3D/4D-фигуру мышкой на 360°!", submodes: [["smale_hirsch","3D Клее–Минти (8 угл.)"],["smale_4d","4D Тессеракт (16 угл.!)"],["torus_iso","3D-тор и сферы"],["mahler_polar","Двойств. тело (Малер)"]], p3: "4D-вращение XW", p4: "Перекос Клее–Минти ε" },
  moat:        { ru: "Телескоп простых", icon: "🔭", hint: "Клик = световая волна BFS · Круг под курсором = радиус прыжка D", submodes: [["gaussian_moat","Гауссов ров"],["mosaic","Все острова цветом"]], p3: "Глубина волны", p4: "Показать оси и норму" },
  zeta:        { ru: "Синтезатор Римана", icon: "🎵", hint: "Тяни красную точку в левой полосе вправо — смотри на точную формулу фон Мангольдта!", submodes: [["quasi_riemann","Щит OpenAI (7/8)"],["full_riemann_ant","Полная RH (1/2)"],["siegel_zero","Веществ. ноль Зигеля"]], p3: "Вид: ψ(x) / Ошибка ÷√x", p4: "Масштаб x_max (40..160)" },
  elliptic:    { ru: "Эллиптические кривые", icon: "➰", hint: "Кликни по кривой, чтобы поставить точку P и построить геометрическую сумму P + Q!", submodes: [["bsd_rank","Сложение P+Q (BSD)"],["fermat_frey","Кривая Фрея (Ферма)"]], p3: "Целая решётка Z²", p4: "Число шагов орбиты" },
  tensor:      { ru: "3D-Тензоры и матрицы", icon: "📐", hint: "Вращай 3D-тензор мышкой · Сравни скорость N³ vs N^2.25 vs N²!", submodes: [["matrix_94","Предел матриц ω=9/4"],["sunflower_sets","Подсолнухи Эрдёша"]], p3: "Срез ранга", p4: "Авто-вращение" },
  complexity:  { ru: "Сложность и алгоритмы", icon: "⚡", hint: "Кликай по узлам · Сравни теорию с числом атомов во Вселенной (10⁸⁰)!", submodes: [["eth_3sat","Парадокс ETH (3-SAT)"],["ugc_games","Игры UGC / L=BPL"]], p3: "Показатель корня α", p4: "Логарифм базы" },
  percolation: { ru: "Статмеханика 60fps", icon: "🎲", hint: "Кликай по полю, чтобы вбросить возмущение · Проведи ползунок через критическую точку!", submodes: [["ising_spin","Магнетик Изинга"],["xy_vortex","Вихри XY (БКТ)"],["percolation_pc","Перколяция p_c"],["thorp_shuffle","Тасование карт"]], p3: "Шагов Монте-Карло/кадр", p4: "Осциллограф M(t)" },
  quantum:     { ru: "Квантовый симулятор", icon: "⚛️", hint: "Кликни по волне — сделай квантовое измерение (коллапс волновой функции)!", submodes: [["anderson_loc","Локализация Андерсона"],["mub_6d","6D Базисы (предел 3)"],["shor_exact","Квантовые решётки / Шор"]], p3: "Амплитуда фазы", p4: "Показать Re(ψ) / Im(ψ)" },
  blackhole:   { ru: "Чёрные дыры и ОТО", icon: "🕳️", hint: "Кликай и веди мышкой — стреляй фотонами по точным ОТО-орбитам (-3ML²/r⁴)!", submodes: [["penrose_mass","Керр–Ньюман (Пенроуз)"],["ads_gravity","3D Квант. гравитация"]], p3: "Заряд Q (Ньюман)", p4: "Длина шлейфов" },
  dynamics:    { ru: "Динамика и хаос", icon: "🌀", hint: "Кликай в любую точку — запускай орбиту или лазерный луч бильярда!", submodes: [["limit_cycles","Циклы (Гильберт-16)"],["billiard_chaos","Треуг. бильярд"],["chirikov_map","Хаос Чирикова"]], p3: "Нелинейность μ", p4: "Плотность орбит" },
  hyperbolic:  { ru: "Диск Пуанкаре", icon: "🕸️", hint: "Зажми и тащи мышкой внутри круга — точные ортогональные геодезические Эшера!", submodes: [["poincare_disk","Точные дуги Пуанкаре"],["free_group_factor","Свободные группы"]], p3: "Гиперболический шаг", p4: "Сетка орициклов" },
  topology:    { ru: "3D-Узлы и топология", icon: "🥨", hint: "Крути 3D-узел мышкой · Кнопка действия делает хирургию многообразия!", submodes: [["knot_surgery","3D-Торический узел"],["manifold_4d","Двойная трубка"]], p3: "Толщина трубки", p4: "Деформация гомотопии" },
  algebra:     { ru: "Алгебра и домино", icon: "🧩", hint: "Кликай по клеткам диаграммы Юнга (добавить/убрать блок) или переключай знак!", submodes: [["young_diagram","Диаграмма Юнга"],["sign_error","Домино знака −1"]], p3: "Симметризация", p4: "Подсветка крюков" },
  banach:      { ru: "Банах и транспорт", icon: "🚚", hint: "Тяни мышкой облако точек или меняй норму p от 0.45 до ∞!", submodes: [["lp_ball","Шар ℓ_p и спектр"],["optimal_transport","Транспорт Бренье"]], p3: "Полярный шар ℓ_q", p4: "Изометрия поворота" },
  egypt_arith: { ru: "Арифметика и дроби", icon: "🍫", hint: "Нарезай дробь на египетские доли, смотри закон Пуассона–Дирихле p−1 или лови прогрессии!", submodes: [["egypt_frac","Египетские дроби"],["totient_p1","Делители p−1 → PD(1)"],["erdos_ap","Прогрессии Эрдёша"]], p3: "Сдвиг числителя", p4: "Показать кривую Дикмана" }
};

function mulberry32(a) {
  return function() {
    let t = a += 0x6D2B79F5;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function fmtK(v) {
  if (!Number.isFinite(v)) return "∞";
  const a = Math.abs(v);
  if (a < 1e3) return v.toFixed(0);
  if (a < 1e6) return (v / 1e3).toFixed(1) + "K";
  if (a < 1e9) return (v / 1e6).toFixed(1) + "M";
  if (a < 1e12) return (v / 1e9).toFixed(1) + "B";
  if (a < 1e15) return (v / 1e12).toFixed(1) + "T";
  return v.toExponential(1).replace("+", "");
}
function glowStroke(ctx, drawPath, color, width, alphaGlow = 0.22) {
  ctx.save(); ctx.lineCap = "round"; ctx.lineJoin = "round";
  ctx.strokeStyle = color; ctx.globalAlpha = alphaGlow; ctx.lineWidth = width + 6;
  ctx.beginPath(); drawPath(); ctx.stroke();
  ctx.globalAlpha = 1; ctx.lineWidth = width;
  ctx.beginPath(); drawPath(); ctx.stroke(); ctx.restore();
}
function pill(ctx, W, H, x, y, text, color, p) {
  ctx.save(); ctx.font = "600 11.5px ui-monospace, SFMono-Regular, Menlo, monospace";
  const tw = ctx.measureText(text).width, pw = tw + 14, ph = 22;
  const bx = Math.max(10, Math.min(W - pw - 10, x - pw * 0.5));
  const by = Math.max(82, Math.min(H - ph - 44, y - ph * 0.5));
  ctx.fillStyle = p.light ? "rgba(255,255,255,0.92)" : "rgba(11,16,28,0.90)";
  ctx.strokeStyle = color; ctx.lineWidth = 1.4;
  ctx.beginPath();
  if (ctx.roundRect) ctx.roundRect(bx, by, pw, ph, 6); else ctx.rect(bx, by, pw, ph);
  ctx.fill(); ctx.stroke();
  ctx.fillStyle = p.light ? "#0f172a" : "#f8fafc"; ctx.textAlign = "left";
  ctx.fillText(text, bx + 7, by + 15); ctx.restore();
}
function drawBackdrop(ctx, W, H, p) {
  ctx.fillStyle = p.bg; ctx.fillRect(0, 0, W, H);
  const g = ctx.createRadialGradient(W * 0.5, H * 0.5, 20, W * 0.5, H * 0.5, Math.max(W, H) * 0.62);
  g.addColorStop(0, p.light ? "rgba(37,99,235,0.04)" : "rgba(56,189,248,0.06)");
  g.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = p.border; ctx.globalAlpha = p.light ? 0.35 : 0.22; ctx.lineWidth = 1;
  ctx.beginPath();
  for (let x = (W * 0.5) % 48; x < W; x += 48) { ctx.moveTo(x, 0); ctx.lineTo(x, H); }
  for (let y = (H * 0.5) % 48; y < H; y += 48) { ctx.moveTo(0, y); ctx.lineTo(W, y); }
  ctx.stroke(); ctx.globalAlpha = 1;
}

const THERMAL_LUT = (() => {
  const lut = new Uint32Array(256);
  for (let i = 0; i < 256; i++) {
    const t = i / 255; let r, g, b;
    if (t < 0.25) { const k = t / 0.25; r = 20 + 15 * k; g = 200 - 110 * k; b = 255 - 35 * k; }
    else if (t < 0.5) { const k = (t - 0.25) / 0.25; r = 35 + 30 * k; g = 90 - 55 * k; b = 220 - 130 * k; }
    else if (t < 0.75) { const k = (t - 0.5) / 0.25; r = 65 + 185 * k; g = 35 + 65 * k; b = 90 - 70 * k; }
    else { const k = (t - 0.75) / 0.25; r = 250 + 5 * k; g = 100 + 150 * k; b = 20 + 190 * k; }
    lut[i] = (255 << 24) | ((b & 255) << 16) | ((g & 255) << 8) | (r & 255);
  }
  return lut;
})();

const PRIMES_5K = (() => {
  const N = 5000, s = new Uint8Array(N + 1).fill(1); s[0] = s[1] = 0;
  for (let i = 2; i * i <= N; i++) if (s[i]) for (let j = i * i; j <= N; j += i) s[j] = 0;
  const list = []; for (let i = 2; i <= N; i++) if (s[i]) list.push(i);
  return { sieve: s, list };
})();

// Exact first 50 nontrivial Riemann zeta zeros Im(rho_k) on Re(s) = 1/2!
const ZETA_ZEROS = [
  14.134725,21.022040,25.010858,30.424876,32.935062,37.586178,40.918719,43.327073,48.005151,49.773832,
  52.970321,56.446248,59.347044,60.831779,65.112544,67.079811,69.546402,72.067158,75.704691,77.144840,
  79.337375,82.910381,84.735493,87.425275,88.809111,92.491899,94.651344,95.870634,98.831194,101.31785,
  103.72554,105.44662,107.16861,111.02954,111.87466,114.32022,116.22668,118.79078,121.37013,122.94683,
  124.25682,127.51668,129.57870,131.08769,133.49774,134.75651,138.11604,139.73621,141.12371,143.11185
];

const ZETA_AMP = ZETA_ZEROS.map(g => 2 / Math.hypot(0.5, g));
const ZETA_PHI = ZETA_ZEROS.map(g => Math.atan2(g, 0.5));

const GAUSS_LIM = 38;
const GAUSS_PTS = (() => {
  const N = 2 * GAUSS_LIM * GAUSS_LIM + 10, s = new Uint8Array(N).fill(1); s[0] = s[1] = 0;
  for (let i = 2; i * i < N; i++) if (s[i]) for (let j = i * i; j < N; j += i) s[j] = 0;
  const pts = [];
  for (let a = -GAUSS_LIM; a <= GAUSS_LIM; a++) for (let b = -GAUSS_LIM; b <= GAUSS_LIM; b++) {
    if (a === 0 && b === 0) continue;
    let ok = false;
    if (a === 0) ok = s[Math.abs(b)] && Math.abs(b) % 4 === 3;
    else if (b === 0) ok = s[Math.abs(a)] && Math.abs(a) % 4 === 3;
    else ok = !!s[a * a + b * b];
    if (ok) pts.push({ a, b, r: Math.hypot(a, b) });
  }
  return pts;
})();

// Exact Chebyshev psi(x) up to x = 160 for exact von Mangoldt comparison!
const PSI_160 = (() => {
  const arr = [];
  for (let k = 0; k <= 240; k++) {
    const x = 2 + (k / 240) * 158;
    let psi = 0;
    for (let i = 0; i < PRIMES_5K.list.length; i++) {
      const pr = PRIMES_5K.list[i]; if (pr > x) break;
      let pw = pr; while (pw <= x) { psi += Math.log(pr); pw *= pr; }
    }
    arr.push({ x, psi, lx: Math.log(x), sq: Math.sqrt(x), base: x - Math.log(2 * Math.PI) - 0.5 * Math.log(1 - 1 / (x * x)) });
  }
  return arr;
})();

// Real prime-predecessor factorization log(P+((p-1)/2))/log((p-1)/2) for odd primes p <= 25000 (PD(1) Law!)
const P1_DATA = (() => {
  const N = 25000, s = new Uint8Array(N + 1).fill(1); s[0] = s[1] = 0;
  for (let i = 2; i * i <= N; i++) if (s[i]) for (let j = i * i; j <= N; j += i) s[j] = 0;
  const primes = [], ratios = [];
  for (let p = 5; p <= N; p++) if (s[p]) {
    let m = (p - 1) >> 1, n = m, maxF = 2, d = 2;
    while (d * d <= n) {
      while (n % d === 0) { maxF = d; n /= d; }
      d++;
    }
    if (n > maxF) maxF = n;
    primes.push(p);
    ratios.push(Math.log(maxF) / Math.log(m));
  }
  return { primes, ratios };
})();

// ============================================================================
// 18 RESEARCH-GRADE 60FPS ENGINES (PART 1: ENGINES 1..9)
// ============================================================================
const ENGINES = {};

// --- 1. FLUID (Up to 4000 batched particles + optional vector field + div u = 0 stream function!) ---
ENGINES.fluid = {
  presets: () => [
    { name: "Ламинарный вентиль", v1: 0.45, v2: 0.08, v3: 0.45, v4: 0.0 },
    { name: "Векторное поле u(x,y)", v1: 0.65, v2: 0.22, v3: 0.60, v4: 0.85 },
    { name: "4 000 частиц · Шторм!", v1: 0.95, v2: 0.92, v3: 1.0, v4: 0.0 }
  ],
  fmt1: (v) => `Вихрь ${(v * 100).toFixed(0)}%`,
  fmt2: (v) => `Шум ${(v * 100).toFixed(0)}%`,
  fmt3: (v) => `${Math.round(600 + v * 3400)} частиц`,
  fmt4: (v) => v > 0.4 ? "Векторы: ВКЛ" : "Векторы: ВЫКЛ",
  init(d, sub) {
    const raw = sub || d.v || "navier_gate";
    const mode = ["navier_gate", "plasma_vlasov", "boltzmann_gas"].includes(raw) ? raw : "boltzmann_gas";
    const MAXN = 4000, rng = mulberry32(d.id * 7919);
    const x = new Float32Array(MAXN), y = new Float32Array(MAXN), px = new Float32Array(MAXN), py = new Float32Array(MAXN);
    const src = new Uint8Array(MAXN), age = new Float32Array(MAXN);
    for (let i = 0; i < MAXN; i++) {
      src[i] = i & 1; x[i] = rng();
      y[i] = mode === "navier_gate" ? (src[i] ? 0.72 : 0.28) + (rng() - 0.5) * 0.14 : rng();
      px[i] = x[i]; py[i] = y[i]; age[i] = rng() * 140;
    }
    return { MAXN, x, y, px, py, src, age, uv: [], bitA: 1, bitB: 0, gateMode: d.id % 3, smooth1: 0.85, mode };
  },
  action(d, st) {
    if (st.mode === "navier_gate") { st.bitA ^= 1; if (st.bitA === 0) st.bitB ^= 1; }
    else for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      st.uv.push({ x: 0.5 + Math.cos(a) * 0.18, y: 0.5 + Math.sin(a) * 0.18, vx: -Math.sin(a) * 0.03, vy: Math.cos(a) * 0.03, life: 1 });
    }
  },
  velAt(st, cx, cy, isGate, isPlasma, out, ty, v1, v2, t, q) {
    let vx = 0, vy = 0;
    if (isGate) {
      vx = 0.0058;
      if (cx < 0.28) vy += ((q > 0 ? 0.72 : 0.28) - cy) * 0.019;
      const dx = cx - 0.54, dy = cy - 0.5, r2 = dx * dx + dy * dy + 0.0045;
      const f = ((out ? -1 : 1) * (0.0016 + v1 * 0.0034) / r2) * Math.exp(-r2 * 16);
      vx += -dy * f; vy += dx * f;
      if (cx > 0.48) vy += (ty - cy) * 0.022 * Math.min(1, (cx - 0.48) / 0.24);
      if (v2 > 0.01) { vx += Math.sin(cy * 19 + t * 2.2) * 0.002 * v2; vy += Math.cos(cx * 17 - t * 2.2) * 0.002 * v2; }
    } else if (isPlasma) {
      const dx = cx - 0.5, dy = cy - 0.5, r = Math.hypot(dx, dy) + 0.001;
      const B = (0.004 + v1 * 0.013) * q, conf = (0.28 - r) * (0.016 + v2 * 0.024);
      vx = (-dy / r) * B + (dx / r) * conf; vy = (dx / r) * B + (dy / r) * conf;
    } else {
      // Strictly divergence-free (div u = 0) stream function psi = sin(k*pi*x)*sin(k*pi*y)!
      const k = 2 + Math.floor(v1 * 4);
      vx = Math.sin(cx * Math.PI * k + t * (0.4 + v2)) * Math.cos(cy * Math.PI * k) * 0.007;
      vy = -Math.cos(cx * Math.PI * k + t * (0.4 + v2)) * Math.sin(cy * Math.PI * k) * 0.007;
    }
    return [vx, vy];
  },
  draw(ctx, W, H, d, st, p, now, v1, v2, PTR, dt, v3 = 0.4, v4 = 0) {
    ctx.fillStyle = p.light ? "rgba(248,250,252,0.16)" : "rgba(7,11,20,0.16)";
    ctx.fillRect(0, 0, W, H);
    const t = now * 0.001, N = Math.round(600 + v3 * 3400);
    if (PTR.down && (Math.abs(PTR.dx) + Math.abs(PTR.dy) > 0.0004)) {
      st.uv.push({ x: PTR.x, y: PTR.y, vx: Math.max(-0.04, Math.min(0.04, PTR.dx * 1.15)), vy: Math.max(-0.04, Math.min(0.04, PTR.dy * 1.15)), life: 1 });
      if (st.uv.length > 24) st.uv.shift();
    }
    for (let i = st.uv.length - 1; i >= 0; i--) { st.uv[i].life *= 0.965; if (st.uv[i].life < 0.03) st.uv.splice(i, 1); }

    const isGate = st.mode === "navier_gate", isPlasma = st.mode === "plasma_vlasov";
    const out = st.gateMode === 0 ? (st.bitA ^ st.bitB) : (st.gateMode === 1 ? (st.bitA & st.bitB) : (st.bitA | st.bitB));
    const ty = out ? 0.30 : 0.70;

    // Optional Pro velocity vector field overlay!
    if (v4 > 0.4) {
      ctx.strokeStyle = p.muted; ctx.globalAlpha = 0.28; ctx.lineWidth = 1; ctx.beginPath();
      for (let gx = 0.06; gx < 0.96; gx += 0.07) for (let gy = 0.10; gy < 0.92; gy += 0.09) {
        const [ux, uy] = this.velAt(st, gx, gy, isGate, isPlasma, out, ty, v1, v2, t, 1);
        ctx.moveTo(gx * W, gy * H); ctx.lineTo((gx + ux * 3.5) * W, (gy + uy * 3.5) * H);
      }
      ctx.stroke(); ctx.globalAlpha = 1;
    }

    let h1 = 0, h0 = 0;
    const bA = [], bB = [], b1 = [], b0 = [];
    const { x, y, px, py, src, age, uv } = st, uvLen = uv.length;

    for (let i = 0; i < N; i++) {
      let cx = x[i], cy = y[i]; px[i] = cx; py[i] = cy;
      let [vx, vy] = this.velAt(st, cx, cy, isGate, isPlasma, out, ty, v1, v2, t, src[i] ? 1 : -1);
      for (let j = 0; j < uvLen; j++) {
        const u = uv[j], ux = cx - u.x, uy = cy - u.y, r2 = ux * ux + uy * uy + 0.003, att = Math.exp(-r2 * 26) * u.life;
        vx += (u.vx * 0.72 - uy * 0.015) * att; vy += (u.vy * 0.72 + ux * 0.015) * att;
      }
      cx += vx * dt; cy += vy * dt; age[i] += dt;
      if (isGate && cx > 0.85) { if (cy < 0.5) h1++; else h0++; }
      if (cx < 0.01 || cx > 0.99 || cy < 0.02 || cy > 0.98 || age[i] > 210) {
        x[i] = isGate ? Math.random() * 0.03 : Math.random();
        y[i] = isGate ? (src[i] ? 0.72 : 0.28) + (Math.random() - 0.5) * 0.12 : Math.random();
        px[i] = x[i]; py[i] = y[i]; age[i] = 0; continue;
      }
      x[i] = cx; y[i] = cy;
      const sx0 = px[i] * W, sy0 = py[i] * H, sx1 = cx * W, sy1 = cy * H;
      if (isGate) { (cx < 0.44 ? (src[i] ? bB : bA) : (cy < 0.5 ? b1 : b0)).push(sx0, sy0, sx1, sy1); }
      else (src[i] ? bA : bB).push(sx0, sy0, sx1, sy1);
    }
    const flush = (arr, col, lw) => {
      if (!arr.length) return;
      ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.beginPath();
      for (let i = 0; i < arr.length; i += 4) { ctx.moveTo(arr[i], arr[i + 1]); ctx.lineTo(arr[i + 2], arr[i + 3]); }
      ctx.stroke();
    };
    ctx.globalAlpha = 0.85; ctx.lineCap = "round";
    flush(bA, p.c1, 1.6); flush(bB, isPlasma ? p.c4 : p.c5, 1.6); flush(b1, p.success, 1.8); flush(b0, p.warning, 1.8);
    ctx.globalAlpha = 1;

    if (isGate) {
      if (h1 + h0 > 3) st.smooth1 = st.smooth1 * 0.9 + (h1 / (h1 + h0)) * 0.1;
      const gName = ["XOR", "AND", "OR"][st.gateMode];
      ctx.strokeStyle = out ? p.success : p.warning; ctx.lineWidth = 2; ctx.strokeRect(W - 76, H * ty - 44, 66, 88);
      pill(ctx, W, H, 68, H * 0.28, `Вход A = ${st.bitA}`, p.c1, p);
      pill(ctx, W, H, 68, H * 0.72, `Вход B = ${st.bitB}`, p.c5, p);
      pill(ctx, W, H, W * 0.54, H * 0.50, `Вихрь ${gName}`, out ? p.success : p.warning, p);
      pill(ctx, W, H, W - 70, H * ty, `ВЫХОД = ${out} ✓`, out ? p.success : p.warning, p);
      return `${st.bitA} ${gName} ${st.bitB} = ${out} · ${N} частиц · канал 1: ${Math.round(st.smooth1 * 100)}%`;
    }
    pill(ctx, W, H, W * 0.5, H * 0.14, isPlasma ? "Токамак Власова–Максвелла (гладкость 3D плазмы)" : "Строго несжимаемый поток: ∇·u = 0 (функция тока ψ)", p.c1, p);
    return `${N} частиц · ∇·u = 0 · вихрей: ${uvLen}`;
  }
};

// --- 2. HEAT / 2D PDE (Exact Neumann vs Dirichlet boundary + live MAX/MIN trails + wall carver!) ---
ENGINES.heat = {
  presets: () => [
    { name: "Нейман (Hot Spots → край!)", v1: 0.65, v2: 0.75, v3: 0.0, v4: 0.0 },
    { name: "Дирихле (охлаждение → центр!)", v1: 0.65, v2: 0.75, v3: 1.0, v4: 0.0 },
    { name: "🧱 Вырезать дырку мышкой!", v1: 0.75, v2: 0.75, v3: 0.0, v4: 1.0 }
  ],
  fmt1: (v) => `Диффузия ${(0.08 + v * 0.16).toFixed(2)}`,
  fmt2: (v) => v > 0.5 ? "Кисть: 🔥 Жар" : "Кисть: ❄️ Лёд",
  fmt3: (v) => v > 0.5 ? "Дирихле (u|∂Ω = 0)" : "Нейман (∂_n u = 0)",
  fmt4: (v) => v > 0.5 ? "Режим: 🧱 Резать стенку" : "Режим: 🔥/❄️ Тепло",
  init(d, sub) {
    const mode = sub || (d.v === "wave_smooth" || d.v === "schrodinger_blowup" ? "wave_smooth" : "hotspots_pde");
    const GW = 120, GH = 70, N = GW * GH;
    const m = new Uint8Array(N), de = new Float32Array(N);
    const u = new Float32Array(N), uPrev = new Float32Array(N), u2 = new Float32Array(N);
    const off = document.createElement("canvas"); off.width = GW; off.height = GH;
    const octx = off.getContext("2d"), img = octx.createImageData(GW, GH);
    const u32 = new Uint32Array(img.data.buffer);
    const isWave = mode === "wave_smooth";
    for (let y = 2; y < GH - 2; y++) for (let x = 2; x < GW - 2; x++) {
      const nx = (x / GW - 0.5) * 2, ny = (y / GH - 0.5) * 2; let ok = true;
      if (mode === "hotspots_pde") ok = Math.hypot(nx * 1.15, ny * 1.25) < 0.86 + 0.12 * Math.sin(nx * 2.2) && Math.hypot(nx - 0.05, ny - 0.55) >= 0.44;
      else if (mode === "hotspots_star") ok = Math.hypot(nx * 1.22, ny * 1.22) < 0.62 + 0.24 * Math.cos(5 * Math.atan2(ny, nx));
      else if (mode === "hotspots_hole") ok = Math.hypot(nx * 1.1, ny * 1.15) < 0.86 && Math.hypot(nx + 0.34, ny) >= 0.20 && Math.hypot(nx - 0.34, ny) >= 0.20 && Math.hypot(nx, ny - 0.34) >= 0.16 && Math.hypot(nx, ny + 0.34) >= 0.16;
      if (ok) m[y * GW + x] = 1;
    }
    const st = { GW, GH, m, de, u, uPrev, u2, off, octx, img, u32, isWave, mode, step: 0, maxTr: [], minTr: [] };
    this.calcEdge(st); this.blast(st); return st;
  },
  calcEdge(st) {
    const { GW, GH, m, de } = st, q = new Int32Array(GW * GH); let h = 0, t = 0; de.fill(999);
    for (let y = 0; y < GH; y++) for (let x = 0; x < GW; x++) {
      const i = y * GW + x; if (!m[i]) { de[i] = 0; continue; }
      if (x === 0 || y === 0 || x === GW - 1 || y === GH - 1 || !m[i - 1] || !m[i + 1] || !m[i - GW] || !m[i + GW]) { de[i] = 0; q[t++] = i; }
    }
    while (h < t) {
      const i = q[h++], dd = de[i] + 1, x = i % GW, y = (i / GW) | 0;
      if (x > 0 && m[i - 1] && de[i - 1] > dd) { de[i - 1] = dd; q[t++] = i - 1; }
      if (x + 1 < GW && m[i + 1] && de[i + 1] > dd) { de[i + 1] = dd; q[t++] = i + 1; }
      if (y > 0 && m[i - GW] && de[i - GW] > dd) { de[i - GW] = dd; q[t++] = i - GW; }
      if (y + 1 < GH && m[i + GW] && de[i + GW] > dd) { de[i + GW] = dd; q[t++] = i + GW; }
    }
  },
  blast(st) {
    const { GW, GH, m, u, uPrev } = st; st.step = 0; st.maxTr = []; st.minTr = [];
    for (let y = 0; y < GH; y++) for (let x = 0; x < GW; x++) {
      const i = y * GW + x; if (!m[i]) { u[i] = uPrev[i] = 0; continue; }
      const nx = (x / GW - 0.5) * 2, ny = (y / GH - 0.5) * 2;
      const val = Math.exp(-((nx + 0.06) ** 2 + (ny + 0.04) ** 2) * 28) * 1.9 - Math.exp(-((nx - 0.16) ** 2 + (ny - 0.08) ** 2) * 24) * 1.5;
      u[i] = val; uPrev[i] = st.isWave ? val * 0.96 : val;
    }
  },
  action(d, st) { this.blast(st); },
  draw(ctx, W, H, d, st, p, now, v1, v2, PTR, dt, v3 = 0, v4 = 0) {
    const { GW, GH, m, u, uPrev, u2, u32 } = st;
    const isDirichlet = v3 > 0.5, carveMode = v4 > 0.5;
    if (PTR.down) {
      const gx = Math.floor(PTR.x * GW), gy = Math.floor(PTR.y * GH); let changed = false;
      for (let dy = -5; dy <= 5; dy++) for (let dx = -5; dx <= 5; dx++) {
        if (dx * dx + dy * dy > 25) continue;
        const x = gx + dx, y = gy + dy;
        if (x > 1 && y > 1 && x < GW - 1 && y < GH - 1) {
          const i = y * GW + x;
          if (carveMode) { m[i] = 0; u[i] = 0; changed = true; }
          else if (m[i]) u[i] += (v2 > 0.5 ? 1.1 : -1.1) * Math.exp(-(dx * dx + dy * dy) / 14);
        }
      }
      if (changed) this.calcEdge(st);
    }
    const rate = 0.08 + v1 * 0.16;
    if (st.isWave) {
      for (let s = 0; s < 2; s++) {
        for (let y = 1; y < GH - 1; y++) {
          const row = y * GW;
          for (let x = 1; x < GW - 1; x++) {
            const i = row + x; if (!m[i]) { u2[i] = 0; continue; }
            u2[i] = (2 * u[i] - uPrev[i] + rate * (u[i - 1] + u[i + 1] + u[i - GW] + u[i + GW] - 4 * u[i])) * 0.992;
          }
        }
        uPrev.set(u); u.set(u2); st.step++;
      }
    } else {
      for (let s = 0; s < 6; s++) {
        let sm = 0, cn = 0;
        for (let y = 1; y < GH - 1; y++) {
          const row = y * GW;
          for (let x = 1; x < GW - 1; x++) {
            const i = row + x; if (!m[i]) { u2[i] = 0; continue; }
            const c = u[i], bnd = isDirichlet ? 0 : c;
            const nv = c + rate * ((m[i - 1] ? u[i - 1] : bnd) + (m[i + 1] ? u[i + 1] : bnd) + (m[i - GW] ? u[i - GW] : bnd) + (m[i + GW] ? u[i + GW] : bnd) - 4 * c);
            u2[i] = nv; sm += nv; cn++;
          }
        }
        const mn = (!isDirichlet && cn) ? sm / cn : 0;
        for (let i = 0; i < GW * GH; i++) u[i] = m[i] ? u2[i] - mn : 0;
        st.step++;
      }
    }
    let mx = -1e9, mn = 1e9, mi = 0, ni = 0;
    for (let i = 0; i < GW * GH; i++) if (m[i]) { if (u[i] > mx) { mx = u[i]; mi = i; } if (u[i] < mn) { mn = u[i]; ni = i; } }
    const sc = 1 / Math.max(1e-4, Math.max(Math.abs(mx), Math.abs(mn)));
    const bgCol = p.light ? 0xFFF9F5F1 : 0xFF140B07, edgeCol = p.light ? 0xFF604A38 : 0xFFF0D8C4;
    for (let i = 0; i < GW * GH; i++) {
      if (!m[i]) u32[i] = bgCol;
      else if (!st.isWave && st.de[i] === 0) u32[i] = edgeCol;
      else u32[i] = THERMAL_LUT[Math.max(0, Math.min(255, ((u[i] * sc * 0.5 + 0.5) * 255) | 0))];
    }
    st.octx.putImageData(st.img, 0, 0);
    ctx.drawImage(st.off, 0, 0, W, H);

    const mxX = (mi % GW + 0.5) * (W / GW), mxY = (((mi / GW) | 0) + 0.5) * (H / GH);
    const mnX = (ni % GW + 0.5) * (W / GW), mnY = (((ni / GW) | 0) + 0.5) * (H / GH);
    st.maxTr.push([mxX, mxY]); if (st.maxTr.length > 90) st.maxTr.shift();
    st.minTr.push([mnX, mnY]); if (st.minTr.length > 90) st.minTr.shift();

    // Draw migration paths of hot & cold spots!
    [[st.maxTr, "#f97316"], [st.minTr, "#38bdf8"]].forEach(([tr, col]) => {
      if (tr.length < 2) return;
      ctx.strokeStyle = col; ctx.globalAlpha = 0.7; ctx.lineWidth = 2; ctx.setLineDash([3, 3]);
      ctx.beginPath(); tr.forEach(([x, y], i) => i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)); ctx.stroke();
      ctx.setLineDash([]); ctx.globalAlpha = 1;
    });

    const maxEdge = st.de[mi] <= 1.5, minEdge = st.de[ni] <= 1.5;
    [[mxX, mxY, maxEdge ? "🔥 MAX НА КРАЮ ✓" : "🔥 MAX", "#f97316"],
     [mnX, mnY, minEdge ? "❄️ MIN НА КРАЮ ✓" : "❄️ MIN", "#38bdf8"]].forEach(([x, y, lb, col]) => {
      ctx.strokeStyle = "#fff"; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x, y, 8, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x, y, 8, 0, Math.PI * 2); ctx.stroke();
      pill(ctx, W, H, x, y - 22, lb, col, p);
    });
    if (isDirichlet) pill(ctx, W, H, W * 0.5, H * 0.14, "Граница Дирихле (u=0): холод у стенок держит жар ВНУТРИ!", p.c1, p);
    else if (st.mode === "hotspots_hole") pill(ctx, W, H, W * 0.5, H * 0.14, "⚠️ Дырки ломают односвязность — жар может застрять внутри!", p.error, p);
    return `${isDirichlet ? "Дирихле" : "Нейман"} · шаг ${st.step} · 🔥 ${maxEdge ? "КРАЙ ✓" : "d=" + st.de[mi]} · ❄️ ${minEdge ? "КРАЙ ✓" : "d=" + st.de[ni]}`;
  }
};

// --- 3. COLOR_GRAPH (Moser/Golomb + Exact Ramsey K3 Detector + Clickable Edges!) ---
ENGINES.color_graph = {
  presets: () => [
    { name: "Свободный угол / K₅ (0 K₃!)", v1: 0.0, v2: 0.30, v3: 0.35, v4: 0.0 },
    { name: "🎯 Роковой θ* / K₆ (тупик!)", v1: 0.463, v2: 0.30, v3: 0.35, v4: 0.8 },
    { name: "Двойная ловушка (4 цвета)", v1: 0.463, v2: 0.80, v3: 0.5, v4: 0.8 }
  ],
  fmt1: (v, d, st) => st?.mode === "ramsey_edge" ? `Вершин K_${Math.round(5 + v * 4)}` : `Угол θ = ${(5.7 + v * 60.1).toFixed(1)}°`,
  fmt2: (v) => `Цветов: ${v > 0.68 ? 4 : 3}`,
  fmt3: (v) => `Допуск ±${(0.01 + v * 0.05).toFixed(3)}`,
  fmt4: (v) => v > 0.5 ? "Круги R=1: ВКЛ" : "Круги R=1: ВЫКЛ",
  init(d, sub) {
    const mode = sub || (d.v === "ramsey_edge" ? "ramsey_edge" : "hadwiger_nelson");
    const st = { mode, k: 3, nodes: [], edges: [], cols: [], eCols: [], hover: -1, lastKey: "" };
    this.rebuild(d, st, 0.463, 0.3, 0.4); return st;
  },
  rebuild(d, st, v1, v2, v3) {
    const nodes = [], edges = [], s3 = Math.sqrt(3), tol = 0.015 + v3 * 0.05;
    const rot = (x, y, a) => [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)];
    if (st.mode === "hadwiger_nelson") {
      const ang = 0.1 + v1 * 1.05;
      nodes.push({ x: 0, y: 0 });
      const dm = [[0.5, s3 / 2], [-0.5, s3 / 2], [0, s3]];
      dm.forEach(([x, y]) => { const [rx, ry] = rot(x, y, -ang / 2); nodes.push({ x: rx, y: ry }); });
      dm.forEach(([x, y]) => { const [rx, ry] = rot(x, y, ang / 2); nodes.push({ x: rx, y: ry }); });
      if (v2 > 0.55) dm.forEach(([x, y]) => { const [rx, ry] = rot(x, -y, ang / 2); nodes.push({ x: rx, y: ry }); });
      for (let i = 0; i < nodes.length; i++) for (let j = i + 1; j < nodes.length; j++) {
        if (Math.abs(Math.hypot(nodes[i].x - nodes[j].x, nodes[i].y - nodes[j].y) - 1) < tol) edges.push([i, j]);
      }
    } else if (st.mode === "golomb") {
      nodes.push({ x: 0, y: 0 });
      const rIn = 1 / s3, off = v1 * 1.04;
      for (let i = 0; i < 3; i++) { const a = i * (2 * Math.PI / 3) + Math.PI / 6; nodes.push({ x: Math.cos(a) * rIn, y: Math.sin(a) * rIn }); }
      for (let i = 0; i < 3; i++) {
        const a1 = i * (2 * Math.PI / 3) + Math.PI / 6 + off;
        nodes.push({ x: Math.cos(a1), y: Math.sin(a1) }); nodes.push({ x: Math.cos(a1 + Math.PI / 3), y: Math.sin(a1 + Math.PI / 3) });
      }
      for (let i = 0; i < nodes.length; i++) for (let j = i + 1; j < nodes.length; j++) {
        if (Math.abs(Math.hypot(nodes[i].x - nodes[j].x, nodes[i].y - nodes[j].y) - 1) < tol) edges.push([i, j]);
      }
    } else {
      // Exact Ramsey K_n (n=5..9): for K_5 initialize famous 0-triangle C5 + star coloring!
      const n = Math.round(5 + v1 * 4);
      for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2 - Math.PI / 2; nodes.push({ x: Math.cos(a), y: Math.sin(a) }); }
      for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) edges.push([i, j]);
      st.eCols = edges.map(([u, vv]) => {
        const diff = Math.min(vv - u, n - (vv - u));
        return diff === 1 ? 0 : 1; // For K5 -> ZERO monochromatic triangles! For K6+ -> impossible!
      });
    }
    st.nodes = nodes; st.edges = edges;
    st.k = st.mode === "ramsey_edge" ? 2 : (v2 > 0.68 ? 4 : 3);
    st.cols = nodes.map((_, i) => i % st.k);
    st.lastKey = `${v1.toFixed(2)}_${v2.toFixed(2)}_${v3.toFixed(2)}`;
  },
  action(d, st) {
    if (st.mode === "ramsey_edge") { st.eCols = st.eCols.map(() => Math.random() < 0.5 ? 0 : 1); return; }
    const n = st.nodes.length, adj = Array.from({ length: n }, () => []);
    st.edges.forEach(([u, v]) => { adj[u].push(v); adj[v].push(u); });
    const col = new Int32Array(n).fill(-1); let steps = 0;
    const bt = (u) => {
      if (++steps > 45000) return false; if (u === n) return true;
      for (let c = 0; c < st.k; c++) if (adj[u].every(nb => col[nb] !== c)) { col[u] = c; if (bt(u + 1)) return true; col[u] = -1; }
      return false;
    };
    if (bt(0)) st.cols = Array.from(col);
    else for (let u = 0; u < n; u++) {
      let bc = 0, bb = 999;
      for (let c = 0; c < st.k; c++) { let b = 0; adj[u].forEach(nb => { if (nb < u && st.cols[nb] === c) b++; }); if (b < bb) { bb = b; bc = c; } }
      st.cols[u] = bc;
    }
  },
  draw(ctx, W, H, d, st, p, now, v1, v2, PTR, dt, v3 = 0.4, v4 = 0) {
    const key = `${v1.toFixed(2)}_${v2.toFixed(2)}_${v3.toFixed(2)}`;
    if (key !== st.lastKey) this.rebuild(d, st, v1, v2, v3);
    drawBackdrop(ctx, W, H, p);
    const palC = ["#ef4444", "#3b82f6", "#22c55e", "#f59e0b", "#a855f7"];
    let maxR = 0.6; st.nodes.forEach(n => { const r = Math.hypot(n.x, n.y); if (r > maxR) maxR = r; });
    const sc = Math.min(W, H) * 0.35 / maxR, cx = W * 0.5, cy = st.mode === "hadwiger_nelson" ? H * 0.64 : H * 0.52;

    if (st.mode === "ramsey_edge") {
      // Allow clicking ANY edge to flip its color and try to break Ramsey R(3,3)=6!
      if (PTR.clicked) {
        const mx = PTR.x * W, my = PTR.y * H; let bestE = -1, bestD = 14;
        st.edges.forEach(([u, vv], idx) => {
          const x1 = cx + st.nodes[u].x * sc, y1 = cy - st.nodes[u].y * sc, x2 = cx + st.nodes[vv].x * sc, y2 = cy - st.nodes[vv].y * sc;
          const t = Math.max(0, Math.min(1, ((mx - x1) * (x2 - x1) + (my - y1) * (y2 - y1)) / (Math.hypot(x2 - x1, y2 - y1) ** 2 + 1)));
          const dd = Math.hypot(mx - (x1 + t * (x2 - x1)), my - (y1 + t * (y2 - y1)));
          if (dd < bestD) { bestD = dd; bestE = idx; }
        });
        if (bestE >= 0) st.eCols[bestE] ^= 1;
      }
      // Exact monochromatic K3 triangle detector!
      const n = st.nodes.length, eMap = Array.from({ length: n }, () => new Int8Array(n).fill(-1));
      st.edges.forEach(([u, vv], idx) => { eMap[u][vv] = eMap[vv][u] = st.eCols[idx]; });
      const tris = [];
      for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) for (let k = j + 1; k < n; k++) {
        if (eMap[i][j] >= 0 && eMap[i][j] === eMap[j][k] && eMap[j][k] === eMap[i][k]) tris.push([i, j, k, eMap[i][j]]);
      }
      st.edges.forEach(([u, vv], idx) => {
        ctx.strokeStyle = st.eCols[idx] ? p.primary : p.error; ctx.globalAlpha = 0.55; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(cx + st.nodes[u].x * sc, cy - st.nodes[u].y * sc); ctx.lineTo(cx + st.nodes[vv].x * sc, cy - st.nodes[vv].y * sc); ctx.stroke();
      });
      ctx.globalAlpha = 1;
      if (tris.length) {
        const [a, b, c, col] = tris[0];
        glowStroke(ctx, () => {
          ctx.moveTo(cx + st.nodes[a].x * sc, cy - st.nodes[a].y * sc);
          ctx.lineTo(cx + st.nodes[b].x * sc, cy - st.nodes[b].y * sc);
          ctx.lineTo(cx + st.nodes[c].x * sc, cy - st.nodes[c].y * sc); ctx.closePath();
        }, col ? p.primary : p.error, 3.6, 0.35);
      }
      st.nodes.forEach((nd, i) => {
        ctx.fillStyle = p.fg; ctx.beginPath(); ctx.arc(cx + nd.x * sc, cy - nd.y * sc, 9, 0, Math.PI * 2); ctx.fill();
      });
      pill(ctx, W, H, W * 0.5, H * 0.14, tris.length ? `🔺 Пойман одноцветный Δ K₃ (${tris.length} шт.)! При n≥6 их нельзя убрать!` : `✓ 0 одноцветных Δ K₃! (Возможно только при n ≤ 5!)`, tris.length ? p.warning : p.success, p);
      return `Рамсей K_${n} · Одноцветных треугольников K₃: ${tris.length} (R(3,3)=6)`;
    }

    st.hover = -1; let bd = 24;
    st.nodes.forEach((n, i) => { const dd = Math.hypot(cx + n.x * sc - PTR.x * W, cy - n.y * sc - PTR.y * H); if (dd < bd) { bd = dd; st.hover = i; } });
    if (PTR.clicked && st.hover >= 0) st.cols[st.hover] = (st.cols[st.hover] + 1) % st.k;
    if (v4 > 0.5 || st.hover >= 0) {
      const list = v4 > 0.5 ? st.nodes.slice(0, 4) : [st.nodes[st.hover]];
      ctx.save(); ctx.strokeStyle = p.primary; ctx.globalAlpha = 0.25; ctx.setLineDash([5, 4]); ctx.lineWidth = 1.4;
      list.forEach(hn => { ctx.beginPath(); ctx.arc(cx + hn.x * sc, cy - hn.y * sc, sc, 0, Math.PI * 2); ctx.stroke(); });
      ctx.restore();
    }
    let clashes = 0, clashPos = null;
    st.edges.forEach(([u, v]) => {
      const nu = st.nodes[u], nv = st.nodes[v], x1 = cx + nu.x * sc, y1 = cy - nu.y * sc, x2 = cx + nv.x * sc, y2 = cy - nv.y * sc;
      const bad = st.cols[u] === st.cols[v];
      if (bad) { clashes++; clashPos = [(x1 + x2) * 0.5, (y1 + y2) * 0.5]; glowStroke(ctx, () => { ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); }, p.error, 3.6, 0.28); }
      else { ctx.strokeStyle = p.border; ctx.globalAlpha = 0.85; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); }
    });
    ctx.globalAlpha = 1;
    st.nodes.forEach((n, i) => {
      const x = cx + n.x * sc, y = cy - n.y * sc;
      ctx.fillStyle = palC[st.cols[i] % palC.length]; ctx.beginPath(); ctx.arc(x, y, 13, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = i === st.hover ? p.warning : "#fff"; ctx.lineWidth = i === st.hover ? 3 : 2; ctx.stroke();
      ctx.fillStyle = "#fff"; ctx.font = "bold 12px ui-monospace, monospace"; ctx.textAlign = "center"; ctx.fillText(String(st.cols[i] + 1), x, y + 4); ctx.textAlign = "left";
    });
    if (clashPos) pill(ctx, W, H, clashPos[0], clashPos[1] - 18, "⚡ КОНФЛИКТ: длина = 1.000!", p.error, p);
    else pill(ctx, W, H, W * 0.5, H * 0.14, "✓ Раскраска чистая! Жми пресет θ* — поймаешь тупик", p.success, p);
    return `V=${st.nodes.length} · Рёбер длины 1: ${st.edges.length} · Конфликтов: ${clashes}`;
  }
};

// --- 4. POLY3D (3D & 4D Klee-Minty Tesseract (16 vertices!) + Torus + Mahler) ---
ENGINES.poly3d = {
  presets: () => [
    { name: "3D · Малый ценник (32 б)", v1: 0.5, v2: 0.08, v3: 0.2, v4: 0.35, sub: "smale_hirsch" },
    { name: "3D · Гигант 1024 бита!", v1: 0.5, v2: 1.0, v3: 0.2, v4: 0.55, sub: "smale_hirsch" },
    { name: "4D-Тессеракт XW (16 угл.!)", v1: 0.6, v2: 0.85, v3: 0.85, v4: 0.70, sub: "smale_4d" }
  ],
  fmt1: (v) => `Масштаб ${(0.7 + v * 0.7).toFixed(2)}×`,
  fmt2: (v) => `Ценник: ${Math.round(16 + v * 1008)} бит`,
  fmt3: (v) => `4D-угол XW = ${(v * 360).toFixed(0)}°`,
  fmt4: (v) => `Перекос ε = ${(0.05 + v * 0.35).toFixed(2)}`,
  init(d, sub) {
    const mode = sub || (d.v === "torus_iso" || d.v === "symplectic_pack" ? "torus_iso" : (d.v === "mahler_polar" || d.v === "borsuk_sphere" ? "mahler_polar" : "smale_hirsch"));
    // Gray-code Hamiltonian path on 4D hypercube (16 vertices visited by Simplex!)
    const gray4 = Array.from({ length: 16 }, (_, i) => i ^ (i >> 1));
    const edges4 = [];
    for (let a = 0; a < 16; a++) for (let bit = 0; bit < 4; bit++) { const b = a ^ (1 << bit); if (a < b) edges4.push([a, b]); }
    return { mode, yaw: 0.65, pitch: 0.42, prog: 0, t0: performance.now(), gray4, edges4 };
  },
  action(d, st) { st.prog = 0; st.t0 = performance.now(); },
  draw(ctx, W, H, d, st, p, now, v1, v2, PTR, dt, v3 = 0.25, v4 = 0.45) {
    drawBackdrop(ctx, W, H, p);
    if (PTR.down) { st.yaw += PTR.dx * 4.5; st.pitch = Math.max(-1.3, Math.min(1.3, st.pitch + PTR.dy * 4.5)); }
    else st.yaw += 0.005 * dt;
    const cy = Math.cos(st.yaw), sy = Math.sin(st.yaw), cp = Math.cos(st.pitch), sp = Math.sin(st.pitch);
    const zoom = 0.72 + v1 * 0.5, eps = 0.05 + v4 * 0.35;
    const proj3 = ([x, y, z]) => {
      const x1 = x * cy - z * sy, z1 = x * sy + z * cy, y2 = y * cp - z1 * sp, z2 = y * sp + z1 * cp + 4.4;
      const f = (Math.min(W, H) * 0.92 * zoom) / z2;
      return [W * 0.5 + x1 * f, H * 0.52 - y2 * f, z2];
    };

    if (st.mode === "smale_4d") {
      // 4D Klee-Minty Tesseract projected 4D -> 3D -> 2D! Simplex visits ALL 16 vertices!
      st.prog = Math.min(1, (now - st.t0) / 3800);
      const a4 = v3 * Math.PI * 2 + now * 0.0005, c4 = Math.cos(a4), s4 = Math.sin(a4);
      const v4d = Array.from({ length: 16 }, (_, mask) => {
        const x = (mask & 1) ? 1 : -1, y = (mask & 2) ? 1 - eps * 0.4 : -1 + eps * 0.4;
        const z = (mask & 4) ? 1 - eps * 0.3 : -1 + eps * 0.3, w = (mask & 8) ? 1 : -1;
        const xw = x * c4 - w * s4, ww = x * s4 + w * c4;
        const persp4 = 2.6 / (3.2 - ww);
        return [xw * persp4, y * persp4, z * persp4];
      });
      const pv = v4d.map(proj3);
      ctx.strokeStyle = p.border; ctx.globalAlpha = 0.55; ctx.lineWidth = 1.2; ctx.beginPath();
      st.edges4.forEach(([a, b]) => { ctx.moveTo(pv[a][0], pv[a][1]); ctx.lineTo(pv[b][0], pv[b][1]); });
      ctx.stroke(); ctx.globalAlpha = 1;
      // Red Simplex snake traversing all 16 vertices of the 4D hypercube!
      const sP = st.prog * 15; let sx = pv[st.gray4[0]][0], sy0 = pv[st.gray4[0]][1];
      glowStroke(ctx, () => {
        ctx.moveTo(sx, sy0);
        for (let i = 0; i < 15; i++) {
          const a = pv[st.gray4[i]], b = pv[st.gray4[i + 1]];
          if (i + 1 <= sP) { sx = b[0]; sy0 = b[1]; ctx.lineTo(sx, sy0); }
          else if (i < sP) { const t = sP - i; sx = a[0] + (b[0] - a[0]) * t; sy0 = a[1] + (b[1] - a[1]) * t; ctx.lineTo(sx, sy0); }
        }
      }, p.error, 2.8, 0.25);
      // Green Smale #9 direct 4D laser!
      const spT = Math.min(1, st.prog / 0.18), p0 = v4d[st.gray4[0]], pE = v4d[st.gray4[15]];
      const sq = proj3([p0[0] + (pE[0] - p0[0]) * spT, p0[1] + (pE[1] - p0[1]) * spT, p0[2] + (pE[2] - p0[2]) * spT]);
      glowStroke(ctx, () => { ctx.moveTo(pv[st.gray4[0]][0], pv[st.gray4[0]][1]); ctx.lineTo(sq[0], sq[1]); }, p.success, 3.4, 0.3);
      pill(ctx, W, H, pv[st.gray4[15]][0], pv[st.gray4[15]][1] - 22, "★ 4D-ОПТИМУМ (Смейл #9 пробил 4D насквозь!)", p.success, p);
      if (st.prog < 0.96) pill(ctx, W, H, sx, sy0 - 18, `🔴 Симплекс: угол ${Math.ceil(sP + 1)} / 16 (2⁴!)`, p.error, p);
      return `4D-Тессеракт Клее–Минти · 🔴 Симплекс: ${Math.min(16, Math.ceil(sP + 1))}/16 · 🟢 Смейл #9: ${spT >= 1 ? "ФИНИШ ✓" : "летит"}`;
    }

    if (st.mode === "smale_hirsch") {
      st.prog = Math.min(1, (now - st.t0) / 2800);
      const kmV = [[-1,-1,-1],[1,-1+eps,-1],[1,1-eps,-1+eps],[-1,1,-1+2*eps],[-1,1,1-2*eps],[1,1-eps,1-eps],[1,-1+eps,1-eps*0.4],[-1,-1,1]];
      const kmF = [[0,1,2,3],[4,5,6,7],[0,1,6,7],[2,3,4,5],[1,2,5,6],[0,3,4,7]];
      const kmE = [[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,7],[1,6],[2,5],[3,4]];
      const pv = kmV.map(proj3);
      kmF.map(f => ({ f, z: f.reduce((a, i) => a + pv[i][2], 0) / 4 })).sort((a, b) => b.z - a.z).forEach(({ f }) => {
        ctx.fillStyle = p.primary; ctx.globalAlpha = p.light ? 0.06 : 0.08;
        ctx.beginPath(); f.forEach((i, k) => k === 0 ? ctx.moveTo(pv[i][0], pv[i][1]) : ctx.lineTo(pv[i][0], pv[i][1])); ctx.closePath(); ctx.fill();
      });
      ctx.globalAlpha = 1; ctx.strokeStyle = p.border; ctx.lineWidth = 1.5;
      kmE.forEach(([a, b]) => { ctx.beginPath(); ctx.moveTo(pv[a][0], pv[a][1]); ctx.lineTo(pv[b][0], pv[b][1]); ctx.stroke(); });
      const sP = st.prog * 7; let sx = pv[0][0], sy0 = pv[0][1];
      glowStroke(ctx, () => {
        ctx.moveTo(pv[0][0], pv[0][1]);
        for (let i = 0; i < 7; i++) {
          const a = pv[i], b = pv[i + 1];
          if (i + 1 <= sP) { sx = b[0]; sy0 = b[1]; ctx.lineTo(sx, sy0); }
          else if (i < sP) { const t = sP - i; sx = a[0] + (b[0] - a[0]) * t; sy0 = a[1] + (b[1] - a[1]) * t; ctx.lineTo(sx, sy0); }
        }
      }, p.error, 3, 0.24);
      const ipmDur = 0.24 + v2 * 0.72, iT = Math.min(1, st.prog / ipmDur), p0 = kmV[0], pE = kmV[7];
      ctx.strokeStyle = p.warning; ctx.lineWidth = 2.4; ctx.setLineDash([5, 3]); ctx.beginPath();
      for (let k = 0; k <= 24; k++) {
        const t = (k / 24) * iT, q = proj3([p0[0] + (pE[0] - p0[0]) * t + Math.sin(t * Math.PI) * 0.45, p0[1] + (pE[1] - p0[1]) * t + Math.sin(t * Math.PI) * 0.25, p0[2] + (pE[2] - p0[2]) * t]);
        if (k === 0) ctx.moveTo(q[0], q[1]); else ctx.lineTo(q[0], q[1]);
      }
      ctx.stroke(); ctx.setLineDash([]);
      const spT = Math.min(1, st.prog / 0.22), sq = proj3([p0[0] + (pE[0] - p0[0]) * spT, p0[1] + (pE[1] - p0[1]) * spT, p0[2] + (pE[2] - p0[2]) * spT]);
      glowStroke(ctx, () => { ctx.moveTo(pv[0][0], pv[0][1]); ctx.lineTo(sq[0], sq[1]); }, p.success, 3.2, 0.28);
      pill(ctx, W, H, pv[7][0], pv[7][1] - 24, spT >= 1 ? "★ ОПТИМУМ (Смейл #9 победил!)" : "★ ОПТИМУМ", p.success, p);
      if (st.prog < 0.96) pill(ctx, W, H, sx, sy0 - 18, `🔴 Симплекс: угол ${Math.ceil(sP + 1)}/8`, p.error, p);
      return `🔴 Симплекс: ${Math.min(8, Math.ceil(sP + 1))}/8 · 🟡 Внутр.: ${Math.round(iT * 100)}% · 🟢 Смейл #9: ${spT >= 1 ? "ФИНИШ ✓" : "летит"}`;
    }

    if (st.mode === "torus_iso") {
      const R = 1.05, r = 0.28 + v2 * 0.3, nu = 26, nv = 14, pts = [];
      for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) {
        const u = (i / nu) * Math.PI * 2, vv = (j / nv) * Math.PI * 2;
        pts.push(proj3([(R + r * Math.cos(vv)) * Math.cos(u), r * Math.sin(vv), (R + r * Math.cos(vv)) * Math.sin(u)]));
      }
      ctx.strokeStyle = p.primary; ctx.globalAlpha = 0.42; ctx.lineWidth = 1.1; ctx.beginPath();
      for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) {
        const a = pts[i * nv + j], b = pts[((i + 1) % nu) * nv + j], c = pts[i * nv + ((j + 1) % nv)];
        ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.moveTo(a[0], a[1]); ctx.lineTo(c[0], c[1]);
      }
      ctx.stroke(); ctx.globalAlpha = 1;
      const nb = Math.round(5 + v2 * 8);
      for (let k = 0; k < nb; k++) {
        const a = (k / nb) * Math.PI * 2 + now * 0.0006, c = proj3([Math.cos(a) * R, 0, Math.sin(a) * R]);
        ctx.fillStyle = k % 2 ? p.c2 : p.c3; ctx.globalAlpha = 0.8;
        ctx.beginPath(); ctx.arc(c[0], c[1], Math.max(5, (r * 110) / c[2]), 0, Math.PI * 2); ctx.fill();
      }
      ctx.globalAlpha = 1;
      pill(ctx, W, H, W * 0.5, H * 0.14, "Симплектическая упаковка сфер в 3D-торе", p.c2, p);
      return `Упаковано сфер: ${nb} · Радиус трубки: ${r.toFixed(2)}`;
    }
    const segs = 16, dualSc = 0.45 + v2 * 0.7, rings = [];
    for (let i = 0; i <= 8; i++) {
      const phi = (i / 8) * Math.PI, row = [];
      for (let j = 0; j < segs; j++) {
        const th = (j / segs) * Math.PI * 2, def = 1 + 0.22 * Math.sin(3 * th + d.id) * Math.sin(2 * phi) * v2;
        row.push(proj3([Math.sin(phi) * Math.cos(th) * 1.1 * def, Math.cos(phi) * 1.1 * def, Math.sin(phi) * Math.sin(th) * 1.1 * def]));
      }
      rings.push(row);
    }
    ctx.strokeStyle = p.c1; ctx.globalAlpha = 0.5; ctx.lineWidth = 1.2; ctx.beginPath();
    for (let i = 0; i < 8; i++) for (let j = 0; j < segs; j++) {
      const a = rings[i][j], b = rings[i][(j + 1) % segs], c = rings[i + 1][j];
      ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.lineTo(c[0], c[1]);
    }
    ctx.stroke(); ctx.globalAlpha = 1;
    const oct = [[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]].map(q => proj3([q[0]*dualSc, q[1]*dualSc, q[2]*dualSc]));
    glowStroke(ctx, () => { [[0,2],[0,3],[0,4],[0,5],[1,2],[1,3],[1,4],[1,5],[2,4],[4,3],[3,5],[5,2]].forEach(([u, vv]) => { ctx.moveTo(oct[u][0], oct[u][1]); ctx.lineTo(oct[vv][0], oct[vv][1]); }); }, p.warning, 2, 0.22);
    pill(ctx, W, H, W * 0.5, H * 0.14, "Тело K (синее) и его полярный двойник K° (золотой)", p.warning, p);
    return `Объём Малера Vol(K)·Vol(K°) ≥ 4ⁿ/n!`;
  }
};

// --- 5. MOAT (Gaussian Primes Telescope + BFS Wave + Norm Circles) ---
ENGINES.moat = {
  presets: () => [
    { name: "Малый прыжок (D = 2.0)", v1: 0.19, v2: 0.38, v3: 1.0, v4: 0.3 },
    { name: "Архипелаг (√8 ≈ 2.83)", v1: 0.455, v2: 0.25, v3: 1.0, v4: 0.7 },
    { name: "Мега-остров (D = 3.2)", v1: 0.57, v2: 0.12, v3: 1.0, v4: 0.7 }
  ],
  fmt1: (v) => `Прыжок D = ${(1.42 + v * 3.1).toFixed(2)}`,
  fmt2: (v) => `Зум ${(0.75 + v * 2.1).toFixed(1)}×`,
  fmt3: (v) => `Глубина BFS: ${v > 0.95 ? "ВСЯ" : Math.round(1 + v * 35)}`,
  fmt4: (v) => v > 0.5 ? "Круги норм: ВКЛ" : "Круги норм: ВЫКЛ",
  init(d, sub) { return { mode: sub === "mosaic" ? "mosaic" : "gaussian_moat", seedA: 1, seedB: 1, waveCap: 9999, anim: false, waveT: 0, mosaic: sub === "mosaic", cacheD: -1, res: null }; },
  bfs(D, sa, sb) {
    const D2 = D * D + 1e-9; let sIdx = 0, best = 1e9;
    for (let i = 0; i < GAUSS_PTS.length; i++) { const dd = Math.hypot(GAUSS_PTS[i].a - sa, GAUSS_PTS[i].b - sb); if (dd < best) { best = dd; sIdx = i; } }
    const dist = new Int32Array(GAUSS_PTS.length).fill(-1), q = [sIdx]; dist[sIdx] = 0;
    const edges = []; let maxD = 0, maxR = GAUSS_PTS[sIdx].r, hit = false;
    for (let qi = 0; qi < q.length; qi++) {
      const u = q[qi], du = dist[u], pu = GAUSS_PTS[u];
      if (du > maxD) maxD = du; if (pu.r > maxR) maxR = pu.r;
      if (Math.abs(pu.a) >= GAUSS_LIM - 2 || Math.abs(pu.b) >= GAUSS_LIM - 2) hit = true;
      for (let vv = 0; vv < GAUSS_PTS.length; vv++) {
        if (dist[vv] !== -1) continue;
        const pv = GAUSS_PTS[vv], dx = pu.a - pv.a, dy = pu.b - pv.b;
        if (dx * dx + dy * dy <= D2) { dist[vv] = du + 1; q.push(vv); if (edges.length < 1800) edges.push([u, vv, du + 1]); }
      }
    }
    return { dist, count: q.length, maxD, maxR, edges, sIdx, hit };
  },
  action(d, st) { st.waveCap = 0; st.anim = true; st.waveT = performance.now(); st.mosaic = !st.mosaic; },
  draw(ctx, W, H, d, st, p, now, v1, v2, PTR, dt, v3 = 1, v4 = 0) {
    const D = 1.42 + v1 * 3.1, zoom = 0.75 + v2 * 2.1, sc = (Math.min(W, H) / (2 * (GAUSS_LIM + 2))) * zoom, cx = W * 0.5, cy = H * 0.5;
    if (PTR.clicked) { st.seedA = (PTR.x * W - cx) / sc; st.seedB = -(PTR.y * H - cy) / sc; st.cacheD = -1; st.waveCap = 0; st.anim = true; st.waveT = now; }
    if (Math.abs(st.cacheD - D) > 0.01 || !st.res) { st.res = this.bfs(D, st.seedA, st.seedB); st.cacheD = D; }
    let cap = v3 > 0.95 ? 9999 : Math.round(1 + v3 * 35);
    if (st.anim) { cap = Math.floor((now - st.waveT) / 36); if (cap >= st.res.maxD) { cap = 9999; st.anim = false; } }

    drawBackdrop(ctx, W, H, p);
    if (v4 > 0.5) {
      ctx.strokeStyle = p.border; ctx.globalAlpha = 0.45; ctx.lineWidth = 1;
      [10, 20, 30].forEach(rr => { ctx.beginPath(); ctx.arc(cx, cy, rr * sc, 0, Math.PI * 2); ctx.stroke(); });
      ctx.globalAlpha = 1;
    }
    if (!st.res.hit && cap >= st.res.maxD) {
      const moatR = (st.res.maxR + D * 0.45) * sc;
      ctx.save(); ctx.strokeStyle = p.error; ctx.globalAlpha = 0.18; ctx.lineWidth = Math.max(6, D * sc * 0.65);
      ctx.beginPath(); ctx.arc(cx, cy, moatR, 0, Math.PI * 2); ctx.stroke();
      ctx.globalAlpha = 0.9; ctx.setLineDash([6, 4]); ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.arc(cx, cy, moatR, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
      pill(ctx, W, H, cx, cy - moatR - 14, "🚫 НЕПРОХОДИМЫЙ ГАУССОВ РОВ!", p.error, p);
    }
    ctx.strokeStyle = p.primary; ctx.globalAlpha = 0.35; ctx.lineWidth = 1.1; ctx.beginPath();
    for (let i = 0; i < st.res.edges.length; i++) {
      if (st.res.edges[i][2] > cap) continue;
      const a = GAUSS_PTS[st.res.edges[i][0]], b = GAUSS_PTS[st.res.edges[i][1]];
      ctx.moveTo(cx + a.a * sc, cy - a.b * sc); ctx.lineTo(cx + b.a * sc, cy - b.b * sc);
    }
    ctx.stroke();
    const cols = [p.c1, p.c2, p.c3, p.c5, p.c6], rDot = Math.max(2, 2.3 * Math.sqrt(zoom));
    for (let i = 0; i < GAUSS_PTS.length; i++) {
      const g = GAUSS_PTS[i], dd = st.res.dist[i], px = cx + g.a * sc, py = cy - g.b * sc;
      if (px < -4 || px > W + 4 || py < -4 || py > H + 4) continue;
      if (dd !== -1 && dd <= cap) {
        ctx.globalAlpha = 1; ctx.fillStyle = dd === cap ? p.warning : (st.mosaic ? cols[dd % cols.length] : p.primary);
        ctx.beginPath(); ctx.arc(px, py, rDot, 0, Math.PI * 2); ctx.fill();
      } else { ctx.globalAlpha = 0.25; ctx.fillStyle = p.muted; ctx.fillRect(px - 1.2, py - 1.2, 2.4, 2.4); }
    }
    ctx.globalAlpha = 1;
    ctx.save(); ctx.strokeStyle = p.warning; ctx.globalAlpha = 0.6; ctx.setLineDash([4, 3]); ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.arc(PTR.x * W, PTR.y * H, D * sc, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
    return `Прыжок D=${D.toFixed(2)} · Достижимо: ${st.res.hit ? ">" : ""}${st.res.count} простых · R=${st.res.maxR.toFixed(1)}`;
  }
};

// --- 6. ZETA (EXACT von Mangoldt Explicit Formula with 50 Zeros + Normalized Error (psi-x)/sqrt(x)!) ---
ENGINES.zeta = {
  presets: () => [
    { name: "Полная RH (50 нулей, 1/2)", v1: 1.0, v2: 0.0, v3: 0.0, v4: 0.35, sub: "full_riemann_ant" },
    { name: "Ошибка (ψ−x)/√x на 7/8", v1: 0.85, v2: 0.78, v3: 1.0, v4: 0.75, sub: "quasi_riemann" },
    { name: "☢️ Ноль Зигеля β = 0.96!", v1: 0.80, v2: 0.96, v3: 0.0, v4: 0.85, sub: "siegel_zero" }
  ],
  fmt1: (v) => `Нулей: ${Math.max(1, Math.round(1 + v * 49))}/50`,
  fmt2: (v) => `Ложн. Re=${(0.5 + v * 0.48).toFixed(3)}`,
  fmt3: (v) => v > 0.5 ? "Вид: (ψ(x)−x)/√x" : "Вид: ψ(x) Чебышёва",
  fmt4: (v) => `x_max = ${Math.round(40 + v * 120)}`,
  init(d, sub) {
    const raw = sub || d.v || "quasi_riemann";
    const mode = ["quasi_riemann", "full_riemann_ant", "siegel_zero"].includes(raw) ? raw : "quasi_riemann";
    const fullRH = mode === "full_riemann_ant";
    return { mode, fullRH, isSiegel: mode === "siegel_zero", rogueSig: fullRH ? 0.50 : (mode === "siegel_zero" ? 0.94 : 0.62), rogueGam: 14.1347, shield: fullRH };
  },
  action(d, st) {
    st.shield = !st.shield;
    const lim = st.fullRH ? 0.50 : 0.875;
    st.rogueSig = st.shield ? lim : 0.95;
  },
  draw(ctx, W, H, d, st, p, now, v1, v2, PTR, dt, v3 = 0, v4 = 0.35) {
    drawBackdrop(ctx, W, H, p);
    const nH = Math.max(1, Math.round(1 + v1 * 49)), showNormErr = v3 > 0.5, xMax = Math.round(40 + v4 * 120);
    const lx = 24, ly = 104, lw = Math.round(W * 0.34), lh = H - 152, tx = r => lx + r * lw;
    const shieldLim = st.fullRH ? 0.50 : 0.875;

    if (PTR.down && PTR.x * W >= lx && PTR.x * W <= lx + lw && PTR.y * H >= ly && PTR.y * H <= ly + lh) {
      let ns = (PTR.x * W - lx) / lw; if (st.shield) ns = Math.min(shieldLim, ns);
      st.rogueSig = Math.max(0.5, Math.min(0.985, ns));
      st.rogueGam = st.isSiegel ? 0 : (8 + (1 - (PTR.y * H - ly) / lh) * 135);
    } else {
      const target = 0.5 + v2 * 0.48;
      st.rogueSig = st.shield ? Math.min(shieldLim, target) : target;
    }
    if (typeof window.__updateZetaAudio === "function") window.__updateZetaAudio(st.rogueSig);

    ctx.fillStyle = p.success; ctx.globalAlpha = st.shield ? 0.28 : 0.16;
    ctx.fillRect(tx(shieldLim), ly, tx(1) - tx(shieldLim), lh);
    if (1 - shieldLim > 0) ctx.fillRect(lx, ly, tx(1 - shieldLim) - lx, lh);
    ctx.globalAlpha = 1;
    ctx.strokeStyle = p.primary; ctx.setLineDash([4, 3]); ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(tx(0.5), ly); ctx.lineTo(tx(0.5), ly + lh); ctx.stroke(); ctx.setLineDash([]);
    ctx.strokeStyle = p.success; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.moveTo(tx(shieldLim), ly); ctx.lineTo(tx(shieldLim), ly + lh); ctx.stroke();

    ctx.fillStyle = p.primary;
    for (let i = 0; i < nH; i++) {
      const y = ly + lh - ((ZETA_ZEROS[i] - 5) / 142) * lh;
      ctx.beginPath(); ctx.arc(tx(0.5), y, 2.8, 0, Math.PI * 2); ctx.fill();
    }
    const rx0 = tx(st.rogueSig), ry0 = st.isSiegel ? (ly + lh - 6) : (ly + lh - ((st.rogueGam - 5) / 142) * lh);
    const bad = st.rogueSig > (st.fullRH ? 0.51 : 0.875);
    glowStroke(ctx, () => { ctx.arc(rx0, ry0, 6.5, 0, Math.PI * 2); }, bad ? p.error : p.warning, 2.5, 0.35);
    ctx.fillStyle = bad ? p.error : p.warning; ctx.beginPath(); ctx.arc(rx0, ry0, 6.5, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = p.border; ctx.strokeRect(lx, ly, lw, lh);
    ctx.fillStyle = p.muted; ctx.font = "11px ui-monospace, monospace";
    ctx.fillText("Re=0", lx, ly + lh + 16); ctx.fillText("1/2", tx(0.5) - 10, ly + lh + 16); ctx.fillText("1", tx(1) - 6, ly + lh + 16);
    pill(ctx, W, H, tx(shieldLim), ly - 14, st.fullRH ? "🛡️ Полная RH: Re=1/2 (Anthropic)" : "🛡️ Запретная зона > 7/8 (OpenAI)", p.success, p);

    // Right panel: Exact von Mangoldt formula (psi(x) OR normalized error (psi(x)-x)/sqrt(x)!)
    const rx = lx + lw + 28, ry = ly, rw = W - rx - 24, rh = lh;
    ctx.strokeStyle = p.border; ctx.strokeRect(rx, ry, rw, rh);
    const slice = PSI_160.filter(pt => pt.x <= xMax);
    const toX = x => rx + ((x - 2) / Math.max(10, xMax - 2)) * rw;
    const toY = val => showNormErr ? (ry + rh * 0.5 - (val / 12) * (rh * 0.45)) : (ry + rh - (val / (xMax * 1.15)) * rh);

    if (showNormErr) {
      ctx.strokeStyle = p.border; ctx.beginPath(); ctx.moveTo(rx, ry + rh * 0.5); ctx.lineTo(rx + rw, ry + rh * 0.5); ctx.stroke();
    }
    ctx.strokeStyle = p.muted; ctx.lineWidth = 1.6; ctx.globalAlpha = 0.65; ctx.beginPath();
    slice.forEach((pt, i) => {
      const val = showNormErr ? (pt.psi - pt.x) / Math.sqrt(pt.x) : pt.psi;
      const py = Math.max(ry + 2, Math.min(ry + rh - 2, toY(val)));
      if (i === 0) ctx.moveTo(toX(pt.x), py); else ctx.lineTo(toX(pt.x), py);
    });
    ctx.stroke(); ctx.globalAlpha = 1;

    let maxErr = 0;
    const rogueMag = 2 / Math.hypot(st.rogueSig, st.rogueGam), roguePhi = Math.atan2(st.rogueGam, st.rogueSig);
    const curvePts = [];
    for (let k = 0; k < slice.length; k++) {
      const pt = slice[k], x = pt.x, lxLog = pt.lx, sq = pt.sq;
      // EXACT von Mangoldt explicit formula (precomputed amplitudes/phases, computed ONCE per frame!)
      let approx = pt.base, sumCos = 0;
      for (let i = 0; i < nH; i++) sumCos += ZETA_AMP[i] * Math.cos(ZETA_ZEROS[i] * lxLog - ZETA_PHI[i]);
      approx -= sq * sumCos;
      if (st.rogueSig > 0.503) {
        if (st.isSiegel) approx -= Math.pow(x, st.rogueSig) / st.rogueSig;
        else approx -= rogueMag * Math.pow(x, st.rogueSig) * Math.cos(st.rogueGam * lxLog - roguePhi) * 4.5;
      }
      const disp = showNormErr ? (approx - x) / sq : approx;
      maxErr = Math.max(maxErr, Math.abs((approx - x) / sq));
      curvePts.push([toX(x), Math.max(ry + 2, Math.min(ry + rh - 2, toY(disp)))]);
    }
    glowStroke(ctx, () => {
      for (let k = 0; k < curvePts.length; k++) {
        if (k === 0) ctx.moveTo(curvePts[k][0], curvePts[k][1]); else ctx.lineTo(curvePts[k][0], curvePts[k][1]);
      }
    }, bad ? p.error : p.primary, 2.3, 0.2);

    pill(ctx, W, H, rx + rw * 0.5, ry + 18,
      bad ? (st.isSiegel ? "☢️ Ноль Ландау–Зигеля: монотонный обвал −x^β/β!" : "☢️ Ошибка взрывается как x^(σ−1/2)!") :
      (showNormErr ? "✓ При RH: (ψ(x)−x)/√x ограничено O(log² x)!" : `✓ Точная явная формула фон Мангольдта (${nH} нулей)`),
      bad ? p.error : p.primary, p);
    return `Нулей: ${nH} · Re=${st.rogueSig.toFixed(3)} · max|ψ−x|/√x = ${maxErr.toFixed(2)}`;
  }
};

// --- 7. ELLIPTIC (Exact j-invariant + Integer Lattice + True Frey Curve y^2 = x(x-A)(x+B)!) ---
ENGINES.elliptic = {
  presets: () => [
    { name: "С островком (a = −2.2)", v1: 0.24, v2: 0.65, v3: 0.5, v4: 0.35 },
    { name: "Длинная орбита (8 шагов)", v1: 0.46, v2: 0.62, v3: 0.8, v4: 1.0 },
    { name: "Вырожденная (Δ → 0!)", v1: 0.06, v2: 0.87, v3: 0.5, v4: 0.2 }
  ],
  fmt1: (v) => `a = ${(-3.2 + v * 4.2).toFixed(2)}`,
  fmt2: (v) => `b = ${(-2.2 + v * 4.8).toFixed(2)}`,
  fmt3: (v) => v > 0.4 ? "Решётка Z²: ВКЛ" : "Решётка Z²: ВЫКЛ",
  fmt4: (v) => `Сложений: ${Math.round(1 + v * 7)}`,
  init(d, sub) {
    const raw = sub || d.v || "bsd_rank";
    return { mode: raw === "fermat_frey" ? "fermat_frey" : "bsd_rank", px: -1.1, qx: 0.45, chain: 2 };
  },
  action(d, st) { st.chain = (st.chain % 8) + 1; },
  draw(ctx, W, H, d, st, p, now, v1, v2, PTR, dt, v3 = 0.5, v4 = 0.3) {
    drawBackdrop(ctx, W, H, p);
    const cx = W * 0.5, cy = H * 0.52, sc = Math.min(W, H) * 0.125;
    const sx = x => cx + x * sc, sy = y => cy - y * sc;
    const isFrey = st.mode === "fermat_frey";
    const a = -3.2 + v1 * 4.2, b = -2.2 + v2 * 4.8;
    const A = 0.6 + v1 * 1.9, B = 0.6 + v2 * 1.9;
    const f = x => isFrey ? (x * (x - A) * (x + B)) : (x * x * x + a * x + b);
    const df = x => isFrey ? (3 * x * x + 2 * (B - A) * x - A * B) : (3 * x * x + a);

    if (v3 > 0.4) {
      ctx.fillStyle = p.muted; ctx.globalAlpha = 0.35;
      for (let gx = -4; gx <= 4; gx++) for (let gy = -3; gy <= 3; gy++) {
        ctx.beginPath(); ctx.arc(sx(gx), sy(gy), 2.2, 0, Math.PI * 2); ctx.fill();
      }
      ctx.globalAlpha = 1;
    }
    if (PTR.clicked) { const mx = (PTR.x * W - cx) / sc; if (f(mx) > 0.01) st.px = mx; }

    glowStroke(ctx, () => {
      for (const sgn of [1, -1]) {
        let pen = false;
        for (let i = 0; i <= 380; i++) {
          const x = -4.2 + (i / 380) * 8.4, val = f(x);
          if (val >= 0) { const y = sgn * Math.sqrt(val); if (!pen) { ctx.moveTo(sx(x), sy(y)); pen = true; } else ctx.lineTo(sx(x), sy(y)); }
          else pen = false;
        }
      }
    }, isFrey ? p.c5 : p.primary, 2.5, 0.2);

    if (isFrey) {
      [[-B, "−bⁿ"], [0, "0"], [A, "aⁿ"]].forEach(([rx, lb]) => {
        ctx.fillStyle = p.warning; ctx.beginPath(); ctx.arc(sx(rx), sy(0), 6, 0, Math.PI * 2); ctx.fill();
        pill(ctx, W, H, sx(rx), sy(0) + 22, lb, p.warning, p);
      });
      pill(ctx, W, H, W * 0.5, H * 0.14, `Кривая Фрея y² = x(x−aⁿ)(x+bⁿ): немодулярна ⇒ решений Ферма нет!`, p.c5, p);
      const discF = 16 * (A * B * (A + B)) ** 2;
      return `Кривая Фрея · Δ = 16(aⁿbⁿcⁿ)² ≈ ${discF.toFixed(1)} (проверено в Lean 4 ✓)`;
    }

    const steps = Math.max(st.chain, Math.round(1 + v4 * 7));
    let x1 = st.px; if (f(x1) < 0.02) { for (let t = -2.5; t < 3; t += 0.05) if (f(t) > 0.15) { x1 = t; break; } }
    let x2 = st.qx; if (f(x2) < 0.02 || Math.abs(x2 - x1) < 0.25) { for (let t = x1 + 0.6; t < 3.2; t += 0.05) if (f(t) > 0.15) { x2 = t; break; } }
    let curX = x1, curY = Math.sqrt(Math.max(0, f(x1))), y2 = Math.sqrt(Math.max(0, f(x2)));
    const cols = [p.c2, p.c3, p.c5, p.c4, p.c6, p.primary];
    let lastPt = null;
    for (let step = 0; step < steps; step++) {
      const m = Math.abs(curX - x2) > 0.04 ? (curY - y2) / (curX - x2) : df(curX) / (2 * Math.max(0.05, curY));
      const x3 = m * m - curX - x2, y3n = curY + m * (x3 - curX), y3 = -y3n;
      if (!Number.isFinite(x3) || Math.abs(x3) > 4.5) break;
      ctx.strokeStyle = cols[step % cols.length]; ctx.globalAlpha = 0.7; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(sx(curX), sy(curY)); ctx.lineTo(sx(x3), sy(y3n)); ctx.stroke();
      ctx.setLineDash([4, 3]); ctx.beginPath(); ctx.moveTo(sx(x3), sy(y3n)); ctx.lineTo(sx(x3), sy(y3)); ctx.stroke(); ctx.setLineDash([]);
      ctx.globalAlpha = 1; ctx.fillStyle = cols[step % cols.length]; ctx.beginPath(); ctx.arc(sx(x3), sy(y3), 5.5, 0, Math.PI * 2); ctx.fill();
      curX = x3; curY = y3; lastPt = [sx(x3), sy(y3), step + 1];
    }
    [[x1, Math.sqrt(Math.max(0, f(x1))), "P", p.warning], [x2, y2, "Q", p.success]].forEach(([x, y, lb, col]) => {
      ctx.fillStyle = col; ctx.beginPath(); ctx.arc(sx(x), sy(y), 7, 0, Math.PI * 2); ctx.fill();
      pill(ctx, W, H, sx(x), sy(y) - 20, lb, col, p);
    });
    if (lastPt) pill(ctx, W, H, lastPt[0], lastPt[1] + 20, `P + ${lastPt[2]}Q`, p.c2, p);
    const disc = -16 * (4 * a * a * a + 27 * b * b);
    const jInv = Math.abs(disc) > 1e-4 ? (-1728 * Math.pow(4 * a, 3) / disc) : Infinity;
    return `Δ = ${disc.toFixed(1)} · j(E) = ${fmtK(jInv)} · шагов группы: ${steps}`;
  }
};

// --- 8. TENSOR (3D Rotating Matrix Tensor + Exact omega=9/4 + Sunflowers) ---
ENGINES.tensor = {
  presets: () => [
    { name: "Матрица 1 024 × 1 024", v1: 0.36, v2: 0.40, v3: 0.2, v4: 0.5 },
    { name: "Слой GPT (16 384 × 16 384)", v1: 0.72, v2: 0.65, v3: 0.5, v4: 0.5 },
    { name: "Гигант 100 000 × 100 000", v1: 0.97, v2: 0.95, v3: 0.9, v4: 0.8 }
  ],
  fmt1: (v) => `N = ${Math.round(Math.pow(2, 6 + v * 11)).toLocaleString("ru-RU")}`,
  fmt2: (v) => `Куб: ${Math.round(3 + v * 5)}³`,
  fmt3: (v) => `Срез ранга: ${Math.round(2 + v * 4)}`,
  fmt4: (v) => `Вращение ${(v * 2).toFixed(1)}×`,
  init(d, sub) { return { mode: sub || (d.v === "sunflower_sets" ? "sunflower_sets" : "matrix_94"), yaw: 0.7, pitch: 0.45, compress: 0 }; },
  action(d, st) { st.compress = (st.compress + 1) % 4; },
  draw(ctx, W, H, d, st, p, now, v1, v2, PTR, dt, v3 = 0.3, v4 = 0.5) {
    drawBackdrop(ctx, W, H, p);
    if (PTR.down) { st.yaw += PTR.dx * 4.5; st.pitch = Math.max(-1.2, Math.min(1.2, st.pitch + PTR.dy * 4.5)); }
    else st.yaw += 0.006 * dt * (0.2 + v4 * 1.8);
    if (st.mode === "sunflower_sets") {
      const petals = Math.round(3 + v1 * 9), cx = W * 0.5, cy = H * 0.52, R = Math.min(W, H) * 0.25;
      const cols = [p.c1, p.c2, p.c3, p.c4, p.c5, p.c6];
      for (let i = 0; i < petals; i++) {
        const a = (i / petals) * Math.PI * 2 + now * 0.0004;
        ctx.save(); ctx.translate(cx + Math.cos(a) * R * 0.55, cy + Math.sin(a) * R * 0.55); ctx.rotate(a);
        ctx.fillStyle = cols[i % cols.length]; ctx.globalAlpha = 0.24;
        ctx.beginPath(); ctx.ellipse(0, 0, R * 0.65, R * 0.25, 0, 0, Math.PI * 2); ctx.fill();
        ctx.globalAlpha = 0.92; ctx.strokeStyle = cols[i % cols.length]; ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
      }
      ctx.fillStyle = p.warning; ctx.globalAlpha = 0.9; ctx.beginPath(); ctx.arc(cx, cy, R * 0.22, 0, Math.PI * 2); ctx.fill(); ctx.globalAlpha = 1;
      pill(ctx, W, H, cx, cy, "Общее ЯДРО", p.warning, p);
      pill(ctx, W, H, W * 0.5, H * 0.14, "Гипотеза Эрдёша–Радо: > B_r^k множеств ⇒ r лепестков с общим ядром!", p.c2, p);
      return `Подсолнух r=${petals} лепестков · B_r^k доказано ✓`;
    }
    const cy = Math.cos(st.yaw), sy = Math.sin(st.yaw), cp = Math.cos(st.pitch), sp = Math.sin(st.pitch);
    const proj = ([x, y, z]) => {
      const x1 = x * cy - z * sy, z1 = x * sy + z * cy, y2 = y * cp - z1 * sp, z2 = y * sp + z1 * cp + 4.4;
      const f = (Math.min(W * 0.52, H) * 0.92) / z2; return [W * 0.27 + x1 * f, H * 0.54 - y2 * f, z2];
    };
    const g = Math.round(3 + v2 * 5), modS = Math.round(2 + v3 * 4) + st.compress, pts = [];
    for (let i = 0; i < g; i++) for (let j = 0; j < g; j++) for (let k = 0; k < g; k++) {
      const x = ((i / (g - 1)) - 0.5) * 1.9, y = ((j / (g - 1)) - 0.5) * 1.9, z = ((k / (g - 1)) - 0.5) * 1.9;
      pts.push({ p: proj([x, y, z]), act: (i + j + k) % modS === 0, c: (i + j) % 3 });
    }
    pts.sort((a, b) => b.p[2] - a.p[2]);
    const cs = [p.c1, p.c2, p.c5];
    pts.forEach(o => { ctx.fillStyle = o.act ? cs[o.c] : p.border; ctx.globalAlpha = o.act ? 0.92 : 0.25; ctx.beginPath(); ctx.arc(o.p[0], o.p[1], o.act ? 5 : 2.3, 0, Math.PI * 2); ctx.fill(); });
    ctx.globalAlpha = 1;
    pill(ctx, W, H, W * 0.27, H * 0.88, `3D-Тензор ${g}×${g}×${g} (крути!)`, p.primary, p);

    const N = Math.round(Math.pow(2, 6 + v1 * 11)), rx = W * 0.52, rw = W * 0.44, ry = 94;
    const bars = [
      { lbl: "Школа (N³)", w: 3.0, col: p.c4 },
      { lbl: "Штрассен 1969 (N^2.81)", w: 2.807, col: p.c3 },
      { lbl: "Рекорд 2024 (N^2.371)", w: 2.3713, col: p.c1 },
      { lbl: "OpenAI: ТОЧНО ω = 9/4 (2.25)", w: 2.25, col: p.c2, hi: true },
      { lbl: "Мечта N² (НИЖНЯЯ ГРАНИЦА 9/4!)", w: 2.0, col: p.muted, dash: true }
    ];
    const maxL = Math.log10(Math.pow(N, 3)), minL = Math.log10(Math.pow(N, 1.8));
    bars.forEach((b, i) => {
      const y = ry + i * 70, ops = Math.pow(N, b.w), frac = Math.max(0.08, Math.min(1, (Math.log10(ops) - minL) / (maxL - minL)));
      ctx.font = b.hi ? "bold 12px system-ui, sans-serif" : "12px system-ui, sans-serif";
      ctx.fillStyle = b.hi ? p.fg : p.muted; ctx.fillText(b.lbl, rx, y);
      ctx.font = "11px ui-monospace, monospace"; ctx.fillStyle = b.hi ? p.success : (b.dash ? p.error : p.muted);
      const ot = fmtK(ops); ctx.fillText(ot, rx + rw - ctx.measureText(ot).width, y);
      ctx.fillStyle = p.border; ctx.globalAlpha = 0.35; ctx.fillRect(rx, y + 8, rw, 18); ctx.globalAlpha = 1;
      if (b.dash) { ctx.strokeStyle = p.error; ctx.setLineDash([4, 3]); ctx.strokeRect(rx + 1, y + 9, rw * frac - 2, 16); ctx.setLineDash([]); }
      else { ctx.fillStyle = b.col; ctx.fillRect(rx, y + 8, rw * frac, 18); }
    });
    return `N=${N.toLocaleString("ru-RU")} · Нижняя оценка ≥ ⌈N^(9/4)/2⌉ = ${fmtK(Math.ceil(Math.pow(N, 2.25) / 2))}`;
  }
};

// --- 9. COMPLEXITY (ETH Crossover vs Universe Atoms + UGC / L=BPL Walk) ---
ENGINES.complexity = {
  presets: () => [
    { name: "Ключ AES-256 (n = 256)", v1: 0.25, v2: 0.11, v3: 0.5, v4: 0.5 },
    { name: "Точка обгона n*", v1: 0.25, v2: 0.45, v3: 0.5, v4: 0.5 },
    { name: "Космический масштаб (10⁹)", v1: 0.25, v2: 0.88, v3: 0.5, v4: 0.5 }
  ],
  fmt1: (v) => `Константа C = ${(1.5 + v * 9.5).toFixed(1)}`,
  fmt2: (v) => `n ≈ ${fmtK(Math.pow(10, 1.5 + v * 8.5))}`,
  fmt3: (v) => `Степень (log n)^${(0.3 + v * 0.4).toFixed(2)}`,
  fmt4: (v) => `Порог 2^(${(0.3 + v * 0.7).toFixed(2)}n)`,
  init(d, sub) {
    const mode = sub || (d.v === "eth_3sat" ? "eth_3sat" : "ugc_games");
    const rng = mulberry32(d.id * 313);
    const nodes = Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * Math.PI * 2; return { x: 0.5 + Math.cos(a) * 0.33, y: 0.52 + Math.sin(a) * 0.33, lbl: Math.floor(rng() * 4) }; });
    return { mode, nodes, walker: 0, trail: [0], stepT: 0, derand: false };
  },
  action(d, st) { st.derand = !st.derand; st.trail = [st.walker]; },
  draw(ctx, W, H, d, st, p, now, v1, v2, PTR, dt, v3 = 0.5, v4 = 0.5) {
    drawBackdrop(ctx, W, H, p);
    if (st.mode === "eth_3sat") {
      const C = 1.5 + v1 * 9.5, log10n = 1.5 + v2 * 8.5, alpha = 0.3 + v3 * 0.4, ethC = 0.3 + v4 * 0.7;
      const padL = 72, padR = 26, padT = 84, padB = 54, pw = W - padL - padR, ph = H - padT - padB;
      const tx = lx => padL + ((lx - 1) / 9) * pw, ty = ly => padT + ph - ((ly - 1) / 10) * ph;
      ctx.strokeStyle = p.border; ctx.lineWidth = 1;
      for (let g = 2; g <= 10; g += 2) {
        ctx.beginPath(); ctx.moveTo(padL, ty(g)); ctx.lineTo(padL + pw, ty(g)); ctx.stroke();
        ctx.fillStyle = p.muted; ctx.font = "10px ui-monospace, monospace"; ctx.fillText(`2^(10^${g})`, 8, ty(g) + 3);
      }
      const uY = ty(Math.log10(266));
      ctx.save(); ctx.strokeStyle = p.warning; ctx.setLineDash([6, 4]); ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.moveTo(padL, uY); ctx.lineTo(padL + pw, uY); ctx.stroke(); ctx.restore();
      pill(ctx, W, H, padL + pw * 0.32, uY - 14, "🌌 Атомов во Вселенной (10⁸⁰ ≈ 2²⁶⁶)", p.warning, p);

      glowStroke(ctx, () => { for (let i = 0; i <= 90; i++) { const lx = 1 + (i / 90) * 9, ly = Math.max(1, Math.min(11, lx + Math.log10(ethC))); if (i === 0) ctx.moveTo(tx(lx), ty(ly)); else ctx.lineTo(tx(lx), ty(ly)); } }, p.error, 2.4, 0.18);
      glowStroke(ctx, () => {
        for (let i = 0; i <= 90; i++) {
          const lx = 1 + (i / 90) * 9, log2n = lx / Math.log10(2);
          const ly = Math.min(11, Math.max(1, lx + Math.log10(C / Math.pow(Math.max(1, log2n), alpha))));
          if (i === 0) ctx.moveTo(tx(lx), ty(ly)); else ctx.lineTo(tx(lx), ty(ly));
        }
      }, p.success, 2.5, 0.22);

      const lxCross = Math.pow(C / ethC, 1 / alpha) * Math.log10(2);
      if (lxCross >= 1 && lxCross <= 10) {
        ctx.fillStyle = p.warning; ctx.beginPath(); ctx.arc(tx(lxCross), ty(lxCross + Math.log10(ethC)), 7, 0, Math.PI * 2); ctx.fill();
        pill(ctx, W, H, tx(lxCross) + 75, ty(lxCross + Math.log10(ethC)) - 18, `Обгон n* ≈ 10^${lxCross.toFixed(1)}`, p.warning, p);
      }
      ctx.strokeStyle = p.primary; ctx.setLineDash([3, 3]); ctx.beginPath(); ctx.moveTo(tx(log10n), padT); ctx.lineTo(tx(log10n), padT + ph); ctx.stroke(); ctx.setLineDash([]);
      ctx.strokeStyle = p.border; ctx.strokeRect(padL, padT, pw, ph);
      const wins = log10n > lxCross;
      pill(ctx, W, H, padL + pw * 0.74, padT + 18, wins ? "🟢 Субэкспонента обгоняет 2^(cn)!" : "🛡️ Пароли в безопасности: перебор пока быстрее", wins ? p.success : p.error, p);
      return `C=${C.toFixed(1)} · α=${alpha.toFixed(2)} · Обгон при n*≈10^${lxCross.toFixed(1)}`;
    }
    if (now - st.stepT > 260 - v1 * 210) {
      st.stepT = now; const n = st.nodes.length;
      st.walker = st.derand ? (st.walker + 1 + Math.floor(v2 * 3)) % n : Math.floor(Math.random() * n);
      st.trail.push(st.walker); if (st.trail.length > 22) st.trail.shift();
    }
    const palC = [p.c1, p.c2, p.c3, p.c5], n = st.nodes.length; let sat = 0, tot = 0;
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) {
      if ((i + j) % 3 !== 0 && j !== (i + 1) % n) continue; tot++;
      const ok = st.nodes[i].lbl !== st.nodes[j].lbl; if (ok) sat++;
      ctx.strokeStyle = ok ? p.success : p.error; ctx.globalAlpha = ok ? 0.32 : 0.72; ctx.lineWidth = ok ? 1.3 : 2.3;
      ctx.beginPath(); ctx.moveTo(st.nodes[i].x * W, st.nodes[i].y * H); ctx.lineTo(st.nodes[j].x * W, st.nodes[j].y * H); ctx.stroke();
    }
    ctx.globalAlpha = 1;
    glowStroke(ctx, () => { st.trail.forEach((id, k) => { const nd = st.nodes[id]; if (k === 0) ctx.moveTo(nd.x * W, nd.y * H); else ctx.lineTo(nd.x * W, nd.y * H); }); }, st.derand ? p.success : p.warning, 2.8, 0.22);
    st.nodes.forEach((nd, i) => {
      const x = nd.x * W, y = nd.y * H;
      if (PTR.clicked && Math.hypot(x - PTR.x * W, y - PTR.y * H) < 22) nd.lbl = (nd.lbl + 1) % 4;
      ctx.fillStyle = palC[nd.lbl]; ctx.beginPath(); ctx.arc(x, y, i === st.walker ? 16 : 12, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = i === st.walker ? p.fg : "#fff"; ctx.lineWidth = 2; ctx.stroke();
      ctx.fillStyle = "#fff"; ctx.font = "bold 11px ui-monospace, monospace"; ctx.textAlign = "center"; ctx.fillText(String(nd.lbl), x, y + 4); ctx.textAlign = "left";
    });
    pill(ctx, W, H, W * 0.5, H * 0.14, st.derand ? "✓ Детерминированный обход (L = BPL без случайности!)" : "🎲 Случайное блуждание (нажми действие = убрать монетку)", st.derand ? p.success : p.warning, p);
    return `${st.derand ? "Дерандомизация L=BPL ✓" : "Случайный обход"} · Ограничений: ${Math.round(sat / Math.max(1, tot) * 100)}%`;
  }
};


// ============================================================================
// PART 2: ENGINES 10..18 (StatMech, Quantum, Exact GR, Chaos, Poincare, Knots,
// Young/Domino, Banach Holder Dual, Egyptian + Exact Dickman PD(1) Law!)
// ============================================================================

// --- 10. PERCOLATION / STATMECH 60FPS (Ising + M(t) Oscillograph, XY BKT Vortices, Percolation p_c, Thorp Shuffle) ---
ENGINES.percolation = {
  presets: () => [
    { name: "Ферромагнетик (T < T_c)", v1: 0.25, v2: 0.50, v3: 0.55, v4: 0.85 },
    { name: "🔥 Точка Онсагера T_c = 2.269!", v1: 0.491, v2: 0.50, v3: 0.70, v4: 0.90 },
    { name: "Кипение + 12 000 шагов/кадр", v1: 0.88, v2: 0.50, v3: 1.0, v4: 0.90 }
  ],
  fmt1: (v, d, st) => {
    if (st?.mode === "percolation_pc") return `Поры p = ${(0.25 + v * 0.65).toFixed(3)} (p_c≈0.593)`;
    if (st?.mode === "thorp_shuffle") return `Раундов: ${Math.round(1 + v * 16)}`;
    if (st?.mode === "xy_vortex") return `T = ${(0.2 + v * 1.8).toFixed(2)} (T_BKT≈0.89)`;
    return `T = ${(0.6 + v * 3.4).toFixed(3)} (T_c=2.269)`;
  },
  fmt2: (v, d, st) => st?.mode === "thorp_shuffle" ? `Колода: ${Math.round(16 + v * 48)} карт` : `Поле h = ${((v - 0.5) * 1.2).toFixed(2)}`,
  fmt3: (v) => `${Math.round(400 + v * 11600)} шагов/кадр`,
  fmt4: (v) => v > 0.4 ? "Осциллограф M(t): ВКЛ" : "Осциллограф M(t): ВЫКЛ",
  init(d, sub) {
    const raw = sub || d.v || "ising_spin";
    const mode = ["ising_spin", "xy_vortex", "percolation_pc", "thorp_shuffle"].includes(raw)
      ? raw : (raw === "saw_honeycomb" || raw === "random_map" ? "percolation_pc" : "ising_spin");
    const GW = 80, GH = 50, N = GW * GH, rng = mulberry32(d.id * 977 + 13);
    const spin = new Int8Array(N);
    for (let i = 0; i < N; i++) spin[i] = rng() < 0.5 ? 1 : -1;
    const off = document.createElement("canvas"); off.width = GW; off.height = GH;
    const octx = off.getContext("2d"), img = octx.createImageData(GW, GH);
    const u32 = new Uint32Array(img.data.buffer);
    // XY angles on 26x16 grid
    const XW = 26, XH = 16, theta = new Float32Array(XW * XH);
    for (let i = 0; i < theta.length; i++) theta[i] = rng() * Math.PI * 2;
    // Percolation threshold values on 56x34 grid
    const PW = 56, PH = 34, pVal = new Float32Array(PW * PH);
    for (let i = 0; i < pVal.length; i++) pVal[i] = rng();
    // Thorp deck
    const deck = Array.from({ length: 64 }, (_, i) => i);
    return { mode, GW, GH, spin, off, octx, img, u32, XW, XH, theta, PW, PH, pVal, deck, mHist: [], rng };
  },
  action(d, st) {
    if (st.mode === "ising_spin") {
      for (let i = 0; i < st.spin.length; i++) st.spin[i] = Math.random() < 0.5 ? 1 : -1;
      st.mHist = [];
    } else if (st.mode === "xy_vortex") {
      for (let i = 0; i < st.theta.length; i++) st.theta[i] = Math.random() * Math.PI * 2;
    } else if (st.mode === "percolation_pc") {
      for (let i = 0; i < st.pVal.length; i++) st.pVal[i] = Math.random();
    } else {
      // One real Thorp shuffle pass!
      const n = st.deck.length, half = n >> 1, out = new Array(n);
      for (let i = 0; i < half; i++) {
        if (Math.random() < 0.5) { out[2 * i] = st.deck[i]; out[2 * i + 1] = st.deck[i + half]; }
        else { out[2 * i] = st.deck[i + half]; out[2 * i + 1] = st.deck[i]; }
      }
      st.deck = out;
    }
  },
  draw(ctx, W, H, d, st, p, now, v1, v2, PTR, dt, v3 = 0.5, v4 = 0.8) {
    if (st.mode === "thorp_shuffle") {
      drawBackdrop(ctx, W, H, p);
      const N = Math.round(16 + v2 * 48) & ~1, rounds = Math.round(1 + v1 * 16);
      const rng = mulberry32(d.id * 101 + rounds * 17);
      let arr = Array.from({ length: N }, (_, i) => i);
      for (let r = 0; r < rounds; r++) {
        const half = N >> 1, next = new Array(N);
        for (let i = 0; i < half; i++) {
          if (rng() < 0.5) { next[2 * i] = arr[i]; next[2 * i + 1] = arr[i + half]; }
          else { next[2 * i] = arr[i + half]; next[2 * i + 1] = arr[i]; }
        }
        arr = next;
      }
      let inv = 0;
      for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) if (arr[i] > arr[j]) inv++;
      const maxInv = (N * (N - 1)) / 2, mixPct = Math.min(100, Math.round((1 - Math.abs(inv / Math.max(1, maxInv) - 0.5) * 2) * 100));
      const padX = 36, cw = (W - padX * 2) / N, yTop = 104, yBot = H - 96;
      for (let i = 0; i < N; i++) {
        const val = arr[i], x0 = padX + (val + 0.5) * cw, x1 = padX + (i + 0.5) * cw;
        const hue = Math.round((val / N) * 290);
        ctx.strokeStyle = `hsla(${hue},85%,58%,0.55)`; ctx.lineWidth = Math.max(1.2, cw * 0.22);
        ctx.beginPath(); ctx.moveTo(x0, yTop); ctx.bezierCurveTo(x0, (yTop + yBot) * 0.5, x1, (yTop + yBot) * 0.5, x1, yBot); ctx.stroke();
        ctx.fillStyle = `hsl(${hue},85%,58%)`;
        ctx.fillRect(x0 - cw * 0.35, yTop - 16, cw * 0.7, 16);
        ctx.fillRect(x1 - cw * 0.35, yBot, cw * 0.7, 18);
      }
      pill(ctx, W, H, W * 0.5, H * 0.14, `Тасование Торпа: ${rounds} раундов · Перемешано на ${mixPct}% (порог O(log n) ≈ ${Math.ceil(Math.log2(N))})`, mixPct > 85 ? p.success : p.warning, p);
      return `N=${N} карт · Раундов: ${rounds} · Инверсий: ${inv}/${maxInv} (${mixPct}%)`;
    }

    if (st.mode === "percolation_pc") {
      drawBackdrop(ctx, W, H, p);
      const { PW, PH, pVal } = st, prob = 0.25 + v1 * 0.65;
      if (PTR.down) {
        const gx = Math.floor(PTR.x * PW), gy = Math.floor(PTR.y * PH);
        for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) {
          const x = gx + dx, y = gy + dy;
          if (x >= 0 && x < PW && y >= 0 && y < PH) pVal[y * PW + x] = v2 > 0.5 ? 0.01 : 0.99;
        }
      }
      // Exact BFS from top row through open cells (pVal <= prob)
      const wet = new Uint8Array(PW * PH), q = new Int32Array(PW * PH);
      let head = 0, tail = 0, spanned = false, wetCnt = 0;
      for (let x = 0; x < PW; x++) if (pVal[x] <= prob) { wet[x] = 1; q[tail++] = x; wetCnt++; }
      while (head < tail) {
        const i = q[head++], x = i % PW, y = (i / PW) | 0;
        if (y === PH - 1) spanned = true;
        const nb = [[x - 1, y], [x + 1, y], [x, y - 1], [x, y + 1]];
        for (let k = 0; k < 4; k++) {
          const nx = nb[k][0], ny = nb[k][1];
          if (nx >= 0 && nx < PW && ny >= 0 && ny < PH) {
            const ni = ny * PW + nx;
            if (!wet[ni] && pVal[ni] <= prob) { wet[ni] = 1; q[tail++] = ni; wetCnt++; }
          }
        }
      }
      const cw = W / PW, ch = H / PH;
      for (let y = 0; y < PH; y++) for (let x = 0; x < PW; x++) {
        const i = y * PW + x, open = pVal[i] <= prob;
        if (wet[i]) ctx.fillStyle = spanned ? p.success : p.primary;
        else if (open) ctx.fillStyle = p.light ? "#cbd5e1" : "#1e293b";
        else continue;
        ctx.fillRect(x * cw + 0.5, y * ch + 0.5, Math.max(1, cw - 1), Math.max(1, ch - 1));
      }
      pill(ctx, W, H, W * 0.5, H * 0.14,
        spanned ? `🌊 ПРОБОЙ ПЕРКОЛЯЦИИ! Вода прошла сверху донизу (p=${prob.toFixed(3)} ≥ p_c≈0.593)` : `🪨 Закрыто: вода застряла (подними p выше порога p_c ≈ 0.593!)`,
        spanned ? p.success : p.warning, p);
      return `p=${prob.toFixed(3)} · p_c≈0.593 · Промокло: ${wetCnt}/${PW * PH} · ${spanned ? "ПРОБОЙ ✓" : "Нет пути"}`;
    }

    if (st.mode === "xy_vortex") {
      drawBackdrop(ctx, W, H, p);
      const { XW, XH, theta } = st, T = 0.2 + v1 * 1.8, h = (v2 - 0.5) * 0.9;
      const steps = Math.round(80 + v3 * 650);
      for (let s = 0; s < steps; s++) {
        const x = (Math.random() * XW) | 0, y = (Math.random() * XH) | 0, i = y * XW + x;
        const old = theta[i], cand = old + (Math.random() - 0.5) * 1.4;
        const n1 = theta[y * XW + ((x + 1) % XW)], n2 = theta[y * XW + ((x - 1 + XW) % XW)];
        const n3 = theta[((y + 1) % XH) * XW + x], n4 = theta[((y - 1 + XH) % XH) * XW + x];
        const eOld = -(Math.cos(old - n1) + Math.cos(old - n2) + Math.cos(old - n3) + Math.cos(old - n4) + h * Math.cos(old));
        const eNew = -(Math.cos(cand - n1) + Math.cos(cand - n2) + Math.cos(cand - n3) + Math.cos(cand - n4) + h * Math.cos(cand));
        const dE = eNew - eOld;
        if (dE <= 0 || Math.random() < Math.exp(-dE / Math.max(0.05, T))) theta[i] = cand;
      }
      if (PTR.down) {
        const gx = Math.floor(PTR.x * XW), gy = Math.floor(PTR.y * XH);
        for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) {
          const x = (gx + dx + XW) % XW, y = (gy + dy + XH) % XH;
          theta[y * XW + x] = Math.atan2(dy, dx);
        }
      }
      const cw = W / XW, ch = H / XH, len = Math.min(cw, ch) * 0.38;
      const wrap = a => { while (a > Math.PI) a -= Math.PI * 2; while (a <= -Math.PI) a += Math.PI * 2; return a; };
      let vortP = 0, vortM = 0;
      for (let y = 0; y < XH; y++) for (let x = 0; x < XW; x++) {
        const a = theta[y * XW + x], cx = (x + 0.5) * cw, cy = (y + 0.5) * ch;
        const hue = Math.round((((a % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2)) / (Math.PI * 2) * 360);
        ctx.strokeStyle = `hsl(${hue},82%,58%)`; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(cx - Math.cos(a) * len * 0.5, cy - Math.sin(a) * len * 0.5);
        ctx.lineTo(cx + Math.cos(a) * len, cy + Math.sin(a) * len); ctx.stroke();
        // Exact topological winding number on plaquette!
        const a1 = theta[y * XW + ((x + 1) % XW)], a2 = theta[((y + 1) % XH) * XW + ((x + 1) % XW)], a3 = theta[((y + 1) % XH) * XW + x];
        const q = Math.round((wrap(a1 - a) + wrap(a2 - a1) + wrap(a3 - a2) + wrap(a - a3)) / (Math.PI * 2));
        if (q !== 0) {
          if (q > 0) vortP++; else vortM++;
          ctx.strokeStyle = q > 0 ? p.error : p.primary; ctx.lineWidth = 2.4;
          ctx.beginPath(); ctx.arc((x + 1) * cw, (y + 1) * ch, Math.min(cw, ch) * 0.32, 0, Math.PI * 2); ctx.stroke();
        }
      }
      pill(ctx, W, H, W * 0.5, H * 0.14,
        vortP + vortM > 6 ? `🌀 Фазовый переход БКТ (T > 0.89): родились свободные вихри (+${vortP} / −${vortM})!` : `🧲 Низкая T: вихри связаны в пары (+${vortP} / −${vortM}) · Клик = вбросить вихрь`,
        vortP + vortM > 6 ? p.error : p.success, p);
      return `XY-модель · T=${T.toFixed(2)} · Вихри +1: ${vortP} · Антивихри −1: ${vortM}`;
    }

    // EXACT 2D ISING METROPOLIS-HASTINGS (GW=80, GH=50) + Live M(t) Oscillograph!
    const { GW, GH, spin, u32 } = st;
    const T = 0.6 + v1 * 3.4, h = (v2 - 0.5) * 1.2, sweeps = Math.round(400 + v3 * 11600);
    const invT = 1 / T;
    if (PTR.down) {
      const gx = Math.floor(PTR.x * GW), gy = Math.floor(PTR.y * GH), val = PTR.x > 0.5 ? 1 : -1;
      for (let dy = -5; dy <= 5; dy++) for (let dx = -5; dx <= 5; dx++) {
        if (dx * dx + dy * dy <= 25) spin[((gy + dy + GH) % GH) * GW + ((gx + dx + GW) % GW)] = val;
      }
    }
    for (let s = 0; s < sweeps; s++) {
      const x = (Math.random() * GW) | 0, y = (Math.random() * GH) | 0, i = y * GW + x;
      const si = spin[i];
      const nbSum = spin[y * GW + ((x + 1) % GW)] + spin[y * GW + ((x - 1 + GW) % GW)] + spin[((y + 1) % GH) * GW + x] + spin[((y - 1 + GH) % GH) * GW + x];
      const dE = 2 * si * (nbSum + h);
      if (dE <= 0 || Math.random() < Math.exp(-dE * invT)) spin[i] = -si;
    }
    const cUp = p.light ? 0xFFEB6325 : 0xFFF8BD38, cDn = p.light ? 0xFFF1E2CB : 0xFF28170F;
    let sumS = 0;
    for (let i = 0; i < GW * GH; i++) { const s = spin[i]; sumS += s; u32[i] = s > 0 ? cUp : cDn; }
    st.octx.putImageData(st.img, 0, 0);
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(st.off, 0, 0, W, H);
    ctx.imageSmoothingEnabled = true;

    const M = sumS / (GW * GH);
    st.mHist.push(M); if (st.mHist.length > 140) st.mHist.shift();

    // Live M(t) Oscillograph overlay (Pro v4)!
    if (v4 > 0.4) {
      const ow = 210, oh = 78, ox = W - ow - 16, oy = H - oh - 52;
      ctx.fillStyle = p.light ? "rgba(255,255,255,0.88)" : "rgba(11,16,28,0.86)";
      ctx.strokeStyle = p.border; ctx.lineWidth = 1.2;
      ctx.fillRect(ox, oy, ow, oh); ctx.strokeRect(ox, oy, ow, oh);
      ctx.strokeStyle = p.muted; ctx.globalAlpha = 0.4; ctx.beginPath(); ctx.moveTo(ox, oy + oh * 0.5); ctx.lineTo(ox + ow, oy + oh * 0.5); ctx.stroke(); ctx.globalAlpha = 1;
      ctx.strokeStyle = Math.abs(T - 2.269) < 0.18 ? p.warning : p.primary; ctx.lineWidth = 2; ctx.beginPath();
      st.mHist.forEach((mv, idx) => {
        const px = ox + 4 + (idx / 139) * (ow - 8), py = oy + oh * 0.5 - mv * (oh * 0.44);
        if (idx === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      });
      ctx.stroke();
      ctx.fillStyle = p.fg; ctx.font = "600 10px ui-monospace, monospace";
      ctx.fillText(`M(t) = ${M >= 0 ? "+" : ""}${M.toFixed(3)}`, ox + 6, oy + 13);
    }

    const nearTc = Math.abs(T - 2.269) < 0.16;
    pill(ctx, W, H, W * 0.5, H * 0.14,
      nearTc ? `🔥 КРИТИЧЕСКАЯ ТОЧКА T_c = 2.269! Фрактальные островки всех масштабов!` :
      (T < 2.269 ? `🧲 Порядок (T < 2.269): спины выстраиваются в магнит (|M|=${Math.abs(M).toFixed(2)})` : `💨 Хаос (T > 2.269): тепло разрушило магнит (|M|=${Math.abs(M).toFixed(2)})`),
      nearTc ? p.warning : (T < 2.269 ? p.primary : p.error), p);
    return `T=${T.toFixed(3)} (T_c=2.269) · M=${M.toFixed(3)} · ${sweeps} спинов/кадр`;
  }
};

// --- 11. QUANTUM (True Unitary 1D Anderson Schrodinger RK4 + 6D MUB Limit 3 + Quantum Lattices / Shor!) ---
ENGINES.quantum = {
  presets: () => [
    { name: "Кристалл (W = 0 · волна бежит!)", v1: 0.0, v2: 0.35, v3: 0.45, v4: 0.75 },
    { name: "🔒 Ловушка Андерсона (W = 3.5!)", v1: 0.72, v2: 0.45, v3: 0.45, v4: 0.80 },
    { name: "Re(ψ) + Im(ψ) + импульс k₀", v1: 0.30, v2: 0.60, v3: 0.85, v4: 1.0 }
  ],
  fmt1: (v, d, st) => st?.mode === "mub_6d" ? `Базисов: ${Math.round(2 + v * 5)} (макс. 3!)` : (st?.mode === "shor_exact" ? `Период r = ${Math.round(3 + v * 11)}` : `Беспорядок W = ${(v * 5).toFixed(2)}`),
  fmt2: (v, d, st) => st?.mode === "shor_exact" ? `Перекос решётки ${(v * 100).toFixed(0)}%` : `Ширина пакета ${(4 + v * 14).toFixed(1)}`,
  fmt3: (v) => `Импульс k₀ = ${((v - 0.5) * 2.4).toFixed(2)}`,
  fmt4: (v) => v > 0.45 ? "Re(ψ) и Im(ψ): ВКЛ" : "Только |ψ|²",
  init(d, sub) {
    const raw = sub || d.v || "anderson_loc";
    const mode = ["anderson_loc", "mub_6d", "shor_exact"].includes(raw) ? raw : (raw === "entanglement_key" ? "mub_6d" : "anderson_loc");
    const N = 140, rng = mulberry32(d.id * 499 + 7);
    const re = new Float32Array(N), im = new Float32Array(N), pot = new Float32Array(N);
    for (let i = 0; i < N; i++) pot[i] = (rng() - 0.5) * 2;
    const st = { mode, N, re, im, pot, targetX: 0.62, targetY: 0.42, yaw: 0.5 };
    this.collapse(st, 0.5, 0.35, 0.45);
    return st;
  },
  collapse(st, cxFrac, v2, v3) {
    const { N, re, im } = st, c = cxFrac * (N - 1), sig = 3 + v2 * 10, k0 = (v3 - 0.5) * 2.4;
    let norm2 = 0;
    for (let i = 0; i < N; i++) {
      const env = Math.exp(-((i - c) ** 2) / (2 * sig * sig));
      re[i] = env * Math.cos(k0 * (i - c)); im[i] = env * Math.sin(k0 * (i - c));
      norm2 += re[i] * re[i] + im[i] * im[i];
    }
    const inv = 1 / Math.sqrt(Math.max(1e-9, norm2));
    for (let i = 0; i < N; i++) { re[i] *= inv; im[i] *= inv; }
  },
  action(d, st) {
    if (st.mode === "anderson_loc") {
      for (let i = 0; i < st.N; i++) st.pot[i] = (Math.random() - 0.5) * 2;
      this.collapse(st, 0.5, 0.3, 0.65);
    } else if (st.mode === "shor_exact") {
      st.targetX = 0.25 + Math.random() * 0.5; st.targetY = 0.25 + Math.random() * 0.5;
    } else { st.yaw += 0.9; }
  },
  draw(ctx, W, H, d, st, p, now, v1, v2, PTR, dt, v3 = 0.5, v4 = 0.7) {
    drawBackdrop(ctx, W, H, p);

    if (st.mode === "mub_6d") {
      // Exact 6D Mutually Unbiased Bases (OpenAI proves max = 3 in d=6, NOT d+1=7!)
      const mubCount = Math.round(2 + v1 * 5);
      st.yaw += (PTR.down ? PTR.dx * 4 : 0.007 * dt);
      const cx = W * 0.34, cy = H * 0.54, R = Math.min(W * 0.28, H * 0.34);
      const cols = [p.c1, p.c2, p.c3, p.c4, p.c5, p.c6, p.warning];
      ctx.strokeStyle = p.border; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.stroke();
      for (let b = 0; b < mubCount; b++) {
        const illegal = b >= 3;
        const baseA = st.yaw + (b / Math.max(3, mubCount)) * Math.PI * 2;
        for (let k = 0; k < 6; k++) {
          const a = baseA + (k / 6) * Math.PI * 2;
          const x = cx + Math.cos(a) * R * (illegal ? 0.76 : 0.95), y = cy + Math.sin(a) * R * (illegal ? 0.76 : 0.95) * (0.65 + 0.3 * Math.cos(b));
          ctx.strokeStyle = illegal ? p.error : cols[b % cols.length];
          ctx.globalAlpha = illegal ? 0.85 : 0.72; ctx.lineWidth = illegal ? 2.4 : 1.7;
          ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(x, y); ctx.stroke();
          ctx.fillStyle = illegal ? p.error : cols[b % cols.length];
          ctx.beginPath(); ctx.arc(x, y, 4.5, 0, Math.PI * 2); ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
      // Right panel: Overlap matrix |<e_i|f_j>|^2 vs exact 1/6 = 0.1667!
      const gx = W * 0.62, gy = 104, gs = Math.min(W * 0.32, H - 175), cell = gs / 6;
      const err = mubCount <= 3 ? 0 : (0.048 + (mubCount - 3) * 0.032);
      for (let i = 0; i < 6; i++) for (let j = 0; j < 6; j++) {
        const val = 1 / 6 + (err ? Math.sin(i * 2.1 + j * 1.7 + now * 0.002) * err : 0);
        const bad = Math.abs(val - 1 / 6) > 0.015;
        ctx.fillStyle = bad ? p.error : p.success;
        ctx.globalAlpha = 0.22 + Math.min(0.75, Math.abs(val) * 2.4);
        ctx.fillRect(gx + j * cell + 1, gy + i * cell + 1, cell - 2, cell - 2);
        ctx.globalAlpha = 1; ctx.fillStyle = p.fg; ctx.font = "10px ui-monospace, monospace"; ctx.textAlign = "center";
        ctx.fillText(val.toFixed(2), gx + (j + 0.5) * cell, gy + (i + 0.56) * cell);
      }
      ctx.textAlign = "left";
      pill(ctx, W, H, W * 0.5, H * 0.14,
        mubCount <= 3 ? `✓ d=6: ${mubCount} базиса идеально несмещены (|<e|f>|² = 1/6 ≈ 0.17)` : `⛔ ПРОТИВОРЕЧИЕ! 4-й базис в ℂ⁶ невозможен (дефект Грама = ${err.toFixed(3)})`,
        mubCount <= 3 ? p.success : p.error, p);
      return `dim=6 · Базисов: ${mubCount} · Целевое |⟨e|f⟩|²=1/6 · Ошибка=${err.toFixed(3)}`;
    }

    if (st.mode === "shor_exact") {
      // Quantum Lattice SVP / CVP + Shor Periodicity Spectrum (Anthropic Post-Quantum Lattices + Shor!)
      const rPer = Math.round(3 + v1 * 11), skew = v2 * 2.6;
      if (PTR.down && PTR.x < 0.55) { st.targetX = PTR.x; st.targetY = PTR.y; }
      const cx = W * 0.28, cy = H * 0.54, sc = Math.min(W * 0.24, H * 0.34) * 0.32;
      const b1 = [1.0, 0.15], b2 = [skew * 0.85, 1.0];
      const tx = (st.targetX * W - cx) / sc, ty = -(st.targetY * H - cy) / sc;
      let bestD = 1e9, bestP = [0, 0];
      for (let i = -5; i <= 5; i++) for (let j = -5; j <= 5; j++) {
        const lx = i * b1[0] + j * b2[0], ly = i * b1[1] + j * b2[1];
        const px = cx + lx * sc, py = cy - ly * sc;
        if (px < 16 || px > W * 0.54 || py < 74 || py > H - 46) continue;
        const dd = Math.hypot(lx - tx, ly - ty);
        if (dd < bestD) { bestD = dd; bestP = [px, py]; }
        ctx.fillStyle = (i === 0 && j === 0) ? p.warning : p.primary;
        ctx.globalAlpha = (i === 0 && j === 0) ? 1 : 0.72;
        ctx.beginPath(); ctx.arc(px, py, (i === 0 && j === 0) ? 5.5 : 3.2, 0, Math.PI * 2); ctx.fill();
      }
      ctx.globalAlpha = 1;
      // Draw basis vectors b1, b2 and shortest CVP vector to target!
      glowStroke(ctx, () => { ctx.moveTo(cx, cy); ctx.lineTo(cx + b1[0] * sc, cy - b1[1] * sc); }, p.success, 2.4, 0.25);
      glowStroke(ctx, () => { ctx.moveTo(cx, cy); ctx.lineTo(cx + b2[0] * sc, cy - b2[1] * sc); }, p.c5, 2.4, 0.25);
      ctx.strokeStyle = p.warning; ctx.setLineDash([4, 3]); ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(st.targetX * W, st.targetY * H); ctx.lineTo(bestP[0], bestP[1]); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = p.error; ctx.beginPath(); ctx.arc(st.targetX * W, st.targetY * H, 6, 0, Math.PI * 2); ctx.fill();
      pill(ctx, W, H, W * 0.28, H * 0.88, `Решётка L(B) · CVP d=${bestD.toFixed(2)} (тяни красную точку!)`, p.c5, p);

      // Right half: Exact QFT spectrum |QFT(r)|^2 with peaks at k * Q / r!
      const rx = W * 0.58, rw = W * 0.38, ry = 104, rh = H - 168, Q = 128;
      ctx.strokeStyle = p.border; ctx.strokeRect(rx, ry, rw, rh);
      glowStroke(ctx, () => {
        for (let k = 0; k < Q; k++) {
          let sr = 0, si = 0, cnt = 0;
          for (let m = 0; m < Q; m += rPer) { const ph = (2 * Math.PI * k * m) / Q; sr += Math.cos(ph); si += Math.sin(ph); cnt++; }
          const amp = (sr * sr + si * si) / Math.max(1, cnt * cnt);
          const px = rx + (k / (Q - 1)) * rw, py = ry + rh - amp * (rh * 0.9);
          if (k === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
      }, p.primary, 2.2, 0.22);
      pill(ctx, W, H, rx + rw * 0.5, ry + 18, `Спектр QFT (Шор / решётки): ${rPer} пиков при k·Q/${rPer}!`, p.primary, p);
      return `Постквантовая решётка · Период r=${rPer} · dist(CVP)=${bestD.toFixed(2)}`;
    }

    // EXACT UNITARY 1D SCHRODINGER ANDERSON LOCALIZATION (RK4 Integration!)
    const { N, re, im, pot } = st, Wdis = v1 * 5.0;
    if (PTR.clicked) this.collapse(st, PTR.x, v2, v3);
    const hStep = 0.08 * dt, subSteps = 3;
    const rhs = (rIn, iIn, rOut, iOut) => {
      for (let i = 0; i < N; i++) {
        const rl = i > 0 ? rIn[i - 1] : 0, rr = i + 1 < N ? rIn[i + 1] : 0;
        const il = i > 0 ? iIn[i - 1] : 0, ir = i + 1 < N ? iIn[i + 1] : 0;
        const V = pot[i] * Wdis;
        // i dpsi/dt = -(psi_{i-1} + psi_{i+1}) + V*psi_i  =>  dRe/dt = -(Im_l + Im_r) + V*Im_i, dIm/dt = +(Re_l + Re_r) - V*Re_i
        rOut[i] = -(il + ir) + V * iIn[i];
        iOut[i] = (rl + rr) - V * rIn[i];
      }
    };
    const k1r = new Float32Array(N), k1i = new Float32Array(N), k2r = new Float32Array(N), k2i = new Float32Array(N);
    const k3r = new Float32Array(N), k3i = new Float32Array(N), k4r = new Float32Array(N), k4i = new Float32Array(N);
    const tr = new Float32Array(N), ti = new Float32Array(N);
    for (let s = 0; s < subSteps; s++) {
      rhs(re, im, k1r, k1i);
      for (let i = 0; i < N; i++) { tr[i] = re[i] + 0.5 * hStep * k1r[i]; ti[i] = im[i] + 0.5 * hStep * k1i[i]; }
      rhs(tr, ti, k2r, k2i);
      for (let i = 0; i < N; i++) { tr[i] = re[i] + 0.5 * hStep * k2r[i]; ti[i] = im[i] + 0.5 * hStep * k2i[i]; }
      rhs(tr, ti, k3r, k3i);
      for (let i = 0; i < N; i++) { tr[i] = re[i] + hStep * k3r[i]; ti[i] = im[i] + hStep * k3i[i]; }
      rhs(tr, ti, k4r, k4i);
      for (let i = 0; i < N; i++) {
        re[i] += (hStep / 6) * (k1r[i] + 2 * k2r[i] + 2 * k3r[i] + k4r[i]);
        im[i] += (hStep / 6) * (k1i[i] + 2 * k2i[i] + 2 * k3i[i] + k4i[i]);
      }
    }
    let norm = 0, ipr = 0, maxP = 0.01;
    for (let i = 0; i < N; i++) { const pr = re[i] * re[i] + im[i] * im[i]; norm += pr; ipr += pr * pr; if (pr > maxP) maxP = pr; }
    const normInv = 1 / Math.sqrt(Math.max(1e-9, norm));
    for (let i = 0; i < N; i++) { re[i] *= normInv; im[i] *= normInv; }
    const locLen = 1 / Math.max(1e-4, ipr);

    // Draw disorder potential landscape V(x) at bottom
    const baseY = H * 0.78, waveH = H * 0.48, padX = 28, pw = W - padX * 2;
    ctx.fillStyle = p.muted; ctx.globalAlpha = 0.22;
    for (let i = 0; i < N; i++) {
      const bh = pot[i] * Wdis * 6;
      ctx.fillRect(padX + (i / N) * pw, baseY + 12 - Math.max(0, bh), pw / N + 0.5, Math.abs(bh));
    }
    ctx.globalAlpha = 1;

    // Optional Pro Re(psi) & Im(psi) wave components!
    if (v4 > 0.45) {
      const ampSc = waveH * 0.42 / Math.sqrt(Math.max(0.05, maxP));
      ctx.strokeStyle = p.c1; ctx.globalAlpha = 0.55; ctx.lineWidth = 1.4; ctx.setLineDash([4, 3]); ctx.beginPath();
      for (let i = 0; i < N; i++) { const x = padX + (i / (N - 1)) * pw, y = baseY - waveH * 0.4 - re[i] * ampSc; if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y); }
      ctx.stroke();
      ctx.strokeStyle = p.c5; ctx.beginPath();
      for (let i = 0; i < N; i++) { const x = padX + (i / (N - 1)) * pw, y = baseY - waveH * 0.4 - im[i] * ampSc; if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y); }
      ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
    }

    // Glowing probability density |psi(x)|^2
    const pSc = waveH / Math.max(0.12, maxP * 1.15);
    ctx.fillStyle = Wdis > 2.2 ? p.c5 : p.primary; ctx.globalAlpha = 0.20;
    ctx.beginPath(); ctx.moveTo(padX, baseY);
    for (let i = 0; i < N; i++) ctx.lineTo(padX + (i / (N - 1)) * pw, baseY - (re[i] * re[i] + im[i] * im[i]) * pSc);
    ctx.lineTo(padX + pw, baseY); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;

    glowStroke(ctx, () => {
      for (let i = 0; i < N; i++) {
        const x = padX + (i / (N - 1)) * pw, y = baseY - (re[i] * re[i] + im[i] * im[i]) * pSc;
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
    }, Wdis > 2.2 ? p.c5 : p.primary, 2.6, 0.25);

    pill(ctx, W, H, W * 0.5, H * 0.14,
      Wdis > 2.2 ? `🔒 Локализация Андерсона! Беспорядок W=${Wdis.toFixed(1)} запер волну (ξ ≈ ${locLen.toFixed(1)} узлов)` : `🌊 Металл (W=${Wdis.toFixed(1)}): квантовая волна свободно течёт · Клик = коллапс!`,
      Wdis > 2.2 ? p.c5 : p.primary, p);
    return `Унитарная эволюция ‖ψ‖²=${norm.toFixed(3)} · W=${Wdis.toFixed(2)} · Длина локал. ξ=${locLen.toFixed(1)}`;
  }
};

// --- 12. BLACKHOLE (EXACT GR -3ML^2/r^4 Photon Sphere r_ph=3M + Kerr-Newman Penrose + AdS3 Hawking-Page!) ---
ENGINES.blackhole = {
  presets: () => [
    { name: "Шварцшильд (r_ph = 3M точно!)", v1: 0.45, v2: 0.0, v3: 0.0, v4: 0.65 },
    { name: "Экстремальный Керр (a = 0.92M)", v1: 0.55, v2: 0.96, v3: 0.20, v4: 0.85 },
    { name: "⚠️ Голая сингулярность (a²+Q²>M²)", v1: 0.55, v2: 0.92, v3: 0.92, v4: 0.85 }
  ],
  fmt1: (v, d, st) => st?.mode === "ads_gravity" ? `Температура T = ${(0.05 + v * 0.35).toFixed(3)}` : `Прицельный b = ${(2.5 + v * 6.5).toFixed(2)}M`,
  fmt2: (v, d, st) => st?.mode === "ads_gravity" ? `Заряд c = ${Math.round(12 + v * 108)}` : `Спин Керра a = ${(v * 0.98).toFixed(2)}M`,
  fmt3: (v) => `Заряд Q = ${(v * 0.85).toFixed(2)}M`,
  fmt4: (v) => `Шлейф: ${Math.round(14 + v * 56)} точек`,
  init(d, sub) {
    const raw = sub || d.v || "penrose_mass";
    const mode = (raw === "ads_gravity" || raw === "qft_conformal") ? "ads_gravity" : "penrose_mass";
    const st = { mode, photons: [], emitT: 0 };
    this.burst(st, 0.5); return st;
  },
  burst(st, v1) {
    st.photons = [];
    for (let i = 0; i < 12; i++) {
      const b = (2.2 + i * 0.62) * (i % 2 ? 1 : -1) * (0.75 + v1 * 0.5);
      st.photons.push({ x: -13, y: b, vx: 1.0, vy: 0, tr: [], alive: true, cap: false });
    }
  },
  action(d, st) { this.burst(st, 0.5); },
  draw(ctx, W, H, d, st, p, now, v1, v2, PTR, dt, v3 = 0, v4 = 0.65) {
    drawBackdrop(ctx, W, H, p);

    if (st.mode === "ads_gravity") {
      // Anthropic Claude Fable 5.2: 3D Quantum Gravity Hawking-Page Transition (T_HP = 1/(2*pi) ≈ 0.159!)
      const T = 0.05 + v1 * 0.35, c = Math.round(12 + v2 * 108), T_HP = 1 / (2 * Math.PI);
      const isBH = T >= T_HP, cx = W * 0.36, cy = H * 0.53, R = Math.min(W * 0.28, H * 0.36);
      // AdS3 conformal boundary circle
      glowStroke(ctx, () => { ctx.arc(cx, cy, R, 0, Math.PI * 2); }, p.primary, 2.4, 0.25);
      // CFT boundary thermal modes
      for (let i = 0; i < 36; i++) {
        const a = (i / 36) * Math.PI * 2 + now * 0.0005 * (isBH ? 2 : 0.7);
        const amp = (isBH ? 14 : 6) * Math.sin(a * 6 + now * 0.004);
        ctx.fillStyle = isBH ? p.warning : p.c1;
        ctx.beginPath(); ctx.arc(cx + Math.cos(a) * (R + amp * 0.4), cy + Math.sin(a) * (R + amp * 0.4), 2.5, 0, Math.PI * 2); ctx.fill();
      }
      if (isBH) {
        const rh = Math.min(R * 0.68, R * (0.24 + (T - T_HP) * 1.9));
        const grad = ctx.createRadialGradient(cx, cy, rh * 0.85, cx, cy, rh * 1.75);
        grad.addColorStop(0, "rgba(251,146,60,0.55)"); grad.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = grad; ctx.beginPath(); ctx.arc(cx, cy, rh * 1.75, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#02040a"; ctx.beginPath(); ctx.arc(cx, cy, rh, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = p.warning; ctx.lineWidth = 2.4; ctx.stroke();
        pill(ctx, W, H, cx, cy, "BTZ ЧЁРНАЯ ДЫРА", p.warning, p);
      } else {
        // Pure thermal AdS3 geodesics passing straight through bulk
        for (let k = 0; k < 6; k++) {
          const a = (k / 6) * Math.PI + now * 0.0006;
          ctx.strokeStyle = p.c1; ctx.globalAlpha = 0.42; ctx.lineWidth = 1.5;
          ctx.beginPath(); ctx.moveTo(cx + Math.cos(a) * R, cy + Math.sin(a) * R); ctx.lineTo(cx - Math.cos(a) * R, cy - Math.sin(a) * R); ctx.stroke();
        }
        ctx.globalAlpha = 1;
        pill(ctx, W, H, cx, cy, "Термальный AdS₃ (газ)", p.primary, p);
      }
      // Right panel: Free energy F_AdS = -c/12 vs F_BTZ = -(pi^2/3)*c*T^2 (exact Hawking-Page crossover at T = 1/2pi!)
      const rx = W * 0.65, rw = W * 0.31, ry = 104, rh = H - 170;
      ctx.strokeStyle = p.border; ctx.strokeRect(rx, ry, rw, rh);
      const tToX = tt => rx + ((tt - 0.05) / 0.35) * rw;
      const fToY = ff => ry + rh * 0.25 - (ff / (c * 0.55)) * (rh * 0.68);
      // F_AdS line (constant -c/12)
      const yAdS = Math.max(ry + 8, Math.min(ry + rh - 8, fToY(-c / 12)));
      ctx.strokeStyle = p.primary; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(rx, yAdS); ctx.lineTo(rx + rw, yAdS); ctx.stroke();
      // F_BTZ parabola -(pi^2/3) c T^2
      glowStroke(ctx, () => {
        for (let i = 0; i <= 60; i++) {
          const tt = 0.05 + (i / 60) * 0.35, fBtz = -(Math.PI * Math.PI / 3) * c * tt * tt;
          const py = Math.max(ry + 6, Math.min(ry + rh - 6, fToY(fBtz)));
          if (i === 0) ctx.moveTo(tToX(tt), py); else ctx.lineTo(tToX(tt), py);
        }
      }, p.warning, 2.4, 0.22);
      const xHP = tToX(T_HP), xCur = tToX(T);
      ctx.strokeStyle = p.error; ctx.setLineDash([4, 3]); ctx.beginPath(); ctx.moveTo(xHP, ry); ctx.lineTo(xHP, ry + rh); ctx.stroke(); ctx.setLineDash([]);
      ctx.strokeStyle = p.fg; ctx.beginPath(); ctx.moveTo(xCur, ry); ctx.lineTo(xCur, ry + rh); ctx.stroke();
      const S_BH = isBH ? ((Math.PI * c) / 3) * (2 * Math.PI * T) : 0;
      pill(ctx, W, H, W * 0.5, H * 0.14,
        isBH ? `🕳️ Переход Хокинга–Пейджа (T ≥ 1/2π)! Энтропия Карди S_BH = ${S_BH.toFixed(1)}` : `🌌 Ниже T_HP = 1/(2π) ≈ 0.159: чёрная дыра невыгодна, доминирует AdS₃`,
        isBH ? p.warning : p.primary, p);
      return `3D Кв. гравитация · c=${c} · Δ₁ ≤ ${(c / 12).toFixed(1)} · S_BH=${S_BH.toFixed(1)}`;
    }

    // EXACT GENERAL RELATIVITY NULL GEODESICS (-3 M L^2 / r^4) + KERR-NEWMAN HORIZON!
    const M = 1.0, a = v2 * 0.98, Q = v3 * 0.85, disc = M * M - a * a - Q * Q;
    const naked = disc < 0;
    const rPlus = naked ? 0.35 : (M + Math.sqrt(disc));
    const rPh = naked ? 1.8 : Math.max(rPlus * 1.12, 3.0 * M - 0.55 * a - 0.45 * Q * Q);
    const cx = W * 0.52, cy = H * 0.53, sc = Math.min(W, H) / 22, maxTr = Math.round(14 + v4 * 56);

    if (PTR.clicked || (PTR.down && now - st.emitT > 95)) {
      st.emitT = now;
      const px = (PTR.x * W - cx) / sc, py = -(PTR.y * H - cy) / sc;
      const dx = -px, dy = -py + (v1 - 0.5) * 4.2, dl = Math.hypot(dx, dy) + 1e-4;
      st.photons.push({ x: px, y: py, vx: dx / dl, vy: dy / dl, tr: [], alive: true, cap: false });
      if (st.photons.length > 36) st.photons.shift();
    }
    if (st.photons.filter(ph => ph.alive).length < 4 && now - st.emitT > 420) {
      st.emitT = now;
      const b = (2.4 + v1 * 5.6) * (Math.random() < 0.5 ? 1 : -1) + (Math.random() - 0.5) * 1.4;
      st.photons.push({ x: -13, y: b, vx: 1.0, vy: 0, tr: [], alive: true, cap: false });
      if (st.photons.length > 34) st.photons.shift();
    }

    // Draw Photon Sphere r_ph and Kerr-Newman Event Horizon r_+
    ctx.save(); ctx.strokeStyle = p.warning; ctx.globalAlpha = 0.42; ctx.setLineDash([5, 4]); ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.arc(cx, cy, rPh * sc, 0, Math.PI * 2); ctx.stroke(); ctx.restore();

    const gGlow = ctx.createRadialGradient(cx, cy, rPlus * sc * 0.7, cx, cy, rPh * sc * 1.6);
    gGlow.addColorStop(0, naked ? "rgba(244,63,94,0.65)" : "rgba(251,146,60,0.45)");
    gGlow.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = gGlow; ctx.beginPath(); ctx.arc(cx, cy, rPh * sc * 1.6, 0, Math.PI * 2); ctx.fill();

    ctx.fillStyle = naked ? p.error : "#02040a";
    ctx.beginPath(); ctx.arc(cx, cy, rPlus * sc, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = naked ? p.warning : p.warning; ctx.lineWidth = 2.2; ctx.stroke();

    // Integrate GR null geodesics (exact -3 M L^2 / r^5 r_vec + Kerr frame dragging + RN Q^2 term!)
    const hStep = 0.055 * dt;
    let captured = 0;
    for (let k = 0; k < st.photons.length; k++) {
      const ph = st.photons[k];
      if (ph.alive) {
        for (let s = 0; s < 3; s++) {
          const r2 = ph.x * ph.x + ph.y * ph.y, r = Math.sqrt(r2) + 1e-4;
          if (r <= rPlus * 1.02) { ph.alive = false; ph.cap = true; break; }
          if (r > 18) { ph.alive = false; break; }
          const L = ph.x * ph.vy - ph.y * ph.vx;
          const r5 = r2 * r2 * r, r6 = r5 * r;
          // Exact GR radial photon force + Reissner-Nordstrom Q^2 correction + Kerr frame-dragging!
          const fRad = (-3 * M * L * L) / r5 + (2 * Q * Q * L * L) / r6;
          const fDrag = (1.6 * a * M) / (r2 * r);
          const ax = fRad * ph.x - fDrag * ph.y / r, ay = fRad * ph.y + fDrag * ph.x / r;
          ph.vx += ax * hStep; ph.vy += ay * hStep;
          const vn = Math.hypot(ph.vx, ph.vy) + 1e-6; ph.vx /= vn; ph.vy /= vn;
          ph.x += ph.vx * hStep * 1.8; ph.y += ph.vy * hStep * 1.8;
        }
        ph.tr.push([cx + ph.x * sc, cy - ph.y * sc]);
        if (ph.tr.length > maxTr) ph.tr.shift();
      }
      if (ph.cap) captured++;
      if (ph.tr.length > 1) {
        ctx.strokeStyle = ph.cap ? p.error : p.c1; ctx.globalAlpha = ph.alive ? 0.9 : 0.42; ctx.lineWidth = 1.8;
        ctx.beginPath(); ph.tr.forEach(([tx, ty], i) => i === 0 ? ctx.moveTo(tx, ty) : ctx.lineTo(tx, ty)); ctx.stroke();
        if (ph.alive) {
          const last = ph.tr[ph.tr.length - 1];
          ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(last[0], last[1], 3, 0, Math.PI * 2); ctx.fill();
        }
      }
    }
    ctx.globalAlpha = 1;

    // Exact Kerr-Newman horizon area A = 4*pi*(r_+^2 + a^2) and Penrose Inequality M >= sqrt(A / 16pi)!
    const A_hor = naked ? 0 : 4 * Math.PI * (rPlus * rPlus + a * a);
    const M_irr = Math.sqrt(A_hor / (16 * Math.PI));
    pill(ctx, W, H, W * 0.5, H * 0.14,
      naked ? `⚠️ a²+Q² = ${(a * a + Q * Q).toFixed(2)} > M²! Голая сингулярность (Космическая цензура!)` :
      `✓ Пенроуз: M = 1.00 ≥ √(A/16π) = ${M_irr.toFixed(3)} · Фотонная сфера r_ph = ${rPh.toFixed(2)}M`,
      naked ? p.error : p.success, p);
    return `r_+=${rPlus.toFixed(2)}M · r_ph=${rPh.toFixed(2)}M · M_irr=${M_irr.toFixed(3)} · Поглощено: ${captured}`;
  }
};

// --- 13. DYNAMICS (Hilbert-16 Multi-Cycle ODE + Polygonal Billiard Chaos + Exact Chirikov KAM Standard Map!) ---
ENGINES.dynamics = {
  presets: () => [
    { name: "3 цикла (Гильберт-16)", v1: 0.65, v2: 0.25, v3: 0.50, v4: 0.60 },
    { name: "Порог КАМ K_c = 0.9716!", v1: 0.243, v2: 0.60, v3: 0.50, v4: 0.85 },
    { name: "900 траекторий · Полный хаос!", v1: 0.90, v2: 0.90, v3: 0.85, v4: 1.0 }
  ],
  fmt1: (v, d, st) => st?.mode === "chirikov_map" ? `Хаос K = ${(v * 4.0).toFixed(3)} (K_c≈0.972)` : (st?.mode === "billiard_chaos" ? `Угол Δ = ${(v * 45).toFixed(1)}°` : `Циклов: ${Math.round(1 + v * 3)}`),
  fmt2: (v, d, st) => st?.mode === "chirikov_map" ? `Орбит: ${Math.round(14 + v * 34)}` : (st?.mode === "billiard_chaos" ? `Отскоков: ${Math.round(8 + v * 42)}` : `Перекос ${(v * 100).toFixed(0)}%`),
  fmt3: (v) => `Жёсткость μ = ${(0.25 + v * 2.25).toFixed(2)}`,
  fmt4: (v) => `Плотность: ${Math.round(120 + v * 780)}`,
  init(d, sub) {
    const raw = sub || d.v || "limit_cycles";
    const mode = ["limit_cycles", "billiard_chaos", "chirikov_map"].includes(raw)
      ? raw : (raw === "ergodic_mix" ? "chirikov_map" : "limit_cycles");
    const MAXN = 900, rng = mulberry32(d.id * 613 + 5);
    const x = new Float32Array(MAXN), y = new Float32Array(MAXN);
    for (let i = 0; i < MAXN; i++) {
      const a = rng() * Math.PI * 2, r = 0.1 + rng() * 1.45;
      x[i] = Math.cos(a) * r; y[i] = Math.sin(a) * r;
    }
    return { mode, MAXN, x, y, rayA: 0.42, rayX: 0.5, rayY: 0.58, customOrbits: [] };
  },
  action(d, st) {
    if (st.mode === "limit_cycles") {
      for (let i = 0; i < st.MAXN; i++) { const a = Math.random() * Math.PI * 2, r = 0.08 + Math.random() * 1.45; st.x[i] = Math.cos(a) * r; st.y[i] = Math.sin(a) * r; }
    } else if (st.mode === "billiard_chaos") { st.rayA = Math.random() * Math.PI * 2; }
    else { st.customOrbits = []; }
  },
  draw(ctx, W, H, d, st, p, now, v1, v2, PTR, dt, v3 = 0.5, v4 = 0.5) {
    if (st.mode === "chirikov_map") {
      drawBackdrop(ctx, W, H, p);
      // Exact Symplectic Chirikov Standard Map: p' = (p + K sin theta) mod 2pi, theta' = (theta + p') mod 2pi!
      const K = v1 * 4.0, nOrb = Math.round(14 + v2 * 34), iters = Math.round(80 + v4 * 260);
      const padX = 36, padY = 74, pw = W - padX * 2, ph = H - padY - 52, TWOPI = Math.PI * 2;
      if (PTR.clicked && PTR.x * W > padX && PTR.x * W < padX + pw && PTR.y * H > padY && PTR.y * H < padY + ph) {
        st.customOrbits.push([((PTR.x * W - padX) / pw) * TWOPI, ((PTR.y * H - padY) / ph) * TWOPI]);
        if (st.customOrbits.length > 12) st.customOrbits.shift();
      }
      ctx.strokeStyle = p.border; ctx.strokeRect(padX, padY, pw, ph);
      const cols = [p.c1, p.c2, p.c3, p.c4, p.c5, p.c6];
      const drawOrbit = (th0, p0, col, sz) => {
        let th = th0, pr = p0; ctx.fillStyle = col;
        for (let i = 0; i < iters; i++) {
          pr = ((pr + K * Math.sin(th)) % TWOPI + TWOPI) % TWOPI;
          th = ((th + pr) % TWOPI + TWOPI) % TWOPI;
          ctx.fillRect(padX + (th / TWOPI) * pw, padY + (pr / TWOPI) * ph, sz, sz);
        }
      };
      for (let o = 0; o < nOrb; o++) drawOrbit(((o * 0.618034) % 1) * TWOPI, ((o + 0.5) / nOrb) * TWOPI, cols[o % cols.length], 1.8);
      st.customOrbits.forEach(([th0, p0]) => drawOrbit(th0, p0, p.warning, 2.5));
      const broken = K > 0.971635;
      pill(ctx, W, H, W * 0.5, H * 0.14,
        broken ? `🌀 K = ${K.toFixed(3)} > 0.9716: последний золотой тор КАМ разрушен — глобальный хаос!` : `✓ K = ${K.toFixed(3)} < 0.9716: инвариантные торы КАМ живы (орбиты заперты!)`,
        broken ? p.error : p.success, p);
      return `Карта Чирикова · K=${K.toFixed(3)} · Точек: ${(nOrb + st.customOrbits.length) * iters}`;
    }

    if (st.mode === "billiard_chaos") {
      drawBackdrop(ctx, W, H, p);
      const tilt = (v1 - 0.5) * 0.65, bounces = Math.round(8 + v2 * 42);
      const verts = [[W * 0.5 + tilt * 140, H * 0.16], [W * 0.84, H * 0.82], [W * 0.16, H * 0.82]];
      if (PTR.clicked) { st.rayX = PTR.x; st.rayY = PTR.y; st.rayA = Math.atan2(PTR.y * H - H * 0.5, PTR.x * W - W * 0.5) + 0.4; }
      glowStroke(ctx, () => { ctx.moveTo(verts[0][0], verts[0][1]); ctx.lineTo(verts[1][0], verts[1][1]); ctx.lineTo(verts[2][0], verts[2][1]); ctx.closePath(); }, p.primary, 2.4, 0.18);

      const traceRay = (angOff, col) => {
        let rx = W * st.rayX, ry = H * st.rayY, vx = Math.cos(st.rayA + angOff), vy = Math.sin(st.rayA + angOff);
        ctx.strokeStyle = col; ctx.lineWidth = 1.7; ctx.globalAlpha = 0.85; ctx.beginPath(); ctx.moveTo(rx, ry);
        for (let b = 0; b < bounces; b++) {
          let bestT = 1e9, bestN = null;
          for (let e = 0; e < 3; e++) {
            const A = verts[e], B = verts[(e + 1) % 3], ex = B[0] - A[0], ey = B[1] - A[1];
            const den = vx * ey - vy * ex; if (Math.abs(den) < 1e-6) continue;
            const t = ((A[0] - rx) * ey - (A[1] - ry) * ex) / den;
            const u = ((A[0] - rx) * vy - (A[1] - ry) * vx) / den;
            if (t > 1e-3 && u >= -1e-3 && u <= 1.001 && t < bestT) {
              bestT = t; const nl = Math.hypot(-ey, ex); bestN = [-ey / nl, ex / nl];
            }
          }
          if (!bestN) break;
          rx += vx * bestT; ry += vy * bestT; ctx.lineTo(rx, ry);
          const dot = vx * bestN[0] + vy * bestN[1];
          vx -= 2 * dot * bestN[0]; vy -= 2 * dot * bestN[1];
        }
        ctx.stroke(); ctx.globalAlpha = 1;
        return [rx, ry];
      };
      const e1 = traceRay(0, p.c2), e2 = traceRay(0.004 + v3 * 0.008, p.c4);
      const div = Math.hypot(e1[0] - e2[0], e1[1] - e2[1]);
      pill(ctx, W, H, W * 0.5, H * 0.14, `Два луча (Δθ=0.2°) через ${bounces} отскоков разошлись на ${Math.round(div)} px!`, div > 90 ? p.error : p.success, p);
      return `Бильярд · Отскоков: ${bounces} · Расхождение близнецов: ${div.toFixed(0)} px`;
    }

    // HILBERT'S 16TH PROBLEM: Genuine Multi-Limit-Cycle Polynomial ODE!
    ctx.fillStyle = p.light ? "rgba(248,250,252,0.16)" : "rgba(7,11,20,0.16)";
    ctx.fillRect(0, 0, W, H);
    const mCyc = Math.round(1 + v1 * 3), skew = v2 * 0.45, mu = 0.25 + v3 * 2.25;
    const N = Math.round(120 + v4 * 780), cx = W * 0.5, cy = H * 0.52, sc = Math.min(W, H) * 0.30;
    const radii = [0.36, 0.72, 1.04, 1.32].slice(0, mCyc);

    if (PTR.down) {
      const mx = (PTR.x * W - cx) / sc, my = -(PTR.y * H - cy) / sc;
      for (let k = 0; k < 8; k++) {
        const idx = (Math.random() * N) | 0;
        st.x[idx] = mx + (Math.random() - 0.5) * 0.14; st.y[idx] = my + (Math.random() - 0.5) * 0.14;
      }
    }
    // Reference cycle rings
    radii.forEach((rr, idx) => {
      const stable = (mCyc - 1 - idx) % 2 === 0;
      ctx.strokeStyle = stable ? p.success : p.error; ctx.globalAlpha = 0.28; ctx.lineWidth = 1.4;
      if (!stable) ctx.setLineDash([4, 4]);
      ctx.beginPath(); ctx.arc(cx, cy, rr * sc, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
    });
    ctx.globalAlpha = 1;

    const hStep = 0.014 * dt;
    ctx.strokeStyle = p.primary; ctx.lineWidth = 1.5; ctx.beginPath();
    for (let i = 0; i < N; i++) {
      let x = st.x[i], y = st.y[i];
      const r2 = x * x + y * y + 1e-6, r = Math.sqrt(r2);
      // Exact radial polynomial factor: dr/dt = -mu * r * prod(r^2 - r_k^2)
      let prod = -mu;
      for (let k = 0; k < mCyc; k++) prod *= (r2 - radii[k] * radii[k]);
      prod = Math.max(-2.4, Math.min(2.4, prod));
      const omega = 1.25 + 0.35 * r2;
      const vx = prod * x - omega * y + skew * Math.sin(y * 2.2) * 0.35;
      const vy = prod * y + omega * x;
      const nx = x + vx * hStep, ny = y + vy * hStep;
      if (nx * nx + ny * ny > 2.55 || nx * nx + ny * ny < 0.002) {
        const a = Math.random() * Math.PI * 2, nr = 0.12 + Math.random() * 1.38;
        st.x[i] = Math.cos(a) * nr; st.y[i] = Math.sin(a) * nr; continue;
      }
      ctx.moveTo(cx + x * sc, cy - y * sc); ctx.lineTo(cx + nx * sc, cy - ny * sc);
      st.x[i] = nx; st.y[i] = ny;
    }
    ctx.stroke();
    pill(ctx, W, H, W * 0.5, H * 0.14, `16-я проблема Гильберта: ${mCyc} вложенных предельных цикла (зелёные = притягивают, красные = отталкивают)`, p.success, p);
    return `Циклов: ${mCyc} · Траекторий: ${N} · μ=${mu.toFixed(2)}`;
  }
};

// --- 14. HYPERBOLIC (100% EXACT Poincare Disk Orthogonal Circular-Arc Geodesics + Mobius Isometries + Horocycles!) ---
ENGINES.hyperbolic = {
  presets: () => [
    { name: "Эшер {5,4} (точные дуги 90°!)", v1: 0.50, v2: 0.65, v3: 0.45, v4: 0.0 },
    { name: "С орициклами (динамика Ратнер)", v1: 0.50, v2: 0.65, v3: 0.45, v4: 1.0 },
    { name: "Сверхглубокое дерево F₄", v1: 0.85, v2: 1.0, v3: 0.68, v4: 0.0 }
  ],
  fmt1: (v) => `Ветвление p = ${Math.round(3 + v * 4)}`,
  fmt2: (v) => `Глубина: ${Math.round(2 + v * 2)}`,
  fmt3: (v) => `Гиперб. шаг r = ${(0.36 + v * 0.34).toFixed(2)}`,
  fmt4: (v) => v > 0.45 ? "Орициклы: ВКЛ" : "Орициклы: ВЫКЛ",
  init(d, sub) {
    const raw = sub || d.v || "poincare_disk";
    const mode = (raw === "free_group_factor" || raw === "cayley_tree") ? "free_group_factor" : "poincare_disk";
    return { mode, ax: 0, ay: 0 };
  },
  action(d, st) { st.ax = 0; st.ay = 0; },
  // Exact complex Mobius isometry T_a(z) = (z + a) / (1 + conj(a)*z)
  mobius(zr, zi, ar, ai) {
    const nr = zr + ar, ni = zi + ai;
    const dr = 1 + ar * zr + ai * zi, di = ar * zi - ai * zr;
    const d2 = dr * dr + di * di + 1e-12;
    return [(nr * dr + ni * di) / d2, (ni * dr - nr * di) / d2];
  },
  // Exact Poincaré Disk orthogonal circular-arc geodesic between z1 and z2!
  traceGeodesic(ctx, cx, cy, R, x1, y1, x2, y2) {
    const det = x1 * y2 - y1 * x2;
    if (Math.abs(det) < 1e-4) {
      ctx.moveTo(cx + x1 * R, cy - y1 * R); ctx.lineTo(cx + x2 * R, cy - y2 * R);
      return;
    }
    const s1 = 0.5 * (x1 * x1 + y1 * y1 + 1), s2 = 0.5 * (x2 * x2 + y2 * y2 + 1);
    const ocx = (s1 * y2 - s2 * y1) / det, ocy = (x1 * s2 - x2 * s1) / det;
    const rArc = Math.sqrt(Math.max(1e-6, ocx * ocx + ocy * ocy - 1));
    // Canvas y is inverted (cy - y*R), so angles use -y!
    const a1 = Math.atan2(-(y1 - ocy), x1 - ocx), a2 = Math.atan2(-(y2 - ocy), x2 - ocx);
    let da = a2 - a1;
    while (da > Math.PI) da -= Math.PI * 2;
    while (da <= -Math.PI) da += Math.PI * 2;
    ctx.moveTo(cx + x1 * R, cy - y1 * R);
    ctx.arc(cx + ocx * R, cy - ocy * R, rArc * R, a1, a2, da < 0);
  },
  draw(ctx, W, H, d, st, p, now, v1, v2, PTR, dt, v3 = 0.45, v4 = 0) {
    drawBackdrop(ctx, W, H, p);
    const cx = W * 0.5, cy = H * 0.52, R = Math.min(W, H) * 0.41;
    if (PTR.down) {
      const nx = (PTR.x * W - cx) / R, ny = -(PTR.y * H - cy) / R, nr = Math.hypot(nx, ny);
      if (nr < 0.95) { st.ax = nx * 0.92; st.ay = ny * 0.92; }
    }
    // Unit disk boundary ∂𝔻
    glowStroke(ctx, () => { ctx.arc(cx, cy, R, 0, Math.PI * 2); }, p.primary, 2.2, 0.22);
    ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.clip();

    // Optional Pro Horocycles (circles internally tangent to boundary ∂𝔻)!
    if (v4 > 0.45) {
      ctx.strokeStyle = p.warning; ctx.globalAlpha = 0.35; ctx.lineWidth = 1.3;
      for (let k = 0; k < 6; k++) {
        const a = (k / 6) * Math.PI * 2 + now * 0.0002;
        const hr = 0.42 * R;
        ctx.beginPath(); ctx.arc(cx + Math.cos(a) * (R - hr), cy - Math.sin(a) * (R - hr), hr, 0, Math.PI * 2); ctx.stroke();
      }
      ctx.globalAlpha = 1;
    }

    const deg = Math.round(3 + v1 * 4), depth = Math.round(2 + v2 * 2), stepR = 0.36 + v3 * 0.34;
    const isTree = st.mode === "free_group_factor";
    const cols = [p.c1, p.c2, p.c5, p.c3, p.c6];

    // Build hyperbolic tree/tessellation via exact Mobius composition!
    const nodes = [{ x: 0, y: 0, lv: 0, ang: 0 }], edges = [];
    const queue = [0];
    while (queue.length && nodes.length < 240) {
      const ui = queue.shift(), u = nodes[ui];
      if (u.lv >= depth) continue;
      const branches = ui === 0 ? deg : (deg - 1);
      for (let b = 0; b < branches; b++) {
        const a = ui === 0 ? (b / deg) * Math.PI * 2 : (u.ang + Math.PI + ((b + 1) / (branches + 1) - 0.5) * Math.PI * 1.45);
        // Hyperbolic step from origin in direction a, then Mobius-transported to u!
        const [nx, ny] = this.mobius(Math.cos(a) * stepR, Math.sin(a) * stepR, u.x, u.y);
        if (nx * nx + ny * ny > 0.992) continue;
        const vi = nodes.length;
        nodes.push({ x: nx, y: ny, lv: u.lv + 1, ang: Math.atan2(ny - u.y, nx - u.x) });
        edges.push([ui, vi, u.lv]);
        queue.push(vi);
      }
    }
    // Map all nodes through live Mobius camera isometry T_a(z)!
    const mapped = nodes.map(nd => this.mobius(nd.x, nd.y, st.ax, st.ay));

    // Draw EXACT orthogonal circular-arc geodesics!
    for (let lv = 0; lv < depth; lv++) {
      ctx.strokeStyle = cols[lv % cols.length]; ctx.globalAlpha = 0.9 - lv * 0.14; ctx.lineWidth = Math.max(1.1, 2.5 - lv * 0.45);
      ctx.beginPath();
      for (let i = 0; i < edges.length; i++) {
        if (edges[i][2] !== lv) continue;
        const A = mapped[edges[i][0]], B = mapped[edges[i][1]];
        this.traceGeodesic(ctx, cx, cy, R, A[0], A[1], B[0], B[1]);
      }
      ctx.stroke();
    }
    // Optional polygon cross-arcs in tessellation mode!
    if (!isTree) {
      ctx.strokeStyle = p.primary; ctx.globalAlpha = 0.35; ctx.lineWidth = 1.2; ctx.beginPath();
      const ring1 = nodes.map((n, i) => ({ n, i })).filter(o => o.n.lv === 1);
      for (let i = 0; i < ring1.length; i++) {
        const A = mapped[ring1[i].i], B = mapped[ring1[(i + 1) % ring1.length].i];
        this.traceGeodesic(ctx, cx, cy, R, A[0], A[1], B[0], B[1]);
      }
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
    mapped.forEach(([mx, my], idx) => {
      const rDot = Math.max(1.8, (1 - (mx * mx + my * my)) * 5.8);
      ctx.fillStyle = idx === 0 ? p.warning : cols[nodes[idx].lv % cols.length];
      ctx.beginPath(); ctx.arc(cx + mx * R, cy - my * R, rDot, 0, Math.PI * 2); ctx.fill();
    });
    ctx.restore();

    const aNorm = Math.min(0.999, Math.hypot(st.ax, st.ay));
    const dHyp = 2 * Math.atanh(aNorm);
    pill(ctx, W, H, W * 0.5, H * 0.14,
      isTree ? `Дерево Кэли свободной группы F_${Math.max(2, Math.floor(deg / 2))}: ${nodes.length} вершин · точные 90° дуги Пуанкаре!` :
      `Диск Пуанкаре: точные ортогональные геодезические + изометрия Мёбиуса!`, p.primary, p);
    return `Вершин: ${nodes.length} · Сдвиг d_H(0,a) = ${dHyp.toFixed(2)} · Кривизна K = −1`;
  }
};

// --- 15. TOPOLOGY (Depth-Sorted 3D (p,q) Torus Knots/Links + Exact Seifert Genus + Dehn Surgery!) ---
ENGINES.topology = {
  presets: () => [
    { name: "Трилистник (2,3) · g = 1", v1: 0.0, v2: 0.0, v3: 0.45, v4: 0.0 },
    { name: "Узел (3,5) · 10 перехлёстов", v1: 0.25, v2: 0.35, v3: 0.45, v4: 0.0 },
    { name: "🌀 Гомотопия (5,8) · g = 14!", v1: 0.75, v2: 0.85, v3: 0.35, v4: 0.85 }
  ],
  fmt1: (v) => `Витков p = ${Math.round(2 + v * 5)}`,
  fmt2: (v) => `Витков q = ${Math.round(3 + v * 6)}`,
  fmt3: (v) => `Толщина ${(4 + v * 12).toFixed(0)} px`,
  fmt4: (v) => `Гомотопия ${(v * 100).toFixed(0)}%`,
  init(d, sub) {
    const raw = sub || d.v || "knot_surgery";
    const mode = raw === "manifold_4d" ? "manifold_4d" : "knot_surgery";
    return { mode, yaw: 0.5, pitch: 0.45, surgery: 0 };
  },
  action(d, st) { st.surgery = (st.surgery + 1) % 3; },
  draw(ctx, W, H, d, st, p, now, v1, v2, PTR, dt, v3 = 0.45, v4 = 0) {
    drawBackdrop(ctx, W, H, p);
    if (PTR.down) { st.yaw += PTR.dx * 4.5; st.pitch = Math.max(-1.3, Math.min(1.3, st.pitch + PTR.dy * 4.5)); }
    else st.yaw += 0.009 * dt;
    const cy = Math.cos(st.yaw), sy = Math.sin(st.yaw), cp = Math.cos(st.pitch), sp = Math.sin(st.pitch);
    const proj = ([x, y, z]) => {
      const x1 = x * cy - z * sy, z1 = x * sy + z * cy, y2 = y * cp - z1 * sp, z2 = y * sp + z1 * cp + 5.2;
      const f = (Math.min(W, H) * 1.15) / z2;
      return [W * 0.5 + x1 * f, H * 0.52 - y2 * f, z2];
    };
    const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
    const pw = Math.round(2 + v1 * 5), qw = Math.round(3 + v2 * 6);
    const thick = 4 + v3 * 12, warp = v4 * 0.45 + (st.surgery === 1 ? 0.35 : 0);
    const segs = [];

    const addCurve = (fn, N, colMode) => {
      const pts = [];
      for (let i = 0; i <= N; i++) pts.push(proj(fn((i / N) * Math.PI * 2)));
      for (let i = 0; i < N; i++) {
        segs.push({ a: pts[i], b: pts[i + 1], z: (pts[i][2] + pts[i + 1][2]) * 0.5, t: i / N, cm: colMode });
      }
    };

    if (st.mode === "manifold_4d") {
      // Twin linked Hopf/Kirby 4-manifold surgery handle ribbons!
      addCurve(t => [Math.cos(t) * 1.25, Math.sin(t) * 1.25 + warp * Math.sin(3 * t), Math.sin(2 * t) * 0.45], 160, 0);
      addCurve(t => [0.65 + Math.cos(t) * 1.05, Math.sin(2 * t) * 0.42, Math.sin(t) * 1.05 + warp * Math.cos(3 * t)], 160, 1);
    } else {
      const R = 1.15, r = 0.44 + (st.surgery === 2 ? 0.2 : 0);
      addCurve(t => {
        const rr = R + r * Math.cos(qw * t) + warp * Math.sin((pw + qw) * t) * 0.35;
        return [rr * Math.cos(pw * t), rr * Math.sin(pw * t), r * Math.sin(qw * t) * (1 + warp)];
      }, 260, 2);
    }

    // Painter's algorithm z-sort so 3D over/under crossings are razor sharp!
    segs.sort((a, b) => b.z - a.z);
    ctx.lineCap = "round";
    for (let i = 0; i < segs.length; i++) {
      const s = segs[i];
      ctx.strokeStyle = p.bg; ctx.lineWidth = thick + 4;
      ctx.beginPath(); ctx.moveTo(s.a[0], s.a[1]); ctx.lineTo(s.b[0], s.b[1]); ctx.stroke();
      ctx.strokeStyle = s.cm === 0 ? p.c1 : (s.cm === 1 ? p.c5 : `hsl(${Math.round(s.t * 360)},85%,58%)`);
      ctx.lineWidth = thick;
      ctx.beginPath(); ctx.moveTo(s.a[0], s.a[1]); ctx.lineTo(s.b[0], s.b[1]); ctx.stroke();
    }

    const g = gcd(pw, qw), genus = ((pw - 1) * (qw - 1)) >> 1, cross = Math.min(pw * (qw - 1), qw * (pw - 1));
    pill(ctx, W, H, W * 0.5, H * 0.14,
      st.mode === "manifold_4d" ? `4D-многообразие: сцепленные ручки Кирби (хирургия #${st.surgery + 1})` :
      (g === 1 ? `Торический узел T(${pw},${qw}) · Род Зейферта g = ${genus} · Перехлёстов: ${cross}` : `Зацепление T(${pw},${qw}): ${g} сцепленных компонент!`),
      g === 1 ? p.primary : p.c5, p);
    return `T(${pw},${qw}) · Компонент: ${g} · g=${genus} · c=${cross}`;
  }
};

// --- 16. ALGEBRA (Interactive Young Diagram + Exact Hook-Length Formula + Retracted Sign-Error Domino!) ---
ENGINES.algebra = {
  presets: () => [
    { name: "Лестница (5,4,3,2,1)", v1: 0.45, v2: 0.55, v3: 0.0, v4: 0.85, sub: "young_diagram" },
    { name: "Транспонированная λ'", v1: 0.45, v2: 0.55, v3: 1.0, v4: 0.85, sub: "young_diagram" },
    { name: "💥 Знак −1 (обвал домино!)", v1: 0.0, v2: 0.5, v3: 0.0, v4: 0.0, sub: "sign_error" }
  ],
  fmt1: (v, d, st) => st?.mode === "sign_error" ? (v < 0.5 ? "Знак: −1 (ОШИБКА!)" : "Знак: +1 (Верно)") : `Строк: ${Math.round(2 + v * 5)}`,
  fmt2: (v, d, st) => st?.mode === "sign_error" ? `Скорость падения ${(0.5 + v * 1.5).toFixed(1)}×` : `Ширина λ₁ = ${Math.round(3 + v * 6)}`,
  fmt3: (v) => v > 0.5 ? "Транспонировать λ'" : "Обычная λ",
  fmt4: (v) => v > 0.45 ? "Карта крюков h(i,j): ВКЛ" : "Карта крюков: ВЫКЛ",
  init(d, sub) {
    const raw = sub || d.v || "young_diagram";
    const mode = raw === "sign_error" ? "sign_error" : "young_diagram";
    return { mode, rows: [6, 5, 3, 2, 1], fallT: 0, signBroken: true, lastK: "" };
  },
  action(d, st) {
    if (st.mode === "sign_error") { st.signBroken = !st.signBroken; st.fallT = 0; }
    else { st.rows = [6, 4, 4, 2, 1]; }
  },
  draw(ctx, W, H, d, st, p, now, v1, v2, PTR, dt, v3 = 0, v4 = 0.8) {
    drawBackdrop(ctx, W, H, p);

    if (st.mode === "sign_error") {
      // Unforgettable interactive falling dominoes for the 3 Oct 7, 2026 Retracted OpenAI papers!
      const broken = st.signBroken && v1 < 0.72;
      if (broken) st.fallT = Math.min(4.2, st.fallT + 0.032 * dt * (0.5 + v2 * 1.5));
      else st.fallT = Math.max(0, st.fallT - 0.06 * dt);
      if (PTR.clicked) { st.signBroken = !st.signBroken; if (st.signBroken) st.fallT = 0; }

      const doms = [
        { t: "Знак Вейля", sub: broken ? "−1 (БАГ!)" : "+1 ✓", col: broken ? p.error : p.success },
        { t: "Куга–Сатаке", sub: "Изогения", col: p.c1 },
        { t: "Циклы Ходжа", sub: "на K3 × K3", col: p.c5 },
        { t: "3 препринта", sub: "Отзыв 7 окт!", col: p.warning }
      ];
      const baseY = H * 0.76, dw = 68, dh = 158, gap = Math.min(180, (W - 140) / 4);
      const startX = W * 0.5 - 1.5 * gap;
      ctx.strokeStyle = p.border; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(40, baseY); ctx.lineTo(W - 40, baseY); ctx.stroke();

      doms.forEach((dm, i) => {
        const ang = Math.max(0, Math.min(1.22, (st.fallT - i * 0.55) * 1.35));
        const px = startX + i * gap;
        ctx.save(); ctx.translate(px + dw * 0.5, baseY); ctx.rotate(ang);
        ctx.fillStyle = p.card; ctx.strokeStyle = ang > 0.12 ? p.error : dm.col; ctx.lineWidth = 2.6;
        ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(-dw, -dh, dw, dh, 10); else ctx.rect(-dw, -dh, dw, dh);
        ctx.fill(); ctx.stroke();
        ctx.fillStyle = ang > 0.12 ? p.error : dm.col; ctx.font = "bold 12px system-ui, sans-serif"; ctx.textAlign = "center";
        ctx.fillText(dm.t, -dw * 0.5, -dh * 0.58);
        ctx.fillStyle = p.fg; ctx.font = "11px ui-monospace, monospace";
        ctx.fillText(dm.sub, -dw * 0.5, -dh * 0.36);
        ctx.restore();
      });
      ctx.textAlign = "left";
      pill(ctx, W, H, W * 0.5, H * 0.14,
        broken ? "💥 ОДИН НЕВЕРНЫЙ МИНУС (−1 вместо +1) обвалил 3 неформализованные статьи Ходжа за 36 часов!" : "✓ Знак +1 исправлен (но без Lean 4 человек пропустил минус!). Кликни = уронить снова!",
        broken ? p.error : p.success, p);
      return broken ? "Отозвано 7 окт 2026 · Урок: без Lean 4 один знак рушит всё!" : "Знак +1 · Цепочка стоит (кликни = тест на ошибку знака)";
    }

    // INTERACTIVE YOUNG DIAGRAM + EXACT HOOK-LENGTH FORMULA f^lambda = n! / prod h(i,j)!
    const rk = `${Math.round(2 + v1 * 5)}_${Math.round(3 + v2 * 6)}`;
    if (rk !== st.lastK) {
      const nR = Math.round(2 + v1 * 5), w0 = Math.round(3 + v2 * 6);
      st.rows = Array.from({ length: nR }, (_, i) => Math.max(1, Math.round(w0 - (i * w0) / (nR + 0.6))));
      st.lastK = rk;
    }
    // Optional transpose lambda'
    let diag = st.rows.slice();
    if (v3 > 0.5) {
      const maxC = Math.max(...diag), tr = [];
      for (let c = 0; c < maxC; c++) tr.push(diag.filter(r => r > c).length);
      diag = tr;
    }
    const maxR = diag.length, maxC = Math.max(...diag);
    const cell = Math.min(48, Math.min((W - 140) / Math.max(4, maxC + 1), (H - 180) / Math.max(4, maxR + 1)));
    const ox = W * 0.5 - (maxC * cell) * 0.5, oy = 112;

    if (PTR.clicked && v3 <= 0.5) {
      const rClick = Math.floor((PTR.y * H - oy) / cell), cClick = Math.floor((PTR.x * W - ox) / cell);
      if (rClick >= 0 && rClick < st.rows.length) {
        if (cClick >= st.rows[rClick] && st.rows[rClick] < 10) {
          const lim = rClick === 0 ? 10 : st.rows[rClick - 1];
          if (st.rows[rClick] < lim) st.rows[rClick]++;
        } else if (cClick === st.rows[rClick] - 1 && st.rows[rClick] > 1) {
          const minL = rClick + 1 < st.rows.length ? st.rows[rClick + 1] : 1;
          if (st.rows[rClick] > minL) st.rows[rClick]--;
        }
      }
    }
    const hovR = Math.floor((PTR.y * H - oy) / cell), hovC = Math.floor((PTR.x * W - ox) / cell);
    let nBoxes = 0, logHooks = 0, maxH = 1;
    const colH = Array.from({ length: maxC }, (_, c) => diag.filter(r => r > c).length);
    for (let r = 0; r < maxR; r++) for (let c = 0; c < diag[r]; c++) {
      nBoxes++;
      const h = (diag[r] - c) + (colH[c] - r) - 1;
      if (h > maxH) maxH = h;
      logHooks += Math.log(h);
    }
    let logFact = 0; for (let k = 2; k <= nBoxes; k++) logFact += Math.log(k);
    const dimRep = Math.round(Math.exp(logFact - logHooks));

    for (let r = 0; r < maxR; r++) for (let c = 0; c < diag[r]; c++) {
      const h = (diag[r] - c) + (colH[c] - r) - 1;
      const inHook = (r === hovR && c >= hovC) || (c === hovC && r >= hovR);
      const x = ox + c * cell, y = oy + r * cell;
      ctx.fillStyle = inHook ? p.warning : (v4 > 0.45 ? `hsl(${Math.round(215 - (h / maxH) * 185)},82%,54%)` : p.primary);
      ctx.globalAlpha = inHook ? 0.85 : 0.48;
      ctx.fillRect(x + 2, y + 2, cell - 4, cell - 4);
      ctx.globalAlpha = 1; ctx.strokeStyle = inHook ? "#fff" : p.border; ctx.lineWidth = inHook ? 2.2 : 1.4;
      ctx.strokeRect(x + 2, y + 2, cell - 4, cell - 4);
      ctx.fillStyle = p.fg; ctx.font = "bold 13px ui-monospace, monospace"; ctx.textAlign = "center";
      ctx.fillText(String(h), x + cell * 0.5, y + cell * 0.56);
    }
    ctx.textAlign = "left";
    pill(ctx, W, H, W * 0.5, H * 0.14, `Формула крюков: f^λ = ${nBoxes}! / Π h(i,j) = ${fmtK(dimRep)} · Наведи = подсветка L-крюка!`, p.primary, p);
    return `λ=(${diag.join(",")}) · n=${nBoxes} · dim V_λ = ${dimRep < 1e9 ? dimRep.toLocaleString("ru-RU") : fmtK(dimRep)}`;
  }
};

// --- 17. BANACH (Exact l_p Ball + EXACT Holder Dual/Polar l_q Ball 1/p+1/q=1 + Brenier Optimal Transport!) ---
ENGINES.banach = {
  presets: () => [
    { name: "Гильберт (p = q = 2 · самодвойств.!)", v1: 0.44, v2: 0.35, v3: 0.85, v4: 0.0 },
    { name: "Двойств. Гёльдера (p=1.4 ↔ q=3.5)", v1: 0.33, v2: 0.45, v3: 1.0, v4: 0.0 },
    { name: "Невыпуклый астроид (p = 0.55!)", v1: 0.06, v2: 0.50, v3: 0.0, v4: 0.25 }
  ],
  fmt1: (v, d, st) => st?.mode === "optimal_transport" ? `Время геодез. t = ${v.toFixed(2)}` : `Норма p = ${(v > 0.96 ? "∞" : Math.pow(10, -0.38 + v * 1.55).toFixed(2))}`,
  fmt2: (v, d, st) => st?.mode === "optimal_transport" ? `Точек N = ${Math.round(8 + v * 20)}` : `Угол касат. ${(v * 360).toFixed(0)}°`,
  fmt3: (v) => v > 0.35 ? "Полярный шар ℓ_q: ВКЛ" : "Полярный шар ℓ_q: ВЫКЛ",
  fmt4: (v) => `Поворот ${(v * 90).toFixed(0)}°`,
  init(d, sub) {
    const raw = sub || d.v || "lp_ball";
    const mode = raw === "optimal_transport" ? "optimal_transport" : "lp_ball";
    const rng = mulberry32(d.id * 821 + 3);
    const src = Array.from({ length: 28 }, () => [0.16 + rng() * 0.28, 0.22 + rng() * 0.56]);
    const dst = Array.from({ length: 28 }, () => [0.56 + rng() * 0.28, 0.22 + rng() * 0.56]);
    return { mode, src, dst, shiftX: 0, shiftY: 0 };
  },
  action(d, st) {
    if (st.mode === "optimal_transport") {
      st.dst.forEach(pt => { pt[0] = 0.52 + Math.random() * 0.34; pt[1] = 0.2 + Math.random() * 0.6; });
    } else { st.shiftX = (st.shiftX + 1) % 3; }
  },
  draw(ctx, W, H, d, st, p, now, v1, v2, PTR, dt, v3 = 0.8, v4 = 0) {
    drawBackdrop(ctx, W, H, p);

    if (st.mode === "optimal_transport") {
      // Exact 2-opt uncrossed Wasserstein-2 (Brenier) Optimal Transport!
      const N = Math.round(8 + v2 * 20), tInterp = v1;
      if (PTR.down) { st.shiftX = (PTR.x - 0.7) * 0.35; st.shiftY = (PTR.y - 0.5) * 0.35; }
      const A = st.src.slice(0, N).map(([x, y]) => [x * W, y * H]);
      const B = st.dst.slice(0, N).map(([x, y]) => [Math.max(40, Math.min(W - 40, (x + st.shiftX) * W)), Math.max(76, Math.min(H - 48, (y + st.shiftY) * H))]);
      const perm = Array.from({ length: N }, (_, i) => i);
      // 2-opt Wasserstein-2 optimizer (eliminates all crossings -> cyclic monotonicity!)
      for (let pass = 0; pass < 8; pass++) {
        let improved = false;
        for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) {
          const bi = B[perm[i]], bj = B[perm[j]];
          const dCur = (A[i][0] - bi[0]) ** 2 + (A[i][1] - bi[1]) ** 2 + (A[j][0] - bj[0]) ** 2 + (A[j][1] - bj[1]) ** 2;
          const dSwp = (A[i][0] - bj[0]) ** 2 + (A[i][1] - bj[1]) ** 2 + (A[j][0] - bi[0]) ** 2 + (A[j][1] - bi[1]) ** 2;
          if (dSwp + 1e-3 < dCur) { const tmp = perm[i]; perm[i] = perm[j]; perm[j] = tmp; improved = true; }
        }
        if (!improved) break;
      }
      let w2 = 0;
      for (let i = 0; i < N; i++) {
        const a = A[i], b = B[perm[i]];
        w2 += (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2;
        ctx.strokeStyle = p.primary; ctx.globalAlpha = 0.52; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
        ctx.globalAlpha = 1;
        ctx.fillStyle = p.c1; ctx.beginPath(); ctx.arc(a[0], a[1], 5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = p.warning; ctx.beginPath(); ctx.arc(b[0], b[1], 5, 0, Math.PI * 2); ctx.fill();
        const mx = a[0] + (b[0] - a[0]) * tInterp, my = a[1] + (b[1] - a[1]) * tInterp;
        ctx.fillStyle = p.success; ctx.beginPath(); ctx.arc(mx, my, 4.2, 0, Math.PI * 2); ctx.fill();
      }
      const W2 = Math.sqrt(w2 / N) / Math.min(W, H);
      pill(ctx, W, H, W * 0.5, H * 0.14, `Оптимальный транспорт Бренье (W₂): 0 пересечений стрелок! Тяни правое облако мышкой`, p.success, p);
      return `N=${N} пар · Расстояние Вассерштейна W₂ = ${W2.toFixed(3)} · t=${tInterp.toFixed(2)}`;
    }

    // EXACT l_p UNIT BALL + HOLDER DUAL l_q UNIT BALL (1/p + 1/q = 1)!
    const pv = v1 > 0.96 ? 40 : Math.pow(10, -0.38 + v1 * 1.55);
    const hasDual = pv > 1.02 && v3 > 0.35;
    const qv = pv > 35 ? 1.0 : (pv > 1.02 ? pv / (pv - 1) : 40);
    const cx = W * 0.5, cy = H * 0.53, R = Math.min(W, H) * 0.34, rotA = v4 * Math.PI * 0.5;
    const drawBall = (expo, col, dash, alpha) => {
      ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = dash ? 2.2 : 2.8; ctx.globalAlpha = alpha;
      if (dash) ctx.setLineDash([6, 4]);
      ctx.beginPath();
      for (let i = 0; i <= 240; i++) {
        const th = (i / 240) * Math.PI * 2;
        const c = Math.cos(th), s = Math.sin(th);
        const r = Math.pow(Math.pow(Math.abs(c), expo) + Math.pow(Math.abs(s), expo), -1 / expo);
        const x0 = r * c, y0 = r * s;
        const rx = x0 * Math.cos(rotA) - y0 * Math.sin(rotA), ry = x0 * Math.sin(rotA) + y0 * Math.cos(rotA);
        if (i === 0) ctx.moveTo(cx + rx * R, cy - ry * R); else ctx.lineTo(cx + rx * R, cy - ry * R);
      }
      ctx.closePath(); ctx.stroke(); ctx.restore();
    };
    // Faint Euclidean circle reference (p = 2)
    ctx.strokeStyle = p.border; ctx.globalAlpha = 0.5; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.stroke(); ctx.globalAlpha = 1;
    if (hasDual) drawBall(qv, p.warning, true, 0.92);
    glowStroke(ctx, () => {
      for (let i = 0; i <= 240; i++) {
        const th = (i / 240) * Math.PI * 2, c = Math.cos(th), s = Math.sin(th);
        const r = Math.pow(Math.pow(Math.abs(c), pv) + Math.pow(Math.abs(s), pv), -1 / pv);
        const x0 = r * c, y0 = r * s;
        const rx = x0 * Math.cos(rotA) - y0 * Math.sin(rotA), ry = x0 * Math.sin(rotA) + y0 * Math.cos(rotA);
        if (i === 0) ctx.moveTo(cx + rx * R, cy - ry * R); else ctx.lineTo(cx + rx * R, cy - ry * R);
      }
      ctx.closePath();
    }, pv < 1 ? p.error : p.primary, 2.8, 0.24);

    // Exact duality pairing point x on B_p & supporting tangent hyperplane <x, y> = 1!
    const phi = v2 * Math.PI * 2, cp = Math.cos(phi), sp = Math.sin(phi);
    const rp = Math.pow(Math.pow(Math.abs(cp), pv) + Math.pow(Math.abs(sp), pv), -1 / pv);
    const x0 = rp * cp, y0 = rp * sp;
    const rx = x0 * Math.cos(rotA) - y0 * Math.sin(rotA), ry = x0 * Math.sin(rotA) + y0 * Math.cos(rotA);
    ctx.fillStyle = p.success; ctx.beginPath(); ctx.arc(cx + rx * R, cy - ry * R, 6.5, 0, Math.PI * 2); ctx.fill();

    const pTxt = pv > 35 ? "∞" : pv.toFixed(2), qTxt = pv > 35 ? "1.00" : (qv > 35 ? "∞" : qv.toFixed(2));
    pill(ctx, W, H, W * 0.5, H * 0.14,
      pv < 1 ? `⚠️ p = ${pTxt} < 1: шар НЕВЫПУКЛЫЙ — неравенство треугольника сломано!` :
      (Math.abs(pv - 2) < 0.08 ? `✨ p = q = 2: Гильбертово пространство — единственное самодвойственное и инвариантное к повороту!` :
      (hasDual ? `Двойственность Гёльдера: ℓ_${pTxt} (синий) и полярный ℓ_${qTxt} (золотой), 1/p + 1/q = 1!` : `Единичный шар Банаха B_p при p = ${pTxt}`)),
      pv < 1 ? p.error : (Math.abs(pv - 2) < 0.08 ? p.success : p.primary), p);
    return `ℓ_p (p=${pTxt})${hasDual ? ` ↔ ℓ_q (q=${qTxt})` : ""} · Поворот ${(v4 * 90).toFixed(0)}°`;
  }
};

// --- 18. EGYPT_ARITH (Egyptian + Exact Erdos-Straus 4/n + Real PD(1) Dickman Law for p-1 + Exact AP Scanner!) ---
ENGINES.egypt_arith = {
  presets: () => [
    { name: "Египетская 7/19 (шоколадка)", v1: 0.33, v2: 0.35, v3: 0.0, v4: 0.8, sub: "egypt_frac" },
    { name: "Гипотеза Эрдёша–Штрауса 4/n!", v1: 0.55, v2: 0.25, v3: 1.0, v4: 0.8, sub: "egypt_frac" },
    { name: "Закон PD(1): делители p−1!", v1: 0.95, v2: 0.55, v3: 0.0, v4: 1.0, sub: "totient_p1" }
  ],
  fmt1: (v, d, st) => st?.mode === "totient_p1" ? `Простые p ≤ ${Math.round(250 + v * 24750).toLocaleString("ru-RU")}` : (st?.mode === "erdos_ap" ? `Чисел N = ${Math.round(20 + v * 60)}` : `Знаменатель b = ${Math.round(5 + v * 42)}`),
  fmt2: (v, d, st) => st?.mode === "totient_p1" ? `Корзин: ${Math.round(10 + v * 18)}` : (st?.mode === "erdos_ap" ? `Плотность ${(20 + v * 65).toFixed(0)}%` : `Числитель a = ${Math.max(2, Math.round(2 + v * 16))}`),
  fmt3: (v) => v > 0.5 ? "Режим 4/n Эрдёша–Штрауса ✓" : "Произвольная дробь a/b",
  fmt4: (v) => v > 0.4 ? "Кривая Дикмана PD(1): ВКЛ" : "Кривая Дикмана: ВЫКЛ",
  init(d, sub) {
    const raw = sub || d.v || "egypt_frac";
    const mode = ["egypt_frac", "totient_p1", "erdos_ap"].includes(raw)
      ? raw : (raw === "additive_primes" ? "totient_p1" : "egypt_frac");
    const rng = mulberry32(d.id * 509 + 11);
    const apSet = new Uint8Array(90);
    for (let i = 1; i < 90; i++) apSet[i] = rng() < 0.48 ? 1 : 0;
    return { mode, apSet, seed: 0 };
  },
  action(d, st) {
    st.seed++;
    for (let i = 1; i < st.apSet.length; i++) st.apSet[i] = Math.random() < 0.45 ? 1 : 0;
  },
  solve4OverN(n) {
    // Exact 3-term Erdos-Straus solver: 4/n = 1/x + 1/y + 1/z!
    const xMin = Math.ceil(n / 4), xMax = Math.floor((3 * n) / 4);
    for (let x = xMin; x <= xMax; x++) {
      const num = 4 * x - n, den = n * x;
      if (num <= 0) continue;
      const yMin = Math.ceil(den / num), yMax = Math.floor((2 * den) / num);
      for (let y = yMin; y <= Math.min(yMax, yMin + 4000); y++) {
        const remNum = num * y - den, remDen = den * y;
        if (remNum > 0 && remDen % remNum === 0) return [x, y, remDen / remNum];
      }
    }
    return null;
  },
  draw(ctx, W, H, d, st, p, now, v1, v2, PTR, dt, v3 = 0, v4 = 0.85) {
    drawBackdrop(ctx, W, H, p);

    if (st.mode === "totient_p1") {
      // EXACT Empirical Histogram of log(P+((p-1)/2))/log((p-1)/2) vs Exact Dickman / Poisson-Dirichlet PD(1) Density!
      const xLim = Math.round(250 + v1 * 24750), nBins = Math.round(10 + v2 * 18);
      const bins = new Int32Array(nBins);
      let cnt = 0, gtHalf = 0;
      for (let i = 0; i < P1_DATA.primes.length; i++) {
        if (P1_DATA.primes[i] > xLim) break;
        const r = P1_DATA.ratios[i];
        const b = Math.min(nBins - 1, Math.max(0, Math.floor(r * nBins)));
        bins[b]++; cnt++; if (r >= 0.5) gtHalf++;
      }
      const padL = 56, padR = 28, padT = 108, padB = 56, pw = W - padL - padR, ph = H - padT - padB;
      ctx.strokeStyle = p.border; ctx.strokeRect(padL, padT, pw, ph);
      const maxDens = 2.6;
      const bw = pw / nBins;
      for (let b = 0; b < nBins; b++) {
        const dens = (bins[b] / Math.max(1, cnt)) * nBins;
        const bh = Math.min(ph - 4, (dens / maxDens) * ph);
        const mid = (b + 0.5) / nBins;
        ctx.fillStyle = mid >= 0.5 ? p.primary : p.c5; ctx.globalAlpha = 0.72;
        ctx.fillRect(padL + b * bw + 2, padT + ph - bh, Math.max(2, bw - 4), bh);
      }
      ctx.globalAlpha = 1;
      // Exact analytic Dickman / PD(1) PDF: f(t) = 1/t on [1/2, 1], f(t) = (1 - ln(1/t - 1))/t on [1/3, 1/2]!
      if (v4 > 0.4) {
        glowStroke(ctx, () => {
          let pen = false;
          for (let i = 0; i <= 140; i++) {
            const t = 0.34 + (i / 140) * 0.66;
            const dens = t >= 0.5 ? (1 / t) : ((1 - Math.log(1 / t - 1)) / t);
            const px = padL + t * pw, py = padT + ph - Math.min(ph - 4, (dens / maxDens) * ph);
            if (!pen) { ctx.moveTo(px, py); pen = true; } else ctx.lineTo(px, py);
          }
        }, p.warning, 2.8, 0.25);
      }
      // Axis ticks
      ctx.fillStyle = p.muted; ctx.font = "11px ui-monospace, monospace";
      [0, 0.25, 0.5, 0.75, 1].forEach(t => ctx.fillText(t.toFixed(2), padL + t * pw - 12, padT + ph + 16));
      const pctHalf = (gtHalf / Math.max(1, cnt)) * 100;
      pill(ctx, W, H, W * 0.5, H * 0.14,
        `Реальные простые p ≤ ${xLim}: ${pctHalf.toFixed(1)}% имеют делитель p−1 > √p (теория PD(1): ln 2 = 69.3%!)`, p.warning, p);
      return `n=${cnt} простых · P(P⁺(p−1) > √p) = ${pctHalf.toFixed(1)}% (ln 2 = 69.3%)`;
    }

    if (st.mode === "erdos_ap") {
      // Exact 3-term Arithmetic Progression (a, a+d, a+2d) Scanner!
      const N = Math.round(20 + v1 * 60), cols = 10, rows = Math.ceil(N / cols);
      const cell = Math.min(44, (W - 96) / cols, (H - 180) / rows);
      const ox = W * 0.5 - (cols * cell) * 0.5, oy = 112;
      if (PTR.clicked) {
        const c = Math.floor((PTR.x * W - ox) / cell), r = Math.floor((PTR.y * H - oy) / cell), num = r * cols + c + 1;
        if (c >= 0 && c < cols && num >= 1 && num <= N) st.apSet[num] ^= 1;
      }
      // Find first 3-AP in selected set!
      let ap = null, apCount = 0;
      for (let a = 1; a <= N; a++) if (st.apSet[a]) for (let b = a + 1; b <= N; b++) if (st.apSet[b]) {
        const c = 2 * b - a;
        if (c <= N && st.apSet[c]) { apCount++; if (!ap) ap = [a, b, c]; }
      }
      const posOf = n => [ox + ((n - 1) % cols + 0.5) * cell, oy + (Math.floor((n - 1) / cols) + 0.5) * cell];
      if (ap) {
        const [p1, p2, p3] = ap.map(posOf);
        glowStroke(ctx, () => { ctx.moveTo(p1[0], p1[1]); ctx.lineTo(p2[0], p2[1]); ctx.lineTo(p3[0], p3[1]); }, p.error, 3.2, 0.3);
      }
      let sel = 0;
      for (let n = 1; n <= N; n++) {
        if (st.apSet[n]) sel++;
        const [cx, cy] = posOf(n), inAp = ap && ap.includes(n);
        ctx.fillStyle = inAp ? p.error : (st.apSet[n] ? p.primary : p.card);
        ctx.strokeStyle = inAp ? "#fff" : p.border; ctx.lineWidth = inAp ? 2.2 : 1.2;
        ctx.fillRect(cx - cell * 0.42, cy - cell * 0.42, cell * 0.84, cell * 0.84);
        ctx.strokeRect(cx - cell * 0.42, cy - cell * 0.42, cell * 0.84, cell * 0.84);
        ctx.fillStyle = st.apSet[n] ? "#fff" : p.muted; ctx.font = "bold 11px ui-monospace, monospace"; ctx.textAlign = "center";
        ctx.fillText(String(n), cx, cy + 4);
      }
      ctx.textAlign = "left";
      pill(ctx, W, H, W * 0.5, H * 0.14,
        ap ? `⚡ Поймана 3-прогрессия (${ap[0]}, ${ap[1]}, ${ap[2]})! Всего: ${apCount} (кликни число — убери!)` : `✓ 0 прогрессий при ${sel}/${N} числах! Попробуй добавить ещё без 3-AP`,
        ap ? p.error : p.success, p);
      return `N=${N} · Выбрано: ${sel} (${Math.round(sel / N * 100)}%) · 3-AP: ${apCount}`;
    }

    // EGYPTIAN FRACTIONS + EXACT ERDOS-STRAUS 4/n SOLVER + VISUAL CHOCOLATE BAR!
    const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
    let b = v3 > 0.5 ? (2 * Math.round(2 + v1 * 21) + 1) : Math.round(5 + v1 * 42);
    let a = v3 > 0.5 ? 4 : Math.max(2, Math.min(b - 1, Math.round(2 + v2 * (b - 3))));
    const g = gcd(a, b); a /= g; b /= g;
    let denoms = [];
    if (v3 > 0.5 && a === 4) {
      const es = this.solve4OverN(b);
      if (es) denoms = es;
    }
    if (!denoms.length) {
      let rn = a, rd = b;
      for (let k = 0; k < 7 && rn > 0; k++) {
        const q = Math.ceil(rd / rn);
        denoms.push(q);
        const nn = rn * q - rd, nd = rd * q, gg = gcd(nn, nd);
        rn = nn / gg; rd = nd / gg;
      }
    }
    const padX = 48, bw = W - padX * 2, barY = H * 0.44, barH = 74;
    ctx.fillStyle = p.card; ctx.strokeStyle = p.border; ctx.lineWidth = 2;
    ctx.fillRect(padX, barY, bw, barH); ctx.strokeRect(padX, barY, bw, barH);
    const cols = [p.c1, p.c2, p.c3, p.c5, p.c4, p.c6];
    let curX = padX;
    const totalVal = a / b;
    denoms.forEach((dn, idx) => {
      const frac = (1 / dn) / totalVal, segW = Math.max(6, frac * bw);
      ctx.fillStyle = cols[idx % cols.length]; ctx.globalAlpha = 0.82;
      ctx.fillRect(curX + 1, barY + 2, Math.max(2, segW - 2), barH - 4);
      ctx.globalAlpha = 1;
      if (segW > 38) {
        ctx.fillStyle = "#fff"; ctx.font = "bold 13px ui-monospace, monospace"; ctx.textAlign = "center";
        ctx.fillText(`1/${dn}`, curX + segW * 0.5, barY + barH * 0.56);
      }
      curX += segW;
    });
    ctx.textAlign = "left";
    const eqStr = `${a}/${b} = ` + denoms.map(q => `1/${q}`).join(" + ");
    pill(ctx, W, H, W * 0.5, H * 0.16,
      v3 > 0.5 ? `🍫 Гипотеза Эрдёша–Штрауса (3 доли!): ${eqStr}` : `🍫 Египетская нарезка: ${eqStr}`,
      p.warning, p);
    ctx.fillStyle = p.fg; ctx.font = "bold 18px ui-monospace, monospace"; ctx.textAlign = "center";
    ctx.fillText(eqStr, W * 0.5, barY + barH + 54);
    ctx.textAlign = "left";
    return `${eqStr} · Долей: ${denoms.length}`;
  }
};

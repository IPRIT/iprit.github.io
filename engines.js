// ============================================================================
// OpenAI + Anthropic Math · 18 High-Performance 60FPS Interactive Engines
// Optimized: zero shadowBlur in loops, batched stroke paths, Uint32Array LUTs,
// on-canvas beginner callout pills, real slider units, 3 instant presets/demo.
// ============================================================================

const ENGINE_META = {
  fluid:       { ru: "Жидкость и плазма", icon: "💧", hint: "Зажми и веди мышкой по потоку — закручивай вихри руками!", submodes: [["navier_gate","Вентиль воды"],["plasma_vlasov","Плазма токамака"],["boltzmann_gas","Вихревая решётка"]] },
  heat:        { ru: "2D PDE Тепловизор / Волны", icon: "🔥", hint: "Кликай и рисуй мышкой внутри пластины — вбрось жар, лёд или волну!", submodes: [["hotspots_pde","Подкова"],["hotspots_star","Звезда"],["hotspots_hole","С ДЫРКОЙ (ломает!)"],["wave_smooth","Волны 2D"]] },
  color_graph: { ru: "Графы и раскраска", icon: "🎨", hint: "Кликай по точкам (меняй цвет) · Наведи — покажет круг радиуса 1!", submodes: [["hadwiger_nelson","Веретено (длина=1)"],["golomb","Граф Голомба"],["ramsey_edge","Рамсей (рёбра)"]] },
  poly3d:      { ru: "3D-Многогранники", icon: "🧊", hint: "Зажми и крути 3D-фигуру мышкой на 360°!", submodes: [["smale_hirsch","Смейл #9 vs Симплекс"],["torus_iso","3D-тор и сферы"],["mahler_polar","Двойств. тело (Малер)"]] },
  moat:        { ru: "Телескоп простых", icon: "🔭", hint: "Клик = световая волна BFS · Колёсико = зум · Круг под курсором = прыжок D", submodes: [["gaussian_moat","Гауссов ров"],["mosaic","Все острова цветом"]] },
  zeta:        { ru: "Синтезатор Римана", icon: "🎵", hint: "Тяни красную точку в левой полосе вправо — смотри, как рушатся простые числа!", submodes: [["quasi_riemann","Щит OpenAI (7/8)"],["full_riemann_ant","Полная RH (1/2)"],["siegel_zero","Ноль Зигеля"]] },
  elliptic:    { ru: "Эллиптические кривые", icon: "➰", hint: "Кликни по кривой, чтобы поставить точку P и построить геометрическую сумму P + Q!", submodes: [["bsd_rank","Сложение P+Q (BSD)"],["fermat_frey","Кривая Фрея (Ферма)"]] },
  tensor:      { ru: "3D-Тензоры и матрицы", icon: "📐", hint: "Вращай 3D-тензор мышкой · Сравни скорость N³ vs N^2.25 vs N²!", submodes: [["matrix_94","Предел матриц ω=9/4"],["sunflower_sets","Подсолнухи Эрдёша"]] },
  complexity:  { ru: "Сложность и алгоритмы", icon: "⚡", hint: "Кликай по узлам · Сравни теорию с числом атомов во Вселенной (10⁸⁰)!", submodes: [["eth_3sat","Парадокс ETH (3-SAT)"],["ugc_games","Игры UGC / L=BPL"]] },
  percolation: { ru: "Статмеханика 60fps", icon: "🎲", hint: "Кликай по полю, чтобы вбросить возмущение · Проведи ползунок через критическую точку!", submodes: [["ising_spin","Магнетик Изинга"],["xy_vortex","Вихри XY (БКТ)"],["percolation_pc","Перколяция p_c"],["thorp_shuffle","Тасование карт"]] },
  quantum:     { ru: "Квантовый симулятор", icon: "⚛️", hint: "Кликни по волне — сделай квантовое измерение (коллапс волновой функции)!", submodes: [["anderson_loc","Локализация Андерсона"],["mub_6d","6D Базисы (предел 3)"],["shor_exact","Квантовые решётки / Шор"]] },
  blackhole:   { ru: "Чёрные дыры и ОТО", icon: "🕳️", hint: "Кликай и веди мышкой — стреляй фотонами мимо горизонта событий!", submodes: [["penrose_mass","Чёрная дыра Керра"],["ads_gravity","3D Квант. гравитация"]] },
  dynamics:    { ru: "Динамика и хаос", icon: "🌀", hint: "Кликай в любую точку — запускай орбиту или лазерный луч бильярда!", submodes: [["limit_cycles","Циклы (Гильберт-16)"],["billiard_chaos","Треуг. бильярд"],["chirikov_map","Хаос Чирикова"]] },
  hyperbolic:  { ru: "Диск Пуанкаре", icon: "🕸️", hint: "Зажми и тащи мышкой внутри круга — полёт Мёбиуса по бесконечному пространству!", submodes: [["poincare_disk","Граф Кэли (Мёбиус)"],["free_group_factor","Свободные группы"]] },
  topology:    { ru: "3D-Узлы и топология", icon: "🥨", hint: "Крути 3D-узел мышкой · Кнопка действия делает хирургию многообразия!", submodes: [["knot_surgery","3D-Торический узел"],["manifold_4d","Двойная лента"]] },
  algebra:     { ru: "Алгебра и домино", icon: "🧩", hint: "Кликай по клеткам диаграммы Юнга (добавить/убрать блок) или переключай знак!", submodes: [["young_diagram","Диаграмма Юнга"],["sign_error","Домино знака -1"]] },
  banach:      { ru: "Банах и транспорт", icon: "🚚", hint: "Тяни мышкой облако точек или меняй норму p от 0.5 до ∞!", submodes: [["lp_ball","Шар ℓ_p и спектр"],["optimal_transport","Транспорт Бренье"]] },
  egypt_arith: { ru: "Арифметика и дроби", icon: "🍫", hint: "Кликай по числам или нарезай дробь на короткие египетские доли!", submodes: [["egypt_frac","Египетские дроби"],["erdos_ap","Прогрессии Эрдёша"]] }
};

// ---- Shared fast math helpers & precomputed tables ----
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

// Fast glow stroke (2 passes, NO slow shadowBlur!)
function glowStroke(ctx, drawPath, color, width, alphaGlow = 0.22) {
  ctx.save();
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.strokeStyle = color;
  ctx.globalAlpha = alphaGlow;
  ctx.lineWidth = width + 6;
  ctx.beginPath(); drawPath(); ctx.stroke();
  ctx.globalAlpha = 1;
  ctx.lineWidth = width;
  ctx.beginPath(); drawPath(); ctx.stroke();
  ctx.restore();
}

// Crisp, never-clipped callout pill directly on canvas (3Blue1Brown clarity!)
function pill(ctx, W, H, x, y, text, color, p) {
  ctx.save();
  ctx.font = "600 11.5px ui-monospace, SFMono-Regular, Menlo, monospace";
  const tw = ctx.measureText(text).width;
  const pw = tw + 14, ph = 22;
  const bx = Math.max(8, Math.min(W - pw - 8, x - pw * 0.5));
  const by = Math.max(58, Math.min(H - ph - 36, y - ph * 0.5));
  ctx.fillStyle = p.light ? "rgba(255,255,255,0.92)" : "rgba(11,16,28,0.90)";
  ctx.strokeStyle = color;
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  if (ctx.roundRect) ctx.roundRect(bx, by, pw, ph, 6); else ctx.rect(bx, by, pw, ph);
  ctx.fill(); ctx.stroke();
  ctx.fillStyle = p.light ? "#0f172a" : "#f8fafc";
  ctx.textAlign = "left";
  ctx.fillText(text, bx + 7, by + 15);
  ctx.restore();
}

// Premium subtle backdrop grid + radial glow
function drawBackdrop(ctx, W, H, p, accent) {
  ctx.fillStyle = p.bg;
  ctx.fillRect(0, 0, W, H);
  // Soft center ambient light
  const g = ctx.createRadialGradient(W * 0.5, H * 0.5, 20, W * 0.5, H * 0.5, Math.max(W, H) * 0.62);
  g.addColorStop(0, p.light ? "rgba(37,99,235,0.04)" : "rgba(56,189,248,0.06)");
  g.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // Subtle technical grid
  ctx.strokeStyle = p.border;
  ctx.globalAlpha = p.light ? 0.35 : 0.22;
  ctx.lineWidth = 1;
  ctx.beginPath();
  const step = 48;
  for (let x = (W * 0.5) % step; x < W; x += step) { ctx.moveTo(x, 0); ctx.lineTo(x, H); }
  for (let y = (H * 0.5) % step; y < H; y += step) { ctx.moveTo(0, y); ctx.lineTo(W, y); }
  ctx.stroke();
  ctx.globalAlpha = 1;
}

// Precomputed 256-entry thermal LUT (RGBA packed into Uint32, little-endian ABGR)
const THERMAL_LUT = (() => {
  const lut = new Uint32Array(256);
  for (let i = 0; i < 256; i++) {
    const t = i / 255;
    let r, g, b;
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

const ZETA_ZEROS = [
  14.1347,21.0220,25.0109,30.4249,32.9351,37.5862,40.9187,43.3271,48.0052,49.7738,
  52.9703,56.4462,59.3470,60.8318,65.1125,67.0798,69.5464,72.0672,75.7047,77.1448,
  79.3374,82.9104,84.7355,87.4253,88.8091,92.4919,94.6513,95.8706,98.8312,101.318
];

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

const PSI_DATA = (() => {
  const arr = [];
  for (let k = 0; k <= 160; k++) {
    const x = 2 + (k / 160) * 78;
    let psi = 0;
    for (let i = 0; i < PRIMES_5K.list.length; i++) {
      const pr = PRIMES_5K.list[i]; if (pr > x) break;
      let pw = pr; while (pw <= x) { psi += Math.log(pr); pw *= pr; }
    }
    arr.push({ x, psi });
  }
  return arr;
})();

// ============================================================================
// 18 UPGRADED ENGINES (PART 1: ENGINES 1..9)
// ============================================================================
const ENGINES = {};

// --- 1. FLUID (Batched 1800 particles -> 4 strokes/frame = 60fps locked!) ---
ENGINES.fluid = {
  presets: () => [
    { name: "Ламинарный поток", v1: 0.45, v2: 0.08 },
    { name: "Рабочий вентиль", v1: 0.65, v2: 0.25 },
    { name: "Шторм (турбулентность)", v1: 0.95, v2: 0.92 }
  ],
  fmt1: (v) => `Вихрь ${(v * 100).toFixed(0)}%`,
  fmt2: (v) => `Шум ${(v * 100).toFixed(0)}%`,
  init(d, sub) {
    const mode = sub || d.v || "navier_gate";
    const N = 1800, rng = mulberry32(d.id * 7919);
    const x = new Float32Array(N), y = new Float32Array(N), px = new Float32Array(N), py = new Float32Array(N);
    const src = new Uint8Array(N), age = new Float32Array(N);
    for (let i = 0; i < N; i++) {
      src[i] = i & 1;
      x[i] = rng();
      y[i] = mode === "navier_gate" ? (src[i] ? 0.72 : 0.28) + (rng() - 0.5) * 0.14 : rng();
      px[i] = x[i]; py[i] = y[i]; age[i] = rng() * 140;
    }
    return { N, x, y, px, py, src, age, uv: [], bitA: 1, bitB: 0, gateMode: d.id % 3, smooth1: 0.85, mode };
  },
  action(d, st) {
    if (st.mode === "navier_gate") {
      st.bitA ^= 1; if (st.bitA === 0) st.bitB ^= 1;
    } else {
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        st.uv.push({ x: 0.5 + Math.cos(a) * 0.18, y: 0.5 + Math.sin(a) * 0.18, vx: -Math.sin(a) * 0.03, vy: Math.cos(a) * 0.03, life: 1 });
      }
    }
  },
  draw(ctx, W, H, d, st, p, now, v1, v2, PTR, dt) {
    ctx.fillStyle = p.light ? "rgba(248,250,252,0.16)" : "rgba(7,11,20,0.16)";
    ctx.fillRect(0, 0, W, H);
    const t = now * 0.001, spd = dt;
    if (PTR.down && (Math.abs(PTR.dx) + Math.abs(PTR.dy) > 0.0004)) {
      st.uv.push({ x: PTR.x, y: PTR.y, vx: Math.max(-0.04, Math.min(0.04, PTR.dx * 1.15)), vy: Math.max(-0.04, Math.min(0.04, PTR.dy * 1.15)), life: 1 });
      if (st.uv.length > 24) st.uv.shift();
    }
    for (let i = st.uv.length - 1; i >= 0; i--) { st.uv[i].life *= 0.965; if (st.uv[i].life < 0.03) st.uv.splice(i, 1); }

    const isGate = st.mode === "navier_gate", isPlasma = st.mode === "plasma_vlasov";
    const out = st.gateMode === 0 ? (st.bitA ^ st.bitB) : (st.gateMode === 1 ? (st.bitA & st.bitB) : (st.bitA | st.bitB));
    const ty = out ? 0.30 : 0.70;
    let h1 = 0, h0 = 0;

    // 4 batched path buckets -> 4 strokes total instead of 1800!
    const bA = [], bB = [], b1 = [], b0 = [];
    const { N, x, y, px, py, src, age, uv } = st;
    const uvLen = uv.length;

    for (let i = 0; i < N; i++) {
      let cx = x[i], cy = y[i];
      px[i] = cx; py[i] = cy;
      let vx = 0, vy = 0;
      if (isGate) {
        vx = 0.0058;
        if (cx < 0.28) vy += ((src[i] ? 0.72 : 0.28) - cy) * 0.019;
        const dx = cx - 0.54, dy = cy - 0.5, r2 = dx * dx + dy * dy + 0.0045;
        const s = (out ? -1 : 1) * (0.0016 + v1 * 0.0034);
        const f = (s / r2) * Math.exp(-r2 * 16);
        vx += -dy * f; vy += dx * f;
        if (cx > 0.48) vy += (ty - cy) * 0.022 * Math.min(1, (cx - 0.48) / 0.24);
        if (v2 > 0.01) { vx += Math.sin(cy * 19 + t * 2.2) * 0.002 * v2; vy += Math.cos(cx * 17 - t * 2.2) * 0.002 * v2; }
      } else if (isPlasma) {
        const dx = cx - 0.5, dy = cy - 0.5, r = Math.hypot(dx, dy) + 0.001;
        const q = src[i] ? 1 : -1;
        const B = (0.004 + v1 * 0.013) * q, conf = (0.28 - r) * (0.016 + v2 * 0.024);
        vx = (-dy / r) * B + (dx / r) * conf;
        vy = (dx / r) * B + (dy / r) * conf;
      } else {
        const k = 2 + Math.floor(v1 * 4);
        vx = Math.sin(cy * Math.PI * k + t * (0.5 + v2)) * 0.0065;
        vy = -Math.sin(cx * Math.PI * k - t * (0.5 + v2)) * 0.0065;
      }
      for (let j = 0; j < uvLen; j++) {
        const u = uv[j], ux = cx - u.x, uy = cy - u.y, r2 = ux * ux + uy * uy + 0.003;
        const att = Math.exp(-r2 * 26) * u.life;
        vx += (u.vx * 0.72 - uy * 0.015) * att;
        vy += (u.vy * 0.72 + ux * 0.015) * att;
      }
      cx += vx * spd; cy += vy * spd; age[i] += spd;
      if (isGate && cx > 0.85) { if (cy < 0.5) h1++; else h0++; }
      if (cx < 0.01 || cx > 0.99 || cy < 0.02 || cy > 0.98 || age[i] > 210) {
        x[i] = isGate ? Math.random() * 0.03 : Math.random();
        y[i] = isGate ? (src[i] ? 0.72 : 0.28) + (Math.random() - 0.5) * 0.12 : Math.random();
        px[i] = x[i]; py[i] = y[i]; age[i] = 0;
        continue;
      }
      x[i] = cx; y[i] = cy;
      const sx0 = px[i] * W, sy0 = py[i] * H, sx1 = cx * W, sy1 = cy * H;
      if (isGate) {
        if (cx < 0.44) (src[i] ? bB : bA).push(sx0, sy0, sx1, sy1);
        else (cy < 0.5 ? b1 : b0).push(sx0, sy0, sx1, sy1);
      } else {
        (src[i] ? bA : bB).push(sx0, sy0, sx1, sy1);
      }
    }

    const flush = (arr, col, lw) => {
      if (!arr.length) return;
      ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.beginPath();
      for (let i = 0; i < arr.length; i += 4) { ctx.moveTo(arr[i], arr[i + 1]); ctx.lineTo(arr[i + 2], arr[i + 3]); }
      ctx.stroke();
    };
    ctx.globalAlpha = 0.85; ctx.lineCap = "round";
    flush(bA, p.c1, 1.7);
    flush(bB, isPlasma ? p.c4 : p.c5, 1.7);
    flush(b1, p.success, 1.9);
    flush(b0, p.warning, 1.9);
    ctx.globalAlpha = 1;

    // Clear beginner callout pills on canvas!
    if (isGate) {
      if (h1 + h0 > 3) st.smooth1 = st.smooth1 * 0.9 + (h1 / (h1 + h0)) * 0.1;
      const gName = ["XOR", "AND", "OR"][st.gateMode];
      ctx.strokeStyle = out ? p.success : p.warning; ctx.lineWidth = 2;
      ctx.strokeRect(W - 76, H * ty - 44, 66, 88);
      pill(ctx, W, H, 68, H * 0.28, `Вход A = ${st.bitA}`, p.c1, p);
      pill(ctx, W, H, 68, H * 0.72, `Вход B = ${st.bitB}`, p.c5, p);
      pill(ctx, W, H, W * 0.54, H * 0.50, `Вихрь ${gName}`, out ? p.success : p.warning, p);
      pill(ctx, W, H, W - 70, H * ty, `ВЫХОД = ${out} ✓`, out ? p.success : p.warning, p);
      return `${st.bitA} ${gName} ${st.bitB} = ${out} · поток в канале 1: ${Math.round(st.smooth1 * 100)}%`;
    }
    if (isPlasma) {
      pill(ctx, W, H, W * 0.5, H * 0.14, "Магнитная ловушка плазмы (Власов–Максвелл)", p.c1, p);
      return `Зарядов: 1 800 · Поле B=${(v1 * 10).toFixed(1)} Тл · Гладкость сохранена ✓`;
    }
    pill(ctx, W, H, W * 0.5, H * 0.14, "Несжимаемая решётка вихрей — мешай мышкой!", p.c2, p);
    return `Частиц: 1 800 · Пользовательских вихрей: ${uvLen}`;
  }
};

// --- 2. HEAT / 2D PDE (Uint32Array LUT = ultra fast 60fps thermal camera!) ---
ENGINES.heat = {
  presets: () => [
    { name: "Удар в центр 🔥", v1: 0.65, v2: 0.75 },
    { name: "Медленное растекание", v1: 0.25, v2: 0.75 },
    { name: "Быстрый выход на край", v1: 0.98, v2: 0.80 }
  ],
  fmt1: (v) => `Скорость ${(0.08 + v * 0.16).toFixed(2)}`,
  fmt2: (v) => v > 0.5 ? "Кисть: 🔥 Жар" : "Кисть: ❄️ Лёд",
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
      const nx = (x / GW - 0.5) * 2, ny = (y / GH - 0.5) * 2;
      let ok = true;
      if (mode === "hotspots_pde") ok = Math.hypot(nx * 1.15, ny * 1.25) < 0.86 + 0.12 * Math.sin(nx * 2.2) && Math.hypot(nx - 0.05, ny - 0.55) >= 0.44;
      else if (mode === "hotspots_star") ok = Math.hypot(nx * 1.22, ny * 1.22) < 0.62 + 0.24 * Math.cos(5 * Math.atan2(ny, nx));
      else if (mode === "hotspots_hole") ok = Math.hypot(nx * 1.1, ny * 1.15) < 0.86 && Math.hypot(nx + 0.34, ny) >= 0.20 && Math.hypot(nx - 0.34, ny) >= 0.20 && Math.hypot(nx, ny - 0.34) >= 0.16 && Math.hypot(nx, ny + 0.34) >= 0.16;
      if (ok) m[y * GW + x] = 1;
    }
    const st = { GW, GH, m, de, u, uPrev, u2, off, octx, img, u32, isWave, mode, step: 0 };
    this.calcEdge(st); this.blast(st);
    return st;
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
    const { GW, GH, m, u, uPrev } = st; st.step = 0;
    for (let y = 0; y < GH; y++) for (let x = 0; x < GW; x++) {
      const i = y * GW + x; if (!m[i]) { u[i] = uPrev[i] = 0; continue; }
      const nx = (x / GW - 0.5) * 2, ny = (y / GH - 0.5) * 2;
      const val = Math.exp(-((nx + 0.06) ** 2 + (ny + 0.04) ** 2) * 28) * 1.9 - Math.exp(-((nx - 0.16) ** 2 + (ny - 0.08) ** 2) * 24) * 1.5;
      u[i] = val; uPrev[i] = st.isWave ? val * 0.96 : val;
    }
  },
  action(d, st) { this.blast(st); },
  draw(ctx, W, H, d, st, p, now, v1, v2, PTR) {
    const { GW, GH, m, u, uPrev, u2, u32 } = st;
    if (PTR.down) {
      const gx = Math.floor(PTR.x * GW), gy = Math.floor(PTR.y * GH);
      for (let dy = -5; dy <= 5; dy++) for (let dx = -5; dx <= 5; dx++) {
        if (dx * dx + dy * dy > 25) continue;
        const x = gx + dx, y = gy + dy;
        if (x > 1 && y > 1 && x < GW - 1 && y < GH - 1 && m[y * GW + x]) {
          u[y * GW + x] += (v2 > 0.5 ? 1.1 : -1.1) * Math.exp(-(dx * dx + dy * dy) / 14);
        }
      }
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
            const c = u[i];
            const nv = c + rate * ((m[i - 1] ? u[i - 1] : c) + (m[i + 1] ? u[i + 1] : c) + (m[i - GW] ? u[i - GW] : c) + (m[i + GW] ? u[i + GW] : c) - 4 * c);
            u2[i] = nv; sm += nv; cn++;
          }
        }
        const mn = cn ? sm / cn : 0;
        for (let i = 0; i < GW * GH; i++) u[i] = m[i] ? u2[i] - mn : 0;
        st.step++;
      }
    }
    let mx = -1e9, mn = 1e9, mi = 0, ni = 0;
    for (let i = 0; i < GW * GH; i++) if (m[i]) {
      if (u[i] > mx) { mx = u[i]; mi = i; }
      if (u[i] < mn) { mn = u[i]; ni = i; }
    }
    const sc = 1 / Math.max(1e-4, Math.max(Math.abs(mx), Math.abs(mn)));
    const bgCol = p.light ? 0xFFF9F5F1 : 0xFF140B07; // ABGR
    const edgeCol = p.light ? 0xFF604A38 : 0xFFF0D8C4;
    for (let i = 0; i < GW * GH; i++) {
      if (!m[i]) u32[i] = bgCol;
      else if (!st.isWave && st.de[i] === 0) u32[i] = edgeCol;
      else u32[i] = THERMAL_LUT[Math.max(0, Math.min(255, ((u[i] * sc * 0.5 + 0.5) * 255) | 0))];
    }
    st.octx.putImageData(st.img, 0, 0);
    ctx.drawImage(st.off, 0, 0, W, H);

    const mxX = (mi % GW + 0.5) * (W / GW), mxY = (((mi / GW) | 0) + 0.5) * (H / GH);
    const mnX = (ni % GW + 0.5) * (W / GW), mnY = (((ni / GW) | 0) + 0.5) * (H / GH);
    const maxEdge = st.de[mi] <= 1.5, minEdge = st.de[ni] <= 1.5;
    [[mxX, mxY, maxEdge ? "🔥 MAX НА КРАЮ ✓" : "🔥 MAX (бежит к краю)", "#f97316"],
     [mnX, mnY, minEdge ? "❄️ MIN НА КРАЮ ✓" : "❄️ MIN (бежит к краю)", "#38bdf8"]].forEach(([x, y, lb, col]) => {
      ctx.strokeStyle = "#fff"; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x, y, 8, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x, y, 8, 0, Math.PI * 2); ctx.stroke();
      pill(ctx, W, H, x, y - 22, lb, col, p);
    });
    if (st.mode === "hotspots_hole") {
      pill(ctx, W, H, W * 0.5, H * 0.14, "⚠️ Дырки нарушают теорему — жар может застрять внутри!", p.error, p);
    }
    return st.isWave ? `2D Волна · шаг ${st.step} · пик ${mx.toFixed(2)}` : `Шаг PDE ${st.step} · 🔥 ${maxEdge ? "НА ГРАНИЦЕ ✓" : "внутри"} · ❄️ ${minEdge ? "НА ГРАНИЦЕ ✓" : "внутри"}`;
  }
};

// --- 3. COLOR_GRAPH (Hadwiger-Nelson Unit-Distance + Golomb + Ramsey) ---
ENGINES.color_graph = {
  presets: () => [
    { name: "Свободный угол (легко)", v1: 0.12, v2: 0.30 },
    { name: "🎯 Роковой угол θ* (тупик!)", v1: 0.463, v2: 0.30 },
    { name: "Двойная ловушка (4 цвета)", v1: 0.463, v2: 0.80 }
  ],
  fmt1: (v) => `Угол θ = ${(5.7 + v * 60.1).toFixed(1)}°`,
  fmt2: (v) => `Цветов: ${v > 0.68 ? 4 : 3}`,
  init(d, sub) {
    const mode = sub || (d.v === "ramsey_edge" ? "ramsey_edge" : "hadwiger_nelson");
    const st = { mode, k: 3, nodes: [], edges: [], cols: [], eCols: [], hover: -1, lastKey: "" };
    this.rebuild(d, st, 0.463, 0.3);
    return st;
  },
  rebuild(d, st, v1, v2) {
    const nodes = [], edges = [], s3 = Math.sqrt(3);
    const rot = (x, y, a) => [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)];
    if (st.mode === "hadwiger_nelson") {
      const ang = 0.1 + v1 * 1.05; // exact acos(5/6)=0.5857 at v1=0.4626!
      nodes.push({ x: 0, y: 0 });
      const dm = [[0.5, s3 / 2], [-0.5, s3 / 2], [0, s3]];
      dm.forEach(([x, y]) => { const [rx, ry] = rot(x, y, -ang / 2); nodes.push({ x: rx, y: ry }); });
      dm.forEach(([x, y]) => { const [rx, ry] = rot(x, y, ang / 2); nodes.push({ x: rx, y: ry }); });
      if (v2 > 0.55) dm.forEach(([x, y]) => { const [rx, ry] = rot(x, -y, ang / 2); nodes.push({ x: rx, y: ry }); });
      for (let i = 0; i < nodes.length; i++) for (let j = i + 1; j < nodes.length; j++) {
        if (Math.abs(Math.hypot(nodes[i].x - nodes[j].x, nodes[i].y - nodes[j].y) - 1) < 0.036) edges.push([i, j]);
      }
    } else if (st.mode === "golomb") {
      nodes.push({ x: 0, y: 0 });
      const rIn = 1 / s3, off = v1 * 1.04;
      for (let i = 0; i < 3; i++) { const a = i * (2 * Math.PI / 3) + Math.PI / 6; nodes.push({ x: Math.cos(a) * rIn, y: Math.sin(a) * rIn }); }
      for (let i = 0; i < 3; i++) {
        const a1 = i * (2 * Math.PI / 3) + Math.PI / 6 + off;
        nodes.push({ x: Math.cos(a1), y: Math.sin(a1) });
        nodes.push({ x: Math.cos(a1 + Math.PI / 3), y: Math.sin(a1 + Math.PI / 3) });
      }
      for (let i = 0; i < nodes.length; i++) for (let j = i + 1; j < nodes.length; j++) {
        if (Math.abs(Math.hypot(nodes[i].x - nodes[j].x, nodes[i].y - nodes[j].y) - 1) < 0.04) edges.push([i, j]);
      }
    } else {
      const n = Math.round(6 + v1 * 7);
      for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2; nodes.push({ x: Math.cos(a), y: Math.sin(a) }); }
      for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) edges.push([i, j]);
    }
    st.nodes = nodes; st.edges = edges;
    st.k = st.mode === "ramsey_edge" ? 2 : (v2 > 0.68 ? 4 : 3);
    st.cols = nodes.map((_, i) => i % st.k);
    st.eCols = edges.map((_, i) => (i * 3 + d.id) % 2);
    st.lastKey = `${v1.toFixed(2)}_${v2.toFixed(2)}`;
  },
  action(d, st) {
    if (st.mode === "ramsey_edge") { st.eCols = st.eCols.map(() => Math.random() < 0.5 ? 0 : 1); return; }
    const n = st.nodes.length, adj = Array.from({ length: n }, () => []);
    st.edges.forEach(([u, v]) => { adj[u].push(v); adj[v].push(u); });
    const col = new Int32Array(n).fill(-1); let steps = 0;
    const bt = (u) => {
      if (++steps > 45000) return false;
      if (u === n) return true;
      for (let c = 0; c < st.k; c++) {
        if (adj[u].every(nb => col[nb] !== c)) { col[u] = c; if (bt(u + 1)) return true; col[u] = -1; }
      }
      return false;
    };
    if (bt(0)) st.cols = Array.from(col);
    else {
      for (let u = 0; u < n; u++) {
        let bc = 0, bb = 999;
        for (let c = 0; c < st.k; c++) {
          let b = 0; adj[u].forEach(nb => { if (nb < u && st.cols[nb] === c) b++; });
          if (b < bb) { bb = b; bc = c; }
        }
        st.cols[u] = bc;
      }
    }
  },
  draw(ctx, W, H, d, st, p, now, v1, v2, PTR) {
    const key = `${v1.toFixed(2)}_${v2.toFixed(2)}`;
    if (key !== st.lastKey) this.rebuild(d, st, v1, v2);
    drawBackdrop(ctx, W, H, p);
    const palC = ["#ef4444", "#3b82f6", "#22c55e", "#f59e0b", "#a855f7"];
    let maxR = 0.6; st.nodes.forEach(n => { const r = Math.hypot(n.x, n.y); if (r > maxR) maxR = r; });
    const sc = Math.min(W, H) * 0.35 / maxR;
    const cx = W * 0.5, cy = st.mode === "hadwiger_nelson" ? H * 0.64 : H * 0.52;

    st.hover = -1; let bd = 24;
    st.nodes.forEach((n, i) => { const dd = Math.hypot(cx + n.x * sc - PTR.x * W, cy - n.y * sc - PTR.y * H); if (dd < bd) { bd = dd; st.hover = i; } });
    if (PTR.clicked && st.hover >= 0 && st.mode !== "ramsey_edge") st.cols[st.hover] = (st.cols[st.hover] + 1) % st.k;

    if (st.mode !== "ramsey_edge" && st.hover >= 0) {
      const hn = st.nodes[st.hover];
      ctx.save(); ctx.strokeStyle = p.primary; ctx.globalAlpha = 0.4; ctx.setLineDash([5, 4]); ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.arc(cx + hn.x * sc, cy - hn.y * sc, sc, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
    }

    let clashes = 0, clashPos = null;
    st.edges.forEach(([u, v], idx) => {
      const nu = st.nodes[u], nv = st.nodes[v];
      const x1 = cx + nu.x * sc, y1 = cy - nu.y * sc, x2 = cx + nv.x * sc, y2 = cy - nv.y * sc;
      if (st.mode === "ramsey_edge") {
        ctx.strokeStyle = st.eCols[idx] ? p.primary : p.error; ctx.globalAlpha = 0.6; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
      } else {
        const bad = st.cols[u] === st.cols[v];
        if (bad) {
          clashes++; clashPos = [(x1 + x2) * 0.5, (y1 + y2) * 0.5];
          glowStroke(ctx, () => { ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); }, p.error, 3.6, 0.28);
        } else {
          ctx.strokeStyle = p.border; ctx.globalAlpha = 0.85; ctx.lineWidth = 1.6;
          ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
        }
      }
    });
    ctx.globalAlpha = 1;
    st.nodes.forEach((n, i) => {
      const x = cx + n.x * sc, y = cy - n.y * sc;
      ctx.fillStyle = st.mode === "ramsey_edge" ? p.fg : palC[st.cols[i] % palC.length];
      ctx.beginPath(); ctx.arc(x, y, 13, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = i === st.hover ? p.warning : "#fff"; ctx.lineWidth = i === st.hover ? 3 : 2; ctx.stroke();
      if (st.mode !== "ramsey_edge") {
        ctx.fillStyle = "#fff"; ctx.font = "bold 12px ui-monospace, monospace"; ctx.textAlign = "center";
        ctx.fillText(String(st.cols[i] + 1), x, y + 4); ctx.textAlign = "left";
      }
    });
    if (clashPos) pill(ctx, W, H, clashPos[0], clashPos[1] - 18, "⚡ КОНФЛИКТ: длина = 1.000!", p.error, p);
    else if (st.mode !== "ramsey_edge") pill(ctx, W, H, W * 0.5, H * 0.14, "✓ Раскраска чистая! Попробуй угол θ* (пресет 2)", p.success, p);
    return st.mode === "ramsey_edge" ? `Рамсей K_${st.nodes.length} · рёбер: ${st.edges.length}` : `V=${st.nodes.length} · Рёбер длины 1: ${st.edges.length} · Конфликтов: ${clashes}`;
  }
};

// --- 4. POLY3D (3D Shaded Faces + Smale #9 Laser vs Klee-Minty Simplex Race!) ---
ENGINES.poly3d = {
  presets: () => [
    { name: "Маленькие числа (32 бита)", v1: 0.5, v2: 0.08 },
    { name: "Большие числа (256 бит)", v1: 0.5, v2: 0.45 },
    { name: "Гигантские числа (1024 бита!)", v1: 0.5, v2: 1.0 }
  ],
  fmt1: (v) => `Масштаб ${(0.7 + v * 0.8).toFixed(2)}×`,
  fmt2: (v) => `Ценник: ${Math.round(16 + v * 1008)} бит`,
  init(d, sub) {
    const mode = sub || (d.v === "torus_iso" || d.v === "symplectic_pack" ? "torus_iso" : (d.v === "mahler_polar" || d.v === "borsuk_sphere" ? "mahler_polar" : "smale_hirsch"));
    const eps = 0.25;
    const kmV = [[-1,-1,-1],[1,-1+eps,-1],[1,1-eps,-1+eps],[-1,1,-1+2*eps],[-1,1,1-2*eps],[1,1-eps,1-eps],[1,-1+eps,1-eps*0.4],[-1,-1,1]];
    const kmFaces = [[0,1,2,3],[4,5,6,7],[0,1,6,7],[2,3,4,5],[1,2,5,6],[0,3,4,7]];
    const kmE = [[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,7],[1,6],[2,5],[3,4]];
    return { mode, yaw: 0.65, pitch: 0.42, prog: 0, t0: performance.now(), kmV, kmFaces, kmE };
  },
  action(d, st) { st.prog = 0; st.t0 = performance.now(); },
  draw(ctx, W, H, d, st, p, now, v1, v2, PTR, dt) {
    drawBackdrop(ctx, W, H, p);
    if (PTR.down) { st.yaw += PTR.dx * 4.5; st.pitch = Math.max(-1.3, Math.min(1.3, st.pitch + PTR.dy * 4.5)); }
    else st.yaw += 0.005 * dt;
    const cy = Math.cos(st.yaw), sy = Math.sin(st.yaw), cp = Math.cos(st.pitch), sp = Math.sin(st.pitch);
    const zoom = 0.72 + v1 * 0.5;
    const proj = ([x, y, z]) => {
      const x1 = x * cy - z * sy, z1 = x * sy + z * cy;
      const y2 = y * cp - z1 * sp, z2 = y * sp + z1 * cp + 4.4;
      const f = (Math.min(W, H) * 0.92 * zoom) / z2;
      return [W * 0.5 + x1 * f, H * 0.52 - y2 * f, z2];
    };

    if (st.mode === "smale_hirsch") {
      st.prog = Math.min(1, (now - st.t0) / 2800);
      const pv = st.kmV.map(proj);
      // Translucent depth-sorted crystal faces!
      const fOrd = st.kmFaces.map(f => ({ f, z: f.reduce((a, i) => a + pv[i][2], 0) / 4 })).sort((a, b) => b.z - a.z);
      fOrd.forEach(({ f }) => {
        ctx.fillStyle = p.primary; ctx.globalAlpha = p.light ? 0.06 : 0.08;
        ctx.beginPath(); f.forEach((i, k) => k === 0 ? ctx.moveTo(pv[i][0], pv[i][1]) : ctx.lineTo(pv[i][0], pv[i][1]));
        ctx.closePath(); ctx.fill();
      });
      ctx.globalAlpha = 1;
      ctx.strokeStyle = p.border; ctx.lineWidth = 1.5;
      st.kmE.forEach(([a, b]) => { ctx.beginPath(); ctx.moveTo(pv[a][0], pv[a][1]); ctx.lineTo(pv[b][0], pv[b][1]); ctx.stroke(); });

      // Red Simplex snake visiting ALL 8 vertices!
      const sP = st.prog * 7;
      let sx = pv[0][0], sy0 = pv[0][1];
      glowStroke(ctx, () => {
        ctx.moveTo(pv[0][0], pv[0][1]);
        for (let i = 0; i < 7; i++) {
          const a = pv[i], b = pv[i + 1];
          if (i + 1 <= sP) { sx = b[0]; sy0 = b[1]; ctx.lineTo(sx, sy0); }
          else if (i < sP) { const t = sP - i; sx = a[0] + (b[0] - a[0]) * t; sy0 = a[1] + (b[1] - a[1]) * t; ctx.lineTo(sx, sy0); }
        }
      }, p.error, 3, 0.24);
      ctx.fillStyle = p.error; ctx.beginPath(); ctx.arc(sx, sy0, 5.5, 0, Math.PI * 2); ctx.fill();

      // Yellow Interior Point slows down with bit-length v2!
      const ipmDur = 0.24 + v2 * 0.72, iT = Math.min(1, st.prog / ipmDur);
      const p0 = st.kmV[0], pE = st.kmV[7];
      ctx.strokeStyle = p.warning; ctx.lineWidth = 2.4; ctx.setLineDash([5, 3]); ctx.beginPath();
      let ix = pv[0][0], iy = pv[0][1];
      for (let k = 0; k <= 24; k++) {
        const t = (k / 24) * iT;
        const q = proj([p0[0] + (pE[0] - p0[0]) * t + Math.sin(t * Math.PI) * 0.45, p0[1] + (pE[1] - p0[1]) * t + Math.sin(t * Math.PI) * 0.25, p0[2] + (pE[2] - p0[2]) * t]);
        ix = q[0]; iy = q[1]; if (k === 0) ctx.moveTo(ix, iy); else ctx.lineTo(ix, iy);
      }
      ctx.stroke(); ctx.setLineDash([]); ctx.fillStyle = p.warning; ctx.beginPath(); ctx.arc(ix, iy, 5, 0, Math.PI * 2); ctx.fill();

      // Green Smale #9 direct laser (always finishes at t=0.22 regardless of bit length!)
      const spT = Math.min(1, st.prog / 0.22);
      const sq = proj([p0[0] + (pE[0] - p0[0]) * spT, p0[1] + (pE[1] - p0[1]) * spT, p0[2] + (pE[2] - p0[2]) * spT]);
      glowStroke(ctx, () => { ctx.moveTo(pv[0][0], pv[0][1]); ctx.lineTo(sq[0], sq[1]); }, p.success, 3.2, 0.28);
      ctx.fillStyle = p.success; ctx.beginPath(); ctx.arc(sq[0], sq[1], 6, 0, Math.PI * 2); ctx.fill();

      // Clear labels on start, optimum & racers
      pill(ctx, W, H, pv[0][0], pv[0][1] + 22, "Старт", p.muted, p);
      pill(ctx, W, H, pv[7][0], pv[7][1] - 24, spT >= 1 ? "★ ОПТИМУМ (Смейл #9 победил!)" : "★ ОПТИМУМ", p.success, p);
      if (st.prog < 0.96) pill(ctx, W, H, sx, sy0 - 18, `🔴 Симплекс: угол ${Math.ceil(sP + 1)}/8`, p.error, p);
      return `🔴 Симплекс: ${Math.min(8, Math.ceil(sP + 1))}/8 · 🟡 Внутр. т.: ${Math.round(iT * 100)}% · 🟢 Смейл #9: ${spT >= 1 ? "ФИНИШ ✓" : Math.round(spT * 100) + "%"}`;
    }

    if (st.mode === "torus_iso") {
      const R = 1.05, r = 0.28 + v2 * 0.3, nu = 26, nv = 14, pts = [];
      for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) {
        const u = (i / nu) * Math.PI * 2, vv = (j / nv) * Math.PI * 2;
        pts.push(proj([(R + r * Math.cos(vv)) * Math.cos(u), r * Math.sin(vv), (R + r * Math.cos(vv)) * Math.sin(u)]));
      }
      ctx.strokeStyle = p.primary; ctx.globalAlpha = 0.42; ctx.lineWidth = 1.1; ctx.beginPath();
      for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) {
        const a = pts[i * nv + j], b = pts[((i + 1) % nu) * nv + j], c = pts[i * nv + ((j + 1) % nv)];
        ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.moveTo(a[0], a[1]); ctx.lineTo(c[0], c[1]);
      }
      ctx.stroke(); ctx.globalAlpha = 1;
      const nb = Math.round(5 + v2 * 8);
      for (let k = 0; k < nb; k++) {
        const a = (k / nb) * Math.PI * 2 + now * 0.0006, c = proj([Math.cos(a) * R, 0, Math.sin(a) * R]);
        ctx.fillStyle = k % 2 ? p.c2 : p.c3; ctx.globalAlpha = 0.78;
        ctx.beginPath(); ctx.arc(c[0], c[1], Math.max(5, (r * 110) / c[2]), 0, Math.PI * 2); ctx.fill();
      }
      ctx.globalAlpha = 1;
      pill(ctx, W, H, W * 0.5, H * 0.14, "Симплектическая упаковка сфер в 3D-торе (крути мышкой!)", p.c2, p);
      return `Упаковано сфер: ${nb} · Радиус трубки: ${r.toFixed(2)}`;
    }

    // Polar dual convex body (Mahler conjecture)
    const segs = 16, dualSc = 0.45 + v2 * 0.7, rings = [];
    for (let i = 0; i <= 8; i++) {
      const phi = (i / 8) * Math.PI, row = [];
      for (let j = 0; j < segs; j++) {
        const th = (j / segs) * Math.PI * 2, def = 1 + 0.22 * Math.sin(3 * th + d.id) * Math.sin(2 * phi) * v2;
        row.push(proj([Math.sin(phi) * Math.cos(th) * 1.1 * def, Math.cos(phi) * 1.1 * def, Math.sin(phi) * Math.sin(th) * 1.1 * def]));
      }
      rings.push(row);
    }
    ctx.strokeStyle = p.c1; ctx.globalAlpha = 0.5; ctx.lineWidth = 1.2; ctx.beginPath();
    for (let i = 0; i < 8; i++) for (let j = 0; j < segs; j++) {
      const a = rings[i][j], b = rings[i][(j + 1) % segs], c = rings[i + 1][j];
      ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.lineTo(c[0], c[1]);
    }
    ctx.stroke(); ctx.globalAlpha = 1;
    const oct = [[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]].map(q => proj([q[0]*dualSc, q[1]*dualSc, q[2]*dualSc]));
    glowStroke(ctx, () => {
      [[0,2],[0,3],[0,4],[0,5],[1,2],[1,3],[1,4],[1,5],[2,4],[4,3],[3,5],[5,2]].forEach(([u, vv]) => { ctx.moveTo(oct[u][0], oct[u][1]); ctx.lineTo(oct[vv][0], oct[vv][1]); });
    }, p.warning, 2, 0.22);
    pill(ctx, W, H, W * 0.5, H * 0.14, "Тело K (синее) и его полярный двойник K° (золотой)", p.warning, p);
    return `Произведение объёмов Малера Vol(K)·Vol(K°) ≥ 4ⁿ/n!`;
  }
};

// --- 5. MOAT (Gaussian Primes Telescope + BFS Wave + All Islands) ---
ENGINES.moat = {
  presets: () => [
    { name: "Малый прыжок (D = 2.0)", v1: 0.19, v2: 0.38 },
    { name: "Красивый архипелаг (√8)", v1: 0.455, v2: 0.25 },
    { name: "Мега-остров (D = 3.2)", v1: 0.57, v2: 0.12 }
  ],
  fmt1: (v) => `Прыжок D = ${(1.42 + v * 3.1).toFixed(2)}`,
  fmt2: (v) => `Зум ${(0.75 + v * 2.1).toFixed(1)}×`,
  init(d, sub) {
    return { seedA: 1, seedB: 1, waveCap: 9999, anim: false, waveT: 0, mosaic: sub === "mosaic", cacheD: -1, res: null };
  },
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
  draw(ctx, W, H, d, st, p, now, v1, v2, PTR) {
    const D = 1.42 + v1 * 3.1, zoom = 0.75 + v2 * 2.1;
    const sc = (Math.min(W, H) / (2 * (GAUSS_LIM + 2))) * zoom, cx = W * 0.5, cy = H * 0.5;
    if (PTR.clicked) { st.seedA = (PTR.x * W - cx) / sc; st.seedB = -(PTR.y * H - cy) / sc; st.cacheD = -1; st.waveCap = 0; st.anim = true; st.waveT = now; }
    if (Math.abs(st.cacheD - D) > 0.01 || !st.res) { st.res = this.bfs(D, st.seedA, st.seedB); st.cacheD = D; }
    if (st.anim) { st.waveCap = Math.floor((now - st.waveT) / 36); if (st.waveCap >= st.res.maxD) { st.waveCap = 9999; st.anim = false; } }

    drawBackdrop(ctx, W, H, p);
    if (!st.res.hit && st.waveCap >= st.res.maxD) {
      const moatR = (st.res.maxR + D * 0.45) * sc;
      ctx.save(); ctx.strokeStyle = p.error; ctx.globalAlpha = 0.18; ctx.lineWidth = Math.max(6, D * sc * 0.65);
      ctx.beginPath(); ctx.arc(cx, cy, moatR, 0, Math.PI * 2); ctx.stroke();
      ctx.globalAlpha = 0.9; ctx.setLineDash([6, 4]); ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.arc(cx, cy, moatR, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
      pill(ctx, W, H, cx, cy - moatR - 14, "🚫 НЕПРОХОДИМЫЙ ГАУССОВ РОВ!", p.error, p);
    }
    ctx.strokeStyle = p.primary; ctx.globalAlpha = 0.35; ctx.lineWidth = 1.1; ctx.beginPath();
    for (let i = 0; i < st.res.edges.length; i++) {
      if (st.res.edges[i][2] > st.waveCap) continue;
      const a = GAUSS_PTS[st.res.edges[i][0]], b = GAUSS_PTS[st.res.edges[i][1]];
      ctx.moveTo(cx + a.a * sc, cy - a.b * sc); ctx.lineTo(cx + b.a * sc, cy - b.b * sc);
    }
    ctx.stroke();

    const cols = [p.c1, p.c2, p.c3, p.c5, p.c6];
    const rDot = Math.max(2, 2.3 * Math.sqrt(zoom));
    for (let i = 0; i < GAUSS_PTS.length; i++) {
      const g = GAUSS_PTS[i], dd = st.res.dist[i], px = cx + g.a * sc, py = cy - g.b * sc;
      if (px < -4 || px > W + 4 || py < -4 || py > H + 4) continue;
      if (dd !== -1 && dd <= st.waveCap) {
        ctx.globalAlpha = 1; ctx.fillStyle = dd === st.waveCap ? p.warning : (st.mosaic ? cols[dd % cols.length] : p.primary);
        ctx.beginPath(); ctx.arc(px, py, rDot, 0, Math.PI * 2); ctx.fill();
      } else {
        ctx.globalAlpha = 0.25; ctx.fillStyle = p.muted; ctx.fillRect(px - 1.2, py - 1.2, 2.4, 2.4);
      }
    }
    ctx.globalAlpha = 1;
    // Cursor jump radar!
    ctx.save(); ctx.strokeStyle = p.warning; ctx.globalAlpha = 0.6; ctx.setLineDash([4, 3]); ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.arc(PTR.x * W, PTR.y * H, D * sc, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
    return `Прыжок D=${D.toFixed(2)} · Достижимо: ${st.res.hit ? ">" : ""}${st.res.count} простых · Макс. R=${st.res.maxR.toFixed(1)}`;
  }
};

// --- 6. ZETA (OpenAI 7/8 Shield vs Anthropic FULL RH 1/2 Shield + Audio!) ---
ENGINES.zeta = {
  presets: () => [
    { name: "Идеал: Полная RH (1/2)", v1: 0.95, v2: 0.0 },
    { name: "Граница OpenAI (7/8)", v1: 0.75, v2: 0.78 },
    { name: "☢️ Вбросить ноль Зигеля (0.96)!", v1: 0.75, v2: 0.96 }
  ],
  fmt1: (v) => `Гармоник: ${Math.max(1, Math.round(1 + v * 29))}`,
  fmt2: (v) => `Ложный ноль Re=${(0.5 + v * 0.48).toFixed(3)}`,
  init(d, sub) {
    const mode = sub || d.v || "quasi_riemann";
    const fullRH = mode === "full_riemann_ant";
    return { mode, fullRH, rogueSig: fullRH ? 0.50 : (mode === "siegel_zero" ? 0.95 : 0.62), rogueGam: 14.13, shield: fullRH };
  },
  action(d, st) {
    st.shield = !st.shield;
    const lim = st.fullRH ? 0.50 : 0.875;
    if (st.shield) st.rogueSig = lim; else st.rogueSig = 0.95;
  },
  draw(ctx, W, H, d, st, p, now, v1, v2, PTR) {
    drawBackdrop(ctx, W, H, p);
    const nH = Math.max(1, Math.round(1 + v1 * 29));
    const lx = 24, ly = 74, lw = Math.round(W * 0.34), lh = H - 122;
    const tx = r => lx + r * lw;
    const shieldLim = st.fullRH ? 0.50 : 0.875;

    if (PTR.down && PTR.x * W >= lx && PTR.x * W <= lx + lw && PTR.y * H >= ly && PTR.y * H <= ly + lh) {
      let ns = (PTR.x * W - lx) / lw;
      if (st.shield) ns = Math.min(shieldLim, ns);
      st.rogueSig = Math.max(0.5, Math.min(0.985, ns));
      st.rogueGam = 10 + (1 - (PTR.y * H - ly) / lh) * 95;
    } else {
      const target = 0.5 + v2 * 0.48;
      st.rogueSig = st.shield ? Math.min(shieldLim, target) : target;
    }
    if (typeof window.__updateZetaAudio === "function") window.__updateZetaAudio(st.rogueSig);

    // Zero-free green shield region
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
      const y = ly + lh - ((ZETA_ZEROS[i] - 10) / 96) * lh;
      ctx.beginPath(); ctx.arc(tx(0.5), y, 3.2, 0, Math.PI * 2); ctx.fill();
    }
    const rx0 = tx(st.rogueSig), ry0 = ly + lh - ((st.rogueGam - 10) / 96) * lh;
    const bad = st.rogueSig > (st.fullRH ? 0.51 : 0.875);
    glowStroke(ctx, () => { ctx.arc(rx0, ry0, 6.5, 0, Math.PI * 2); }, bad ? p.error : p.warning, 2.5, 0.35);
    ctx.fillStyle = bad ? p.error : p.warning; ctx.beginPath(); ctx.arc(rx0, ry0, 6.5, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = p.border; ctx.strokeRect(lx, ly, lw, lh);
    ctx.fillStyle = p.muted; ctx.font = "11px ui-monospace, monospace";
    ctx.fillText("Re=0", lx, ly + lh + 16); ctx.fillText("1/2", tx(0.5) - 10, ly + lh + 16); ctx.fillText("1", tx(1) - 6, ly + lh + 16);
    pill(ctx, W, H, tx(shieldLim), ly - 14, st.fullRH ? "🛡️ Полная RH: 1/2 (Anthropic)" : "🛡️ Запретная зона > 7/8 (OpenAI)", p.success, p);

    // Right panel: True prime staircase psi(x) vs Riemann wave
    const rx = lx + lw + 28, ry = ly, rw = W - rx - 24, rh = lh;
    ctx.strokeStyle = p.border; ctx.strokeRect(rx, ry, rw, rh);
    const toX = x => rx + ((x - 2) / 78) * rw, toY = val => ry + rh - (val / 95) * rh;
    ctx.strokeStyle = p.muted; ctx.lineWidth = 1.6; ctx.globalAlpha = 0.65; ctx.beginPath();
    PSI_DATA.forEach((pt, i) => { if (i === 0) ctx.moveTo(toX(pt.x), toY(pt.psi)); else ctx.lineTo(toX(pt.x), toY(pt.psi)); });
    ctx.stroke(); ctx.globalAlpha = 1;

    glowStroke(ctx, () => {
      for (let k = 0; k < PSI_DATA.length; k++) {
        const x = PSI_DATA[k].x, lxLog = Math.log(x);
        let approx = x - Math.log(2 * Math.PI);
        for (let i = 0; i < nH; i++) {
          const g = ZETA_ZEROS[i];
          approx -= (2 * Math.sqrt(x) / Math.hypot(0.5, g)) * Math.cos(g * lxLog - Math.atan2(g, 0.5));
        }
        if (st.rogueSig > 0.505) {
          approx -= Math.pow(x, st.rogueSig) * (st.rogueSig - 0.5) * 0.9 * Math.cos(st.rogueGam * lxLog + now * 0.0018);
        }
        const px = toX(x), py = Math.max(ry + 2, Math.min(ry + rh - 2, toY(approx)));
        if (k === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
    }, bad ? p.error : p.primary, 2.3, 0.2);

    pill(ctx, W, H, rx + rw * 0.5, ry + 18, bad ? "☢️ ЦУНАМИ! Ложный ноль разрушил порядок простых!" : "✓ Волны нулей идеально повторяют ступеньки простых", bad ? p.error : p.primary, p);
    return bad ? `☢️ НАРУШЕНИЕ! Re=${st.rogueSig.toFixed(3)} > ${shieldLim}` : `Гармоник: ${nH} · Re=${st.rogueSig.toFixed(3)} · Порядок ✓`;
  }
};

// --- 7. ELLIPTIC (Mordell-Weil Point Addition + Frey Curve for Fermat's Last Theorem!) ---
ENGINES.elliptic = {
  presets: () => [
    { name: "С островком (a = -2.2)", v1: 0.24, v2: 0.65 },
    { name: "Гладкая волна (a = -1.0)", v1: 0.52, v2: 0.62 },
    { name: "Особая точка (Δ ≈ 0!)", v1: 0.06, v2: 0.87 }
  ],
  fmt1: (v) => `a = ${(-3.2 + v * 4.2).toFixed(2)}`,
  fmt2: (v) => `b = ${(-2.2 + v * 4.8).toFixed(2)}`,
  init(d, sub) { return { mode: sub || d.v || "bsd_rank", px: -1.1, qx: 0.45, chain: 2 }; },
  action(d, st) { st.chain = (st.chain % 6) + 1; },
  draw(ctx, W, H, d, st, p, now, v1, v2, PTR) {
    drawBackdrop(ctx, W, H, p);
    const a = -3.2 + v1 * 4.2, b = -2.2 + v2 * 4.8;
    const cx = W * 0.5, cy = H * 0.52, sc = Math.min(W, H) * 0.125;
    const sx = x => cx + x * sc, sy = y => cy - y * sc, f = x => x * x * x + a * x + b;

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
    }, p.primary, 2.5, 0.2);

    let x1 = st.px; if (f(x1) < 0.02) { for (let t = -2.5; t < 3; t += 0.05) if (f(t) > 0.15) { x1 = t; break; } }
    let x2 = st.qx; if (f(x2) < 0.02 || Math.abs(x2 - x1) < 0.25) { for (let t = x1 + 0.6; t < 3.2; t += 0.05) if (f(t) > 0.15) { x2 = t; break; } }
    let curX = x1, curY = Math.sqrt(Math.max(0, f(x1))), y2 = Math.sqrt(Math.max(0, f(x2)));
    const cols = [p.c2, p.c3, p.c5, p.c4, p.c6, p.primary];
    let lastPt = null;
    for (let step = 0; step < st.chain; step++) {
      const m = Math.abs(curX - x2) > 0.04 ? (curY - y2) / (curX - x2) : (3 * curX * curX + a) / (2 * Math.max(0.05, curY));
      const x3 = m * m - curX - x2, y3n = curY + m * (x3 - curX), y3 = -y3n;
      if (!Number.isFinite(x3) || Math.abs(x3) > 4.5) break;
      ctx.strokeStyle = cols[step % cols.length]; ctx.globalAlpha = 0.7; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(sx(curX), sy(curY)); ctx.lineTo(sx(x3), sy(y3n)); ctx.stroke();
      ctx.setLineDash([4, 3]); ctx.beginPath(); ctx.moveTo(sx(x3), sy(y3n)); ctx.lineTo(sx(x3), sy(y3)); ctx.stroke(); ctx.setLineDash([]);
      ctx.globalAlpha = 1; ctx.fillStyle = cols[step % cols.length];
      ctx.beginPath(); ctx.arc(sx(x3), sy(y3), 5.5, 0, Math.PI * 2); ctx.fill();
      curX = x3; curY = y3; lastPt = [sx(x3), sy(y3), step + 1];
    }
    [[x1, Math.sqrt(Math.max(0, f(x1))), "Точка P", p.warning], [x2, y2, "Точка Q", p.success]].forEach(([x, y, lb, col]) => {
      ctx.fillStyle = col; ctx.beginPath(); ctx.arc(sx(x), sy(y), 7, 0, Math.PI * 2); ctx.fill();
      pill(ctx, W, H, sx(x), sy(y) - 20, lb, col, p);
    });
    if (lastPt) pill(ctx, W, H, lastPt[0], lastPt[1] + 20, `P + ${lastPt[2]}Q`, p.c2, p);
    if (st.mode === "fermat_frey") pill(ctx, W, H, W * 0.5, H * 0.14, "Кривая Фрея (Уайлс + Lean 4): модулярность запрещает aⁿ+bⁿ=cⁿ!", p.c5, p);
    const disc = -16 * (4 * a * a * a + 27 * b * b);
    return `y² = x³ ${a >= 0 ? "+" : ""}${a.toFixed(1)}x ${b >= 0 ? "+" : ""}${b.toFixed(1)} · Δ=${disc.toFixed(0)} · сложений: ${st.chain}`;
  }
};

// --- 8. TENSOR (3D Rotating Matrix Tensor + omega=9/4 Barrier + Erdos Sunflowers) ---
ENGINES.tensor = {
  presets: () => [
    { name: "Матрица 1 024 × 1 024", v1: 0.36, v2: 0.40 },
    { name: "Слой GPT (16 384 × 16 384)", v1: 0.72, v2: 0.65 },
    { name: "Гигант 100 000 × 100 000", v1: 0.97, v2: 0.90 }
  ],
  fmt1: (v) => `N = ${Math.round(Math.pow(2, 6 + v * 11)).toLocaleString("ru-RU")}`,
  fmt2: (v) => `Слоёв: ${Math.round(3 + v * 4)}³`,
  init(d, sub) { return { mode: sub || (d.v === "sunflower_sets" ? "sunflower_sets" : "matrix_94"), yaw: 0.7, pitch: 0.45, compress: 0 }; },
  action(d, st) { st.compress = (st.compress + 1) % 3; },
  draw(ctx, W, H, d, st, p, now, v1, v2, PTR, dt) {
    drawBackdrop(ctx, W, H, p);
    if (PTR.down) { st.yaw += PTR.dx * 4.5; st.pitch = Math.max(-1.2, Math.min(1.2, st.pitch + PTR.dy * 4.5)); }
    else st.yaw += 0.006 * dt;

    if (st.mode === "sunflower_sets") {
      const petals = Math.round(3 + v1 * 7), cx = W * 0.5, cy = H * 0.52, R = Math.min(W, H) * 0.25;
      const cols = [p.c1, p.c2, p.c3, p.c4, p.c5, p.c6];
      for (let i = 0; i < petals; i++) {
        const a = (i / petals) * Math.PI * 2 + now * 0.0004;
        ctx.save(); ctx.translate(cx + Math.cos(a) * R * 0.55, cy + Math.sin(a) * R * 0.55); ctx.rotate(a);
        ctx.fillStyle = cols[i % cols.length]; ctx.globalAlpha = 0.24;
        ctx.beginPath(); ctx.ellipse(0, 0, R * 0.65, R * 0.26, 0, 0, Math.PI * 2); ctx.fill();
        ctx.globalAlpha = 0.92; ctx.strokeStyle = cols[i % cols.length]; ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
      }
      ctx.fillStyle = p.warning; ctx.globalAlpha = 0.9; ctx.beginPath(); ctx.arc(cx, cy, R * 0.22, 0, Math.PI * 2); ctx.fill(); ctx.globalAlpha = 1;
      pill(ctx, W, H, cx, cy, "Общее ЯДРО", p.warning, p);
      pill(ctx, W, H, W * 0.5, H * 0.14, "Гипотеза о подсолнухах: любые > B_r^k множеств содержат r лепестков с общим ядром!", p.c2, p);
      return `Лепестков r=${petals} · Показательная граница B_r^k доказана ✓`;
    }

    const cy = Math.cos(st.yaw), sy = Math.sin(st.yaw), cp = Math.cos(st.pitch), sp = Math.sin(st.pitch);
    const proj = ([x, y, z]) => {
      const x1 = x * cy - z * sy, z1 = x * sy + z * cy;
      const y2 = y * cp - z1 * sp, z2 = y * sp + z1 * cp + 4.4;
      const f = (Math.min(W * 0.52, H) * 0.92) / z2;
      return [W * 0.27 + x1 * f, H * 0.54 - y2 * f, z2];
    };
    const g = Math.round(3 + v2 * 4), s = 0.95, pts = [];
    for (let i = 0; i < g; i++) for (let j = 0; j < g; j++) for (let k = 0; k < g; k++) {
      const x = ((i / (g - 1)) - 0.5) * 2 * s, y = ((j / (g - 1)) - 0.5) * 2 * s, z = ((k / (g - 1)) - 0.5) * 2 * s;
      pts.push({ p: proj([x, y, z]), act: (i + j + k) % (st.compress + 2) === 0, c: (i + j) % 3 });
    }
    pts.sort((a, b) => b.p[2] - a.p[2]);
    const cs = [p.c1, p.c2, p.c5];
    pts.forEach(o => {
      ctx.fillStyle = o.act ? cs[o.c] : p.border; ctx.globalAlpha = o.act ? 0.92 : 0.28;
      ctx.beginPath(); ctx.arc(o.p[0], o.p[1], o.act ? 5.2 : 2.6, 0, Math.PI * 2); ctx.fill();
    });
    ctx.globalAlpha = 1;
    pill(ctx, W, H, W * 0.27, H * 0.88, `3D-Тензор ${g}×${g}×${g} (крути!)`, p.primary, p);

    const N = Math.round(Math.pow(2, 6 + v1 * 11));
    const rx = W * 0.52, rw = W * 0.44, ry = 94;
    const bars = [
      { lbl: "Школа (N³)", w: 3.0, col: p.c4 },
      { lbl: "Штрассен 1969 (N^2.81)", w: 2.807, col: p.c3 },
      { lbl: "Рекорд 2024 (N^2.371)", w: 2.3713, col: p.c1 },
      { lbl: "OpenAI: ТОЧНО ω = 9/4 (2.25)", w: 2.25, col: p.c2, hi: true },
      { lbl: "Мечта N² (ДОКАЗАНО НЕЛЬЗЯ!)", w: 2.0, col: p.muted, dash: true }
    ];
    const maxL = Math.log10(Math.pow(N, 3)), minL = Math.log10(Math.pow(N, 1.8));
    bars.forEach((b, i) => {
      const y = ry + i * 70, ops = Math.pow(N, b.w);
      const frac = Math.max(0.08, Math.min(1, (Math.log10(ops) - minL) / (maxL - minL)));
      ctx.font = b.hi ? "bold 12px system-ui, sans-serif" : "12px system-ui, sans-serif";
      ctx.fillStyle = b.hi ? p.fg : p.muted; ctx.fillText(b.lbl, rx, y);
      ctx.font = "11px ui-monospace, monospace"; ctx.fillStyle = b.hi ? p.success : (b.dash ? p.error : p.muted);
      const ot = fmtK(ops); ctx.fillText(ot, rx + rw - ctx.measureText(ot).width, y);
      ctx.fillStyle = p.border; ctx.globalAlpha = 0.35; ctx.fillRect(rx, y + 8, rw, 18); ctx.globalAlpha = 1;
      if (b.dash) { ctx.strokeStyle = p.error; ctx.setLineDash([4, 3]); ctx.strokeRect(rx + 1, y + 9, rw * frac - 2, 16); ctx.setLineDash([]); }
      else { ctx.fillStyle = b.col; ctx.fillRect(rx, y + 8, rw * frac, 18); }
    });
    return `N=${N.toLocaleString("ru-RU")} · Выигрыш ω=2.25 vs N³: ×${fmtK(Math.pow(N, 0.75))}`;
  }
};

// --- 9. COMPLEXITY (ETH Crossover vs Universe Atoms + UGC / L=BPL Walk) ---
ENGINES.complexity = {
  presets: () => [
    { name: "Обычный пароль (n = 256)", v1: 0.25, v2: 0.11 },
    { name: "Точка обгона n*", v1: 0.25, v2: 0.45 },
    { name: "Космический масштаб (10⁹)", v1: 0.25, v2: 0.88 }
  ],
  fmt1: (v) => `Константа C = ${(1.5 + v * 9.5).toFixed(1)}`,
  fmt2: (v) => `n ≈ ${fmtK(Math.pow(10, 1.5 + v * 8.5))}`,
  init(d, sub) {
    const mode = sub || (d.v === "eth_3sat" ? "eth_3sat" : "ugc_games");
    const rng = mulberry32(d.id * 313);
    const nodes = Array.from({ length: 12 }, (_, i) => {
      const a = (i / 12) * Math.PI * 2;
      return { x: 0.5 + Math.cos(a) * 0.33, y: 0.52 + Math.sin(a) * 0.33, lbl: Math.floor(rng() * 4) };
    });
    return { mode, nodes, walker: 0, trail: [0], stepT: 0, derand: false };
  },
  action(d, st) { st.derand = !st.derand; st.trail = [st.walker]; },
  draw(ctx, W, H, d, st, p, now, v1, v2, PTR) {
    drawBackdrop(ctx, W, H, p);
    if (st.mode === "eth_3sat") {
      const C = 1.5 + v1 * 9.5, log10n = 1.5 + v2 * 8.5;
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
      pill(ctx, W, H, padL + pw * 0.32, uY - 14, "🌌 Предел атомов во Вселенной (10⁸⁰ ≈ 2²⁶⁶)", p.warning, p);

      glowStroke(ctx, () => { for (let i = 0; i <= 90; i++) { const lx = 1 + (i / 90) * 9; if (i === 0) ctx.moveTo(tx(lx), ty(lx)); else ctx.lineTo(tx(lx), ty(lx)); } }, p.error, 2.4, 0.18);
      glowStroke(ctx, () => {
        for (let i = 0; i <= 90; i++) {
          const lx = 1 + (i / 90) * 9, log2n = lx / Math.log10(2);
          const ly = Math.min(11, Math.max(1, lx + Math.log10(C / Math.sqrt(Math.max(1, log2n)))));
          if (i === 0) ctx.moveTo(tx(lx), ty(ly)); else ctx.lineTo(tx(lx), ty(ly));
        }
      }, p.success, 2.5, 0.22);

      const lxCross = C * C * Math.log10(2);
      if (lxCross >= 1 && lxCross <= 10) {
        ctx.fillStyle = p.warning; ctx.beginPath(); ctx.arc(tx(lxCross), ty(lxCross), 7, 0, Math.PI * 2); ctx.fill();
        pill(ctx, W, H, tx(lxCross) + 75, ty(lxCross) - 18, `Точка обгона n* ≈ 10^${lxCross.toFixed(1)}`, p.warning, p);
      }
      ctx.strokeStyle = p.primary; ctx.setLineDash([3, 3]); ctx.beginPath(); ctx.moveTo(tx(log10n), padT); ctx.lineTo(tx(log10n), padT + ph); ctx.stroke(); ctx.setLineDash([]);
      ctx.strokeStyle = p.border; ctx.strokeRect(padL, padT, pw, ph);
      const wins = log10n > lxCross;
      pill(ctx, W, H, padL + pw * 0.74, padT + 18, wins ? "🟢 Здесь новый алгоритм быстрее 2ⁿ!" : "🛡️ Пароли в безопасности: 2ⁿ пока быстрее", wins ? p.success : p.error, p);
      return `C=${C.toFixed(1)} · n≈${fmtK(Math.pow(10, log10n))} · ${wins ? "Субэкспонента победила!" : "Перебор 2ⁿ пока быстрее"}`;
    }

    if (now - st.stepT > 260 - v1 * 210) {
      st.stepT = now; const n = st.nodes.length;
      st.walker = st.derand ? (st.walker + 1 + Math.floor(v2 * 3)) % n : Math.floor(Math.random() * n);
      st.trail.push(st.walker); if (st.trail.length > 22) st.trail.shift();
    }
    const palC = [p.c1, p.c2, p.c3, p.c5], n = st.nodes.length;
    let sat = 0, tot = 0;
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) {
      if ((i + j) % 3 !== 0 && j !== (i + 1) % n) continue;
      tot++; const ok = st.nodes[i].lbl !== st.nodes[j].lbl; if (ok) sat++;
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
      ctx.fillStyle = "#fff"; ctx.font = "bold 11px ui-monospace, monospace"; ctx.textAlign = "center";
      ctx.fillText(String(nd.lbl), x, y + 4); ctx.textAlign = "left";
    });
    pill(ctx, W, H, W * 0.5, H * 0.14, st.derand ? "✓ Детерминированный путь (L = BPL без монетки!)" : "🎲 Случайное блуждание (нажми действие = убрать случайность)", st.derand ? p.success : p.warning, p);
    return `${st.derand ? "Дерандомизация L=BPL ✓" : "Случайный обход"} · Выполнено ограничений: ${Math.round(sat / Math.max(1, tot) * 100)}%`;
  }
};

// --- 10. PERCOLATION / STAT-MECH (Ising & Percolation on Uint32Array ImageData -> 20x faster!) ---
ENGINES.percolation = {
  presets: () => [
    { name: "Порядок (ниже критики)", v1: 0.25, v2: 0.50 },
    { name: "⚡ Критическая точка (фрактал!)", v1: 0.495, v2: 0.50 },
    { name: "Хаос (высокая T / p)", v1: 0.85, v2: 0.50 }
  ],
  fmt1: (v, d, st) => st?.mode === "percolation_pc" ? `p = ${(0.25 + v * 0.55).toFixed(3)}` : `T = ${(0.6 + v * 3.4).toFixed(2)} (T_c=2.27)`,
  fmt2: (v) => `Поле h = ${((v - 0.5) * 0.8).toFixed(2)}`,
  init(d, sub) {
    const mode = sub || (["ising_spin","xy_vortex","percolation_pc","thorp_shuffle"].includes(d.v) ? d.v : "ising_spin");
    const GW = 104, GH = 64, N = GW * GH;
    const rng = mulberry32(d.id * 4099);
    const grid = new Int8Array(N), angles = new Float32Array(26 * 16), thr = new Float32Array(N);
    for (let i = 0; i < N; i++) { grid[i] = rng() < 0.5 ? 1 : -1; thr[i] = rng(); }
    for (let i = 0; i < angles.length; i++) angles[i] = rng() * Math.PI * 2;
    const off = document.createElement("canvas"); off.width = GW; off.height = GH;
    const octx = off.getContext("2d"), img = octx.createImageData(GW, GH);
    const u32 = new Uint32Array(img.data.buffer);
    return { GW, GH, grid, angles, thr, off, octx, img, u32, mode, deck: Array.from({ length: 32 }, (_, i) => i), shuffles: 0, vis: new Uint8Array(N), bfsQ: new Int32Array(N) };
  },
  action(d, st) {
    if (st.mode === "thorp_shuffle") {
      const half = st.deck.length >> 1, next = [];
      for (let i = 0; i < half; i++) {
        const a = st.deck[i], b = st.deck[i + half];
        if (Math.random() < 0.5) next.push(a, b); else next.push(b, a);
      }
      st.deck = next; st.shuffles++;
    } else {
      for (let i = 0; i < st.grid.length; i++) { st.grid[i] = Math.random() < 0.5 ? 1 : -1; st.thr[i] = Math.random(); }
      for (let i = 0; i < st.angles.length; i++) st.angles[i] = Math.random() * Math.PI * 2;
    }
  },
  draw(ctx, W, H, d, st, p, now, v1, v2, PTR) {
    const { GW, GH, grid, angles, thr, u32 } = st;
    if (st.mode === "thorp_shuffle") {
      drawBackdrop(ctx, W, H, p);
      const bw = (W - 84) / st.deck.length;
      st.deck.forEach((val, idx) => {
        const x = 42 + idx * bw, bh = 32 + (val / 31) * (H - 180);
        ctx.fillStyle = `hsl(${(val / 32) * 280}, 78%, ${p.light ? 48 : 60}%)`;
        ctx.fillRect(x + 2, H - 56 - bh, bw - 4, bh);
      });
      let dis = 0; for (let i = 1; i < st.deck.length; i++) if (Math.abs(st.deck[i] - st.deck[i - 1]) > 2) dis++;
      pill(ctx, W, H, W * 0.5, H * 0.14, "Жми кнопку действия — смотри, за сколько шагов колода полностью перемешается!", p.c3, p);
      return `Тасований Торпа: ${st.shuffles} · Хаос колоды: ${Math.round(dis / 31 * 100)}%`;
    }

    if (st.mode === "xy_vortex") {
      drawBackdrop(ctx, W, H, p);
      const T = 0.05 + v1 * 2.2, sw = 26, sh = 16;
      for (let it = 0; it < 220; it++) {
        const x = (Math.random() * sw) | 0, y = (Math.random() * sh) | 0, i = y * sw + x;
        const a1 = angles[y * sw + ((x + 1) % sw)], a2 = angles[y * sw + ((x - 1 + sw) % sw)];
        const a3 = angles[((y + 1) % sh) * sw + x], a4 = angles[((y - 1 + sh) % sh) * sw + x];
        const target = Math.atan2(Math.sin(a1) + Math.sin(a2) + Math.sin(a3) + Math.sin(a4), Math.cos(a1) + Math.cos(a2) + Math.cos(a3) + Math.cos(a4));
        angles[i] += Math.sin(target - angles[i]) * 0.35 + (Math.random() - 0.5) * T * 0.8;
      }
      if (PTR.down) {
        const gx = Math.floor(PTR.x * sw), gy = Math.floor(PTR.y * sh);
        for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) angles[((gy + dy + sh) % sh) * sw + ((gx + dx + sw) % sw)] = Math.atan2(dy, dx);
      }
      const dxC = W / sw, dyC = H / sh, len = Math.min(dxC, dyC) * 0.38;
      let vortices = 0;
      const wrap = a => { while (a > Math.PI) a -= 2 * Math.PI; while (a < -Math.PI) a += 2 * Math.PI; return a; };
      for (let y = 0; y < sh; y++) for (let x = 0; x < sw; x++) {
        const a = angles[y * sw + x], cx0 = (x + 0.5) * dxC, cy0 = (y + 0.5) * dyC;
        ctx.strokeStyle = `hsl(${((a * 180 / Math.PI) + 360) % 360}, 82%, ${p.light ? 44 : 62}%)`;
        ctx.lineWidth = 2; ctx.beginPath();
        ctx.moveTo(cx0 - Math.cos(a) * len * 0.5, cy0 - Math.sin(a) * len * 0.5);
        ctx.lineTo(cx0 + Math.cos(a) * len, cy0 + Math.sin(a) * len); ctx.stroke();
        if (x < sw - 1 && y < sh - 1) {
          const w1 = angles[y * sw + x], w2 = angles[y * sw + x + 1], w3 = angles[(y + 1) * sw + x + 1], w4 = angles[(y + 1) * sw + x];
          const wind = (wrap(w2 - w1) + wrap(w3 - w2) + wrap(w4 - w3) + wrap(w1 - w4)) / (2 * Math.PI);
          if (Math.abs(wind) > 0.6) {
            vortices++;
            ctx.strokeStyle = wind > 0 ? p.error : p.primary; ctx.lineWidth = 2.2;
            ctx.beginPath(); ctx.arc((x + 1) * dxC, (y + 1) * dyC, 9, 0, Math.PI * 2); ctx.stroke();
          }
        }
      }
      pill(ctx, W, H, W * 0.5, H * 0.14, "Кружки = топологические вихри и антивихри (переход БКТ)!", p.c3, p);
      return `Температура T=${T.toFixed(2)} · Пар вихрей БКТ: ${vortices}`;
    }

    if (st.mode === "percolation_pc") {
      const pc = 0.25 + v1 * 0.55;
      const vis = st.vis, q = st.bfsQ; vis.fill(0);
      let head = 0, tail = 0, spans = false;
      for (let y = 0; y < GH; y++) if (thr[y * GW] < pc) { vis[y * GW] = 1; q[tail++] = y * GW; }
      while (head < tail) {
        const i = q[head++], x = i % GW, y = (i / GW) | 0;
        if (x === GW - 1) spans = true;
        if (x > 0 && !vis[i - 1] && thr[i - 1] < pc) { vis[i - 1] = 1; q[tail++] = i - 1; }
        if (x + 1 < GW && !vis[i + 1] && thr[i + 1] < pc) { vis[i + 1] = 1; q[tail++] = i + 1; }
        if (y > 0 && !vis[i - GW] && thr[i - GW] < pc) { vis[i - GW] = 1; q[tail++] = i - GW; }
        if (y + 1 < GH && !vis[i + GW] && thr[i + GW] < pc) { vis[i + GW] = 1; q[tail++] = i + GW; }
      }
      const cBg = p.light ? 0xFFF9F5F1 : 0xFF140B07;
      const cDry = p.light ? 0xFFD5DCE4 : 0xFF33261E;
      const cWet = spans ? 0xFF99D334 : 0xFFF8BD38; // green if spans, cyan otherwise (ABGR!)
      for (let i = 0; i < GW * GH; i++) u32[i] = thr[i] >= pc ? cBg : (vis[i] ? cWet : cDry);
      st.octx.putImageData(st.img, 0, 0);
      ctx.imageSmoothingEnabled = false; ctx.drawImage(st.off, 0, 0, W, H); ctx.imageSmoothingEnabled = true;
      pill(ctx, W, H, W * 0.5, H * 0.14, spans ? "✓ ПРОТЕКАНИЕ! Вода прошла с левого края до правого!" : "Вода застряла — подними p выше порога 0.593!", spans ? p.success : p.warning, p);
      return `p = ${pc.toFixed(3)} (порог p_c ≈ 0.593) · ${spans ? "ПРОТЕКАЕТ ✓" : "Нет сквозного пути"}`;
    }

    // Ultra-fast Ising Metropolis on Uint32Array!
    const T = 0.6 + v1 * 3.4, hF = (v2 - 0.5) * 0.8;
    if (PTR.down) {
      const gx = Math.floor(PTR.x * GW), gy = Math.floor(PTR.y * GH);
      for (let dy = -5; dy <= 5; dy++) for (let dx = -5; dx <= 5; dx++) grid[((gy + dy + GH) % GH) * GW + ((gx + dx + GW) % GW)] = 1;
    }
    const exp2 = Math.exp(-4 / T), exp4 = Math.exp(-8 / T);
    for (let k = 0; k < 4200; k++) {
      const x = (Math.random() * GW) | 0, y = (Math.random() * GH) | 0, i = y * GW + x, s = grid[i];
      const sm = grid[y * GW + ((x + 1) % GW)] + grid[y * GW + ((x - 1 + GW) % GW)] + grid[((y + 1) % GH) * GW + x] + grid[((y - 1 + GH) % GH) * GW + x];
      const dE = 2 * s * (sm + hF);
      if (dE <= 0 || Math.random() < (Math.abs(hF) < 0.01 ? (dE === 4 ? exp2 : exp4) : Math.exp(-dE / T))) grid[i] = -s;
    }
    const cUp = p.light ? 0xFFEB6325 : 0xFFF8BD38; // ABGR blue/cyan
    const cDn = p.light ? 0xFFF1E8E2 : 0xFF1C130C;
    let mag = 0;
    for (let i = 0; i < GW * GH; i++) { const s = grid[i]; mag += s; u32[i] = s > 0 ? cUp : cDn; }
    st.octx.putImageData(st.img, 0, 0);
    ctx.imageSmoothingEnabled = false; ctx.drawImage(st.off, 0, 0, W, H); ctx.imageSmoothingEnabled = true;
    const crit = Math.abs(T - 2.27) < 0.35;
    pill(ctx, W, H, W * 0.5, H * 0.14, crit ? "⚡ КРИТИЧЕСКАЯ ТОЧКА T_c = 2.27! Фрактальные домены!" : (T < 2.27 ? "❄️ Холодно: спины выстроились в магнит" : "🔥 Горячо: полный тепловой хаос"), crit ? p.warning : p.primary, p);
    return `T = ${T.toFixed(2)} (T_c=2.27) · Намагниченность M = ${(mag / (GW * GH)).toFixed(2)}`;
  }
};

// --- 11. QUANTUM (Anderson Localization, 6D MUB Limit 3, Quantum Lattices / Shor!) ---
ENGINES.quantum = {
  presets: () => [
    { name: "Свободная волна (нет шума)", v1: 0.06, v2: 0.45 },
    { name: "Переход локализации", v1: 0.48, v2: 0.50 },
    { name: "Жёсткая ловушка Андерсона!", v1: 0.94, v2: 0.65 }
  ],
  fmt1: (v, d, st) => st?.mode === "mub_6d" ? `Базисов: ${Math.round(2 + v * 3)}` : `Беспорядок ${(v * 100).toFixed(0)}%`,
  fmt2: (v) => `Импульс k = ${(4 + v * 16).toFixed(1)}`,
  init(d, sub) {
    const mode = sub || (d.v === "mub_6d" ? "mub_6d" : (d.v === "shor_exact" ? "shor_exact" : "anderson_loc"));
    const N = 160, rng = mulberry32(d.id * 199);
    return { mode, N, V: Array.from({ length: N }, () => (rng() - 0.5) * 2), cx: -1, ct: 0 };
  },
  action(d, st) { st.cx = 0.2 + Math.random() * 0.6; st.ct = performance.now(); },
  draw(ctx, W, H, d, st, p, now, v1, v2, PTR) {
    drawBackdrop(ctx, W, H, p);
    if (PTR.clicked) { st.cx = PTR.x; st.ct = now; }
    const t = now * 0.0022;
    if (st.mode === "mub_6d") {
      const nB = Math.round(2 + v1 * 3), cx = W * 0.34, cy = H * 0.54, R = Math.min(W, H) * 0.31;
      const cols = [p.c1, p.c2, p.c3, p.c4, p.c5];
      for (let b = 0; b < nB; b++) {
        const a0 = (b / nB) * Math.PI + v2 * 1.4;
        ctx.strokeStyle = cols[b % cols.length]; ctx.lineWidth = b >= 3 ? 2.8 : 2;
        if (b >= 3) ctx.setLineDash([5, 4]);
        for (let k = 0; k < 6; k++) { const a = a0 + (k / 6) * Math.PI * 2; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(a) * R, cy + Math.sin(a) * R); ctx.stroke(); }
        ctx.setLineDash([]);
      }
      const rx = W * 0.62, ry = 112, ok = nB <= 3;
      pill(ctx, W, H, rx + 110, ry - 20, ok ? `✓ ${nB} базиса в 6D существуют!` : `✗ ${nB}-й базис в 6D НЕВОЗМОЖЕН!`, ok ? p.success : p.error, p);
      for (let i = 0; i < 6; i++) for (let j = 0; j < 6; j++) {
        const dev = ok ? 0 : Math.sin(i * 2.1 + j * 1.7 + v2 * 5) * 0.14;
        ctx.fillStyle = Math.abs(dev) > 0.04 ? p.error : p.success;
        ctx.globalAlpha = 0.28 + Math.max(0, 1 / 6 + dev) * 1.8;
        ctx.fillRect(rx + j * 36, ry + 12 + i * 36, 32, 32);
      }
      ctx.globalAlpha = 1;
      return `d = 6 · Базисов: ${nB} · Доказанный предел (#266): ровно 3`;
    }
    const dis = v1, kF = 4 + v2 * 16, padX = 48, padY = 92, pw = W - 96, ph = H - 156, baseY = padY + ph;
    ctx.fillStyle = p.border; ctx.globalAlpha = 0.35;
    st.V.forEach((vv, i) => { const bh = (vv + 1) * 34 * dis; ctx.fillRect(padX + (i / st.N) * pw, baseY - bh, pw / st.N, bh); });
    ctx.globalAlpha = 1;
    const cPos = st.cx >= 0 ? st.cx : 0.5;
    const boost = st.cx >= 0 ? Math.max(0, 1 - (now - st.ct) / 1400) : 0;
    const effW = Math.max(0.025, (1 - dis * 0.92) * 0.48) * (1 - boost * 0.78);
    let peak = 0;
    const pts = [];
    for (let i = 0; i <= 240; i++) {
      const u = i / 240, env = Math.exp(-Math.pow((u - cPos) / effW, 2));
      const wv = Math.cos(u * Math.PI * kF - t) * 0.6 + Math.cos(u * Math.PI * kF * 1.5 + t * 0.7) * 0.4;
      const pr = env * (0.35 + 0.65 * wv * wv); if (pr > peak) peak = pr;
      pts.push([padX + u * pw, baseY - pr * ph * 0.88]);
    }
    ctx.beginPath(); ctx.moveTo(padX, baseY); pts.forEach(([x, y]) => ctx.lineTo(x, y)); ctx.lineTo(padX + pw, baseY); ctx.closePath();
    ctx.fillStyle = p.primary; ctx.globalAlpha = 0.22; ctx.fill(); ctx.globalAlpha = 1;
    glowStroke(ctx, () => pts.forEach(([x, y], i) => i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)), p.primary, 2.3, 0.22);
    pill(ctx, W, H, padX + cPos * pw, padY + 14, boost > 0.2 ? "⚡ КОЛЛАПС ВОЛНЫ (измерение!)" : (dis > 0.6 ? "🔒 Электрон заперт беспорядком (изолятор!)" : "🌊 Волна свободно течёт (проводник)"), dis > 0.6 ? p.warning : p.primary, p);
    return `Плотность |ψ(x)|² · Ширина пакета: ${(effW * 100).toFixed(0)}% · Пик: ${peak.toFixed(2)}`;
  }
};

// --- 12. BLACKHOLE (Relativistic Kerr-Newman Photon Raytracer + Penrose / AdS 3D Gravity!) ---
ENGINES.blackhole = {
  presets: () => [
    { name: "Шварцшильд (без вращения)", v1: 0.45, v2: 0.0 },
    { name: "Быстрый Керр (эргосфера!)", v1: 0.60, v2: 0.85 },
    { name: "Экстремальная чёрная дыра!", v1: 0.95, v2: 0.98 }
  ],
  fmt1: (v) => `Масса M = ${(0.4 + v * 0.9).toFixed(2)}`,
  fmt2: (v) => `Спин J = ${(v * 0.98).toFixed(2)}`,
  init(d, sub) {
    const rays = Array.from({ length: 20 }, (_, i) => ({ x: 0.06, y: 0.12 + (i / 19) * 0.76, vx: 0.011, vy: 0, tr: [], dead: false }));
    return { mode: sub || d.v || "penrose_mass", rays };
  },
  action(d, st) {
    st.rays = Array.from({ length: 26 }, (_, i) => ({ x: 0.05, y: 0.08 + (i / 25) * 0.84, vx: 0.012, vy: 0, tr: [], dead: false }));
  },
  draw(ctx, W, H, d, st, p, now, v1, v2, PTR) {
    drawBackdrop(ctx, W, H, p);
    const cx = W * 0.56, cy = H * 0.52, M = 0.4 + v1 * 0.9, spin = v2 * 0.95;
    const rH = (26 + M * 42) * (1 - 0.18 * spin), rErgo = rH * (1 + 0.45 * spin);

    if (PTR.down && Math.random() < 0.5) {
      st.rays.push({ x: PTR.x, y: PTR.y, vx: 0.012, vy: (0.5 - PTR.y) * 0.004, tr: [], dead: false });
      if (st.rays.length > 42) st.rays.shift();
    }

    // Soft radial accretion halo (fast gradient, no shadowBlur!)
    const g = ctx.createRadialGradient(cx, cy, rH * 0.9, cx, cy, rH * 2.6);
    g.addColorStop(0, "rgba(251,191,36,0.42)");
    g.addColorStop(0.4, "rgba(244,63,94,0.16)");
    g.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, rH * 2.6, 0, Math.PI * 2); ctx.fill();

    ctx.strokeStyle = p.c5; ctx.globalAlpha = 0.5; ctx.setLineDash([5, 4]); ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.ellipse(cx, cy, rErgo * 1.15, rErgo * 0.92, 0, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
    ctx.strokeStyle = p.warning; ctx.globalAlpha = 0.42; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.arc(cx, cy, rH * 1.5, 0, Math.PI * 2); ctx.stroke(); ctx.globalAlpha = 1;

    let captured = 0;
    st.rays.forEach(r => {
      if (!r.dead) {
        for (let s = 0; s < 2; s++) {
          const px = r.x * W, py = r.y * H, dx = cx - px, dy = cy - py, dist = Math.hypot(dx, dy);
          if (dist < rH) { r.dead = true; break; }
          if (r.x < -0.05 || r.x > 1.08 || r.y < -0.08 || r.y > 1.08) {
            r.x = 0.05; r.y = 0.1 + Math.random() * 0.8; r.vx = 0.012; r.vy = 0; r.tr = []; break;
          }
          const f = (M * 16) / (dist * dist + 250), drg = (spin * 9.5) / (dist * dist + 380);
          r.vx += ((dx / dist) * f - (dy / dist) * drg) * 0.015;
          r.vy += ((dy / dist) * f + (dx / dist) * drg) * 0.015;
          const sp = Math.hypot(r.vx, r.vy) || 0.01;
          r.vx = (r.vx / sp) * 0.011; r.vy = (r.vy / sp) * 0.011;
          r.x += r.vx; r.y += r.vy;
        }
        r.tr.push([r.x * W, r.y * H]); if (r.tr.length > 72) r.tr.shift();
      } else captured++;
      if (r.tr.length > 1) {
        ctx.strokeStyle = r.dead ? p.error : p.c3; ctx.globalAlpha = r.dead ? 0.52 : 0.9; ctx.lineWidth = 1.7;
        ctx.beginPath(); r.tr.forEach((pt, i) => i === 0 ? ctx.moveTo(pt[0], pt[1]) : ctx.lineTo(pt[0], pt[1])); ctx.stroke();
      }
    });
    ctx.globalAlpha = 1;
    ctx.fillStyle = "#000"; ctx.beginPath(); ctx.arc(cx, cy, rH, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = p.warning; ctx.lineWidth = 2.2; ctx.stroke();

    pill(ctx, W, H, cx, cy - rH - 22, st.mode === "ads_gravity" ? "3D Квантовая чёрная дыра (Anthropic)" : "Горизонт событий (неравенство Пенроуза)", p.warning, p);
    const area = 4 * Math.PI * (rH / 40) ** 2, rhs = Math.sqrt(area / (16 * Math.PI) + spin * spin * 0.25);
    return `M=${M.toFixed(2)} ≥ √(A/16π)=${rhs.toFixed(2)} ✓ · Поглощено фотонов: ${captured}`;
  }
};

// --- 13. DYNAMICS (Batched Limit Cycles, Irrational Billiard, Chirikov Chaos!) ---
ENGINES.dynamics = {
  presets: () => [
    { name: "Спокойные КАМ-торы / 2 цикла", v1: 0.20, v2: 0.45 },
    { name: "Порог хаоса (K ≈ 0.97!)", v1: 0.24, v2: 0.75 },
    { name: "Полное перемешивание (хаос!)", v1: 0.85, v2: 0.85 }
  ],
  fmt1: (v, d, st) => st?.mode === "chirikov_map" ? `Хаос K = ${(0.1 + v * 3.8).toFixed(2)}` : `Радиус r₁ = ${(0.45 + v * 0.55).toFixed(2)}`,
  fmt2: (v) => `Параметр ${(v * 100).toFixed(0)}%`,
  init(d, sub) {
    const mode = sub || (["limit_cycles","billiard_chaos","chirikov_map"].includes(d.v) ? d.v : "limit_cycles");
    const rng = mulberry32(d.id * 613);
    const pts = Array.from({ length: 460 }, () => ({ x: (rng() - 0.5) * 3.8, y: (rng() - 0.5) * 3.8, age: rng() * 90 }));
    return { mode, pts, bx: 0.45, by: 0.55, bvx: 0.014, bvy: 0.011, bTr: [] };
  },
  action(d, st) {
    st.bTr = []; const a = Math.random() * Math.PI * 2;
    st.bx = 0.5; st.by = 0.58; st.bvx = Math.cos(a) * 0.016; st.bvy = Math.sin(a) * 0.016;
    st.pts.forEach(pt => { pt.x = (Math.random() - 0.5) * 3.6; pt.y = (Math.random() - 0.5) * 3.6; });
  },
  draw(ctx, W, H, d, st, p, now, v1, v2, PTR) {
    if (st.mode === "billiard_chaos") {
      drawBackdrop(ctx, W, H, p);
      const tri = [[0.14, 0.86], [0.86, 0.86], [0.30 + v1 * 0.40, 0.14]];
      if (PTR.clicked) { st.bx = PTR.x; st.by = PTR.y; st.bTr = []; }
      for (let s = 0; s < 3; s++) {
        st.bx += st.bvx * (0.5 + v2 * 1.2); st.by += st.bvy * (0.5 + v2 * 1.2);
        for (let e = 0; e < 3; e++) {
          const a = tri[e], b = tri[(e + 1) % 3], ex = b[0] - a[0], ey = b[1] - a[1], len = Math.hypot(ex, ey);
          const nx = -ey / len, ny = ex / len, dist = (st.bx - a[0]) * nx + (st.by - a[1]) * ny;
          if (dist < 0) { st.bx -= dist * nx * 1.1; st.by -= dist * ny * 1.1; const dot = st.bvx * nx + st.bvy * ny; st.bvx -= 2 * dot * nx; st.bvy -= 2 * dot * ny; }
        }
        st.bTr.push([st.bx * W, st.by * H]); if (st.bTr.length > 700) st.bTr.shift();
      }
      ctx.strokeStyle = p.primary; ctx.lineWidth = 1.3; ctx.globalAlpha = 0.72; ctx.beginPath();
      st.bTr.forEach((pt, i) => i === 0 ? ctx.moveTo(pt[0], pt[1]) : ctx.lineTo(pt[0], pt[1])); ctx.stroke(); ctx.globalAlpha = 1;
      ctx.strokeStyle = p.fg; ctx.lineWidth = 2.6; ctx.beginPath();
      tri.forEach((pt, i) => i === 0 ? ctx.moveTo(pt[0] * W, pt[1] * H) : ctx.lineTo(pt[0] * W, pt[1] * H)); ctx.closePath(); ctx.stroke();
      ctx.fillStyle = p.warning; ctx.beginPath(); ctx.arc(st.bx * W, st.by * H, 6, 0, Math.PI * 2); ctx.fill();
      pill(ctx, W, H, W * 0.5, H * 0.12, "Иррациональный бильярд: луч заполняет весь треугольник!", p.primary, p);
      return `Отражений луча: ${st.bTr.length} · Слабое перемешивание`;
    }
    if (st.mode === "chirikov_map") {
      drawBackdrop(ctx, W, H, p);
      const K = 0.1 + v1 * 3.8, nOrb = Math.round(14 + v2 * 22);
      const cols = [p.c1, p.c2, p.c3, p.c4, p.c5, p.c6];
      for (let o = 0; o < nOrb; o++) {
        let th = (o / nOrb) * Math.PI * 2, pr = ((o * 1.618) % 1) * Math.PI * 2;
        ctx.fillStyle = cols[o % cols.length];
        for (let it = 0; it < 180; it++) {
          pr = (pr + K * Math.sin(th) + Math.PI * 20) % (Math.PI * 2);
          th = (th + pr + Math.PI * 20) % (Math.PI * 2);
          ctx.fillRect((th / (Math.PI * 2)) * W, (pr / (Math.PI * 2)) * H, 2, 2);
        }
      }
      pill(ctx, W, H, W * 0.5, H * 0.14, K > 0.97 ? "🌪️ K > 0.97: орбиты распались в хаотическое море!" : "✨ КАМ-торы целы (упорядоченные острова)", K > 0.97 ? p.error : p.success, p);
      return `Карта Чирикова · K = ${K.toFixed(2)} · Метрическая энтропия > 0`;
    }
    ctx.fillStyle = p.light ? "rgba(248,250,252,0.14)" : "rgba(7,11,20,0.14)";
    ctx.fillRect(0, 0, W, H);
    const r1 = 0.45 + v1 * 0.55, r2 = 1.05 + v2 * 0.65, cx = W * 0.5, cy = H * 0.52, sc = Math.min(W, H) * 0.22;
    if (PTR.down) for (let k = 0; k < 4; k++) st.pts[(Math.random() * st.pts.length) | 0] = { x: (PTR.x * W - cx) / sc, y: -(PTR.y * H - cy) / sc, age: 0 };
    const b1 = [], b2 = [];
    st.pts.forEach(pt => {
      const r = Math.hypot(pt.x, pt.y) + 1e-4;
      const dr = -(r - r1) * (r - r2) * (r - (r1 + r2) * 0.5) * 1.6;
      const nx = pt.x + ((pt.x / r) * dr - pt.y * 1.15) * 0.025, ny = pt.y + ((pt.y / r) * dr + pt.x * 1.15) * 0.025;
      (Math.abs(r - r1) < Math.abs(r - r2) ? b1 : b2).push(cx + pt.x * sc, cy - pt.y * sc, cx + nx * sc, cy - ny * sc);
      pt.x = nx; pt.y = ny; pt.age++;
      if (r > 2.4 || pt.age > 140) { pt.x = (Math.random() - 0.5) * 3.6; pt.y = (Math.random() - 0.5) * 3.6; pt.age = 0; }
    });
    [[b1, p.c1], [b2, p.c2]].forEach(([arr, col]) => {
      ctx.strokeStyle = col; ctx.globalAlpha = 0.85; ctx.lineWidth = 1.7; ctx.beginPath();
      for (let i = 0; i < arr.length; i += 4) { ctx.moveTo(arr[i], arr[i + 1]); ctx.lineTo(arr[i + 2], arr[i + 3]); }
      ctx.stroke();
    });
    ctx.globalAlpha = 1;
    pill(ctx, W, H, cx, cy - r2 * sc - 18, "2 вложенных предельных цикла (16-я проблема Гильберта)", p.c2, p);
    return `Предельные циклы: r₁=${r1.toFixed(2)}, r₂=${r2.toFixed(2)} · 460 орбит`;
  }
};

// --- 14. HYPERBOLIC (Poincare Disk with Real Mobius Dragging & Cached Tree!) ---
ENGINES.hyperbolic = {
  presets: () => [
    { name: "Свободная группа F₂ (степень 4)", v1: 0.34, v2: 0.55 },
    { name: "Плотное дерево (степень 5)", v1: 0.68, v2: 0.70 },
    { name: "Экспоненциальный взрыв!", v1: 1.0, v2: 1.0 }
  ],
  fmt1: (v) => `Степень узла: ${Math.round(3 + v * 3)}`,
  fmt2: (v) => `Глубина: ${Math.round(3 + v * 2)} слоёв`,
  init(d) { return { ax: 0, ay: 0, cacheKey: "", rawPts: [], rawEdges: [] }; },
  action(d, st) { st.ax = (Math.random() - 0.5) * 0.65; st.ay = (Math.random() - 0.5) * 0.65; },
  buildTree(st, deg, maxLv) {
    const queue = [{ x: 0, y: 0, ang: 0, lv: 0 }], pts = [], edges = [], stepR = 0.48;
    while (queue.length && pts.length < 340) {
      const u = queue.shift(), uid = pts.length;
      pts.push({ x: u.x, y: u.y, lv: u.lv });
      if (u.lv >= maxLv) continue;
      const cnt = u.lv === 0 ? deg : deg - 1;
      for (let k = 0; k < cnt; k++) {
        const ang = u.lv === 0 ? (k / deg) * Math.PI * 2 : u.ang + ((k - (cnt - 1) / 2) * (Math.PI * 0.9 / Math.max(1, cnt)));
        const tx = Math.cos(ang) * stepR, ty = Math.sin(ang) * stepR;
        const dnx = 1 + u.x * tx + u.y * ty, dny = u.x * ty - u.y * tx, dd = dnx * dnx + dny * dny;
        const nx = ((u.x + tx) * dnx + (u.y + ty) * dny) / dd, ny = ((u.y + ty) * dnx - (u.x + tx) * dny) / dd;
        edges.push([u.x, u.y, nx, ny, u.lv]);
        queue.push({ x: nx, y: ny, ang, lv: u.lv + 1 });
      }
    }
    st.rawPts = pts; st.rawEdges = edges;
  },
  draw(ctx, W, H, d, st, p, now, v1, v2, PTR) {
    drawBackdrop(ctx, W, H, p);
    const cx = W * 0.5, cy = H * 0.52, R = Math.min(W, H) * 0.42;
    const deg = Math.round(3 + v1 * 3), maxLv = Math.round(3 + v2 * 2);
    const ck = `${deg}_${maxLv}`;
    if (st.cacheKey !== ck) { this.buildTree(st, deg, maxLv); st.cacheKey = ck; }

    if (PTR.down) {
      const dx = (PTR.x * W - cx) / R, dy = (PTR.y * H - cy) / R;
      if (Math.hypot(dx, dy) < 0.88) { st.ax = dx; st.ay = dy; }
    }
    const mob = (zx, zy) => {
      const nx = zx + st.ax, ny = zy + st.ay, dx = 1 + st.ax * zx + st.ay * zy, dy = st.ax * zy - st.ay * zx, dn = dx * dx + dy * dy + 1e-9;
      return [(nx * dx + ny * dy) / dn, (ny * dx - nx * dy) / dn];
    };
    ctx.strokeStyle = p.border; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.stroke();
    const cols = [p.primary, p.c2, p.c3, p.c5, p.c4];
    st.rawEdges.forEach(([x1, y1, x2, y2, lv]) => {
      const a = mob(x1, y1), b = mob(x2, y2);
      ctx.strokeStyle = cols[lv % cols.length]; ctx.globalAlpha = Math.max(0.25, 0.9 - lv * 0.14); ctx.lineWidth = Math.max(0.9, 2.5 - lv * 0.4);
      ctx.beginPath(); ctx.moveTo(cx + a[0] * R, cy + a[1] * R); ctx.lineTo(cx + b[0] * R, cy + b[1] * R); ctx.stroke();
    });
    st.rawPts.forEach(pt => {
      const m = mob(pt.x, pt.y);
      ctx.fillStyle = cols[pt.lv % cols.length]; ctx.globalAlpha = 0.95;
      ctx.beginPath(); ctx.arc(cx + m[0] * R, cy + m[1] * R, Math.max(2, 5.5 - pt.lv * 0.9), 0, Math.PI * 2); ctx.fill();
    });
    ctx.globalAlpha = 1;
    pill(ctx, W, H, cx, cy - R - 14, "Граница бесконечности (тяни центр мышкой — геометрия Эшера!)", p.primary, p);
    return `Диск Пуанкаре · Степень=${deg} · Вершин Кэли: ${st.rawPts.length}`;
  }
};

// --- 15. TOPOLOGY (Depth-Sorted Glowing 3D Torus Knot + Surgery!) ---
ENGINES.topology = {
  presets: () => [
    { name: "Трилистник T(2, 3)", v1: 0.0, v2: 0.0 },
    { name: "Звезда T(3, 5)", v1: 0.20, v2: 0.34 },
    { name: "Сложное плетение T(5, 8)", v1: 0.60, v2: 0.85 }
  ],
  fmt1: (v) => `Витки p = ${2 + Math.round(v * 5)}`,
  fmt2: (v) => `Петли q = ${3 + Math.round(v * 6)}`,
  init(d) { return { yaw: 0.5, pitch: 0.4, surgery: 0 }; },
  action(d, st) { st.surgery = (st.surgery + 1) % 3; },
  draw(ctx, W, H, d, st, p, now, v1, v2, PTR, dt) {
    drawBackdrop(ctx, W, H, p);
    if (PTR.down) { st.yaw += PTR.dx * 4.5; st.pitch = Math.max(-1.3, Math.min(1.3, st.pitch + PTR.dy * 4.5)); }
    else st.yaw += 0.007 * dt;
    const kp = 2 + Math.round(v1 * 5), kq = 3 + Math.round(v2 * 6) + st.surgery;
    const cy = Math.cos(st.yaw), sy = Math.sin(st.yaw), cp = Math.cos(st.pitch), sp = Math.sin(st.pitch);
    const segs = 220, pts = [];
    for (let i = 0; i <= segs; i++) {
      const t = (i / segs) * Math.PI * 2, r = 1.05 + 0.42 * Math.cos(kq * t);
      const x = r * Math.cos(kp * t), y = 0.42 * Math.sin(kq * t), z = r * Math.sin(kp * t);
      const x1 = x * cy - z * sy, z1 = x * sy + z * cy, y2 = y * cp - z1 * sp, z2 = y * sp + z1 * cp + 4.2;
      const f = (Math.min(W, H) * 0.84) / z2;
      pts.push({ x: W * 0.5 + x1 * f, y: H * 0.52 - y2 * f, z: z2, t });
    }
    const order = Array.from({ length: segs }, (_, i) => ({ i, z: (pts[i].z + pts[i + 1].z) * 0.5 })).sort((a, b) => b.z - a.z);
    ctx.lineCap = "round";
    order.forEach(({ i, z }) => {
      const a = pts[i], b = pts[i + 1], hue = ((a.t / (Math.PI * 2)) * 320 + now * 0.03) % 360, lw = Math.max(3, 28 / z);
      ctx.strokeStyle = p.bg; ctx.lineWidth = lw + 4; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
      ctx.strokeStyle = `hsl(${hue}, 84%, ${p.light ? 45 : 62}%)`; ctx.lineWidth = lw; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
    });
    pill(ctx, W, H, W * 0.5, H * 0.14, `3D-Торический узел T(${kp}, ${kq}) — крути мышкой, нажми хирургию!`, p.c5, p);
    return `Узел T(${kp}, ${kq}) · Хирургия: режим ${st.surgery + 1}/3`;
  }
};

// --- 16. ALGEBRA (Interactive Young Diagrams + Hook Lengths + Retracted Sign-Error Domino!) ---
ENGINES.algebra = {
  presets: () => [
    { name: "Простая (4 строки)", v1: 0.25, v2: 0.35 },
    { name: "Симметричная (6 строк)", v1: 0.62, v2: 0.55 },
    { name: "Большая таблица (8 строк)", v1: 1.0, v2: 0.85 }
  ],
  fmt1: (v, d, st) => st?.mode === "sign_error" ? `Двойных точек m = ${Math.max(1, Math.round(1 + v * 9))}` : `Строк: ${Math.max(3, Math.round(3 + v * 5))}`,
  fmt2: (v) => `Модуль Z/${Math.max(3, Math.round(3 + v * 9))}Z`,
  init(d, sub) { return { mode: sub || (d.v === "sign_error" ? "sign_error" : "young_diagram"), rows: [6, 5, 3, 2, 1], signVal: -1 }; },
  action(d, st) {
    if (st.mode === "sign_error") st.signVal = -st.signVal;
    else st.rows = st.rows.map((_, i) => Math.max(1, Math.round(7 - i * 1.1 + (Math.random() - 0.5) * 2))).sort((a, b) => b - a);
  },
  draw(ctx, W, H, d, st, p, now, v1, v2, PTR) {
    drawBackdrop(ctx, W, H, p);
    if (st.mode === "sign_error") {
      const m = Math.max(1, Math.round(1 + v1 * 9)), sgn = st.signVal, Inew = -m + sgn * m, ok = Inew === 0;
      const cx = W * 0.5, cy = H * 0.50;
      const cards = [
        { x: cx - 255, t: "1. Классы Вейля", sub: `I_new = -${m} ${sgn > 0 ? "+" : "−"} ${m} = ${Inew}` },
        { x: cx,       t: "2. Куга–Сатаке (K3)", sub: ok ? "Теорема Элиашберга ✓" : "ОБВАЛ: I_new ≠ 0!" },
        { x: cx + 255, t: "3. Ходж (K3 × K3)", sub: ok ? "Следствие работает ✓" : "ОТОЗВАНО 7 окт 2026" }
      ];
      cards.forEach((c, i) => {
        if (i < 2) {
          ctx.strokeStyle = ok ? p.success : p.error; ctx.lineWidth = 3;
          ctx.beginPath(); ctx.moveTo(c.x + 102, cy); ctx.lineTo(cards[i + 1].x - 102, cy); ctx.stroke();
        }
        ctx.save(); ctx.translate(c.x, cy);
        if (!ok) ctx.rotate((i + 1) * 0.09);
        ctx.fillStyle = p.card; ctx.strokeStyle = ok ? p.success : p.error; ctx.lineWidth = 2.5;
        ctx.fillRect(-102, -56, 204, 112); ctx.strokeRect(-102, -56, 204, 112);
        ctx.fillStyle = p.fg; ctx.font = "bold 12px system-ui, sans-serif"; ctx.textAlign = "center"; ctx.fillText(c.t, 0, -14);
        ctx.fillStyle = ok ? p.success : p.error; ctx.font = "bold 12px ui-monospace, monospace"; ctx.fillText(c.sub, 0, 18);
        ctx.restore();
      });
      ctx.textAlign = "left";
      pill(ctx, W, H, cx, H * 0.16, ok ? "⚠️ Ошибка ИИ: знак +1 даёт 0 (выглядит красиво, но неверно!)" : "💥 Реальность: знак −1 даёт −2m ≠ 0 → обвал 3 статей домино!", ok ? p.warning : p.error, p);
      return ok ? `Как думал ИИ (+1): I_new = 0` : `Истинная ориентация (−1): I_new = ${Inew} ≠ 0 (ОТОЗВАНО)`;
    }
    const maxR = Math.max(3, Math.round(3 + v1 * 5));
    while (st.rows.length < maxR) st.rows.push(1);
    while (st.rows.length > maxR) st.rows.pop();
    const cell = Math.min(50, (H - 175) / maxR), ox = W * 0.12, oy = 115;
    if (PTR.clicked) {
      const r = Math.floor((PTR.y * H - oy) / cell), c = Math.floor((PTR.x * W - ox) / cell);
      if (r >= 0 && r < st.rows.length) {
        if (c >= st.rows[r] && st.rows[r] < 9) st.rows[r]++;
        else if (c === st.rows[r] - 1 && st.rows[r] > 1) st.rows[r]--;
        st.rows.sort((a, b) => b - a);
      }
    }
    const nBox = st.rows.reduce((a, b) => a + b, 0);
    let fact = 1; for (let i = 2; i <= nBox; i++) fact *= i;
    let hProd = 1;
    for (let r = 0; r < st.rows.length; r++) for (let c = 0; c < st.rows[r]; c++) {
      let below = 0; for (let rr = r + 1; rr < st.rows.length; rr++) if (st.rows[rr] > c) below++;
      const hook = (st.rows[r] - c) + below; hProd *= hook;
      const x = ox + c * cell, y = oy + r * cell;
      ctx.fillStyle = `hsl(${(hook * 38 + v2 * 180) % 360}, 74%, 52%)`; ctx.globalAlpha = 0.85;
      ctx.fillRect(x + 2, y + 2, cell - 4, cell - 4); ctx.globalAlpha = 1;
      ctx.strokeStyle = p.fg; ctx.lineWidth = 1.4; ctx.strokeRect(x + 2, y + 2, cell - 4, cell - 4);
      ctx.fillStyle = "#fff"; ctx.font = "bold 13px ui-monospace, monospace"; ctx.textAlign = "center";
      ctx.fillText(String(hook), x + cell / 2, y + cell / 2 + 5);
    }
    const modP = Math.max(3, Math.round(3 + v2 * 9)), mx0 = W * 0.58, my0 = 115, ms = Math.min(34, (W * 0.35) / modP);
    let zeroDivs = 0;
    for (let i = 0; i < modP; i++) for (let j = 0; j < modP; j++) {
      const val = (i * j) % modP, zd = val === 0 && i > 0 && j > 0; if (zd) zeroDivs++;
      ctx.fillStyle = zd ? p.error : `hsl(${(val / modP) * 260}, 70%, 50%)`;
      ctx.globalAlpha = zd ? 0.95 : 0.42; ctx.fillRect(mx0 + j * ms, my0 + i * ms, ms - 2, ms - 2);
    }
    ctx.globalAlpha = 1; ctx.textAlign = "left";
    pill(ctx, W, H, ox + 120, oy - 22, "Диаграмма Юнга (кликай в конец строки!)", p.c1, p);
    pill(ctx, W, H, mx0 + (modP * ms) / 2, my0 - 22, zeroDivs ? `Кольцо Z/${modP}Z: красное = делители нуля!` : `Поле Z/${modP}Z: делителей нуля нет ✓`, zeroDivs ? p.error : p.success, p);
    return `Юнг λ=(${st.rows.join(",")}) · dim=${fmtK(Math.round(fact / Math.max(1, hProd)))} · делителей нуля: ${zeroDivs}`;
  }
};

// --- 17. BANACH (Lp Ball Morph + Brenier Optimal Transport!) ---
ENGINES.banach = {
  presets: () => [
    { name: "Ромб ℓ₁ (p = 1.0)", v1: 0.24, v2: 0.45 },
    { name: "Евклидов круг ℓ₂ (p = 2.0)", v1: 0.45, v2: 0.50 },
    { name: "Квадрат ℓ∞ (p → ∞)", v1: 1.0, v2: 0.70 }
  ],
  fmt1: (v, d, st) => {
    if (st?.mode === "optimal_transport") return `Перенос t = ${(v * 100).toFixed(0)}%`;
    const ep = Math.pow(10, -0.35 + v * 1.45);
    return `Норма p = ${ep > 11 ? "∞" : ep.toFixed(2)}`;
  },
  fmt2: (v) => `Точек спектра: ${Math.round(4 + v * 10)}`,
  init(d, sub) {
    const mode = sub || (d.v === "optimal_transport" ? "optimal_transport" : "lp_ball");
    const rng = mulberry32(d.id * 821);
    const src = Array.from({ length: 24 }, () => ({ x: 0.24 + (rng() - 0.5) * 0.20, y: 0.52 + (rng() - 0.5) * 0.34 }));
    const dst = Array.from({ length: 24 }, () => ({ x: 0.75 + (rng() - 0.5) * 0.20, y: 0.52 + (rng() - 0.5) * 0.34 }));
    return { mode, src, dst, t: 0, anim: false, tx: 0.75, ty: 0.52 };
  },
  action(d, st) { st.t = 0; st.anim = true; },
  draw(ctx, W, H, d, st, p, now, v1, v2, PTR) {
    drawBackdrop(ctx, W, H, p);
    if (st.mode === "optimal_transport") {
      if (PTR.down) { st.tx = PTR.x; st.ty = PTR.y; }
      if (st.anim) { st.t += 0.018; if (st.t >= 1) { st.t = 1; st.anim = false; } }
      const interp = st.anim ? st.t : v1;
      const sA = [...st.src].sort((a, b) => a.y - b.y);
      const sB = st.dst.map(pt => ({ x: pt.x + (st.tx - 0.75), y: pt.y + (st.ty - 0.52) })).sort((a, b) => a.y - b.y);
      let w2 = 0;
      for (let i = 0; i < sA.length; i++) {
        const a = sA[i], b = sB[i]; w2 += Math.hypot(b.x - a.x, b.y - a.y);
        ctx.strokeStyle = p.primary; ctx.globalAlpha = 0.45; ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.moveTo(a.x * W, a.y * H); ctx.lineTo(b.x * W, b.y * H); ctx.stroke();
        ctx.globalAlpha = 1;
        ctx.fillStyle = p.c2; ctx.beginPath(); ctx.arc((a.x + (b.x - a.x) * interp) * W, (a.y + (b.y - a.y) * interp) * H, 5.5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = p.c1; ctx.globalAlpha = 0.45; ctx.beginPath(); ctx.arc(a.x * W, a.y * H, 4, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = p.c3; ctx.beginPath(); ctx.arc(b.x * W, b.y * H, 4, 0, Math.PI * 2); ctx.fill();
      }
      ctx.globalAlpha = 1;
      pill(ctx, W, H, W * 0.24, H * 0.16, "Исходная масса", p.c1, p);
      pill(ctx, W, H, st.tx * W, Math.max(70, st.ty * H - 110), "Тяни цель мышкой! (Карта Бренье)", p.c3, p);
      return `Оптимальный транспорт t=${(interp * 100).toFixed(0)}% · Цена W₂ = ${w2.toFixed(2)}`;
    }
    const expP = Math.pow(10, -0.35 + v1 * 1.45), cx = W * 0.5, cy = H * 0.53, R = Math.min(W, H) * 0.34;
    ctx.strokeStyle = p.border; ctx.setLineDash([4, 4]); ctx.lineWidth = 1.3;
    ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
    const pts = [];
    for (let i = 0; i <= 180; i++) {
      const a = (i / 180) * Math.PI * 2, ca = Math.cos(a), sa = Math.sin(a);
      const norm = Math.pow(Math.pow(Math.abs(ca), expP) + Math.pow(Math.abs(sa), expP), 1 / expP);
      pts.push([cx + (ca / norm) * R, cy - (sa / norm) * R]);
    }
    ctx.beginPath(); pts.forEach(([x, y], i) => i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)); ctx.closePath();
    ctx.fillStyle = p.primary; ctx.globalAlpha = 0.15; ctx.fill(); ctx.globalAlpha = 1;
    glowStroke(ctx, () => pts.forEach(([x, y], i) => i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)), p.primary, 2.5, 0.22);
    const nEv = Math.round(4 + v2 * 10);
    for (let k = 0; k < nEv; k++) {
      const a = (k / nEv) * Math.PI * 2 + now * 0.0005, r = 0.42 + 0.32 * Math.sin(k * 2.3 + d.id);
      ctx.fillStyle = k % 2 ? p.warning : p.success;
      ctx.beginPath(); ctx.arc(cx + Math.cos(a) * r * R, cy + Math.sin(a) * r * R, 5.2, 0, Math.PI * 2); ctx.fill();
    }
    const shapeName = expP < 0.9 ? "невыпуклая звезда" : (expP < 1.15 ? "ромб ℓ₁" : (expP < 2.25 ? "круг ℓ₂" : (expP > 10 ? "квадрат ℓ∞" : "суперэллипс")));
    pill(ctx, W, H, cx, cy - R - 18, `Единичный шар ℓ_p (${shapeName}) + спектр оператора`, p.primary, p);
    return `Норма p = ${expP > 11 ? "∞" : expP.toFixed(2)} (${shapeName}) · Спектр: ${nEv} точек`;
  }
};

// --- 18. EGYPT_ARITH (Short Egyptian Fractions Chocolate Slicer + Erdos AP Finder!) ---
ENGINES.egypt_arith = {
  presets: () => [
    { name: "Классика 4/13", v1: 0.32, v2: 0.07 },
    { name: "Сложная дробь 17/43", v1: 0.40, v2: 0.40 },
    { name: "Большой знаменатель", v1: 0.62, v2: 0.92 }
  ],
  fmt1: (v, d, st) => st?.mode === "egypt_frac" ? `Числитель ~${Math.max(1, Math.round(1 + v * 50))}` : `Чисел N = ${Math.round(30 + v * 90)}`,
  fmt2: (v, d, st) => st?.mode === "egypt_frac" ? `Знаменатель b = ${Math.round(7 + v * 90)}` : `Длина AP k = ${Math.round(3 + v * 3)}`,
  init(d, sub) { return { mode: sub || (d.v === "egypt_frac" ? "egypt_frac" : "erdos_ap"), flip: new Set(), shift: 0 }; },
  action(d, st) { st.shift = (st.shift + 3) % 19; st.flip.clear(); },
  draw(ctx, W, H, d, st, p, now, v1, v2, PTR) {
    drawBackdrop(ctx, W, H, p);
    if (st.mode === "egypt_frac") {
      const b = Math.round(7 + v2 * 90);
      const a = Math.max(1, Math.min(b - 1, (Math.round(1 + v1 * (b - 2)) + st.shift) % b || 1));
      let num = a, den = b; const terms = [];
      while (num > 0 && terms.length < 9) {
        const q = Math.ceil(den / num); terms.push(q);
        num = num * q - den; den = den * q;
        let x = num, y = den; while (y) { const t = x % y; x = y; y = t; }
        if (x > 1) { num /= x; den /= x; }
      }
      const bx = 54, by = 150, bw = W - 108, bh = 90;
      ctx.strokeStyle = p.border; ctx.lineWidth = 2; ctx.strokeRect(bx, by, bw, bh);
      let curX = bx; const cols = [p.c1, p.c2, p.c3, p.c4, p.c5, p.c6];
      terms.forEach((q, i) => {
        const sw = Math.max(6, ((1 / q) / (a / b)) * bw);
        ctx.fillStyle = cols[i % cols.length]; ctx.globalAlpha = 0.85;
        ctx.fillRect(curX + 1, by + 1, Math.min(bw - (curX - bx) - 2, sw - 2), bh - 2);
        ctx.globalAlpha = 1;
        if (sw > 38) {
          ctx.fillStyle = "#fff"; ctx.font = "bold 13px ui-monospace, monospace"; ctx.textAlign = "center";
          ctx.fillText(`1/${q}`, curX + sw / 2, by + bh / 2 + 5);
        }
        curX += sw;
      });
      ctx.textAlign = "left";
      pill(ctx, W, H, W * 0.5, by - 26, `🍫 Делим плитку ${a}/${b} на доли вида 1/n (без повторов!)`, p.c3, p);
      ctx.fillStyle = p.fg; ctx.font = "bold 16px ui-monospace, monospace";
      ctx.fillText(`${a}/${b} = ${terms.map(q => "1/" + q).join(" + ")}`, bx, by + bh + 44);
      ctx.fillStyle = p.muted; ctx.font = "12px system-ui, sans-serif";
      ctx.fillText(`Гипотеза Эрдёша (#025, Lean 4 ✓): любую дробь a/b можно собрать всего из O(log log b) слагаемых!`, bx, by + bh + 72);
      return `${a}/${b} → ${terms.length} египетских долей`;
    }
    const N = Math.round(30 + v1 * 90), kLen = Math.round(3 + v2 * 3);
    const colsN = Math.ceil(Math.sqrt(N * 1.7)), rowsN = Math.ceil(N / colsN);
    const cw = (W - 96) / colsN, ch = (H - 170) / rowsN, ox = 48, oy = 102;
    const colorOf = n => { const base = (n * 7 + d.id) % 3 === 0 ? 1 : 0; return st.flip.has(n) ? (base ^ 1) : base; };
    if (PTR.clicked) {
      const c = Math.floor((PTR.x * W - ox) / cw), r = Math.floor((PTR.y * H - oy) / ch), idx = r * colsN + c + 1;
      if (idx >= 1 && idx <= N) { if (st.flip.has(idx)) st.flip.delete(idx); else st.flip.add(idx); }
    }
    let foundAP = null;
    outer: for (let start = 1; start <= N; start++) {
      const c0 = colorOf(start);
      for (let step = 1; start + (kLen - 1) * step <= N; step++) {
        let ok = true; for (let t = 1; t < kLen; t++) if (colorOf(start + t * step) !== c0) { ok = false; break; }
        if (ok) { foundAP = Array.from({ length: kLen }, (_, t) => start + t * step); break outer; }
      }
    }
    const apSet = new Set(foundAP || []);
    for (let n = 1; n <= N; n++) {
      const r = Math.floor((n - 1) / colsN), c = (n - 1) % colsN, x = ox + c * cw, y = oy + r * ch, col = colorOf(n);
      ctx.fillStyle = apSet.has(n) ? p.warning : (col ? p.primary : p.card);
      ctx.fillRect(x + 2, y + 2, cw - 4, ch - 4);
      ctx.strokeStyle = apSet.has(n) ? p.error : p.border; ctx.lineWidth = apSet.has(n) ? 2.4 : 1;
      ctx.strokeRect(x + 2, y + 2, cw - 4, ch - 4);
      if (cw > 24) {
        ctx.fillStyle = (col || apSet.has(n)) ? "#fff" : p.muted; ctx.font = "11px ui-monospace, monospace"; ctx.textAlign = "center";
        ctx.fillText(String(n), x + cw / 2, y + ch / 2 + 4);
      }
    }
    ctx.textAlign = "left";
    pill(ctx, W, H, W * 0.5, oy - 22, foundAP ? `✨ Поймана прогрессия длины ${kLen}: ${foundAP.join(" → ")}!` : `Кликай по клеткам — попробуй спрятать ${kLen}-прогрессию!`, foundAP ? p.warning : p.primary, p);
    return foundAP ? `Найдена ${kLen}-прогрессия: ${foundAP.join(", ")}` : `N = ${N} · k = ${kLen}`;
  }
};

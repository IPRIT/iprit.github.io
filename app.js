// ============================================================================
// AI Math Atlas · Topic Atlas, 745-Demo Studio Controller, Duels & Cmd+K
// ============================================================================

let DATA = null;
let DEMOS = [];
let SUBJ_MAP = {};

// Runtime state
let curView = "atlas";
let curDemo = null;
let curSubmode = null;
let v1 = 0.5, v2 = 0.5, v3 = 0.4, v4 = 0.3;
let ES = {};
let paused = false, speed = 1;
let atlasOrg = "all";
const F = { q: "", org: "all", subj: "all", eng: "all", tier: "all", limit: 80 };
let filtered = [];
let curIdx = 0;

// Canvas & FPS state
const cv = document.getElementById("stage");
const ctx = cv.getContext("2d");
let W = 960, H = 510, DPR = 1;
const PTR = { x: 0.5, y: 0.5, dx: 0, dy: 0, down: false, clicked: false };
let fpsFrames = 0, fpsLast = performance.now(), lastFrameT = performance.now();

// Theme & Palette
function cssV(n, fb) { return getComputedStyle(document.documentElement).getPropertyValue(n).trim() || fb; }
function getPal() {
  const light = document.documentElement.classList.contains("light");
  return {
    light,
    bg: cssV("--background", light ? "#f8fafc" : "#070b14"),
    card: cssV("--card", light ? "#ffffff" : "#0f1626"),
    fg: cssV("--foreground", light ? "#0f172a" : "#f1f5f9"),
    muted: cssV("--muted-foreground", light ? "#64748b" : "#94a3b8"),
    border: cssV("--border", light ? "#e2e8f0" : "#1e2b45"),
    primary: cssV("--primary", light ? "#2563eb" : "#38bdf8"),
    success: cssV("--success", light ? "#16a34a" : "#34d399"),
    warning: cssV("--warning", light ? "#d97706" : "#fbbf24"),
    error: cssV("--error", light ? "#dc2626" : "#f43f5e"),
    c1: cssV("--chart-1", "#38bdf8"), c2: cssV("--chart-2", "#34d399"),
    c3: cssV("--chart-3", "#fbbf24"), c4: cssV("--chart-4", "#f43f5e"),
    c5: cssV("--chart-5", "#a855f7"), c6: cssV("--chart-6", "#14b8a6")
  };
}
function esc(s) { return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"); }
function expandUrl(u) {
  if (!u) return "";
  if (u.startsWith("o:")) return "https://github.com/openai/math/" + u.slice(2);
  if (u.startsWith("a:")) return "https://github.com/anthropics/formal-math/" + u.slice(2);
  return u;
}

// Web Audio for Zeta harmonics
let audioCtx = null, soundOn = false, oscNodes = [];
function stopAudio() { oscNodes.forEach(o => { try { o.stop(); } catch {} }); oscNodes = []; }
function startZetaAudio() {
  if (!soundOn || typeof AudioContext === "undefined") return;
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    stopAudio();
    [14.13, 21.02, 25.01, 30.42, 32.94].forEach((g, i) => {
      const osc = audioCtx.createOscillator(), gain = audioCtx.createGain();
      osc.type = i === 4 ? "triangle" : "sine";
      osc.frequency.value = 110 + g * 8;
      gain.gain.value = 0.022 / (i + 1);
      osc.connect(gain).connect(audioCtx.destination);
      osc.start(); oscNodes.push(osc);
    });
  } catch {}
}
window.__updateZetaAudio = (sigma) => {
  if (!soundOn || !oscNodes.length) return;
  const det = Math.max(0, sigma - 0.5) * 440;
  oscNodes.forEach((o, i) => { try { o.detune.value = (i % 2 ? 1 : -1) * det; } catch {} });
};
document.getElementById("tb-audio").addEventListener("click", () => {
  soundOn = !soundOn;
  document.getElementById("tb-audio").textContent = soundOn ? "🔊" : "🔇";
  if (soundOn && curDemo && curDemo.e === "zeta") startZetaAudio(); else stopAudio();
});

// Theme switch
const savedTheme = localStorage.getItem("aimath_theme");
if (savedTheme === "light") { document.documentElement.classList.add("light"); document.getElementById("theme-toggle").textContent = "🌙"; }
document.getElementById("theme-toggle").addEventListener("click", () => {
  const isL = document.documentElement.classList.toggle("light");
  localStorage.setItem("aimath_theme", isL ? "light" : "dark");
  document.getElementById("theme-toggle").textContent = isL ? "🌙" : "☀️";
  if (curDemo) { ctx.setTransform(DPR, 0, 0, DPR, 0, 0); ctx.fillStyle = getPal().bg; ctx.fillRect(0, 0, W, H); }
});

// ---- VIEW SWITCHING ----
function setView(v, skipAutoLaunch = false) {
  curView = v;
  ["atlas", "studio", "duels"].forEach(k => document.getElementById("view-" + k).classList.toggle("hidden", k !== v));
  document.querySelectorAll("nav [data-view]").forEach(b => {
    const on = b.dataset.view === v;
    b.className = on
      ? "btn px-3 py-1.5 rounded-lg text-xs font-semibold border border-transparent bg-[var(--primary)] text-[var(--primary-foreground)] cursor-pointer"
      : "btn px-3 py-1.5 rounded-lg text-xs font-semibold border border-[var(--border)] bg-[var(--card)] text-[var(--muted-foreground)] hover:text-[var(--foreground)] cursor-pointer";
  });
  if (v === "studio") {
    resizeStage();
    if (!curDemo && !skipAutoLaunch) launchDemo(734);
  } else {
    stopAudio();
  }
  window.scrollTo({ top: 0, behavior: "instant" });
}
document.querySelectorAll("nav [data-view]").forEach(b => b.addEventListener("click", () => setView(b.dataset.view)));
document.getElementById("brand-home").addEventListener("click", () => setView("atlas"));

// ---- RENDER VIEW 1: TOPIC ATLAS ----
const PLAYLISTS = [
  { icon: "🔥", title: "Главные прорывы эпохи (Тир S)", desc: "Задачи Миллениума, Гильберта, Смейла, ETH, ω=9/4, Полная RH и Ферма", color: "#f43f5e", apply: () => openFiltered({ tier: "S" }, 734) },
  { icon: "🟣", title: "Все 12 открытий Anthropic", desc: "Полная гипотеза Римана, Ферма в Lean 4, постквантовые решётки и 3D чёрные дыры", color: "#d97757", apply: () => openFiltered({ org: "anthropic" }, 734) },
  { icon: "⚔️", title: "5 дуэлей OpenAI vs Anthropic", desc: "Риман 7/8 vs 1/2, ETH в один день, VP ≠ VNP, чёрные дыры и криптография", color: "#a855f7", apply: () => setView("duels") },
  { icon: "🕳️", title: "Космос, чёрные дыры и кванты", desc: "Гравитация Пенроуза, Хокинг–Пейдж, локализация Андерсона и 6D-базисы", color: "#38bdf8", apply: () => openFiltered({ subj: "Mathematical physics" }, 508) },
  { icon: "💻", title: "ИИ, алгоритмы и криптография", desc: "Смейл #9, ω=9/4, ETH, 3SUM/APSP, умножение быстрее n log n и решётки", color: "#34d399", apply: () => openFiltered({ subj: "Theoretical computer science" }, 729) },
  { icon: "💥", title: "Отозванные статьи (урок знака −1)", desc: "Посмотри вживую, как один неверный минус обвалил домино из 3 статей Ходжа!", color: "#fbbf24", apply: () => openFiltered({ tier: "R" }, 731) }
];

function renderAtlas() {
  document.getElementById("st-total").textContent = DATA.meta.total;
  document.getElementById("st-s").textContent = DATA.meta.tierS;
  document.getElementById("st-ant").textContent = DATA.meta.anthropic;
  document.getElementById("st-lean").textContent = DATA.meta.lean;

  // Playlists
  const plBox = document.getElementById("playlists-grid");
  plBox.innerHTML = PLAYLISTS.map((pl, idx) => `
    <button data-pl="${idx}" class="topic-card text-left rounded-2xl bg-[var(--card)] border border-[var(--border)] p-4 flex items-start gap-3 cursor-pointer">
      <div class="w-10 h-10 rounded-xl flex items-center justify-center text-lg shrink-0" style="background:color-mix(in srgb, ${pl.color} 18%, transparent);border:1px solid color-mix(in srgb, ${pl.color} 40%, transparent)">${pl.icon}</div>
      <div class="min-w-0">
        <div class="font-bold text-sm text-[var(--foreground)]">${esc(pl.title)}</div>
        <div class="text-xs text-[var(--muted-foreground)] mt-0.5 leading-snug">${esc(pl.desc)}</div>
      </div>
    </button>
  `).join("");
  plBox.querySelectorAll("[data-pl]").forEach(b => b.addEventListener("click", () => PLAYLISTS[+b.dataset.pl].apply()));

  // Atlas org filter pills
  document.querySelectorAll("#atlas-org-filter button").forEach(b => {
    const on = b.dataset.aorg === atlasOrg;
    b.className = on
      ? "btn px-2.5 py-1 rounded-lg border border-transparent bg-[var(--primary)] text-[var(--primary-foreground)] font-semibold cursor-pointer"
      : "btn px-2.5 py-1 rounded-lg border border-[var(--border)] bg-[var(--card)] text-[var(--muted-foreground)] font-semibold cursor-pointer";
    b.onclick = () => { atlasOrg = b.dataset.aorg; renderAtlas(); };
  });

  // 17 Topic Cards
  const grid = document.getElementById("atlas-grid");
  const cards = DATA.subjects.filter(s => {
    if (atlasOrg === "anthropic") return s.anthropic > 0;
    return true;
  });
  grid.innerHTML = cards.map(s => {
    const subDemos = DEMOS.filter(d => d.s === s.en && (atlasOrg === "all" || d.org === atlasOrg));
    const cnt = subDemos.length;
    const leanPct = cnt ? Math.round((subDemos.filter(d => d.l).length / cnt) * 100) : 0;
    const sCnt = subDemos.filter(d => d.r === "S").length;
    const feat = subDemos.sort((a, b) => (a.r === "S" ? 0 : 1) - (b.r === "S" ? 0 : 1) || (b.org === "anthropic" ? 1 : 0) - (a.org === "anthropic" ? 1 : 0))[0] || DEMOS[0];
    return `
      <div data-open-subj="${esc(s.en)}" data-feat="${feat.id}" class="topic-card rounded-2xl bg-[var(--card)] border border-[var(--border)] p-4 flex flex-col justify-between gap-3 cursor-pointer">
        <div class="space-y-2">
          <div class="flex items-start justify-between gap-2">
            <div class="flex items-center gap-2.5">
              <span class="w-9 h-9 rounded-xl flex items-center justify-center text-lg shrink-0" style="background:color-mix(in srgb, ${s.color} 16%, transparent);border:1px solid color-mix(in srgb, ${s.color} 38%, transparent)">${s.icon}</span>
              <div>
                <div class="font-bold text-sm leading-snug">${esc(s.ru)}</div>
                <div class="text-[11px] font-mono text-[var(--muted-foreground)]">${cnt} демо · ${leanPct}% Lean ✓</div>
              </div>
            </div>
            <div class="flex flex-col items-end gap-1 shrink-0">
              ${sCnt ? `<span class="px-1.5 py-0.2 rounded border text-[10px] font-mono font-bold b-S">${sCnt} S</span>` : ""}
              ${s.anthropic && atlasOrg !== "openai" ? `<span class="px-1.5 py-0.2 rounded border text-[10px] font-mono font-bold b-ant">+${s.anthropic} Ant</span>` : ""}
            </div>
          </div>
          <p class="text-xs text-[var(--muted-foreground)] leading-snug">${esc(s.tagline)}</p>
          <div class="w-full h-1.5 rounded-full bg-[var(--background)] overflow-hidden">
            <div class="h-full rounded-full" style="width:${leanPct}%;background:${s.color}"></div>
          </div>
        </div>
        <div class="pt-2 border-t border-[var(--border)] flex items-center justify-between gap-2 text-[11px]">
          <span class="truncate text-[var(--muted-foreground)]">Хит: <b class="text-[var(--foreground)]">${esc(feat.rt)}</b></span>
          <span class="font-mono font-bold text-[var(--primary)] shrink-0">▶</span>
        </div>
      </div>
    `;
  }).join("");
  grid.querySelectorAll("[data-open-subj]").forEach(el => el.addEventListener("click", () => {
    openFiltered({ subj: el.dataset.openSubj, org: atlasOrg }, parseInt(el.dataset.feat, 10));
  }));

  // 18 Engine Jump Pills
  const engBox = document.getElementById("atlas-engines");
  engBox.innerHTML = Object.entries(ENGINE_META).map(([k, m]) => {
    const cnt = DEMOS.filter(d => d.e === k).length;
    return `<button data-jeng="${k}" class="btn px-3 py-1.5 rounded-xl bg-[var(--card)] border border-[var(--border)] hover:border-[var(--primary)] text-xs font-medium cursor-pointer flex items-center gap-1.5"><span>${m.icon}</span><span>${esc(m.ru)}</span><span class="font-mono text-[var(--muted-foreground)]">(${cnt})</span></button>`;
  }).join("");
  engBox.querySelectorAll("[data-jeng]").forEach(b => b.addEventListener("click", () => {
    const first = DEMOS.find(d => d.e === b.dataset.jeng);
    openFiltered({ eng: b.dataset.jeng }, first ? first.id : 1);
  }));
}

// ---- RENDER VIEW 3: OPENAI VS ANTHROPIC DUELS ----
function renderDuels() {
  const box = document.getElementById("duels-list");
  box.innerHTML = DATA.duels.map((dl, idx) => `
    <div class="rounded-2xl bg-[var(--card)] border border-[var(--border)] p-4 sm:p-5 space-y-3">
      <div class="flex items-center justify-between flex-wrap gap-2">
        <div class="font-extrabold text-sm sm:text-base">Дуэль #${idx + 1}: ${esc(dl.topic)}</div>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
        <div class="rounded-xl bg-[var(--background)] border border-[var(--border)] p-3.5 flex flex-col justify-between gap-2.5">
          <div>
            <span class="px-2 py-0.5 rounded font-mono font-bold border b-oai">OpenAI · #${dl.oaiId}</span>
            <p class="text-[var(--foreground)] mt-2 leading-relaxed">${esc(dl.oaiClaim)}</p>
          </div>
          <button data-launch="${dl.oaiId}" class="btn self-start px-3 py-1.5 rounded-lg bg-[var(--card)] border border-[var(--border)] hover:border-[var(--primary)] font-semibold cursor-pointer">▶ Открыть демо OpenAI</button>
        </div>
        <div class="rounded-xl bg-[var(--background)] border border-[var(--border)] p-3.5 flex flex-col justify-between gap-2.5">
          <div>
            <span class="px-2 py-0.5 rounded font-mono font-bold border b-ant">Anthropic · #${dl.antId}</span>
            <p class="text-[var(--foreground)] mt-2 leading-relaxed">${esc(dl.antClaim)}</p>
          </div>
          <button data-launch="${dl.antId}" class="btn self-start px-3 py-1.5 rounded-lg bg-[var(--primary)] text-[var(--primary-foreground)] font-semibold cursor-pointer">▶ Открыть демо Anthropic</button>
        </div>
      </div>
      <div class="text-xs text-[var(--muted-foreground)] border-l-2 border-[var(--primary)] pl-2.5">${esc(dl.verdict)}</div>
    </div>
  `).join("");

  const antBox = document.getElementById("anthropic-cards");
  const ants = DEMOS.filter(d => d.org === "anthropic");
  antBox.innerHTML = ants.map(d => `
    <div class="topic-card rounded-2xl bg-[var(--card)] border border-[var(--border)] p-4 flex flex-col justify-between gap-3 text-xs">
      <div class="space-y-1.5">
        <div class="flex items-center justify-between gap-1.5 flex-wrap">
          <span class="font-mono font-bold" style="color:var(--anthropic)">${d.f} · #${d.id}</span>
          <div class="flex gap-1">
            <span class="px-1.5 py-0.2 rounded border font-mono font-semibold b-${d.r}">Тир ${d.r}</span>
            ${d.l ? '<span class="px-1.5 py-0.2 rounded border font-mono b-L">Lean 4 ✓</span>' : '<span class="px-1.5 py-0.2 rounded border border-[var(--border)] font-mono text-[var(--muted-foreground)]">Физика</span>'}
          </div>
        </div>
        <div class="font-bold text-sm leading-snug">${esc(d.rt)}</div>
        <p class="text-[var(--muted-foreground)] leading-relaxed">${esc(d.tk)}</p>
      </div>
      <div class="flex items-center justify-between gap-2 pt-2 border-t border-[var(--border)] flex-wrap">
        <button data-launch="${d.id}" class="btn px-3 py-1.5 rounded-lg bg-[var(--primary)] text-[var(--primary-foreground)] font-semibold cursor-pointer">▶ Запустить 60fps демо</button>
        <div class="flex items-center gap-2 font-mono">
          ${d.lu ? `<a href="${esc(expandUrl(d.lu))}" target="_blank" rel="noopener" class="px-2 py-1 rounded border b-L text-[11px] font-bold hover:opacity-85">🛡️ Lean ↗</a>` : ""}
          <a href="${esc(expandUrl(d.url))}" target="_blank" rel="noopener" class="text-[var(--link)] hover:underline">Источник ↗</a>
        </div>
      </div>
    </div>
  `).join("");

  document.querySelectorAll("#view-duels [data-launch]").forEach(b => b.addEventListener("click", () => launchDemo(parseInt(b.dataset.launch, 10))));
}

// ---- STUDIO FILTERING & LAUNCH ----
function openFiltered(overrides, demoId) {
  F.q = ""; F.org = overrides.org || "all"; F.subj = overrides.subj || "all"; F.eng = overrides.eng || "all"; F.tier = overrides.tier || "all"; F.limit = 80;
  document.getElementById("f-search").value = "";
  document.getElementById("f-subj").value = F.subj;
  document.getElementById("f-eng").value = F.eng;
  document.getElementById("f-tier").value = F.tier;
  applyFilter();
  setView("studio");
  launchDemo(demoId || (filtered[0] ? filtered[0].id : 734));
}

function applyFilter() {
  const q = F.q.trim().toLowerCase();
  filtered = DEMOS.filter(d => {
    if (F.org !== "all" && d.org !== F.org) return false;
    if (F.subj !== "all" && d.s !== F.subj) return false;
    if (F.eng !== "all" && d.e !== F.eng) return false;
    if (F.tier !== "all" && d.r !== F.tier) return false;
    if (q) {
      const hay = (d.id + " " + d.f + " " + d.rt + " " + d.t + " " + d.tk + " " + d.fm + " " + (SUBJ_MAP[d.s]?.ru || "") + " " + (ENGINE_META[d.e]?.ru || "") + " " + d.org).toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
  document.querySelectorAll("#f-org-btns button").forEach(b => {
    const on = b.dataset.org === F.org;
    b.className = on
      ? "btn flex-1 py-1 rounded-md border border-transparent bg-[var(--primary)] text-[var(--primary-foreground)] text-[11px] font-semibold cursor-pointer"
      : "btn flex-1 py-1 rounded-md border border-[var(--border)] bg-[var(--background)] text-[var(--muted-foreground)] text-[11px] font-semibold cursor-pointer";
  });
  renderList();
}

function renderList() {
  const box = document.getElementById("f-list");
  const shown = filtered.slice(0, F.limit);
  document.getElementById("f-count").textContent = `Найдено: ${filtered.length} из ${DEMOS.length}`;
  document.getElementById("f-more-wrap").classList.toggle("hidden", shown.length >= filtered.length);
  box.innerHTML = shown.map(d => {
    const active = curDemo && curDemo.id === d.id;
    return `
      <button data-did="${d.id}" class="w-full text-left px-2.5 py-2 rounded-lg border text-xs cursor-pointer block transition-colors ${active ? "bg-[var(--primary)]/15 border-[var(--primary)]" : "bg-[var(--background)] border-transparent hover:border-[var(--border)]"}">
        <div class="flex items-center justify-between gap-1">
          <span class="font-mono font-bold text-[10px] ${d.org === "anthropic" ? "" : "text-[var(--muted-foreground)]"}" style="${d.org === "anthropic" ? "color:var(--anthropic)" : ""}">
            ${d.org === "anthropic" ? "🟣" : ""} #${d.id} · ${d.f}
          </span>
          <div class="flex items-center gap-1">
            <span class="text-[10px]">${ENGINE_META[d.e]?.icon || ""}</span>
            <span class="px-1 rounded border text-[10px] font-mono font-semibold b-${d.r}">${d.r}</span>
            ${d.l ? '<span class="text-[10px] font-mono text-[var(--success)]">L✓</span>' : ""}
          </div>
        </div>
        <div class="font-semibold text-[var(--foreground)] truncate mt-0.5">${esc(d.rt)}</div>
        <div class="text-[11px] text-[var(--muted-foreground)] truncate">${esc(d.t)}</div>
      </button>
    `;
  }).join("");
  box.querySelectorAll("[data-did]").forEach(b => b.addEventListener("click", () => {
    launchDemo(parseInt(b.dataset.did, 10));
    if (window.innerWidth < 1024) document.getElementById("studio-rail").classList.add("hidden");
  }));
}

function updateSliderLabels() {
  if (!curDemo) return;
  const eng = ENGINES[curDemo.e];
  document.getElementById("val-1").textContent = eng.fmt1 ? eng.fmt1(v1, curDemo, ES) : v1.toFixed(2);
  document.getElementById("val-2").textContent = eng.fmt2 ? eng.fmt2(v2, curDemo, ES) : v2.toFixed(2);
  document.getElementById("val-3").textContent = eng.fmt3 ? eng.fmt3(v3, curDemo, ES) : v3.toFixed(2);
  document.getElementById("val-4").textContent = eng.fmt4 ? eng.fmt4(v4, curDemo, ES) : v4.toFixed(2);
}

function buildStateUrl(exact) {
  if (!curDemo) return location.href;
  const base = `${location.origin}${location.pathname}#demo=${curDemo.id}`;
  if (!exact) return base;
  const sub = ES.mode || curSubmode || curDemo.v || "";
  return `${base}&sub=${encodeURIComponent(sub)}&v1=${v1.toFixed(3)}&v2=${v2.toFixed(3)}&v3=${v3.toFixed(3)}&v4=${v4.toFixed(3)}`;
}

function parseHashState() {
  const h = (location.hash || "").replace(/^#/, "");
  if (!h) return null;
  if (h === "atlas" || h === "duels") return { view: h };
  const params = new URLSearchParams(h);
  const idStr = params.get("demo");
  if (!idStr || !/^\d+$/.test(idStr)) return null;
  const num = (k) => {
    const raw = params.get(k);
    if (raw === null) return null;
    const f = parseFloat(raw);
    return Number.isFinite(f) ? Math.max(0, Math.min(1, f)) : null;
  };
  return {
    view: "studio",
    id: parseInt(idStr, 10),
    sub: params.get("sub") || null,
    v1: num("v1"), v2: num("v2"), v3: num("v3"), v4: num("v4")
  };
}

function launchDemo(id, forcedSubmode, opts = {}) {
  const found = DEMOS.find(d => d.id === id) || DEMOS[0];
  const eng = ENGINES[found.e];
  const meta = ENGINE_META[found.e] || {};
  const pres = eng.presets ? eng.presets(found) : [];
  const p0 = pres[0] || {};
  curDemo = found;
  curSubmode = forcedSubmode || null;
  v1 = opts.v1 !== undefined && opts.v1 !== null ? opts.v1 : found.v1;
  v2 = opts.v2 !== undefined && opts.v2 !== null ? opts.v2 : found.v2;
  v3 = opts.v3 !== undefined && opts.v3 !== null ? opts.v3 : (p0.v3 !== undefined ? p0.v3 : 0.4);
  v4 = opts.v4 !== undefined && opts.v4 !== null ? opts.v4 : (p0.v4 !== undefined ? p0.v4 : 0.3);
  document.getElementById("sl-1").value = v1;
  document.getElementById("sl-2").value = v2;
  document.getElementById("sl-3").value = v3;
  document.getElementById("sl-4").value = v4;
  document.getElementById("lbl-1").textContent = found.p1;
  document.getElementById("lbl-2").textContent = found.p2;
  document.getElementById("lbl-3").textContent = meta.p3 || "Экспертный параметр 3";
  document.getElementById("lbl-4").textContent = meta.p4 || "Экспертный параметр 4";
  document.getElementById("btn-act").textContent = "⚡ " + found.a;
  const srcUrl = expandUrl(found.url);
  const leanUrl = expandUrl(found.lu);
  document.getElementById("lnk-src").href = srcUrl;
  const lnkLean = document.getElementById("lnk-lean");
  if (leanUrl) { lnkLean.href = leanUrl; lnkLean.classList.remove("hidden"); }
  else { lnkLean.classList.add("hidden"); }

  // Render verified Lean 4 + companion documents & resources strip
  const resBox = document.getElementById("res-links");
  const chips = [
    `<a href="${esc(srcUrl)}" target="_blank" rel="noopener" class="btn px-2.5 py-1 rounded-lg bg-[var(--background)] border border-[var(--border)] hover:border-[var(--primary)] text-[var(--link)] font-medium">📄 Основной документ ↗</a>`
  ];
  if (leanUrl) {
    chips.push(`<a href="${esc(leanUrl)}" target="_blank" rel="noopener" class="btn px-2.5 py-1 rounded-lg border b-L font-semibold hover:opacity-85">🛡️ Доказательство в Lean 4 ↗</a>`);
  } else {
    chips.push(`<span class="px-2.5 py-1 rounded-lg bg-[var(--background)] border border-[var(--border)] text-[var(--muted-foreground)] font-mono text-[11px]">Без Lean 4</span>`);
  }
  const seenUrls = new Set([srcUrl, leanUrl].filter(Boolean));
  (found.rs || []).forEach(([lbl, rawU]) => {
    const u = expandUrl(rawU);
    if (!u || seenUrls.has(u)) return;
    seenUrls.add(u);
    chips.push(`<a href="${esc(u)}" target="_blank" rel="noopener" class="btn px-2.5 py-1 rounded-lg bg-[var(--background)] border border-[var(--border)] hover:border-[var(--primary)] text-[var(--foreground)] font-medium">${esc(lbl)} ↗</a>`);
  });
  resBox.innerHTML = `<span class="text-[var(--muted-foreground)] font-semibold mr-1">📚 Источники и Lean:</span>` + chips.join("");

  // Identity HUD & Breadcrumbs
  const sm = SUBJ_MAP[found.s] || { icon: "📘", ru: found.s };
  document.getElementById("bc-subj").textContent = `${sm.icon} ${sm.ru}`;
  document.getElementById("bc-subj").onclick = () => openFiltered({ subj: found.s }, found.id);
  document.getElementById("bc-id").textContent = `#${found.id} (${found.f})`;

  const oEl = document.getElementById("h-org");
  oEl.textContent = found.org === "anthropic" ? "Anthropic" : "OpenAI";
  oEl.className = `px-1.5 py-0.2 rounded border font-mono font-bold text-[10px] ${found.org === "anthropic" ? "b-ant" : "b-oai"}`;
  document.getElementById("h-id").textContent = `#${found.id} · ${found.f}`;
  const tEl = document.getElementById("h-tier");
  tEl.textContent = found.r === "R" ? "ОТОЗВАНО" : `Тир ${found.r}`;
  tEl.className = `px-1.5 py-0.2 rounded border font-mono font-semibold text-[10px] b-${found.r}`;
  const lEl = document.getElementById("h-lean");
  lEl.textContent = found.l ? "Lean 4 ✓" : "Без Lean";
  lEl.className = found.l ? "px-1.5 py-0.2 rounded border font-mono text-[10px] b-L" : "px-1.5 py-0.2 rounded border border-[var(--border)] font-mono text-[10px] text-[var(--muted-foreground)]";
  document.getElementById("h-title").textContent = found.rt;
  document.getElementById("h-formula").textContent = found.fm;
  document.getElementById("h-hint").textContent = `${meta.icon || ""} ${meta.hint || ""}`;

  // 10-second beginner guide
  document.getElementById("b-plain").textContent = found.tk;
  document.getElementById("b-orig").textContent = found.t;
  document.getElementById("b-try").textContent = found.tr;
  document.getElementById("b-ex").textContent = found.ex ? "Аналогия: " + found.ex : "";
  document.getElementById("b-prac").textContent = found.pr || "";

  // Init engine + clear canvas
  ES = eng.init(found, curSubmode);
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  ctx.fillStyle = getPal().bg; ctx.fillRect(0, 0, W, H);
  updateSliderLabels();

  // Render Submode switcher pills
  const subs = meta.submodes || [];
  const subBox = document.getElementById("submode-pills");
  subBox.innerHTML = `<span class="text-[var(--muted-foreground)] font-semibold mr-1">Режим:</span>` + subs.map(([sk, sl]) => {
    const active = (ES.mode || curSubmode || found.v) === sk;
    return `<button data-sub="${sk}" class="btn px-2 py-1 rounded-md border text-[11px] font-semibold cursor-pointer ${active ? "bg-[var(--primary)] text-[var(--primary-foreground)] border-transparent" : "bg-[var(--background)] border-[var(--border)] text-[var(--muted-foreground)] hover:text-[var(--foreground)]"}">${esc(sl)}</button>`;
  }).join("");
  subBox.querySelectorAll("[data-sub]").forEach(b => b.addEventListener("click", () => launchDemo(found.id, b.dataset.sub)));

  // Render 3 instant presets (sets all 4 sliders v1..v4!)
  const preBox = document.getElementById("preset-pills");
  preBox.innerHTML = `<span class="text-[var(--muted-foreground)] font-semibold mr-1">Сценарий:</span>` + pres.map((pr, i) =>
    `<button data-pre="${i}" class="btn px-2 py-1 rounded-md bg-[var(--background)] border border-[var(--border)] hover:border-[var(--primary)] text-[11px] font-medium cursor-pointer">${esc(pr.name)}</button>`
  ).join("");
  preBox.querySelectorAll("[data-pre]").forEach(b => b.addEventListener("click", () => {
    const pr = pres[+b.dataset.pre];
    if (pr.sub && (ES.mode || curSubmode) !== pr.sub) {
      launchDemo(found.id, pr.sub, { v1: pr.v1, v2: pr.v2, v3: pr.v3, v4: pr.v4 });
      return;
    }
    v1 = pr.v1; v2 = pr.v2;
    if (pr.v3 !== undefined) v3 = pr.v3;
    if (pr.v4 !== undefined) v4 = pr.v4;
    document.getElementById("sl-1").value = v1;
    document.getElementById("sl-2").value = v2;
    document.getElementById("sl-3").value = v3;
    document.getElementById("sl-4").value = v4;
    updateSliderLabels();
  }));

  if (soundOn) { if (found.e === "zeta") startZetaAudio(); else stopAudio(); }

  curIdx = Math.max(0, filtered.findIndex(x => x.id === found.id));
  document.getElementById("st-pos").textContent = `${curIdx + 1} / ${filtered.length || DEMOS.length}`;
  if (!opts.fromHash && location.hash !== `#demo=${found.id}`) history.replaceState(null, "", `#demo=${found.id}`);
  renderList();
}

// ---- CONTROLS & KEYBOARD ----
document.getElementById("sl-1").addEventListener("input", e => { v1 = parseFloat(e.target.value); updateSliderLabels(); });
document.getElementById("sl-2").addEventListener("input", e => { v2 = parseFloat(e.target.value); updateSliderLabels(); });
document.getElementById("sl-3").addEventListener("input", e => { v3 = parseFloat(e.target.value); updateSliderLabels(); });
document.getElementById("sl-4").addEventListener("input", e => { v4 = parseFloat(e.target.value); updateSliderLabels(); });
document.getElementById("btn-act").addEventListener("click", () => { if (curDemo) ENGINES[curDemo.e].action(curDemo, ES); });
document.getElementById("btn-reset").addEventListener("click", () => { if (curDemo) launchDemo(curDemo.id); });
document.getElementById("btn-wild").addEventListener("click", () => {
  if (!curDemo) return;
  const extreme = () => (Math.random() < 0.5 ? 0.05 + Math.random() * 0.22 : 0.78 + Math.random() * 0.22);
  v1 = extreme(); v2 = extreme(); v3 = extreme(); v4 = 0.72 + Math.random() * 0.28;
  document.getElementById("sl-1").value = v1;
  document.getElementById("sl-2").value = v2;
  document.getElementById("sl-3").value = v3;
  document.getElementById("sl-4").value = v4;
  ENGINES[curDemo.e].action(curDemo, ES);
  updateSliderLabels();
});
function copyUrl(exact, btnId, origLabel) {
  if (!curDemo) return;
  const url = buildStateUrl(exact);
  navigator.clipboard?.writeText(url);
  if (exact) history.replaceState(null, "", url.slice(url.indexOf("#")));
  const b = document.getElementById(btnId); b.textContent = "✓ Скопировано"; setTimeout(() => { b.textContent = origLabel; }, 1400);
}
document.getElementById("btn-share").addEventListener("click", () => copyUrl(false, "btn-share", "🔗"));
document.getElementById("btn-share-exact").addEventListener("click", () => copyUrl(true, "btn-share-exact", "🔗 Точный URL"));
document.getElementById("st-prev").addEventListener("click", () => {
  const arr = filtered.length ? filtered : DEMOS;
  curIdx = (curIdx - 1 + arr.length) % arr.length; launchDemo(arr[curIdx].id);
});
document.getElementById("st-next").addEventListener("click", () => {
  const arr = filtered.length ? filtered : DEMOS;
  curIdx = (curIdx + 1) % arr.length; launchDemo(arr[curIdx].id);
});
document.getElementById("global-rand").addEventListener("click", () => {
  const pool = filtered.length ? filtered : DEMOS;
  setView("studio"); launchDemo(pool[(Math.random() * pool.length) | 0].id);
});
document.getElementById("bc-atlas").addEventListener("click", () => setView("atlas"));
document.getElementById("toggle-drawer").addEventListener("click", () => document.getElementById("studio-rail").classList.toggle("hidden"));

document.getElementById("tb-play").addEventListener("click", () => {
  paused = !paused; document.getElementById("tb-play").textContent = paused ? "▶" : "⏸";
});
document.getElementById("tb-spd").addEventListener("click", () => {
  speed = speed === 1 ? 2 : (speed === 2 ? 0.5 : 1);
  document.getElementById("tb-spd").textContent = `${speed}×`;
});
document.getElementById("tb-shot").addEventListener("click", () => {
  const a = document.createElement("a");
  a.download = `ai-math-demo-${curDemo ? curDemo.id : 1}.png`;
  a.href = cv.toDataURL("image/png"); a.click();
});
document.getElementById("tb-full").addEventListener("click", () => {
  const box = document.getElementById("stage-box");
  if (!document.fullscreenElement) box.requestFullscreen?.(); else document.exitFullscreen?.();
});

// Filters
document.getElementById("f-search").addEventListener("input", e => { F.q = e.target.value; F.limit = 80; applyFilter(); });
document.querySelectorAll("#f-org-btns button").forEach(b => b.addEventListener("click", () => { F.org = b.dataset.org; F.limit = 80; applyFilter(); }));
document.getElementById("f-subj").addEventListener("change", e => { F.subj = e.target.value; F.limit = 80; applyFilter(); });
document.getElementById("f-eng").addEventListener("change", e => { F.eng = e.target.value; F.limit = 80; applyFilter(); });
document.getElementById("f-tier").addEventListener("change", e => { F.tier = e.target.value; F.limit = 80; applyFilter(); });
document.getElementById("f-more").addEventListener("click", () => { F.limit += 100; renderList(); });
document.getElementById("f-clear").addEventListener("click", () => openFiltered({}, curDemo ? curDemo.id : 734));

// ---- CMD+K COMMAND PALETTE ----
const cmdkModal = document.getElementById("cmdk-modal");
const cmdkInput = document.getElementById("cmdk-input");
const cmdkRes = document.getElementById("cmdk-results");
function openCmdK() { cmdkModal.classList.remove("hidden"); cmdkInput.value = ""; renderCmdK(""); setTimeout(() => cmdkInput.focus(), 20); }
function closeCmdK() { cmdkModal.classList.add("hidden"); }
function renderCmdK(q) {
  const s = q.trim().toLowerCase();
  const hits = s
    ? DEMOS.filter(d => (d.id + " " + d.f + " " + d.rt + " " + d.t + " " + d.tk + " " + d.org + " " + (SUBJ_MAP[d.s]?.ru || "")).toLowerCase().includes(s)).slice(0, 30)
    : DEMOS.filter(d => d.org === "anthropic" || d.r === "S").slice(0, 24);
  cmdkRes.innerHTML = hits.map(d => `
    <button data-cid="${d.id}" class="w-full text-left px-3 py-2 rounded-xl hover:bg-[var(--accent)] flex items-center justify-between gap-2 cursor-pointer">
      <div class="min-w-0">
        <div class="flex items-center gap-1.5">
          <span class="font-mono font-bold text-[11px] ${d.org === "anthropic" ? "" : "text-[var(--primary)]"}" style="${d.org === "anthropic" ? "color:var(--anthropic)" : ""}">${d.org === "anthropic" ? "🟣 Anthropic" : "OpenAI"} #${d.id}</span>
          <span class="px-1 rounded border text-[10px] font-mono b-${d.r}">${d.r}</span>
          <span class="text-[11px] text-[var(--muted-foreground)] truncate">${esc(SUBJ_MAP[d.s]?.ru || d.s)}</span>
        </div>
        <div class="font-semibold text-[var(--foreground)] truncate">${esc(d.rt)}</div>
      </div>
      <span class="font-mono text-[var(--primary)] shrink-0">▶</span>
    </button>
  `).join("") || `<div class="p-6 text-center text-[var(--muted-foreground)]">Ничего не найдено</div>`;
  cmdkRes.querySelectorAll("[data-cid]").forEach(b => b.addEventListener("click", () => {
    closeCmdK(); setView("studio"); launchDemo(parseInt(b.dataset.cid, 10));
  }));
}
document.getElementById("open-cmdk").addEventListener("click", openCmdK);
document.getElementById("cmdk-close").addEventListener("click", closeCmdK);
cmdkModal.addEventListener("click", e => { if (e.target === cmdkModal) closeCmdK(); });
cmdkInput.addEventListener("input", e => renderCmdK(e.target.value));

window.addEventListener("keydown", e => {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); openCmdK(); return; }
  if (e.key === "Escape") { closeCmdK(); return; }
  if (document.activeElement && ["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement.tagName)) return;
  if (e.key === "/") { e.preventDefault(); openCmdK(); }
  else if (curView === "studio") {
    if (e.key === "ArrowRight") document.getElementById("st-next").click();
    else if (e.key === "ArrowLeft") document.getElementById("st-prev").click();
    else if (e.key === " ") { e.preventDefault(); document.getElementById("tb-play").click(); }
  }
});

// ---- POINTER ON STAGE ----
cv.addEventListener("pointerdown", e => {
  const r = cv.getBoundingClientRect();
  PTR.x = (e.clientX - r.left) / r.width; PTR.y = (e.clientY - r.top) / r.height;
  PTR.down = true; PTR.clicked = true;
});
window.addEventListener("pointerup", () => { PTR.down = false; });
cv.addEventListener("pointermove", e => {
  const r = cv.getBoundingClientRect();
  const nx = (e.clientX - r.left) / r.width, ny = (e.clientY - r.top) / r.height;
  PTR.dx = nx - PTR.x; PTR.dy = ny - PTR.y; PTR.x = nx; PTR.y = ny;
});

function resizeStage() {
  DPR = Math.min(window.devicePixelRatio || 1, 2);
  W = cv.clientWidth || 960; H = cv.clientHeight || 510;
  cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR);
}
window.addEventListener("resize", () => { if (curView === "studio") resizeStage(); });

// ---- 60FPS MAIN LOOP (Auto-pauses when tab hidden or outside Studio!) ----
function loop(now) {
  requestAnimationFrame(loop);
  if (document.hidden || curView !== "studio" || !curDemo) return;
  const rawDt = Math.min(2.2, (now - lastFrameT) / 16.67);
  lastFrameT = now;

  if (!paused || PTR.down || PTR.clicked) {
    const wNow = cv.clientWidth || 960, hNow = cv.clientHeight || 510;
    if (Math.abs(wNow - W) > 2 || Math.abs(hNow - H) > 2) resizeStage();
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    const metric = ENGINES[curDemo.e].draw(ctx, W, H, curDemo, ES, getPal(), now, v1, v2, PTR, rawDt * speed, v3, v4);
    document.getElementById("h-metric").textContent = metric || "";
  }
  PTR.dx = 0; PTR.dy = 0; PTR.clicked = false;

  fpsFrames++;
  if (now - fpsLast >= 500) {
    const fps = Math.round((fpsFrames * 1000) / (now - fpsLast));
    document.getElementById("h-fps").textContent = `${Math.min(60, fps)} FPS`;
    fpsFrames = 0; fpsLast = now;
  }
}

// ---- BOOT ----
async function boot() {
  const resp = await fetch("data/demos.json");
  DATA = await resp.json();
  DEMOS = DATA.demos;
  DATA.subjects.forEach(s => { SUBJ_MAP[s.en] = s; });

  // Populate selects
  const sSel = document.getElementById("f-subj");
  DATA.subjects.forEach(s => {
    const opt = document.createElement("option");
    opt.value = s.en; opt.textContent = `${s.icon} ${s.ru} (${s.count})`;
    sSel.appendChild(opt);
  });
  const eSel = document.getElementById("f-eng");
  Object.entries(ENGINE_META).forEach(([k, m]) => {
    const opt = document.createElement("option");
    opt.value = k; opt.textContent = `${m.icon} ${m.ru} (${DEMOS.filter(d => d.e === k).length})`;
    eSel.appendChild(opt);
  });

  document.querySelectorAll("[data-launch]").forEach(b => b.addEventListener("click", () => {
    setView("studio"); launchDemo(parseInt(b.dataset.launch, 10));
  }));

  renderAtlas();
  renderDuels();
  applyFilter();
  document.getElementById("loading-screen").classList.add("hidden");

  // Support direct links & live hashchange (#demo=734&sub=...&v1=...&v2=...&v3=...&v4=...)!
  function syncFromHash() {
    const hs = parseHashState();
    if (!hs) { setView("atlas"); return; }
    if (hs.view === "studio") {
      setView("studio", true);
      launchDemo(hs.id, hs.sub, { v1: hs.v1, v2: hs.v2, v3: hs.v3, v4: hs.v4, fromHash: true });
    } else {
      setView(hs.view);
    }
  }
  window.addEventListener("hashchange", syncFromHash);
  syncFromHash();

  requestAnimationFrame(loop);
}
boot().catch(err => {
  document.getElementById("loading-screen").textContent = "Ошибка загрузки data/demos.json: " + err.message;
});

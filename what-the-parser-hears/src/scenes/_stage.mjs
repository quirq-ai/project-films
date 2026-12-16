// The stage every scene is played on, always the same three things in the same three places: your file
// (and your glasses on it) on the left, the headset with its notepad in the middle, the board on the
// right. Measures come from assets/plates/src/stage-geo.mjs.
//
//   css:    `${stageCss("#s05")} ...`
//   html:   `${stage(ctx, "s05", { states: ["yaml"], pages: [...], board: [...] })} ...`
//   motion: staged((tl, S, T, k, seg, el, G) => { G.flap(1, "FALSE ON TIME", t); ... })
//
// staged() is needed because the engine turns `motion` into text: it puts the rig's text next to it.

import { FILE, READER, BOARD, col, row, note } from "../../assets/plates/src/stage-geo.mjs";

export { FILE, READER, BOARD, col, row, note };
export const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");

// ------------------------------------------------------------------ the file, said three ways
// Every line is the lab's (lab/out.txt). Only the marks change between them, so the words can move.
const digits = "12345678901234567";
export const TEXT = {
  yaml: ["# A small airport", "flies_to: [DK, NO, SE]", `account: ${digits}`, "", "cafe:", "  opens: 7"],
  "yaml-q": ["# A small airport", 'flies_to: [DK, "NO", SE]', `account: ${digits}`, "", "cafe:", "  opens: 7"],
  "yaml-all": ["# A small airport", 'flies_to: ["DK", "NO", "SE"]', `account: ${digits}`, "", "cafe:", "  opens: 7"],
  "json-bare": ["{", '  "flies_to": [DK, NO, SE],', `  "account": ${digits},`, '  "cafe": { "opens": 7 }', "}"],
  json: ["{", '  "flies_to": ["DK", "NO", "SE"],', `  "account": ${digits},`, '  "cafe": { "opens": 7 }', "}"],
  "toml-bare": ["# A small airport", 'flies_to = ["DK", "NO", "SE"]', `account = ${digits}`, "", "[cafe]", "opens = 7"],
  toml: ["# A small airport", 'flies_to = ["DK", "NO", "SE"]', `account = "${digits}"`, "", "[cafe]", "opens = 7"],
  snow: ["# A small airport", 'flies_to = ["DK", "NO", "SE"]', `account = "${digits}"`, "", "[cafe]", "opens = 7", "", "closed = true"],
};
const KIND = (f) => (f.startsWith("yaml") ? "yaml" : f.startsWith("json") ? "json" : "toml");

// A word keeps its name in every format; a mark is named by the word before it. What has the same
// name in two formats moves; the rest fades.
function tokens(lines) {
  const out = {};
  lines.forEach((s, l) => {
    if (s.startsWith("#")) { out["#"] = { t: s, c: 0, l, k: "c" }; return; }
    let word = "L" + l, seen = {};
    for (const m of s.matchAll(/[A-Za-z_]+|\d+|[^\sA-Za-z_\d]/g)) {
      const t = m[0];
      let key;
      if (/^\w/.test(t)) { key = word = t; seen = {}; }
      else { const n = (seen[t] = (seen[t] ?? -1) + 1); key = `${t}@${word}|${n}`; }
      out[key] = { t, c: m.index, l, k: /^\d/.test(t) ? "n" : /^\w/.test(t) ? "w" : "m" };
    }
  });
  return out;
}
const CACHE = Object.fromEntries(Object.entries(TEXT).map(([k, v]) => [k, tokens(v)]));
/** Where a word or a mark stands in a format: { x, y, w, h } in screen pixels. `key` as in tokens(). */
export function where(fmt, key) {
  const t = CACHE[fmt][key];
  if (!t) throw new Error(`no ${key} in ${fmt}`);
  return { x: col(t.c), y: row(t.l), w: t.t.length * FILE.adv, h: FILE.lh, c: t.c, l: t.l };
}
/** An outline round a word or a whole line, as a path for k.draw. */
export const ringPath = ({ x, y, w, h }, px = 7, py = 0, r = 8) => {
  const a = x - px, b = x + w + px, c = y - py + 1, d = y + h + py - 1;
  return `M${a + r},${c}H${b - r}Q${b},${c} ${b},${c + r}V${d - r}Q${b},${d} ${b - r},${d}H${a + r}Q${a},${d} ${a},${d - r}V${c + r}Q${a},${c} ${a + r},${c}Z`;
};
export const under = ({ x, y, w, h }, d = -3) => `M${x - 2},${y + h + d}H${x + w + 2}`;

function fileCard(p, o) {
  const states = o.states ?? ["yaml"], all = {};
  states.forEach((f, i) => { for (const [key, t] of Object.entries(CACHE[f])) (all[key] ??= { ...t, at: Array(states.length).fill(null) }).at[i] = [col(t.c), row(t.l)]; });
  const dim = new Set(o.dim ?? []), fresh = new Set(o.fresh ?? []);
  const toks = Object.entries(all).map(([key, t], i) => {
    const first = t.at.find(Boolean), isNew = !o.plain && (!o.accent || o.accent.some((i) => t.at[i] && !t.at[i - 1])) && (!t.at[0] || fresh.has(key));
    return `<i class="tk ${t.k}${isNew && t.k === "m" ? " new" : ""}" id="${p}-t${i}" data-k="${esc(key)}" data-l="${t.l}" data-s="${t.at.map((a) => (a ? a.join(",") : "-")).join(";")}" style="left:${first[0]}px;top:${first[1]}px${t.at[0] ? "" : ";opacity:0"}"><b${dim.has(t.l) ? ' style="opacity:.34"' : ""}>${esc(t.t)}</b></i>`;
  }).join("");
  const kinds = [...new Set(states.map(KIND))];
  const heads = kinds.map((kd, i) => `<span class="nm" id="${p}-nm-${kd}"${i ? ' style="opacity:0"' : ""}>airport.${kd}</span><span class="fmt" id="${p}-fmt-${kd}"${i ? ' style="opacity:0"' : ""}>${kd.toUpperCase()}</span>`).join("");
  const n = o.numbers ?? Math.max(...states.map((f) => TEXT[f].length));
  const count = states.map((f) => o.numbers ?? TEXT[f].length); // a line that a format does not have has no number
  const nos = Array.from({ length: n }, (_, i) => `<span class="no" id="${p}-no${i}" style="top:${row(i)}px${i < count[0] ? "" : ";opacity:0"}">${i + 1}</span>`).join("");
  return `<div class="file" id="${p}-file"><div class="hd" data-layout-allow-overlap>${heads}</div></div><div class="toks" id="${p}-toks" data-states="${states.map(KIND).join(";")}" data-n="${count.join(";")}" data-layout-allow-overlap>${nos}${toks}</div>`;
}

// ------------------------------------------------------------------ the notepad
// A page is three lines: the countries, the account, the cafe. Its notes are written by hand.
export const COLS = [882, 992, 1102];
function page(p, n, notes, hidden) {
  const [c = [], a = "", f = ""] = notes;
  // "?|false" is a note and what it becomes (id c1b, hidden); "...{8}" marks a part of it
  const hot = (t) => (/^(false|\?|cafe closed)$/.test(t) ? " hot" : ""); // "~cafe closed" is left plain
  const one = (id, text, cls, at) => String(text ?? "").split("|").filter(Boolean).map((t, i) => `<span class="nt ${cls}${hot(t)}" id="${p}-p${n}-${id}${i ? "b" : ""}" style="${at}${i ? ";opacity:0" : ""}">${esc(t.replace(/^~/, "")).replace(/\{(.+?)\}/, '<em>$1</em>')}</span>`).join("");
  return `<div class="page" id="${p}-p${n}"${hidden ? ' style="opacity:0"' : ""}>${c.map((t, i) => one("c" + i, t, "wd", `left:${COLS[i] - READER.x - 70}px;top:8px;width:140px;text-align:center`)).join("")}${one("a", a, "ac", `left:0;width:${READER.w}px;top:${8 + READER.lh}px;text-align:center`)}${one("f", f, "cf", `left:24px;top:${8 + READER.lh * 2}px`)}</div>`;
}
const RINGS = Array.from({ length: 17 }, (_, i) => { const x = READER.x + 18 + i * 19; return `<path d="M${x - 3.5},${READER.pad + 17}C${x - 8},${READER.pad - 12} ${x + 8},${READER.pad - 12} ${x + 3.5},${READER.pad + 17}"/><circle cx="${x - 3.5}" cy="${READER.pad + 18}" r="2.4"/>`; }).join("");
const PENCIL = `<svg viewBox="0 0 120 120" width="84" height="84"><path class="F" d="M2 118L12 92L96 8L112 24L28 108Z"/><path d="M2 118L12 92L96 8Q101 3 106 8L112 14Q117 19 112 24L28 108Z"/><path d="M12 92Q20 92 20 100Q28 100 28 108M20 100L104 16M86 18L102 34M91 13L107 29"/><path class="T" d="M2 118L6 107L13 114Z"/></svg>`;

// ------------------------------------------------------------------ the board
/** "DK", "ON TIME" as sixteen flaps. */
export const line = (name, says) => (name.padEnd(6) + (says ?? "")).padEnd(16).slice(0, 16).toUpperCase();
export const BLANK = " ".repeat(16);
export const DAY = (no = "FALSE") => [line("DK", "ON TIME"), line(no, "ON TIME"), line("SE", "ON TIME"), line("CAFE", "OPENS AT 7")];
const lit = (s) => (s.startsWith("FALSE") ? 5 : 16); // how many flaps are in the accent
function flaps(p, rows, hot) {
  return `<div class="flaps" id="${p}-flaps" data-layout-ignore>${rows.map((s, r) => [...s].map((c, i) => `<span class="fl${hot?.includes(r) && i < lit(s) ? " hot" : ""}" id="${p}-f${r}-${i}" style="left:${(BOARD.c0 + i * BOARD.pitch).toFixed(1)}px;top:${BOARD.rows[r]}px"><b class="u">${esc(c)}</b><b class="d">${esc(c)}</b><b class="f u"></b></span>`).join("")).join("")}</div>`;
}

// ------------------------------------------------------------------ css and html
export const stageCss = (r) => `
${r} { --flap: color-mix(in oklab, color-mix(in oklab, var(--ink) 87%, var(--surface)), color-mix(in oklab, var(--surface) 84%, var(--ink)) calc(var(--night) * 100%)); --flapink: color-mix(in oklab, var(--surface), var(--ink) calc(var(--night) * 100%)); --flaphot: color-mix(in oklab, color-mix(in oklab, var(--link) 50%, var(--surface)), var(--link) calc(var(--night) * 100%)); --panel: color-mix(in oklab, var(--ink), var(--bg) calc(var(--night) * 100%)); }
${r} .pw { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; }
${r} .plate-svg .F { fill: var(--bg); stroke: none; }
${r} .plate-svg .S { fill: color-mix(in oklab, var(--surface) 70%, transparent); stroke: none; }
${r} .plate-svg .K { color: var(--ink); } ${r} .gl2 .plate-svg g { color: var(--link); }
${r} .plate-svg .K text { fill: currentColor; }
${r} .plate-reader .F, ${r} .plate-board .F { fill: var(--surface); }
${r} .plate-reader .K { color: var(--link); }
${r} .plate-board .G { fill: var(--panel); stroke: none; }
${r} .plate-board .L-lbl { color: var(--ink); }
${r} .file { position: absolute; left: ${FILE.x}px; top: ${FILE.y}px; width: ${FILE.w}px; height: ${FILE.h}px; box-sizing: border-box; background: var(--surface); border: 2.4px solid var(--ink); border-radius: 5px; box-shadow: 5px 6px 0 -1.5px var(--surface), 5px 6px 0 0 color-mix(in oklab, var(--ink) 55%, var(--bg)), 0 34px 60px -34px rgba(28,27,24,.5); }
${r} .file .hd { position: absolute; left: 0; right: 0; top: 0; height: ${FILE.head}px; border-bottom: 1.6px solid var(--line); }
${r} .file .nm { position: absolute; left: 20px; top: 0; font: 600 24px/${FILE.head}px "JetBrains Mono", monospace; color: var(--ink); }
${r} .file .fmt { position: absolute; right: 16px; top: 8px; height: 31px; box-sizing: border-box; padding: 0 12px 0 16px; border-radius: 999px; background: var(--ink); font: 600 19px/31px "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--surface); }
${r} .toks { position: absolute; left: 0; top: 0; width: 0; height: 0; }
${r} .no { position: absolute; left: ${FILE.x + 12}px; width: 28px; text-align: right; font: 400 18px/${FILE.lh}px "JetBrains Mono", monospace; color: var(--muted); }
${r} .tk { position: absolute; white-space: pre; font: 500 ${FILE.font}px/${FILE.lh}px "JetBrains Mono", monospace; font-variant-ligatures: none; font-style: normal; color: var(--ink); }
${r} .tk b { font-weight: inherit; display: block; }
${r} .tk.m { color: var(--muted); font-weight: 500; } ${r} .tk.c { color: var(--muted); font-weight: 400; }
${r} .tk.new { color: var(--link); font-weight: 700; }
${r} .page { position: absolute; left: ${READER.x + 2}px; top: ${READER.page - 6}px; width: ${READER.w - 4}px; height: ${READER.b - READER.page - 4}px; transform-origin: 50% 0; border-radius: 0 0 5px 5px; background: linear-gradient(var(--line), var(--line)) 0 ${READER.lh}px / 100% 1.5px no-repeat, linear-gradient(var(--line), var(--line)) 0 ${READER.lh * 2}px / 100% 1.5px no-repeat, var(--surface); }
${r} .nt { position: absolute; margin-left: -2px; white-space: nowrap; color: var(--ink); font: italic 500 40px/${READER.lh - 8}px var(--serif); }
${r} .nt.ac { font: italic 400 41px/${READER.lh - 8}px var(--display); letter-spacing: .4px; -webkit-text-stroke: .7px currentColor; } ${r} .nt.cf { font-size: 37px; }
${r} .nt.hot, ${r} .nt em { color: var(--link); font-weight: 600; font-style: inherit; }
${r} .rings { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; overflow: visible; fill: none; stroke: var(--ink); stroke-width: 2; stroke-linecap: round; }
${r} .rings circle { fill: var(--ink); stroke: none; }
${r} .pencil { position: absolute; left: 0; top: -84px; width: 84px; height: 84px; }
${r} .pencil svg { display: block; fill: none; stroke: var(--ink); stroke-width: 2.4; stroke-linejoin: round; stroke-linecap: round; overflow: visible; }
${r} .pencil .F { fill: var(--surface); stroke: none; } ${r} .pencil .T { fill: var(--ink); }
${r} .fl { position: absolute; width: ${BOARD.cell}px; height: ${BOARD.ch}px; }
${r} .fl b { position: absolute; left: 0; width: ${BOARD.cell}px; height: ${BOARD.ch / 2}px; overflow: hidden; text-align: center; font: 700 46px/${BOARD.ch}px "JetBrains Mono", monospace; font-variant-ligatures: none; color: var(--flapink); background: var(--flap); }
${r} .fl b.u { top: 0; border-radius: 4px 4px 0 0; transform-origin: 50% 100%; }
${r} .fl b.d { top: ${BOARD.ch / 2}px; line-height: 0; border-radius: 0 0 4px 4px; transform-origin: 50% 0; }
${r} .fl b.f { opacity: 0; }
${r} .fl::after { content: ""; position: absolute; left: 0; right: 0; top: ${BOARD.ch / 2 - 1}px; height: 2px; background: var(--panel); }
${r} .fl.hot b { color: var(--flaphot); }
${r} .ov { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; overflow: visible; fill: none; stroke: var(--link); stroke-width: 3.2; stroke-linecap: round; stroke-linejoin: round; }
${r} .ov path, ${r} .ov line, ${r} .ov rect, ${r} .ov circle, ${r} .ov ellipse { stroke-dasharray: 100 110; }
${r} .small { position: absolute; font: 500 18px/24px "JetBrains Mono", monospace; letter-spacing: 1.6px; color: var(--ink2); white-space: nowrap; padding-left: 14px; border-left: 3px solid var(--link); }
${r} .lab { position: absolute; font: 500 20px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); white-space: nowrap; }
${r} .say { position: absolute; font: italic var(--serif-w) 36px/1.15 var(--serif); color: var(--link); white-space: nowrap; }
`;

/**
 * o.states: the formats the file goes through, o.dim: lines that are pale. Marks that are not there in
 * the first state are in the accent, and those in o.fresh; o.plain: none, o.accent: only what comes in with these states.
 * o.pages: the notepad's pages, o.board: its four rows, o.hot: rows whose name is in the accent.
 * o.reader / o.glasses: false leaves them out (frame 01). o.hotGlasses: a second pair in the accent.
 */
export function stage(ctx, p, o = {}) {
  const pages = o.pages ?? [[]], reader = o.reader !== false;
  return `${fileCard(p, o)}
${o.glasses === false ? "" : `<div class="pw" id="${p}-gl">${ctx.plate("glasses")}</div>${o.hotGlasses ? `<div class="pw gl2" id="${p}-gl2" style="opacity:0">${ctx.plate("glasses")}</div>` : ""}`}
${reader ? `<div class="pw" id="${p}-rd">${ctx.plate("reader")}</div><div id="${p}-pad">${pages.map((n, i) => page(p, i, n, i > 0)).reverse().join("")}</div><svg class="rings" id="${p}-rings" viewBox="0 0 1920 1080">${RINGS}</svg>` : ""}
<div class="pw" id="${p}-bd">${ctx.plate("board")}</div>${flaps(p, o.board ?? DAY(), o.hot)}`;
}
/** The pencil lies over everything the scene adds to the pad, so it comes last. */
export const pencil = (p) => `<div class="pencil" id="${p}-pencil" data-layout-ignore>${PENCIL}</div>`;

// ------------------------------------------------------------------ the rig (runs in the browser)
function rig(tl, S, T, k, seg, el) {
  const p = "#s" + seg.id + "-";
  const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
  const own = (s) => $(p + s);
  const hash = (n) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  const AZ = " ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  const REST = [1076, 581];
  let state = 0, pageNo = 0, pen = REST;
  const cells = [0, 1, 2, 3].map((r) => Array.from({ length: 16 }, (_, i) => { const c = own(`f${r}-${i}`); return c ? [c.children[0], c.children[1], c.children[2]] : null; }));
  const shown = cells.map((r) => r.map((c) => (c ? c[0].textContent || " " : " ")).join(""));
  const lit = cells.map((r) => r.map((c) => !!c && c[0].parentElement.classList.contains("hot")));
  const kit = Object.create(k);
  // A plate's filled shapes hide what is behind them; they come in with the lines.
  kit.drawPlate = (plate, t, dur, o) => {
    k.drawPlate(plate, t, dur, o);
    const fills = plate ? Array.from(plate.querySelectorAll(".F, .G, .S, .P")).filter((e) => !e.closest(".K")) : [];
    if (fills.length) tl.fromTo(fills, { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "none" }, Math.max(S, t + 0.25));
  };
  const turn = ([u, d, f], a, b, q) => { // one flap, q of the way from a to b
    if (q <= 0 || q >= 1) { const c = q <= 0 ? a : b; u.textContent = c; d.textContent = c; f.style.opacity = 0; return; }
    u.textContent = b; d.textContent = a; f.style.opacity = 1;
    if (q < 0.5) { f.className = "f u"; f.textContent = a; f.style.transform = `scaleY(${Math.cos(q * Math.PI).toFixed(3)})`; }
    else { f.className = "f d"; f.textContent = b; f.style.transform = `scaleY(${Math.sin((q - 0.5) * Math.PI).toFixed(3)})`; }
  };
  const G = {
    $, $$, own, kit, hash,
    w: (word, n) => k.word(seg, word, n),
    in(sel, t, o = {}) { k.rise(typeof sel === "string" ? own(sel) : sel, t, { y: o.y ?? 14, dur: o.dur ?? 0.5, stagger: o.stagger ?? 0 }); },
    /** Opacity from here on; for things that are there already. */
    fade(sel, t, to, from, dur = 0.3) { tl.fromTo(typeof sel === "string" ? own(sel) : sel, { opacity: from }, { opacity: to, duration: dur, ease: "none", immediateRender: false }, t); },
    show(sel, t, dur = 0.3) { tl.fromTo(typeof sel === "string" ? own(sel) : sel, { opacity: 0 }, { opacity: 1, duration: dur, ease: "none" }, t); },
    hide(sel, t, dur = 0.3) { G.fade(sel, t, 0, 1, dur); },
    draw(sel, t, dur = 0.5, spread = 0) { const e = typeof sel === "string" ? own(sel) : sel; k.draw(Array.isArray(e) ? e : e.matches("g") ? Array.from(e.querySelectorAll("path,line,rect,circle,ellipse")) : [e], t, dur, spread, "power2.out"); },
    /** A keyed part of a plate is drawn; its filled shapes come in with it. */
    key(plate, name, t, dur = 0.6, spread = 0.2) {
      const g = own(plate).querySelector(".K-" + name), f = Array.from(g.querySelectorAll(".F"));
      if (f.length) tl.fromTo(f, { opacity: 0 }, { opacity: 1, duration: Math.min(0.4, dur), ease: "none" }, t);
      k.draw(Array.from(g.querySelectorAll("path,line,rect,circle,ellipse")).filter((e) => !f.includes(e)), t, dur, spread, "power2.out");
    },
    fig(t = S + 0.05) { tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }, t); },
    /** The file changes its marks: words move, marks that are gone fade, new ones come in.
     *  late: { key: seconds }, for a mark that comes in after the others. */
    file(to, t, dur = 0.6, late = {}) {
      const was = state, kinds = own("toks").dataset.states.split(";");
      for (const e of $$(p + "toks .tk")) {
        const at = e.dataset.s.split(";").map((x) => (x === "-" ? null : x.split(",").map(Number)));
        const base = at.find(Boolean), a = at[was], b = at[to];
        const d = (q) => ({ x: q[0] - base[0], y: q[1] - base[1] });
        if (a && b) { if (a[0] !== b[0] || a[1] !== b[1]) tl.fromTo(e, d(a), { ...d(b), duration: dur, ease: "power3.inOut", immediateRender: false }, t); }
        else if (a) tl.fromTo(e, { opacity: 1 }, { opacity: 0, duration: dur * 0.3, ease: "none", immediateRender: false }, t);
        else if (b) tl.fromTo(e, { ...d(b), opacity: 0, scale: 1.5 }, { ...d(b), opacity: 1, scale: 1, duration: dur * 0.5, ease: "power2.out", immediateRender: false }, t + dur * 0.6 + (late[e.dataset.k] ?? 0));
      }
      if (kinds[was] !== kinds[to]) for (const n of ["nm-", "fmt-"]) {
        G.fade(n + kinds[was], t, 0, 1, dur * 0.35);
        tl.fromTo(own(n + kinds[to]), { opacity: 0 }, { opacity: 1, duration: dur * 0.4, ease: "none", immediateRender: false }, t + dur * 0.35);
      }
      const n = own("toks").dataset.n.split(";").map(Number);
      for (let i = Math.min(n[was], n[to]); i < Math.max(n[was], n[to]); i++) G.fade("no" + i, t + (n[to] > n[was] ? dur * 0.5 : 0), n[to] > n[was] ? 1 : 0, n[to] > n[was] ? 0 : 1, dur * 0.4);
      state = to;
    },
    tok: (key) => $$(p + "toks .tk").find((e) => e.dataset.k === key),
    /** A line is typed: its words and marks come in one after another. */
    typeLine(l, t, dur) {
      const e = $$(p + "toks .tk").filter((x) => +x.dataset.l === l).sort((a, b) => parseFloat(a.style.left) - parseFloat(b.style.left));
      tl.fromTo(e, { opacity: 0 }, { opacity: 1, duration: 0.04, ease: "none", stagger: dur / Math.max(1, e.length - 1) }, t);
    },
    /** Lines of the file go pale, or come back. */
    dim(lines, t, to = 0.34, from = 1, dur = 0.4) { const e = $$(p + "toks .tk").filter((x) => lines.includes(+x.dataset.l)).map((x) => x.firstElementChild); tl.fromTo(e, { opacity: from }, { opacity: to, duration: dur, ease: "none", immediateRender: false }, t); },
    /** The pad turns to its next page. */
    turnPage(t, dur = 0.4) {
      const a = own("p" + pageNo), b = own("p" + ++pageNo);
      tl.fromTo(b, { opacity: 0 }, { opacity: 1, duration: 0.02, ease: "none" }, t - 0.02);
      tl.fromTo(a, { scaleY: 1 }, { scaleY: 0, duration: dur, ease: "power2.in", immediateRender: false }, t);
      tl.fromTo(a, { opacity: 1 }, { opacity: 0, duration: 0.02, ease: "none", immediateRender: false }, t + dur);
    },
    pen(x, y, t, dur = 0.3, ease = "power2.inOut") { tl.fromTo(own("pencil"), { x: pen[0], y: pen[1] }, { x, y, duration: dur, ease, immediateRender: false }, t); pen = [x, y]; },
    /** A note is written, with the pencil at its tip. id: c0, c1, c2, a, f on page n. */
    write(id, t, dur = 0.4, n = pageNo) {
      const e = own(`p${n}-${id}`), wide = { a: 288, f: 190 }[id] ?? (e.textContent.length > 2 ? 84 : 46);
      const cx = { c0: 882, c1: 992, c2: 1102, f: 943 }[id] ?? 992, y = { a: 474, f: 536 }[id] ?? 412;
      tl.fromTo(e, { clipPath: "inset(-20% 101% -20% -4%)" }, { clipPath: "inset(-20% -4% -20% -4%)", duration: dur, ease: "none" }, t);
      if (own("pencil")) {
        if (pen[0] !== cx - wide / 2 || pen[1] !== y) G.pen(cx - wide / 2, y, t - 0.2, 0.2);
        tl.fromTo(own("pencil"), { x: cx - wide / 2, y }, { x: cx + wide / 2, y, duration: dur, ease: "none", immediateRender: false }, t);
        pen = [cx + wide / 2, y];
      }
    },
    rest(t, dur = 0.45) { G.pen(REST[0], REST[1], t, dur); },
    /** A row of the board turns to what it says next. all: every flap rattles, even one that stays. */
    flap(r, text, t, o = {}) {
      const to = text.padEnd(16).slice(0, 16), from = o.from ?? shown[r], step = o.step ?? 0.078;
      const plan = cells[r].map((c, i) => {
        if (!c || (from[i] === to[i] && !(o.all && (from[i] !== " " || i % 3 === 0)))) return null;
        const n = (o.min ?? 4) + Math.floor(hash(r * 37 + i * 7.3 + (o.seed ?? 0)) * (o.span ?? 6)), at = AZ.indexOf(to[i]);
        const seq = [from[i]];
        for (let j = n - 1; j >= 0; j--) seq.push(AZ[(((at - j) % AZ.length) + AZ.length) % AZ.length]);
        return { seq, late: i * (o.late ?? 0.018) };
      });
      const dur = Math.max(0.1, ...plan.map((q) => (q ? q.late + (q.seq.length - 1) * step : 0)));
      const v = { v: 0 }, was = lit[r], now = was.map((h, i) => (o.hot == null ? h : o.hot && i < (to.startsWith("FALSE") ? 5 : 16)));
      const paint = () => plan.forEach((q, i) => {
        if (was[i] !== now[i]) cells[r][i][0].parentElement.className = (v.v - i * (o.late ?? 0.018) > step ? now : was)[i] ? "fl hot" : "fl";
        if (!q) return;
        const z = (v.v - q.late) / step, j = Math.max(0, Math.min(q.seq.length - 2, Math.floor(z)));
        turn(cells[r][i], q.seq[j], q.seq[j + 1], z - j);
      });
      lit[r] = now;
      tl.fromTo(v, { v: 0 }, { v: dur, duration: dur, ease: "none", onUpdate: paint, immediateRender: false }, t);
      shown[r] = to;
      return t + dur; // when it has settled
    },
    /** It snows from t for dur seconds. The sheets fall by the film's clock, so a cut does not show. */
    snow(t, dur) {
      const e = [0, 1, 2].map((i) => own("snow" + i)), v = { v: t }, speed = [21, 33, 50];
      tl.fromTo(v, { v: t }, { v: t + dur, duration: dur, ease: "none", onUpdate: () => e.forEach((s, i) => (s.style.transform = `translate(${(Math.sin(v.v * 0.5 + i) * 9 - 5).toFixed(1)}px,${(((v.v * speed[i]) % 252) - 252).toFixed(1)}px)`)) }, t);
    },
    /** A plane rolls down the runway from t, climbs and is gone 2.9 seconds later. */
    fly(sel, t) {
      const e = own(sel), q = e.querySelector("g"), go = (a, b, at, d, ease) => tl.fromTo(e, a, { ...b, duration: d, ease, immediateRender: false }, at);
      tl.fromTo(e, { opacity: 0, x: -70, y: 0 }, { opacity: 1, x: 0, y: 0, duration: 0.9, ease: "power1.out" }, t - 0.9);
      go({ x: 0 }, { x: 830 }, t, 2.9, "power1.in");
      go({ y: 0 }, { y: -140 }, t + 1.3, 1.6, "power1.in");
      tl.fromTo(q, { rotation: 0, svgOrigin: "0 0" }, { rotation: -13, duration: 0.7, ease: "sine.inOut" }, t + 1.2);
      tl.fromTo(e.querySelector(".gear"), { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none" }, t + 2);
      go({ opacity: 1 }, { opacity: 0 }, t + 2.55, 0.35, "none");
    },
    /** A whole number changes: every value is shown for at least a moment. */
    count(sel, t, dur, from, to) {
      const e = typeof sel === "string" ? own(sel) : sel, v = { v: from };
      tl.fromTo(v, { v: from }, { v: to, duration: dur, ease: "none", onUpdate: () => (e.textContent = String(Math.round(v.v))), immediateRender: false }, t);
    },
    /** A word leaves the file and goes into the headset. */
    hear(sel, x, y, t, dur = 0.75) {
      const e = own(sel);
      tl.fromTo(e, { opacity: 0, x: 0, y: 0, scale: 1 }, { opacity: 1, x: 0, y: -6, scale: 1.08, duration: 0.18, ease: "power2.out" }, t);
      tl.fromTo(e, { x: 0 }, { x, duration: dur, ease: "power2.inOut", immediateRender: false }, t + 0.18);
      tl.fromTo(e, { y: -6 }, { y, duration: dur, ease: "power2.in", immediateRender: false }, t + 0.18);
      tl.fromTo(e, { opacity: 1, scale: 1.08 }, { opacity: 0, scale: 0.5, duration: 0.16, ease: "power1.in", immediateRender: false }, t + dur + 0.06);
    },
  };
  if (own("pencil")) tl.fromTo(own("pencil"), { x: REST[0], y: REST[1] }, { x: REST[0], y: REST[1], duration: 0.01, ease: "none" }, S);
  return G;
}

/** A scene's motion with the rig beside it, as one piece of text for the engine. */
export function staged(fn) {
  const src = `function motion(tl, S, T, k, seg, el) { const G = (${rig.toString()})(tl, S, T, k, seg, el); return (${fn.toString()})(tl, S, T, G.kit, seg, el, G); }`;
  const f = function motion() {};
  f.toString = () => src;
  return f;
}

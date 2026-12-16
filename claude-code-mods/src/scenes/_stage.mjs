// The stage that stays still from frame 02 to frame 18 (assets/plates/src/line.mjs): yours at the
// left, the team's copy at the right, one wire between them, and from 04 the gantry in the middle.
// Only the slip (the command on its paper), the mod's arm and the blocks move. A scene asks for
// the parts it shows, so the same part is always the same drawing in the same place.
//
// Everything in the stage svg is in plate units: screen = plate + M (160, 40).

import { M, CX, WIRE, G, AXLE, ARM, SLIP, REST, FROM, TO, L, R, BW, BH, DX, DY, LANE } from "../../assets/plates/src/line-geo.mjs";
import { block, sheet, SHEET, PAPER } from "../../assets/plates/src/parts.mjs";

export const GEO = { CX, WIRE, G, AXLE, ARM, SLIP, REST, FROM, TO, L, R, BW, BH, DX, DY, LANE, OX: M.x, OY: M.y };
const pl = (s) => s.replace(/<(path|line|circle|ellipse|rect|polyline|polygon)\b(?![^>]*pathLength)/g, '<$1 pathLength="100"');

/** One keyed group of a plate, as markup. */
export const pick = (svg, key) => svg.match(new RegExp(`<g class="K K-${key}"[^>]*>[\\s\\S]*?</g>`))?.[0] ?? (() => { throw new Error("no group " + key); })();
const picks = (svg, keys) => keys.map((k) => pick(svg, k)).join("\n");

// what hangs together
export const FLOOR = ["ground", "groundd"];
export const WIRED = ["ends", "endsd", "wire", "wheels", "wheelsd"];
export const GANTRY = ["legs", "legsd", "deck", "deckd", "cote", "coted", "bell", "belld"];
export const MOD = ["box", "boxd", "eye", "eyed", "pupil", "works", "gear"];

/** The six pieces of work: what each block says (lab/out.txt). */
export const WORK = {
  start: { t: "Start the shop page", by: "YOU", h: "ab5505b" },
  price: { t: "Add the price list", by: "YOU", h: "6bb74b4" },
  yours: { t: "Add the export button", by: "YOU", h: "0d0e975" },
  hers: { t: "Fix the tax", by: "PRIYA", h: "dfac94a" },
};
/** A block at (x, level) with its words. `who`: hers takes the accent. */
export function work(id, key, x, level, cls = "") {
  const b = block(x, G - level * BH, BW, BH, DX, DY), top = G - (level + 1) * BH, w = WORK[key];
  return `<g class="wk ${key === "hers" ? "hers" : ""} ${cls}" id="${id}"><g stroke-width="2.2">${pl(b.main.join(""))}</g><g class="sd" stroke-width="1">${pl(b.det.join(""))}</g><text x="${x + 15}" y="${top + 28}" class="wt">${w.t}</text><text x="${x + 15}" y="${top + 50}" class="wb">${w.by}</text><text x="${x + BW - 14}" y="${top + 50}" class="wb" text-anchor="end">${w.h}</text></g>`;
}
/** Where Priya's block lies once it is knocked off: a hollow outline on the ground. */
export const FALL = -304;
export const hollow = (id, x = R + FALL, y = G, w = BW, h = BH, label = "Fix the tax: gone") => {
  let d = "";
  const run = (x0, y0, x1, y1) => { const n = Math.max(1, Math.round(Math.hypot(x1 - x0, y1 - y0) / 13)); for (let i = 0; i < n; i++) d += `M${(x0 + ((x1 - x0) * i) / n).toFixed(1)},${(y0 + ((y1 - y0) * i) / n).toFixed(1)}L${(x0 + ((x1 - x0) * (i + 0.55)) / n).toFixed(1)},${(y0 + ((y1 - y0) * (i + 0.55)) / n).toFixed(1)}`; };
  run(x, y - h, x + w, y - h); run(x + w, y - h, x + w, y - 2); run(x + w, y - 2, x, y - 2); run(x, y - 2, x, y - h);
  return `<g class="gone" id="${id}"><path pathLength="100" d="${d}" stroke-width="2"/><text x="${x + w / 2}" y="${y - h / 2 + 10}" text-anchor="middle" class="gt">${label}</text></g>`;
};

/** The slip: the command on paper, hung from the wire. Drawn around x 0, moved with x. */
export function slip(id, a, b, o = {}) {
  const w = o.w ?? SLIP.w, x = -w / 2, y = SLIP.top, h = SLIP.h;
  const car = [-1, 1].map((s) => `<g class="car"><path pathLength="100" d="M${s * 92},${WIRE}V${y + 9}" stroke-width="2.2"/><circle pathLength="100" cx="${s * 92}" cy="${WIRE - 9}" r="9" stroke-width="2.2" fill="${SHEET}"/><circle pathLength="100" cx="${s * 92}" cy="${WIRE - 9}" r="2" stroke-width="1.4"/><rect pathLength="100" x="${s * 92 - 10}" y="${y - 5}" width="20" height="13" rx="2" stroke-width="2" fill="currentColor"/></g>`).join("");
  return `<g class="slip" id="${id}"><g stroke-width="2.4">${pl(sheet(x, y, w, h, 20).join(""))}</g><g class="rl" stroke-width="1">${pl(`<path d="M${x + 16},${y + h - 13}H${x + w - 16}"/>`)}</g>${car}<text x="${x + 22}" y="${y + 47}" class="c1">${a}</text><text x="${x + 22}" y="${y + 84}" class="c2" id="${id}-flag">${b}</text>${o.more ?? ""}</g>`;
}

/** css for a scene on this stage. */
export const stageCss = (sc) => `
${sc} .stg { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; overflow: visible; fill: none; stroke: currentColor; stroke-linecap: round; stroke-linejoin: round; color: var(--ink); }
${sc} .stg .K { color: var(--ink); }
${["groundd", "endsd", "wheelsd", "legsd", "deckd", "coted", "belld", "boxd", "eyed", "latchd", "lockd"].map((k) => `${sc} .stg .K-${k}`).join(", ")}, ${sc} .stg .sd { color: var(--ink2); }
${sc} .stg .K-bay { color: var(--muted); }
${sc} .stg text { stroke: none; fill: currentColor; }
${sc} .stg .wt { font: 500 26px/1 var(--serif); }
${sc} .stg .wb { font: 500 15px/1 "JetBrains Mono", monospace; letter-spacing: 1.4px; fill: var(--ink2); }
${sc} .stg .hers rect { fill: var(--link); }
${sc} .stg .hers { color: var(--link); }
${sc} .stg .hers text, ${sc} .stg .hers .wb { fill: var(--surface); }
${sc} .stg .gone { color: var(--link); }
${sc} .stg .gt { font: italic var(--serif-w) 29px/1 var(--serif); fill: var(--link); }
${sc} .stg .slip text { font: 500 32px/1 "JetBrains Mono", monospace; font-variant-ligatures: none; }
${sc} .stg .slip .rl { color: var(--con); }
${sc} .stg .st { font: 700 27px/1 "JetBrains Mono", monospace; letter-spacing: 4px; }
${sc} .stg .tag .in { color: var(--con); } ${sc} .stg .tag .str { color: var(--ink2); }
${sc} .stg .tag .t1 { font: 500 17px/1 "JetBrains Mono", monospace; letter-spacing: 2px; fill: var(--ink2); }
${sc} .stg .tag .t2 { font: 500 43px/1 var(--serif); }
${sc} .stg .tag .t3 { font: italic 500 29px/1 var(--serif); }
${sc} .stg .lab { font: 500 18px/1 "JetBrains Mono", monospace; letter-spacing: 3.4px; fill: var(--ink2); }
${sc} .who { position: absolute; font: var(--display-w) 50px/1 var(--display); color: var(--ink); white-space: nowrap; }
${sc} .ttl { position: absolute; left: 120px; top: 214px; font: var(--display-w) 64px/1 var(--display); color: var(--ink); white-space: nowrap; }
${sc} .sm { position: absolute; font: 500 17px/1.5 "JetBrains Mono", monospace; letter-spacing: 1.6px; color: var(--muted); white-space: nowrap; }
${sc} .board { position: absolute; box-sizing: border-box; background: var(--surface); border: 2.4px solid var(--ink); border-radius: 6px; box-shadow: inset 0 0 0 5px var(--surface), inset 0 0 0 6.2px var(--line); }
${sc} .board::before, ${sc} .board::after { content: ""; position: absolute; top: 50%; width: 7px; height: 7px; margin-top: -4px; border: 1.4px solid var(--ink2); border-radius: 50%; }
${sc} .board::before { left: 13px; } ${sc} .board::after { right: 13px; }
${sc} .board .hd { position: absolute; left: 0; right: 0; top: 17px; text-align: center; font: 500 15px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); white-space: nowrap; }
${sc} .board .cd { position: absolute; left: 0; right: 0; text-align: center; font: 500 34px/1 "JetBrains Mono", monospace; font-variant-ligatures: none; color: var(--ink); white-space: pre; }
`;

/**
 * The stage svg. o.first: svg behind everything; o.back: plate groups behind the blocks; o.mod: true for the machine and its arm;
 * o.under: svg after the groups, before the slips; o.slips: svg; o.over: svg on top.
 */
export function stage(ctx, id, o = {}) {
  const svg = ctx.plate("line");
  const g = (cls, inner, gid = "") => `<g class="${cls}"${gid ? ` id="${gid}"` : ""}>${inner}</g>`;
  return `<svg class="stg plate-svg" viewBox="0 0 1920 1080"><g transform="translate(${M.x} ${M.y})">
${o.first ?? ""}
${picks(svg, o.back ?? [...FLOOR, ...WIRED])}
${o.mod ? g("mod", picks(svg, MOD), `${id}-mod`) : ""}
${o.under ?? ""}
${o.slips ?? ""}
${o.mod ? g("armg", picks(svg, ["arm", "bars", "axle"]), `${id}-arm`) : ""}
${o.over ?? ""}
</g></svg>`;
}
/**
 * A paper tag on a string: the sentence that hangs where a lock should. Drawn around the point it
 * hangs from, (0, 0); len is the string, w and h the paper. lines: [class, y, text], y from the
 * paper's top. Placed with (x, y), and it swings about its own point (M.sway).
 */
export function tag(id, x, y, { w = 440, h = 170, len = 40, lines = [], more = "" } = {}) {
  const c = 26, t = len, e = t + 20;
  return `<g transform="translate(${x} ${y})"><g class="tag" id="${id}"><path pathLength="100" class="str" d="M-5,-2C-9,${t * 0.4} -5,${t * 0.8} -2,${e}M5,-2C10,${t * 0.45} 4,${t * 0.85} 2,${e}" stroke-width="1.8"/><path pathLength="100" d="M${-w / 2},${t + c}L${-w / 2 + c},${t}H${w / 2 - c}L${w / 2},${t + c}V${t + h}H${-w / 2}Z" stroke-width="2.4" fill="${SHEET}"/><path pathLength="100" class="in" d="M${-w / 2 + 7},${t + c + 3}L${-w / 2 + c + 3},${t + 7}H${w / 2 - c - 3}L${w / 2 - 7},${t + c + 3}V${t + h - 7}H${-w / 2 + 7}Z" stroke-width="1"/><circle pathLength="100" cx="0" cy="${e}" r="8" stroke-width="2" fill="${PAPER}"/><path pathLength="100" class="str" d="M-5,${e - 12}Q0,${e + 6} 5,${e - 12}" stroke-width="1.8"/>${lines.map(([cls, dy, text, i = ""]) => `<text x="0" y="${t + dy}" text-anchor="middle" class="${cls}"${i ? ` id="${i}"` : ""}>${text}</text>`).join("")}${more}</g></g>`;
}
/** The merge that joins the two blocks under it: a thin strap on top of four blocks. */
export const joined = (id, x) => {
  const y = G - 4 * BH - DY - 2;
  return `<g class="jn" id="${id}"><rect pathLength="100" x="${x + DX}" y="${y - 22}" width="${BW}" height="22" rx="2" stroke-width="2" fill="${SHEET}"/><text x="${x + DX + 14}" y="${y - 6}" class="wb">MERGED</text><text x="${x + DX + BW - 14}" y="${y - 6}" class="wb" text-anchor="end">66f365a</text></g>`;
};
/** Names under the two stacks. */
export const names = (x = { you: "YOUR COPY", team: "THE TEAM'S COPY" }) =>
  `${x.you ? `<text class="lab" x="${L + BW / 2}" y="${G + 34}" text-anchor="middle">${x.you}</text>` : ""}${x.team ? `<text class="lab" x="${R + BW / 2}" y="${G + 34}" text-anchor="middle">${x.team}</text>` : ""}`;

/** Names over the two ends of the wire, small, as they stay from 05 on. */
export const ends = (a = "CLAUDE ASKS", b = "CLAUDE CODE RUNS IT") =>
  `<text class="lab" x="${FROM}" y="${WIRE - 40}" text-anchor="middle">${a}</text><text class="lab" x="${TO}" y="${WIRE - 40}" text-anchor="middle">${b}</text>`;
/** A rubber stamp, drawn around (0, 0) and placed at (x, y). */
export const stamp = (id, x, y, text, w = 190) =>
  `<g transform="translate(${x} ${y}) rotate(-8)"><g class="stamp" id="${id}"><rect pathLength="100" x="${-w / 2}" y="-25" width="${w}" height="50" rx="6" stroke-width="3.4" fill="${SHEET}"/><rect pathLength="100" x="${-w / 2 + 5}" y="-20" width="${w - 10}" height="40" rx="3" stroke-width="1.2"/><text x="2" y="9" text-anchor="middle" class="st">${text}</text></g></g>`;

// ------------------------------------------------------------------ motion
// motion() is turned into text by the build and runs on its own, so act() packs the helpers and
// the geometry in with it. M.mv keeps each element's last state: calls for one element go in
// time order, and only the first one sets the state before it starts.
function kit(tl, S, T, k, seg, el, G) {
  const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
  const w = (x, n) => k.word(seg, x, n);
  const id = "#s" + seg.id;
  const was = new Map();
  const ZERO = { x: 0, y: 0, rotation: 0, scale: 1, scaleX: 1, scaleY: 1, opacity: 1 };
  /** Move one element from where it is to `to`, at `at`. */
  const mv = (e, at, to, dur = 0.5, ease = "power2.inOut", more = {}) => {
    if (Array.isArray(e)) { e.forEach((x) => mv(x, at, to, dur, ease, more)); return; }
    const st = was.get(e) ?? {}, first = {}, rest = {}, go = {};
    let fresh = false;
    for (const p in to) { if (!(p in st)) fresh = true; first[p] = p in st ? st[p] : ZERO[p] ?? 0; go[p] = to[p]; }
    tl.fromTo(e, { ...first, ...more }, { ...go, ...more, duration: Math.max(0.01, dur), ease, immediateRender: fresh && !Object.keys(to).some((p) => p in st) && !(to.opacity === 0) }, at);
    was.set(e, { ...st, ...to });
  };
  /** Put an element somewhere before the scene starts. */
  const set = (e, to, more = {}) => {
    if (Array.isArray(e)) { e.forEach((x) => set(x, to, more)); return; }
    tl.fromTo(e, { ...to, ...more }, { ...to, ...more, duration: 0.01, ease: "none" }, S);
    was.set(e, { ...(was.get(e) ?? {}), ...to });
  };
  /** Rise in, with the state kept, so that the same thing can be taken away later. */
  const rise = (e, at, y = 12, dur = 0.45) => { (Array.isArray(e) ? e : [e]).forEach((x) => { set(x, { opacity: 0, y }); mv(x, at, { opacity: 1, y: 0 }, dur, "power3.out"); }); };
  const show = (e, at, dur = 0.3) => { if (!was.get(e) && !Array.isArray(e)) set(e, { opacity: 0 }); mv(e, at, { opacity: 1 }, dur, "none"); };
  const hide = (e, at, dur = 0.3) => mv(e, at, { opacity: 0 }, dur, "none");
  /** A slip: at(x) puts it, go(t, x) moves it. x is the middle of the paper; its wheels roll. */
  const slip = (sel) => {
    const e = $(sel);
    return { e, put: (x, more = {}) => set(e, { x, ...more }), go: (at, x, dur = 0.9, ease = "power2.inOut") => mv(e, at, { x }, dur, ease), mv: (at, to, dur, ease) => mv(e, at, to, dur, ease) };
  };
  const arm = $(id + "-arm");
  const ORG = { svgOrigin: `${G.AXLE[0]} ${G.AXLE[1]}` };
  const OPEN = -98;
  const swing = { put: (deg) => set(arm, { rotation: deg }, ORG), open: (at, dur = 0.55) => mv(arm, at, { rotation: OPEN }, dur, "back.out(1.3)", ORG), shut: (at, dur = 0.45) => mv(arm, at, { rotation: 0 }, dur, "bounce.out", ORG), to: (at, deg, dur, ease) => mv(arm, at, { rotation: deg }, dur, ease, ORG) };
  /** Your block lands on the team's copy and Priya's is knocked off; on `gone` it is hollow. */
  const knock = (at, gone = at + 0.9) => {
    const mine = $(id + "-new"), hers = $(id + "-hers"), left = $(id + "-gone");
    mv(mine, at, { y: 0 }, 0.34, "power2.in"); mv(mine, at, { opacity: 1 }, 0.12, "none");
    mv(hers, at + 0.24, { x: -304 }, 0.46, "power2.out");
    mv(hers, at + 0.28, { y: 2 * G.BH }, 0.42, "power2.in");
    mv(hers, gone, { opacity: 0 }, 0.3, "none");
    show(left, gone, 0.3);
    count(gone, 0);
  };
  const count = (t, v, d = 0.35) => k.counter(t, seg.counter[0], v, d);
  /** The mod at work: its eye turns to (dx, dy), its wheel turns by deg. */
  const look = (at, dx, dy, dur = 0.3) => mv($(".mod .K-pupil"), at, { x: dx, y: dy }, dur, "power2.out");
  const turn = (at, deg, dur = 0.8) => mv($(".mod .K-gear"), at, { rotation: deg }, dur, "power1.inOut", { svgOrigin: `${G.CX + 54} ${248}` });
  /** A rubber stamp comes down. */
  const stampOn = (e, at) => { mv(e, at, { opacity: 1 }, 0.08, "none"); const o = { svgOrigin: "0 0", smoothOrigin: false }; tl.fromTo(e, { scale: 1.7, ...o }, { scale: 1, ...o, duration: 0.2, ease: "power3.in" }, at); };
  const stacks = () => { const mine = $(id + "-new"), gone = $(id + "-gone"); if (mine) set(mine, { y: -92, opacity: 0 }); if (gone) set(gone, { opacity: 0 }); const h = $(id + "-hers"); if (h) set(h, { x: 0, y: 0, opacity: 1 }); };
  /** A tag drops onto its hook and swings to rest; or is only set swinging (drop false). */
  const sway = (e, at, amp = 5, drop = false) => {
    const o = { svgOrigin: "0 0" };
    if (drop) { set(e, { opacity: 0, y: -70 }, o); mv(e, at, { opacity: 1 }, 0.12, "none", o); mv(e, at, { y: 0 }, 0.3, "power2.in", o); at += 0.28; }
    [[-amp, 0.22], [amp * 0.7, 0.4], [-amp * 0.42, 0.4], [amp * 0.2, 0.4], [0, 0.4]].reduce((t, [deg, d]) => { mv(e, t, { rotation: deg }, d, "sine.inOut", o); return t + d; }, at);
  };
  /** The bell: three swings and its sound. */
  const ring = (at) => {
    const b = [$(".K-bell"), $(".K-belld")], o = { svgOrigin: `${G.CX} ${134}` };
    [[14, 0.12], [-12, 0.2], [9, 0.2], [-6, 0.2], [0, 0.2]].reduce((t, [deg, d]) => { mv(b, t, { rotation: deg }, d, "sine.inOut", o); return t + d; }, at);
    const r = $(".K-ring");
    if (r) { set(r, { opacity: 0 }); mv(r, at + 0.06, { opacity: 1 }, 0.1, "none"); mv(r, at + 0.95, { opacity: 0 }, 0.5, "none"); }
  };
  const fig = () => tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.08);
  const gate = G.REST - G.SLIP.w / 2;
  return { $, $$, w, id, mv, set, rise, show, hide, slip, swing, knock, stacks, ring, fig, look, turn, count, stampOn, sway, gate, G, OPEN };
}
const src = (f) => { const s = f.toString().trim(); return /^(async\s+)?function\b|^\(|^[A-Za-z_$][\w$]*\s*=>/.test(s) ? s : `function ${s}`; };
export const act = (fn) => ({ toString: () => `function (tl, S, T, k, seg, el) { const M = (${src(kit)})(tl, S, T, k, seg, el, ${JSON.stringify(GEO)}); return (${src(fn)})(tl, S, T, k, seg, el, M); }` });

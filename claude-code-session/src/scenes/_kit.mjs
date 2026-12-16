// What the scenes of this film share: one mount for every plate, the dark window (its words are
// light), the notebook's lines (its words are ink), small labels, the lamp's light, and a few
// motions. A scene's motion is turned into text by the build, so it cannot import: `motion(fn)`
// puts the helpers (`kit`, below) in front of it and hands them over as the last argument, H.

import { BOOK, ROW } from "../../assets/plates/src/desk-geo.mjs";
import { NAME, SCREEN, TALK } from "./_lab.mjs";

// ---------------------------------------------------------------- places
// A plate is 1600x1000. Here it is mounted at 1.05, so that its x 0 to 1600 is the safe width and
// its y 108 to 745 lies between the figure line and the captions.
export const M = { s: 1.05, x: 120, y: 90, w: 1680, h: 1050 };
const r1 = (n) => Math.round(n * 10) / 10;
export const X = (x) => r1(M.x + x * M.s), Y = (y) => r1(M.y + y * M.s), Z = (d) => r1(d * M.s);
export const box = (x, y, w, h) => `left:${X(x)}px;top:${Y(y)}px;width:${Z(w)}px;height:${Z(h)}px`;
const mount = `left:${M.x}px;top:${M.y}px;width:${M.w}px;height:${M.h}px`;
export const pl = (ctx, id) => `<div class="pl" style="${mount}">${ctx.plate(id)}</div>`;
/** Own marks in the plate's units, over or under it. */
export const over = (items, cls = "") => `<svg class="ov ${cls}" style="${mount}" viewBox="0 0 1600 1000" fill="none">${items.join("")}</svg>`;
/** The same in screen pixels. */
export const overPx = (items, cls = "") => `<svg class="ov ${cls}" style="left:0;top:0;width:1920px;height:1080px" viewBox="0 0 1920 1080" fill="none">${items.join("")}</svg>`;
export const len = (svg, id = "", cls = "") => svg.replace(/<(path|line|circle|rect)\b/g, `<$1 pathLength="100"${id ? ` id="${id}"` : ""} class="${cls}"`);
export const stroke = (d, id = "", cls = "") => `<path pathLength="100"${id ? ` id="${id}"` : ""} class="${cls}" d="${d}"/>`;

// ---------------------------------------------------------------- look
export const css = (sc, { night = false } = {}) => {
  const glass = night ? "color-mix(in oklab, var(--surface) 88%, var(--ink))" : "var(--ink)";
  const glow = night ? "var(--ink)" : "var(--bg)";
  const g = (p) => `color-mix(in oklab, ${glow} ${p}%, ${glass})`;
  return `
${sc} { --glass: ${glass}; --glow: ${glow}; --dim: ${g(66)}; --glint: ${night ? "var(--link)" : `color-mix(in oklab, var(--link) 46%, ${glow})`}; }
${sc} .cam { position: absolute; inset: 0; transform-origin: 0 0; }
${sc} .pl, ${sc} .ov, ${sc} .beam { position: absolute; }
${sc} .ov, ${sc} .beam { overflow: visible; pointer-events: none; }
${sc} .ov path, ${sc} .ov line, ${sc} .ov circle, ${sc} .ov rect { stroke-dasharray: 100 110; stroke: var(--link); stroke-width: 3; stroke-linecap: round; stroke-linejoin: round; fill: none; }
${sc} .ov .ink { stroke: var(--ink); stroke-width: 2.4; }
${sc} .ov .thin { stroke: var(--ink2); stroke-width: 1.4; }
${sc} .plate-svg .K { color: var(--ink); }
${sc} .plate-svg .K-rays, ${sc} .plate-svg .K-rays0, ${sc} .plate-svg .K-rays1 { color: var(--link); }
${sc} .sheet { position: absolute; background: var(--surface); border-radius: 9px; }
${sc} .sheet.dim { background: ${night ? "color-mix(in oklab, var(--surface) 92%, var(--ink))" : "color-mix(in oklab, var(--bg) 90%, var(--ink))"}; }
${sc} .beam stop { stop-color: ${night ? "var(--link)" : "var(--surface)"}; }
${sc} .beam stop.hot { stop-color: ${night ? "var(--link)" : "color-mix(in oklab, var(--link) 34%, var(--surface))"}; }
${sc} .beam .bulb { fill: var(--link); }

${sc} .glass { position: absolute; background: var(--glass); color: var(--glow); border-radius: 12px; overflow: hidden; box-shadow: 0 2px 6px rgba(28,27,24,.12), 0 34px 60px -34px rgba(28,27,24,.6)${night ? ", inset 0 0 0 1.5px var(--line)" : ""}; transform-origin: 50% 50%; }
${sc} .glass .bar { position: relative; z-index: 2; background: var(--glass); display: flex; align-items: center; gap: 10px; height: 40px; padding: 0 18px; border-bottom: 1px solid ${g(24)}; }
${sc} .glass .bar i { width: 13px; height: 13px; border-radius: 50%; border: 1.6px solid ${g(70)}; flex: none; }
${sc} .glass .bar i.x { position: relative; }
${sc} .glass .bar i.x::after { content: ""; position: absolute; inset: 1px; border-radius: 50%; background: var(--glow); opacity: var(--hit, 0); }
${sc} .glass .bar span { margin-left: 12px; font: 500 16px/1 "JetBrains Mono", monospace; letter-spacing: 2px; color: ${g(74)}; white-space: nowrap; }
${sc} .glass .body { padding: 14px 20px 0 22px; font: 400 21px/30px "JetBrains Mono", monospace; font-variant-ligatures: none; }
${sc} .glass .ln { height: 30px; white-space: pre; color: ${g(78)}; }
${sc} .glass .ln.step { color: ${g(56)}; }
${sc} .glass .ln.ask, ${sc} .glass .ln.ask2, ${sc} .glass .ln.sh, ${sc} .glass .ln.say { color: var(--glow); }
${sc} .glass .ln b { font-weight: 400; color: var(--glint); }
${sc} .glass .ln.lit { color: ${night ? "var(--ink)" : "var(--surface)"}; font-weight: 500; text-shadow: 0 0 22px color-mix(in oklab, var(--glow) 75%, transparent), 0 0 7px color-mix(in oklab, var(--glow) 55%, transparent); }

${sc} .lab { position: absolute; width: 0; height: 0; font: 500 18px/24px "JetBrains Mono", monospace; letter-spacing: 2.4px; color: var(--ink2); z-index: 3; }
${sc} .lab > span { position: absolute; left: 0; top: 0; white-space: nowrap; }
${sc} .lab > .r { left: auto; right: 0; text-align: right; }
${sc} .lab > .c { transform: translateX(-50%); text-align: center; }
${sc} .lab.acc { color: var(--link); }
${sc} .lab.mut { color: var(--muted); }
${sc} .lab.say { font: italic var(--serif-w) 28px/34px var(--serif); letter-spacing: 0; color: var(--ink); }
${sc} .lab.big { font: var(--display-w) 112px/112px var(--display); letter-spacing: -0.01em; color: var(--ink); }
${sc} .lab.num { font: var(--display-w) 84px/74px var(--display); letter-spacing: 0; color: var(--ink); }

${sc} .row { position: absolute; height: ${Z(ROW.pitch)}px; line-height: ${Z(ROW.pitch)}px; white-space: pre; }
${sc} .row .no { display: inline-block; width: 34px; margin-right: 17px; text-align: right; font: 400 17px/1 "JetBrains Mono", monospace; color: var(--muted); letter-spacing: 0; }
${sc} .row .tx { font: italic var(--serif-w) 27px/1 var(--serif); color: var(--ink); }
${sc} .row.step .tx, ${sc} .row.got .tx { font: 400 20px/1 "JetBrains Mono", monospace; font-variant-ligatures: none; color: var(--ink2); }
${sc} .sname { position: absolute; display: flex; align-items: baseline; white-space: nowrap; font-family: "JetBrains Mono", monospace; color: var(--ink); }
${sc} .sname b { font-weight: 600; letter-spacing: 1px; }
${sc} .sname i { font-style: normal; font-weight: 400; color: var(--ink2); }
${sc} .question { position: absolute; left: 0; right: 0; top: 212px; text-align: center; font: var(--display-w) 142px/150px var(--display); letter-spacing: -0.01em; color: var(--ink); white-space: nowrap; }
${sc} .question span { display: inline-block; }
${sc} .ptr { position: absolute; left: 0; top: 0; width: 34px; height: 44px; overflow: visible; z-index: 9; }
${sc} .ptr path { fill: var(--bg); stroke: var(--ink); stroke-width: 2.2; stroke-linejoin: round; }
`;
};

// ---------------------------------------------------------------- words and things
export const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
export const q = (s) => esc(s).replace(/"/g, "&quot;");
/** The line box of a large word is taller than its ink: this tells the layout check that two boxes may meet. */
export const FREE = " data-layout-allow-overlap";
/** A label at a point of the plate. at: "l" from it, "c" around it, "r" up to it. */
export const labPx = (id, x, y, text, { at = "l", cls = "", free = false } = {}) => `<div class="lab ${cls}" id="${id}" style="left:${x}px;top:${y}px"${free ? FREE : ""}><span class="${at}"${free ? FREE : ""}>${text}</span></div>`;
export const lab = (id, x, y, text, o) => labPx(id, X(x), Y(y), text, o);
/** What a screen is, where a figure line would stand (frames without a figure number). */
export const tag = (a, b) => `<div class="fig"><span>${a}</span><i></i><span>${b}</span></div>`;
/** The question of the film: the same words in the same place at the start and at the end. */
export const question = (id) => `<div class="question" id="${id}-q"><span id="${id}-q0">What</span> <span id="${id}-q1">did you</span> <span id="${id}-q2">lose?</span></div>`;
/** The dark window. */
export const glass = (id, place, label, body) => `<div class="glass" id="${id}" style="${place}"><div class="bar"><i class="x"></i><i></i><i></i><span id="${id}-bar">${label}</span></div><div class="body">${body}</div></div>`;
/** The window's words when it was closed. Only the first `n` of them, if a scene wants fewer. */
export const screen = (p, n = SCREEN.length) => SCREEN.slice(0, n).map(([c, s], i) => `<div class="ln ${c}" id="${p}-w${i}">${c === "ask" ? `<b>❯</b> <span id="${p}-t${i}" data-text="${q(s)}">${esc(s)}</span>` : c === "ask2" ? `  <span id="${p}-t${i}" data-text="${q(s)}">${esc(s)}</span>` : `<span id="${p}-t${i}" data-text="${q(s)}">${esc(s)}</span>`}</div>`).join("");
/** Plain lines for a window: [class, text, id]; a text with an id can be typed. */
export const lines = (ls) => ls.map(([c, s, id]) => `<div class="ln ${c}"${id ? ` id="${id}-l"` : ""}>${c === "ask" ? "<b>❯</b> " : c === "sh" ? "<b>$</b> " : ""}<span${id ? ` id="${id}" data-text="${q(s)}"` : ""}>${esc(s)}</span></div>`).join("");
/** The notebook's lines, on the plate "desk". */
export const rowAt = (i) => `left:${X(ROW.x - 10)}px;top:${r1(Y(ROW.top + 9 + i * ROW.pitch) - Z(ROW.pitch) - 1)}px`;
export const rows = (p, from = 0, to = TALK.length) => TALK.slice(from, to).map(([n, c, s], j) => `<div class="row ${c}" id="${p}-r${j + from}" style="${rowAt(j + from)}"><span class="no">${n ?? ""}</span><span class="tx">${esc(s)}</span></div>`).join("");
/** The long name: its first eight signs large, the rest small. */
export const name = (id, x, y, { big = 46, small = 17, full = NAME, end = ".jsonl" } = {}) => `<div class="sname" id="${id}" style="left:${X(x)}px;top:${Y(y)}px;line-height:${big}px"><b id="${id}-a" style="font-size:${big}px">${full.slice(0, 8)}</b><i id="${id}-b" style="font-size:${small}px">${full.slice(8)}${end}</i></div>`;
export const bookName = (id) => name(id, BOOK.x + 84, BOOK.y + 28);
export const pointer = (id) => `<svg class="ptr" id="${id}" viewBox="0 0 34 44"><path d="M3 2L3 33L11 26L16.5 39L22.5 36.5L17 24L28 24Z"/></svg>`;
// which side of the line from a to b the point c is on, and whether two lines cross
const side = (a, b, c) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
const cross = (a, b, c, d) => side(a, b, c) * side(a, b, d) < 0 && side(c, d, a) * side(c, d, b) < 0;
/** The light of a lamp: from its mouth (objects.mjs) to the far corners, in the accent. The two
 *  edges of the light never cross: each starts at the lip of the lamp on its own side. */
export const beam = (id, mouth, far, { r = 860, a = 0.95, b = 0.7 } = {}) => {
  const lips = cross(mouth.a, far[0], far.at(-1), mouth.b) ? [mouth.b, mouth.a] : [mouth.a, mouth.b];
  const p = [lips[0], ...far, lips[1]].map(([x, y]) => `${r1(x)},${r1(y)}`).join(" "), [cx, cy] = mouth.bulb;
  return `<svg class="beam" id="${id}" style="${mount}" viewBox="0 0 1600 1000"><defs><radialGradient id="${id}-g" gradientUnits="userSpaceOnUse" cx="${r1(cx)}" cy="${r1(cy)}" r="${r}"><stop class="hot" offset="0" stop-opacity="${a}"/><stop class="hot" offset=".04" stop-opacity="${a}"/><stop offset=".3" stop-opacity="${r1((a * 0.5 + b * 0.5) * 100) / 100}"/><stop offset="1" stop-opacity="${b}"/></radialGradient></defs><polygon points="${p}" fill="url(#${id}-g)"/><circle class="bulb" cx="${r1(cx)}" cy="${r1(cy)}" r="${r1(mouth.r * 0.42)}"/></svg>`;
};

// ---------------------------------------------------------------- motion
function kit(tl, S, T, k, seg, el) {
  const all = (s) => (typeof s === "string" ? k.$$(s, el) : Array.isArray(s) ? s.flatMap(all) : s ? [s] : []);
  const need = (s) => { const e = all(s); if (!e.length) console.error(`Error: nothing is called ${s} in ${seg.id}`); return e; };
  const H = {
    all: need,
    one: (s) => need(s)[0],
    w: (x, n = 0) => k.word(seg, x, n),
    /** Opacity up or down. `again: true` when the same thing was faded before. */
    show: (s, t, d = 0.35, o = {}) => tl.fromTo(need(s), { opacity: o.from ?? 0 }, { opacity: o.to ?? 1, duration: d, ease: "none", stagger: o.each ?? 0, immediateRender: !o.again }, t),
    hide: (s, t, d = 0.3, o = {}) => tl.fromTo(need(s), { opacity: o.from ?? 1 }, { opacity: o.to ?? 0, duration: d, ease: "none", stagger: o.each ?? 0, immediateRender: false }, t),
    rise: (s, t, o = {}) => k.rise(need(s), t, o),
    draw: (s, t, d = 0.8, spread = 0.3) => need(s).forEach((g) => k.draw(g.children.length ? g : [g], t, d, spread)),
    /** Written from left to right, as a pen would. */
    write: (s, t, d = 0.3, each = 0) => tl.fromTo(need(s), { clipPath: "inset(-30% 100% -30% 0%)" }, { clipPath: "inset(-30% 0% -30% 0%)", duration: d, ease: "none", stagger: each }, t),
    type: (s, t, d) => need(s).forEach((e) => k.typeOn(e, t, d)),
    /** The lamp: its light, its short rays and its bulb, on or off. */
    lampOn: (s, t, o = {}) => H.show(s, t, 0.32, o),
    lampOff: (s, t) => H.hide(s, t, 0.22),
    /** The wheels of the check. They turn as the film's clock runs, so a cut never jumps. */
    /* `at`: they start again from this angle (what `turned` says they had come to). */
    turned: (t1, rest, rate = 46) => rate * t1 + (rate * rest) / 2.4,
    wheels: (names, c, t0, t1, rest = 0.9, { rate = 46, at } = {}) => need(names).forEach((g, i) => {
      const dir = i % 2 ? -1 : 1, o = `${c.x + (c.dx ?? 1) * 2 * c.r * i} ${c.y + (c.dy ?? 0) * 2 * c.r * i}`, a = dir * (at ?? rate * t0), b = a + dir * rate * (t1 - t0);
      tl.fromTo(g, { rotation: a, svgOrigin: o }, { rotation: b, svgOrigin: o, duration: t1 - t0, ease: "none", immediateRender: at === undefined }, t0);
      if (rest) tl.fromTo(g, { rotation: b, svgOrigin: o }, { rotation: b + (dir * rate * rest) / 2.4, svgOrigin: o, duration: rest, ease: "power2.out", immediateRender: false }, t1);
    }),
    /** A window shuts to a line and is gone; or opens from one. */
    shut: (s, t) => { const g = need(s); tl.fromTo(g, { scaleY: 1 }, { scaleY: 0.012, duration: 0.2, ease: "power3.in", immediateRender: false }, t); tl.fromTo(g, { scaleX: 1 }, { scaleX: 0, duration: 0.16, ease: "power2.in", immediateRender: false }, t + 0.2); },
    open: (s, t, again = false) => { const g = need(s); tl.fromTo(g, { scaleX: 0 }, { scaleX: 1, duration: 0.2, ease: "power2.out", immediateRender: !again }, t); tl.fromTo(g, { scaleY: 0.012 }, { scaleY: 1, duration: 0.28, ease: "power3.out", immediateRender: !again }, t + 0.16); },
    /** The pointer goes from a to b, in screen pixels, presses, and leaves. */
    point: (s, hit, t, d, a, b) => {
      const p = need(s);
      tl.fromTo(p, { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none" }, t);
      tl.fromTo(p, { x: a[0], y: a[1] }, { x: b[0], y: b[1], duration: d, ease: "power2.inOut" }, t);
      tl.fromTo(p, { scale: 1 }, { scale: 0.86, duration: 0.08, yoyo: true, repeat: 1, ease: "none" }, t + d + 0.04);
      tl.fromTo(need(hit), { "--hit": 0 }, { "--hit": 1, duration: 0.06, ease: "none" }, t + d + 0.04);
      tl.fromTo(p, { opacity: 1 }, { opacity: 0, duration: 0.25, ease: "none", immediateRender: false }, t + d + 0.45);
    },
  };
  return H;
}
export const motion = (fn) => ({ toString: () => `(tl, S, T, k, seg, el) => (${fn.toString()})(tl, S, T, k, seg, el, (${kit.toString()})(tl, S, T, k, seg, el))` });

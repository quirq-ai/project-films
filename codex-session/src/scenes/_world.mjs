// What the scenes of this film share. Left is always the words (the window, then the thread), and
// right is always the work (the clocks and friends.txt). This file holds the places, the look, the
// window, the thread with its slips, and the motions. The drawings are in assets/plates/src/art.mjs
// and the real words in _lab.mjs. Everything is in screen pixels (1920 x 1080).

import * as A from "../../assets/plates/src/art.mjs";
import { BAY, BOARD, COL, SHELF, TH, TH1, TH7, TH8, TRIO } from "../../assets/plates/src/places.mjs";
import { AGAIN, NOTES, WIN } from "./_lab.mjs";

export { A, BAY, BOARD, COL, SHELF, TH, TH1, TH7, TH8, TRIO };
export const r1 = (n) => Math.round(n * 10) / 10;
export const esc = A.esc;
export const q = (s) => esc(s).replace(/"/g, "&quot;");
/** Two boxes that are meant to meet (a word on a sheet, a ring around a word). */
export const FREE = " data-layout-allow-overlap";
/** Every drawn line needs a length of 100 to be drawn on. */
export const len = (s) => s.replace(/<(path|line|circle|ellipse|rect|polyline|polygon)\b(?![^>]*pathLength)/g, '<$1 pathLength="100"');

// ---------------------------------------------------------------- look
export const css = (sc) => `
${sc} .full { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; }
${sc} .art .F { fill: var(--surface); }
${sc} .art .I, ${sc} .art .hands { fill: var(--ink); }
${sc} .art .under { stroke: var(--bg); }
${sc} .art .mk { fill: var(--link); opacity: 0; }
${sc} .art .ringhalf .r0 { stroke: var(--bg); }
${sc} .art .ringhalf .r1 { stroke: var(--link); }
${sc} .art .ringhalf .r2 { stroke: color-mix(in oklab, var(--link) 35%, var(--surface)); }
${sc} .art mask path { stroke: #fff; }
${sc} .art .words, ${sc} .art .rows, ${sc} .art .L-lbl { color: var(--ink); }
${sc} .art .words .m { fill: var(--muted); }
${sc} .art .words .o { fill: var(--ink2); }
${sc} .art .bx { fill: color-mix(in oklab, var(--link) 15%, transparent); stroke: var(--link); stroke-width: 2; opacity: 0; }
${sc} .art .ac { stroke: var(--link); stroke-width: 3.4; stroke-linecap: round; stroke-linejoin: round; fill: none; }
${sc} .art .ik { stroke: var(--ink); stroke-width: 2.4; stroke-linecap: round; stroke-linejoin: round; fill: none; }
${sc} .art .th { stroke: var(--ink2); stroke-width: 1.4; stroke-linecap: round; stroke-linejoin: round; fill: none; }
${sc} .art .t0, ${sc} .art .t1, ${sc} .art .t2 { opacity: 0; }
${sc} .art .O-plan { color: var(--link); }
${sc} .art .gone { stroke: var(--ink2); stroke-width: 2; fill: none; }

${sc} .lab { position: absolute; font: 500 19px/26px "JetBrains Mono", monospace; letter-spacing: 2.4px; color: var(--ink2); white-space: nowrap; }
${sc} .lab.c { transform: translateX(-50%); text-align: center; }
${sc} .lab.r { transform: translateX(-100%); text-align: right; }
${sc} .lab.acc { color: var(--link); }
${sc} .lab.mut { color: var(--muted); }
${sc} .say { position: absolute; font: italic var(--serif-w) 34px/42px var(--serif); color: var(--ink); white-space: nowrap; }
${sc} .say.acc { color: var(--link); }
${sc} .ttl { position: absolute; font: var(--display-w) 76px/80px var(--display); letter-spacing: -0.005em; color: var(--ink); white-space: nowrap; }
${sc} .ttl.acc { color: var(--link); }
${sc} .place { position: absolute; top: 742px; width: 800px; text-align: center; font: var(--display-w) 80px/84px var(--display); letter-spacing: -0.005em; color: var(--ink); white-space: nowrap; }
${sc} .place.l { left: 125px; } ${sc} .place.r { left: 995px; }
${sc} .place.acc { color: var(--link); }
${sc} .q { position: absolute; left: 0; right: 0; top: 160px; text-align: center; font: var(--display-w) 124px/130px var(--display); letter-spacing: -0.01em; color: var(--ink); white-space: nowrap; }
${sc} .q span { display: inline-block; }

${sc} .win { position: absolute; left: 120px; top: 212px; width: 810px; border: 2px solid var(--ink); border-radius: 14px; background: var(--surface); box-shadow: 0 2px 6px rgba(28,27,24,.06), 0 40px 80px -34px rgba(28,27,24,.38); overflow: hidden; }
${sc} .win .bar { height: 46px; display: flex; align-items: center; gap: 11px; padding: 0 20px; border-bottom: 1.5px solid var(--line); }
${sc} .win .bar i { width: 12px; height: 12px; border-radius: 50%; border: 1.6px solid var(--ink2); flex: none; }
${sc} .win .bar span { margin-left: 14px; font: 500 16px/1 "JetBrains Mono", monospace; letter-spacing: 2.4px; color: var(--muted); white-space: nowrap; }
${sc} .ln { position: absolute; left: 28px; height: 32px; font: 400 22px/32px "JetBrains Mono", monospace; font-variant-ligatures: none; color: var(--ink); white-space: pre; }
${sc} .ln.m { color: var(--muted); } ${sc} .ln.o { color: var(--ink2); }
${sc} .ln.nm { font-weight: 600; }
${sc} .ln b { font-weight: 600; color: var(--link); }
${sc} .ln.f { font-size: 18px; color: var(--muted); }
${sc} .ln.f em { font-style: normal; font-weight: 600; color: var(--link); }
${sc} .hr { position: absolute; left: 26px; right: 26px; height: 1.5px; background: var(--ink2); opacity: .5; }
${sc} .cur { position: absolute; width: 12px; height: 26px; background: var(--link); }

${sc} .keyc { position: absolute; top: 722px; height: 72px; border: 2px solid var(--ink); border-radius: 12px; background: var(--surface); box-shadow: 0 6px 0 -1px var(--bg), 0 6px 0 1px var(--ink); display: grid; place-items: center; font: 500 25px/1 "JetBrains Mono", monospace; letter-spacing: 1px; color: var(--ink); }
${sc} .keyc u { position: absolute; inset: 0; border-radius: 10px; background: var(--link); opacity: 0; }
${sc} .keyc span { position: relative; }
`;

/** The hours that stand under the clocks when the scene begins, and those that are new (accent). */
export const hours = (sc, at, fresh = []) => at.map((k, i) => (k === null ? "" : `${sc} .art .t${i}-${k} { opacity: 1; }`)).join("\n") + fresh.map((t) => `\n${sc} .art .${t} { color: var(--link); }`).join("");
/** A line around one clock of the shelf. */
export const around = (cls, i = 2) => `<g class="${cls}"><ellipse class="ac" cx="${SHELF.cx[i]}" cy="478" rx="110" ry="125"/></g>`;

// ---------------------------------------------------------------- words on the page
export const lab = (id, x, y, t, cls = "", free = false) => `<div class="lab ${cls}" id="${id}" style="left:${x}px;top:${y}px"${free ? FREE : ""}>${t}</div>`;
export const say = (id, x, y, t, cls = "") => `<div class="say ${cls}" id="${id}" style="left:${x}px;top:${y}px">${t}</div>`;
export const ttl = (id, x, y, t, cls = "") => `<div class="ttl ${cls}" id="${id}" style="left:${x}px;top:${y}px">${t}</div>`;
/** Where a screen comes from, in frames without a figure number. */
export const tag = (a, b) => `<div class="fig"><span>${a}</span><i></i><span>${b}</span></div>`;
/** The question of the film, in the same place at the start and at the end. */
export const question = (p) => `<div class="q" id="${p}-q"><span id="${p}-q0">What</span> <span id="${p}-q1">goes</span> <span id="${p}-q2">back?</span></div>`;

// ---------------------------------------------------------------- drawings
/** A layer over the whole screen, drawn with the film's own things. */
export const art = (items, cls = "") => `<svg class="plate-svg art full ${cls}" viewBox="0 0 1920 1080" width="1920" height="1080" fill="none" stroke="currentColor">${len(items.flat(9).join(""))}</svg>`;
export const plate = (ctx, id) => `<div class="full">${ctx.plate(id, "art")}</div>`;
/** The same drawing without some of its things: O-<name> groups that are the plate's own children. */
export const without = (svg, names) => svg.split("\n").filter((l) => !names.some((n) => l.startsWith(`<g class="O O-${n}"`) || l.startsWith(`<g class="O O-${n} `))).join("\n");
/** Something that comes into being along a path (a new cord): the path is drawn on a mask. */
export const along = (id, d, inner, w = 34) => `<mask id="${id}" maskUnits="userSpaceOnUse" x="0" y="0" width="1920" height="1080"><path class="rv" d="${d}" stroke-width="${w}" stroke-linecap="round"/></mask><g mask="url(#${id})">${inner}</g>`;
/** Only some things of a drawing. */
export const only = (svg, names) => svg.split("\n").filter((l) => !l.startsWith('<g class="O O-') || names.some((n) => l.startsWith(`<g class="O O-${n}"`) || l.startsWith(`<g class="O O-${n} `))).join("\n");
export const pathOf = (pts) => pts.map(([x, y], i) => `${i ? "L" : "M"}${r1(x)},${r1(y)}`).join("");

// ---------------------------------------------------------------- the words on a slip
/** The words of one note, set on its slip. x0, y, h: the paper; side: where the hole is ("L": the
 *  slip hangs to the left of the cord, so its hole is on the right). */
function words(N, x0, y, h, side) {
  const big = h > 40, z = h > 48 ? h / 44 : 1, mono = big ? r1(21 * z) : 18, ser = big ? r1(27 * z) : 23, cw = mono * 0.6, base = y + h / 2 + mono * 0.35;
  const bx = side === "L" ? x0 + 24 : x0 + 72, tx = bx + 26; // on the right the ring needs its room
  const t = (x, s, o = {}) => A.text(x, base, s, { size: mono, ...o });
  const mark = (s) => t(bx, s, { weight: 600, cls: "m" });
  const times = (x, list, gap, c = "g", size = mono) => {
    let at = x;
    return list.map((s, i) => {
      const w = s.length * size * 0.6, g = `<g class="tm ${c}${i}"><rect class="bx" x="${r1(at - 7)}" y="${r1(y + 5)}" width="${r1(w + 14)}" height="${r1(h - 10)}" rx="5"/>${t(at, s, { size, weight: 500 })}</g>`;
      at += w + gap;
      return g;
    }).join("");
  };
  if (N.k === "you" || N.k === "say") return mark(N.k === "you" ? "›" : "•") + A.text(tx, y + h / 2 + ser * 0.31, N.t, { f: "serif-i", size: ser });
  if (N.k === "look") return mark("$") + t(tx, N.cmd) + times(tx + (N.cmd.length + 3) * cw, N.got, 22);
  if (N.k === "run") return mark("$") + `<g class="cmd"><rect class="bx" x="${r1(tx - 8)}" y="${r1(y + 5)}" width="${r1(N.cmd.length * cw + 16)}" height="${r1(h - 10)}" rx="5"/>${t(tx, N.cmd, { weight: 500 })}</g>`;
  const s2 = N.was && N.was.length > 2 ? mono - 2 * z : mono, c2 = s2 * 0.6, from = tx + (N.file.length + 2) * cw;
  if (N.add) return mark("±") + t(tx, N.file) + t(from + cw, N.add.map((a) => "+" + a).join(" "), { cls: "o" });
  const head = mark("±") + t(tx, N.file) + (N.what ? t(from, N.what, { cls: "o" }) : "");
  const gap = N.was.length > 2 ? 11 : 20, x1 = from + (N.what ? (N.what.length + 1) * cw + 6 : 0), w1 = N.was.reduce((a, b) => a + b.length * c2 + gap, 0), ax = x1 + w1 + 2, my = y + h / 2;
  return head + times(x1, N.was, gap, "w", s2) + `<path class="ik ar" d="M${r1(ax)} ${my}H${r1(ax + 26)}M${r1(ax + 18)} ${my - 6}L${r1(ax + 26)} ${my}L${r1(ax + 18)} ${my + 6}"/>` + times(ax + 42, N.now, gap, "a", s2);
}
/** Note n on its slip. L: which thread (places.mjs). far: written, but too far away to read. */
export function note(n, { L = TH, y, h = L.h, hx = L.x, w = L.w, side = "L", again = false, cls = "", far = false } = {}) {
  const N = (again && AGAIN[n]) || NOTES[n], x0 = side === "L" ? hx + 30 - w : hx - 30;
  const inner = far ? `<g class="L-det far" stroke="currentColor" stroke-width="1.5" stroke-linecap="round">${A.scrawl(side === "L" ? x0 + 26 : x0 + 62, y + h / 2 + 4, (w - 130) * (0.45 + 0.5 * ((n * 7) % 5) / 5), n)}</g>` : words(N, x0, y, h, side);
  return A.slip({ hx, y, h, w, side, seed: n + (again ? 40 : 0), cls: `n${n} ${cls}`, inner });
}
export const peg = (L = TH) => A.peg(L.x, L.top);
/** The thread down to the knot of the first turn, with the three notes of the packing list. */
export const trunk = (L = TH, o = {}) => [A.cord([[L.x, L.top + 40], [L.x, L.knot]], { name: "c0" }), [1, 2, 3].map((n, i) => note(n, { L, y: L.t1[i], h: L.h1, ...o }))];
/** The second turn: four notes and the cord's end, in a group that can swing from the knot. */
export const second = (L = TH, { cls = "loose", tail = L.tail, end = true, far = () => false } = {}) => `<g class="${cls}">${A.cord([[L.x, L.knot], [L.x, tail]], { name: "c1" })}${end ? A.fray(L.x, tail) : ""}${[4, 5, 6, 7].map((n, i) => note(n, { L, y: L.t2[i], far: far(n) })).join("")}</g>`;
export const knot1 = (L = TH) => A.knot(L.x, L.knot);
/** The ring that reads, drawn just under the peg: { far, near }. */
export const ring = (L = TH, label = "") => {
  const g = A.ring(L.x, L.top + 46);
  return label ? { far: g.far, near: g.near.replace(/<\/g>$/, `<g class="rl" stroke="none">${A.text(L.x + 92, L.top + 53, label, { size: 19, weight: 600, ls: 2.4 })}</g></g>`) } : g;
};
/** The new cord: from the knot to its own line of slips, on the other side. */
export const NEW = { pts: [...A.curve([TH.x + 12, TH.knot - 2], [TH.x + 40, TH.knot - 4], [TH.x2, TH.knot + 4], [TH.x2, TH.knot + 40], 18), [TH.x2, TH.end2]] };
export const newCord = (id) => along(id, pathOf(NEW.pts), A.cord(NEW.pts, { name: "c2" }));
export const tie = () => A.knot(TH.x + 17, TH.knot - 2, 0.74, { name: "tie" });
/** Note n on the new cord. */
export const right = (n, y, o = {}) => note(n, { y, hx: TH.x2, side: "R", ...o });

// ---------------------------------------------------------------- the window
export const WY = { name: 60, dir: 92, ask1: 138, d1: 170, say1: 202, ask2: 248, d2: 280, say2: 312, hr1: 360, box: 371, hr2: 414, foot: 426, h: 478 };
/** The window's lines. have: how much of the talk is in it ("", "1", "2"); typed: the box holds the
 *  message and not its own grey words; back: the line that says what was done; feet: more footers. */
export function win(p, { have = "2", typed = false, back = false, feet = [] } = {}) {
  const Y = WY, ln = (y, cls, html, id, free = false) => `<div class="ln ${cls}"${id ? ` id="${p}-${id}"` : ""}${free ? FREE : ""} style="top:${y}px">${html}</div>`;
  const spell = (id, t) => `<span id="${p}-${id}" data-text="${q(t)}">${esc(t)}</span>`;
  const out = [ln(Y.name, "nm", esc(WIN.name)), ln(Y.dir, "m", WIN.dir)];
  if (have !== "") out.push(ln(Y.ask1, "", `<b>›</b> ${spell("t1", WIN.ask1)}`, "ask1"), ln(Y.d1, "m", "  ...", "d1"), ln(Y.say1, "", `• ${esc(WIN.say1)}`, "say1"));
  out.push(`<div class="hr" style="top:${Y.hr1}px"></div><div class="hr" style="top:${Y.hr2}px"></div>`);
  out.push(ln(Y.box, "", `<b>›</b> <span id="${p}-empty" class="${typed ? "" : "t-muted"}">${esc(typed ? WIN.ask2 : WIN.empty)}</span>`, "box", true));
  out.push(`<div class="cur" id="${p}-cur" style="left:54px;top:${Y.box + 3}px"></div>`);
  if (have === "2") out.push(ln(Y.ask2, "", `<b>›</b> ${spell("t2", WIN.ask2)}`, "ask2", true), ln(Y.d2, "m", "  ...", "d2", true), ln(Y.say2, "", `• ${esc(WIN.say2)}`, "say2"));
  if (back) out.push(ln(Y.ask2, "o", "• Conversation reverted to this point. File changes are", "back0", true), ln(Y.ask2 + 31, "o", "  unchanged.", "back1", true));
  out.push(ln(Y.foot, "f", esc(WIN.foot), "foot", feet.length > 0), ...feet.map((t, i) => ln(Y.foot, "f", t, `foot${i + 1}`, true)));
  return `<div class="win" id="${p}-win" style="height:${Y.h}px"><div class="bar"><i></i><i></i><i></i><span>CODEX, IN A TERMINAL</span></div>${out.join("")}</div>`;
}

// ---------------------------------------------------------------- motion
// A scene's motion is turned into text by the build, so it cannot import anything. `motion(fn)`
// puts these helpers in front of it and hands them over as the last argument, H.
function kit(tl, S, T, k, seg, el) {
  const all = (s) => (typeof s === "string" ? k.$$(s, el) : Array.isArray(s) ? s.flatMap(all) : s ? [s] : []);
  const need = (s) => { const e = all(s); if (!e.length) console.error(`Error: nothing is called ${s} in ${seg.id}`); return e; };
  const SH = "path,line,circle,ellipse,rect,polyline,polygon";
  const H = {
    all: need,
    one: (s) => need(s)[0],
    w: (x, n = 0) => k.word(seg, x, n),
    /** Opacity up or down. `again` when the same thing was faded before. */
    show: (s, t, d = 0.35, o = {}) => tl.fromTo(need(s), { opacity: o.from ?? 0 }, { opacity: o.to ?? 1, duration: d, ease: "none", stagger: o.each ?? 0, immediateRender: !o.again }, t),
    hide: (s, t, d = 0.3, o = {}) => tl.fromTo(need(s), { opacity: o.from ?? 1 }, { opacity: o.to ?? 0, duration: d, ease: "none", stagger: o.each ?? 0, immediateRender: false }, t),
    rise: (s, t, o = {}) => k.rise(need(s), t, o),
    draw: (s, t, d = 0.7, spread = 0.2) => need(s).forEach((g) => k.draw(g.children.length ? g : [g], t, d, spread)),
    strike: (s, t, d = 0.4) => k.strike(need(s), t, d, 0),
    write: (s, t, d = 0.3, each = 0) => tl.fromTo(need(s), { clipPath: "inset(-30% 100% -30% 0%)" }, { clipPath: "inset(-30% 0% -30% 0%)", duration: d, ease: "none", stagger: each }, t),
    type: (s, t, d) => need(s).forEach((e) => k.typeOn(e, t, d)),
    /** A drawn thing engraves itself: its paper, its lines, its shade, then its ink and words. */
    engrave: (s, t, d = 0.9, o = {}) => need(s).forEach((g, i) => {
      const at = t + i * (o.each ?? 0), lines = (c) => k.$$(c, g).flatMap((e) => k.$$(SH, e)).filter((e) => !e.closest(".F"));
      const paper = k.$$(".F, .under", g), ink = k.$$(".I, .hands, .words, .rows, .L-lbl", g).filter((e) => !e.parentElement.closest(".words, .rows"));
      if (paper.length) tl.fromTo(paper, { opacity: 0 }, { opacity: 1, duration: d * 0.3, ease: "none" }, at);
      k.draw(lines(".L-con"), at, d * 0.6, d * 0.2, "power1.inOut");
      k.draw(lines(".L-main"), at, d * 0.62, d * 0.3);
      k.draw(lines(".L-det"), at + d * 0.3, d * 0.5, d * 0.25, "power1.out");
      if (ink.length) tl.fromTo(ink, { opacity: 0 }, { opacity: 1, duration: d * 0.35, ease: "none" }, at + d * 0.55);
    }),
    /** A new cord grows along its path. */
    grow: (s, t, d = 0.8, ease = "power2.inOut") => tl.fromTo(need(s), { strokeDashoffset: 101 }, { strokeDashoffset: 0, duration: d, ease }, t),
    /** The hands of clock n: set to an hour, or turned from one hour to another. */
    set: (n, h, t = S) => H.turn(n, h, h, t, 0.01, true),
    turn: (n, a, b, t, d = 0.9, first = false) => {
      const hh = need(`.h${n}`)[0], c = hh.parentElement.dataset.c, go = (e, f, g) => tl.fromTo(e, { rotation: f, svgOrigin: c }, { rotation: g, svgOrigin: c, duration: d, ease: "power2.inOut", immediateRender: first }, t);
      go(hh, a * 30, b * 30);
      go(need(`.m${n}`), 0, (b - a) * 360);
    },
    /** The cloth of clock n comes off, or falls over it. */
    lift: (s, t, o = {}) => need(s).forEach((g, i) => {
      const at = t + i * (o.each ?? 0);
      tl.fromTo(g, { y: 0, rotation: 0, transformOrigin: "50% 0%" }, { y: -150, rotation: i % 2 ? -7 : 7, duration: 0.5, ease: "power2.in", immediateRender: false }, at);
      tl.fromTo(g, { opacity: 1 }, { opacity: 0, duration: 0.2, ease: "none", immediateRender: false }, at + 0.28);
    }),
    drop: (s, t, o = {}) => need(s).forEach((g, i) => {
      const at = t + i * (o.each ?? 0);
      tl.fromTo(g, { opacity: 0 }, { opacity: 1, duration: 0.12, ease: "none" }, at);
      tl.fromTo(g, { y: -148, scaleY: 1.04, transformOrigin: "50% 100%" }, { y: 0, scaleY: 1, duration: 0.42, ease: "power2.in" }, at);
      tl.fromTo(g, { scaleY: 0.955, transformOrigin: "50% 100%" }, { scaleY: 1, duration: 0.4, ease: "elastic.out(1, 0.5)", immediateRender: false }, at + 0.42);
    }),
    /** A slip comes onto the thread from its free side; the cord goes in at its hole when it is there. */
    put: (s, t, o = {}) => need(s).forEach((g, i) => {
      const at = t + i * (o.each ?? 0), dir = o.dir ?? -1, front = k.$$(".O-front", g);
      tl.fromTo(g, { opacity: 0 }, { opacity: o.to ?? 1, duration: 0.16, ease: "none" }, at);
      tl.fromTo(g, { x: 90 * dir, y: -5 }, { x: 0, y: 0, duration: 0.42, ease: "power3.out" }, at);
      tl.fromTo(front, { opacity: 0 }, { opacity: 1, duration: 0.08, ease: "none" }, at + 0.3);
    }),
    /** A slip comes off the thread, the way it came. */
    off: (s, t, o = {}) => need(s).forEach((g, i) => {
      const at = t + i * (o.each ?? 0);
      tl.fromTo(k.$$(".O-front", g), { opacity: 1 }, { opacity: 0, duration: 0.06, ease: "none", immediateRender: false }, at);
      tl.fromTo(g, { x: 0, y: 0, rotation: 0, transformOrigin: "100% 50%" }, { x: o.x ?? -150, y: o.y ?? 26, rotation: -3.5, duration: o.d ?? 0.5, ease: "power2.in", immediateRender: false }, at);
      tl.fromTo(g, { opacity: 1 }, { opacity: 0, duration: (o.d ?? 0.5) * 0.5, ease: "none", immediateRender: false }, at + (o.d ?? 0.5) * 0.5);
    }),
    /** Something happened under the cloth. */
    jolt: (s, t, o = {}) => need(s).forEach((g, i) => {
      const at = t + i * (o.each ?? 0.09), turn = [0, -3.4, 2.6, -1.6, 0.8, 0];
      turn.slice(1).forEach((r, j) => tl.fromTo(g, { rotation: turn[j], y: j === 0 ? 0 : j === 1 ? -9 : 0, transformOrigin: "50% 100%" }, { rotation: r, y: j === 0 ? -9 : 0, duration: 0.09, ease: "sine.inOut", immediateRender: j === 0 }, at + j * 0.09));
    }),
    /** The hour written under clock i: number a goes (null: there was none), number b comes. */
    hour: (i, a, b, t, d = 0.16) => { if (a !== null) H.hide(`.t${i}-${a}`, t, d); if (b !== null) tl.fromTo(need(`.t${i}-${b}`), { opacity: 0 }, { opacity: 1, duration: d, ease: "none", immediateRender: false }, t + (a === null ? 0 : d)); },
    /** The ring goes to a point of the cord (dx, dy from where it is drawn). */
    ring: (a, b, t, d = 0.6, ease = "power2.inOut", first = false) => tl.fromTo(need(".ringhalf"), { x: a[0], y: a[1] }, { x: b[0], y: b[1], duration: d, ease, immediateRender: first }, t),
    /** The same through several points, at an even pace. */
    run: (pts, t, d) => {
      const L = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1])), sum = L.reduce((a, b) => a + b, 0) || 1;
      let at = t;
      L.forEach((l, i) => { const dd = (d * l) / sum; if (dd > 0) H.ring(pts[i], pts[i + 1], at, dd, i === L.length - 1 ? "power2.out" : i ? "none" : "power1.in"); at += dd; });
    },
    /** A loose thing swings from a point and comes to rest. */
    sway: (s, o, t, deg = 1.6, n = 4, d = 0.75) => { let a = 0; for (let i = 0; i < n; i++) { const b = i === n - 1 ? 0 : (i % 2 ? -1 : 1) * deg * Math.pow(0.62, i); tl.fromTo(need(s), { rotation: a, svgOrigin: o }, { rotation: b, svgOrigin: o, duration: d, ease: "sine.inOut", immediateRender: false }, t + i * d); a = b; } },
    /** A box or a ring lands on a word, and goes again. */
    box: (s, t, until) => { H.show(s, t, 0.2); if (until) H.hide(s, until, 0.25); },
    fig: (t = S + 0.1) => tl.fromTo(need(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }, t),
    end: () => seg.voStart + seg.vo.duration,
  };
  return H;
}
export const motion = (fn) => new Function("tl", "S", "T", "k", "seg", "el", `const H = (${kit.toString()})(tl, S, T, k, seg, el);\n(${fn.toString()})(tl, S, T, k, seg, el, H);`);

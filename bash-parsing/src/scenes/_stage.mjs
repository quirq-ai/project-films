// The stage every scene from 02 to 19 is played on: one typed line as 47 pieces of type, one reading
// glass over it, one iron frame round it, always in the same place (assets/plates/src/stage-geo.mjs).
// The line is the only thing that is read and the glass is the only thing that reads. The number on
// its carriage says which reading this is.
//
//   css:    `${stageCss("#s04")} ...`
//   html:   `${stage(ctx, "s04", { words: ["cp"] })} ... ${glass("s04", { n: 1 })}`   (the glass last)
//   motion: staged((tl, S, T, k, seg, el, G) => { G.start(0); G.read(2, t, 0.3); ... })
//
// staged() is needed because the engine turns `motion` into text: it puts the rig's text next to it.

import { LINE, CELL, CH, X0, TOP, MID, INNER, WORDS, MOUNT, left, right } from "../../assets/plates/src/stage-geo.mjs";

const R = 52, MAG = 2; // the glass: its radius, and how much it enlarges
// The line in five runs, so that a part of it can move: the inner command drops a level in 06 and
// 11, and the mended line opens by one piece on each side of the first $file in 18.
const RUNS = [["a", 0, 2, -1], ["b", 3, 7, 0], ["c", 8, 11, 1], ["i", INNER[0], INNER[1], 1], ["d", 25, 46, 1]];
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");

export const full = `left:${MOUNT.x}px;top:${MOUNT.y}px;width:${MOUNT.w}px;height:${MOUNT.h}px`;

export const stageCss = (r) => `
${r} .pw { position: absolute; ${full.replace(/;/g, "; ")}; }
${r} .plate-svg .F { fill: var(--bg); stroke: none; }
${r} .plate-chase .F, ${r} .plate-chase-49 .F { fill: color-mix(in oklab, var(--ink) 9%, var(--surface)); }
${r} .plate-chase .K-lock, ${r} .plate-chase-49 .K-lock { color: var(--link); }
${r} .plate-bench .L-lbl, ${r} .plate-bench-49 .L-lbl { color: var(--muted); }
${r} .strip { position: absolute; left: ${X0}px; top: ${TOP}px; width: ${CELL * 47}px; height: ${CH}px; }
${r} .run { position: absolute; left: 0; top: 0; }
${r} .c { position: absolute; top: 0; width: ${CELL}px; height: ${CH}px; border-radius: 2px; text-align: center; font: 500 41px/59px "JetBrains Mono", monospace; font-style: normal; color: var(--ink); background: linear-gradient(var(--surface) 57px, color-mix(in oklab, var(--ink) 13%, var(--surface)) 57px); box-shadow: inset 0 0 0 1px color-mix(in oklab, var(--ink) 34%, var(--bg)); }
${r} .c.sp { background: repeating-linear-gradient(-45deg, color-mix(in oklab, var(--ink) 26%, transparent) 0 1.3px, transparent 1.3px 6px), color-mix(in oklab, var(--ink) 4%, var(--bg)); }
${r} .c.sp b { position: absolute; inset: 0; border-radius: 2px; background: linear-gradient(var(--surface) 57px, color-mix(in oklab, var(--ink) 13%, var(--surface)) 57px); box-shadow: inset 0 0 0 1px color-mix(in oklab, var(--ink) 34%, var(--bg)); }
${r} .c.sp b::after { content: ""; position: absolute; left: 8px; right: 8px; bottom: 15px; height: 8px; border: 2.4px solid var(--link); border-top: 0; }
${r} .c.new { color: var(--link); }
${r} .ov { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; overflow: visible; fill: none; stroke-linecap: round; stroke-linejoin: round; }
${r} .ov path, ${r} .ov line, ${r} .ov rect, ${r} .ov circle { stroke-dasharray: 100 110; }
${r} .br { stroke: var(--ink); stroke-width: 2.4; }
${r} .wl { position: absolute; top: 390px; transform: translateX(-50%); font: italic var(--serif-w) 28px/1 var(--serif); color: var(--ink2); white-space: nowrap; }
${r} .patch { position: absolute; top: ${TOP + 7}px; height: ${CH - 14}px; box-sizing: border-box; display: flex; align-items: center; justify-content: center; gap: 0; background: var(--surface); border: 2.4px solid var(--link); border-radius: 4px; color: var(--link); font: 600 22px/1 "JetBrains Mono", monospace; white-space: pre; box-shadow: 0 10px 18px -10px rgba(28,27,24,.5); }
${r} .glass { position: absolute; left: 0; top: 0; width: 0; height: 0; }
${r} .glass .rod { position: absolute; left: -3px; top: 236px; width: 6px; height: ${MID - R - 236 + 4}px; background: var(--link); transform-origin: 50% 0; }
${r} .glass .car { position: absolute; left: -40px; top: 200px; width: 80px; height: 44px; overflow: visible; }
${r} .glass .car rect { fill: var(--bg); stroke: var(--link); stroke-width: 3; }
${r} .glass .car circle { fill: var(--bg); stroke: var(--link); stroke-width: 2; }
${r} .glass .no { position: absolute; left: -30px; top: 211px; width: 60px; text-align: center; font: 600 22px/24px "JetBrains Mono", monospace; color: var(--link); }
${r} .lens { position: absolute; left: ${-R}px; top: ${MID - R}px; width: ${R * 2}px; height: ${R * 2}px; border-radius: 50%; overflow: hidden; background: var(--surface); box-shadow: 0 22px 40px -14px rgba(28,27,24,.45); }
${r} .lens .lin { position: absolute; inset: 0; -webkit-mask-image: linear-gradient(90deg, transparent 5%, #000 25%, #000 75%, transparent 95%); mask-image: linear-gradient(90deg, transparent 5%, #000 25%, #000 75%, transparent 95%); }
${r} .lens .pair { position: absolute; inset: 0; background: var(--surface); text-align: center; font: 600 58px/${R * 2 - 6}px "JetBrains Mono", monospace; font-variant-ligatures: none; letter-spacing: -2px; color: var(--ink); opacity: 0; }
${r} .lens .pair.hot { color: var(--link); } ${r} .lens .pair.long { font-size: 37px; letter-spacing: 0; }
${r} .mag { position: absolute; left: 0; top: 0; width: 0; height: ${R * 2}px; }
${r} .mag .mrun { position: absolute; left: 0; top: 0; }
${r} .mag i { position: absolute; top: 0; width: ${CELL * MAG}px; height: ${R * 2}px; text-align: center; font: 600 80px/${R * 2 - 4}px "JetBrains Mono", monospace; font-style: normal; color: var(--ink); border-right: 1px solid var(--line); box-sizing: border-box; }
${r} .mag i.sp { background: repeating-linear-gradient(-45deg, var(--line) 0 2px, transparent 2px 11px); font: italic var(--serif-w) 25px/${R * 2 + 4}px var(--serif); color: var(--link); }
${r} .mag i.hot { color: var(--link); }
${r} .ring { position: absolute; left: -70px; top: ${MID - 70}px; width: 140px; height: 140px; overflow: visible; fill: none; }
${r} .ring .o { stroke: var(--link); stroke-width: 6; }
${r} .ring .n { stroke: var(--link); stroke-width: 1.4; }
${r} .ring .g { stroke: var(--ink); stroke-width: 2; opacity: .28; stroke-linecap: round; }
`;

/** Where a piece of type stands: its left edge, in the line as typed or (open) in the mended one. */
export const at = (i, open) => left(i) + (open ? (i <= 2 ? -CELL : i >= 8 ? CELL : 0) : 0);

const cells = (p, o) => {
  const soft = new Set(o.soft ?? []); // spaces that already count as characters
  const run = ([key, a, b, side]) => {
    let s = "";
    for (let i = a; i <= b; i++) {
      const ch = LINE[i], x = left(i) - X0;
      s += ch === " "
        ? `<i class="c sp" id="${p}-c${i}" style="left:${x}px"><b id="${p}-t${i}"${soft.has(i) ? "" : ' style="opacity:0"'}></b></i>`
        : `<i class="c" id="${p}-c${i}" style="left:${x}px">${esc(ch)}</i>`;
    }
    return `<div class="run" id="${p}-run-${key}"${o.open ? ` style="left:${side * CELL}px"` : ""}>${s}</div>`;
  };
  const q = (key, i) => (o.open || o.opens ? `<i class="c new" id="${p}-${key}" style="left:${left(i) - X0}px">&quot;</i>` : "");
  return `<div class="strip" id="${p}-strip" data-layout-allow-overlap>${q("qa", 2)}${q("qb", 8)}${RUNS.map(run).join("")}</div>`;
};

/** Bench, line, frame and brackets. o.words: the words that carry a bracket. o.frame: a frame round
 *  the line. o.labels: { word: text } under a bracket. o.patch: [key, first, last, text, size]. */
export function stage(ctx, p, o = {}) {
  const brs = (o.words ?? []).map((w) => {
    const [a, b] = WORDS[w], x0 = at(a, o.open) + 4, x1 = at(b, o.open) + CELL - 4;
    return `<path class="br" id="${p}-br-${w}" pathLength="100" d="M${x0} 372V383H${x1}V372"/>`;
  }).join("");
  const labels = Object.entries(o.labels ?? {}).map(([w, t]) => {
    const [a, b] = WORDS[w];
    return `<div class="wl" id="${p}-wl-${w}" style="left:${(at(a, o.open) + at(b, o.open) + CELL) / 2}px">${t}</div>`;
  }).join("");
  const frame = o.frame ? `<div class="pw" id="${p}-chase">${ctx.plate(o.open ? "chase-49" : "chase")}</div>` : "";
  const patches = (o.patch ?? []).map(([key, a, b, text, size, id]) =>
    `<div class="patch" id="${p}-patch-${key}" data-layout-allow-overlap style="left:${at(a, o.open) + 3}px;width:${at(b, o.open) + CELL - at(a, o.open) - 6}px;font-size:${size}px">${text}</div>`).join("");
  const bench = (id, plate) => `<div class="pw" id="${p}-${id}">${ctx.plate(plate)}</div>`;
  return `${bench("bench", o.open ? "bench-49" : "bench")}${o.opens ? bench("bench2", "bench-49") : ""}${cells(p, o)}${frame}<svg class="ov" id="${p}-brs">${brs}</svg>${labels}${patches}`;
}

/** The reading glass. o.n: which reading (1 or 2). o.pairs: [place, text] for a place between two
 *  pieces of type, where the glass shows both (or the whole word) and not two halves. */
export function glass(p, o = {}) {
  const hot = o.n === 2 ? /\$/ : /["&()$]/;
  const only2 = o.n !== 2; // in the first reading a $ matters only before a bracket
  const run = ([key, a, b, side]) => {
    let s = "";
    for (let i = a; i <= b; i++) {
      const ch = LINE[i], x = (left(i) - X0) * MAG;
      const h = hot.test(ch) && !(only2 && ch === "$" && LINE[i + 1] !== "(");
      s += ch === " " ? `<i class="sp" style="left:${x}px">space</i>` : `<i${h ? ' class="hot"' : ""} style="left:${x}px">${esc(ch)}</i>`;
    }
    return `<div class="mrun" id="${p}-mrun-${key}"${o.open ? ` style="left:${side * CELL * MAG}px"` : ""}>${s}</div>`;
  };
  const q = (key, i) => (o.open || o.opens ? `<i class="hot" id="${p}-m${key}" style="left:${(left(i) - X0) * MAG}px">&quot;</i>` : "");
  const pairs = (o.pairs ?? []).map(([i, t]) => `<div class="pair${hot.test(t) ? " hot" : ""}${t.length > 2 ? " long" : ""}" id="${p}-pair${Math.floor(i)}">${esc(t)}</div>`).join("");
  return `<div class="glass" id="${p}-glass" data-layout-ignore><div class="rod" id="${p}-rod"></div>
<svg class="car" viewBox="-40 200 80 44"><rect x="-27" y="207" width="54" height="30" rx="6"/></svg><div class="no" id="${p}-no">${o.n ?? 1}</div>
<div class="drop" id="${p}-drop"><div class="lens"><div class="lin"><div class="mag" id="${p}-mag">${q("qa", 2)}${q("qb", 8)}${RUNS.map(run).join("")}</div></div>${pairs}</div>
<svg class="ring" viewBox="-70 -70 140 140"><circle class="o" r="${R + 1}"/><circle class="n" r="${R + 8}"/><path class="g" d="M-34 -22A40 40 0 0 1 -14 -38"/></svg></div></div>`;
}

// ------------------------------------------------------------------ the rig (runs in the browser)
// Its numbers are the ones above; it is turned into text, so it cannot reach them.
function rig(tl, S, T, k, seg, el) {
  const C = 34, X0 = 161, M = 2, R = 52;
  const p = "#s" + seg.id + "-";
  const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
  const own = (s) => $(p + s);
  let open = false, gx = 0, pair = null;
  // a whole number is the middle of that piece of type; 10.5 is between two
  const x = (i) => X0 + i * C + C / 2 + (open ? (i <= 2 ? -C : i >= 8 ? C : 0) : 0);
  const mx = (g) => R - (g - X0) * M;
  const both = (i, t) => { pair = i % 1 ? own("pair" + Math.floor(i)) : null; if (pair) tl.fromTo(pair, { opacity: 0 }, { opacity: 1, duration: 0.12, ease: "none" }, t); };
  const single = (t) => { if (pair) tl.fromTo(pair, { opacity: 1 }, { opacity: 0, duration: 0.1, ease: "none", immediateRender: false }, t); pair = null; };
  // The engine's kit, with one change: a plate's filled shapes hide what is behind them, and a pale
  // shape must not stand there before its lines are drawn. They come in with the lines.
  const kit = Object.create(k);
  kit.drawPlate = (plate, t, dur, o) => {
    k.drawPlate(plate, t, dur, o);
    const fills = plate ? plate.querySelectorAll(".F") : [];
    if (fills.length) tl.fromTo(fills, { opacity: 0 }, { opacity: 1, duration: 0.45, ease: "none" }, Math.max(S, t + 0.45));
  };
  const G = {
    $, $$, own, kit,
    w: (word, n) => k.word(seg, word, n),
    /** Everything in the scene that was there before it stays put: only the glass starts here. */
    start(i, o = {}) {
      open = !!o.open;
      gx = x(i);
      tl.fromTo(own("glass"), { x: gx, opacity: o.hidden ? 0 : 1 }, { x: gx, opacity: o.hidden ? 0 : 1, duration: 0.01, ease: "none" }, S);
      tl.fromTo(own("mag"), { x: mx(gx) }, { x: mx(gx), duration: 0.01, ease: "none" }, S);
    },
    /** The glass slides to a piece of type. */
    go(i, t, dur = 0.6, ease = "power2.inOut") {
      const to = x(i);
      single(t + dur * 0.15);
      both(i, t + dur * 0.75);
      tl.fromTo(own("glass"), { x: gx }, { x: to, duration: dur, ease, immediateRender: false }, t);
      tl.fromTo(own("mag"), { x: mx(gx) }, { x: mx(to), duration: dur, ease, immediateRender: false }, t);
      gx = to;
    },
    /** ... one piece at a time: it arrives on piece i of the run at t + (n - 1) * per + 0.7 * per. */
    read(from, to, t, per) {
      for (let i = from, n = 0; i <= to; i++, n++) G.go(i, t + n * per, per * 0.72, "power2.inOut");
      return (i) => t + (i - from) * per + per * 0.72;
    },
    /** It starts again at the left: out at one place, in at another, with another number. */
    again(i, t, n) {
      const to = x(i);
      single(t + 0.22);
      both(i, t + 0.25);
      tl.fromTo(own("glass"), { opacity: 1 }, { opacity: 0, duration: 0.22, ease: "none", immediateRender: false }, t);
      tl.fromTo(own("glass"), { x: gx }, { x: to, duration: 0.02, ease: "none", immediateRender: false }, t + 0.24);
      tl.fromTo(own("mag"), { x: mx(gx) }, { x: mx(to), duration: 0.02, ease: "none", immediateRender: false }, t + 0.24);
      if (n !== undefined) {
        const no = own("no"), o = { v: 0 }, was = no.textContent;
        tl.fromTo(o, { v: 0 }, { v: 1, duration: 0.02, ease: "none", onUpdate: () => (no.textContent = o.v > 0.5 ? n : was) }, t + 0.24);
      }
      tl.fromTo(own("glass"), { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "none", immediateRender: false }, t + 0.28);
      gx = to;
    },
    show(t, dur = 0.3) { tl.fromTo(own("glass"), { opacity: 0 }, { opacity: 1, duration: dur, ease: "none", immediateRender: false }, t); },
    hide(t, dur = 0.3) { tl.fromTo(own("glass"), { opacity: 1 }, { opacity: 0, duration: dur, ease: "none", immediateRender: false }, t); },
    /** Down to the level of the command inside, or back up. */
    level(y0, y1, t, dur = 0.6, ease = "power3.inOut") {
      const h = 32; // the rod's own length
      tl.fromTo(own("drop"), { y: y0 }, { y: y1, duration: dur, ease, immediateRender: false }, t);
      tl.fromTo(own("rod"), { scaleY: (h + y0) / h }, { scaleY: (h + y1) / h, duration: dur, ease, immediateRender: false }, t);
    },
    /** A bracket closes under a word, and its label comes in. */
    bracket(w, t, dur = 0.45) {
      k.draw([own("br-" + w)], t, dur, 0, "power2.out");
      if (own("wl-" + w)) tl.fromTo(own("wl-" + w), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, t + dur * 0.5);
    },
    /** A space becomes a character like any other. */
    soft(i, t, dur = 0.3) { tl.fromTo(own("t" + i), { opacity: 0 }, { opacity: 1, duration: dur, ease: "none" }, t); },
    /** A value is pasted over the words that asked for it. */
    patch(key, t) { tl.fromTo(own("patch-" + key), { opacity: 0, y: 26, scale: 0.94 }, { opacity: 1, y: 0, scale: 1, duration: 0.45, ease: "power3.out" }, t); },
    /** The line opens by one piece on each side of $file, and two quote marks come in. */
    openUp(t, dur = 0.5) {
      for (const [key, d] of [["a", -1], ["c", 1], ["i", 1], ["d", 1]]) {
        tl.fromTo(own("run-" + key), { x: 0 }, { x: d * C, duration: dur, ease: "power3.inOut" }, t);
        tl.fromTo(own("mrun-" + key), { x: 0 }, { x: d * C * M, duration: dur, ease: "power3.inOut" }, t);
      }
      tl.fromTo(own("bench2"), { opacity: 0 }, { opacity: 1, duration: dur * 0.6, ease: "none" }, t + dur * 0.1);
      tl.fromTo(own("bench"), { opacity: 1 }, { opacity: 0, duration: dur * 0.5, ease: "none" }, t + dur * 0.4);
      open = true;
    },
    /** The iron frame closes round the line and locks. */
    frame(t, dur = 0.9) {
      const svg = own("chase").querySelector(".plate-svg");
      tl.fromTo(own("chase"), { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "none" }, t);
      k.draw(Array.from(svg.querySelectorAll(".L-main > *, .L-det > *")), t, dur * 0.7, dur * 0.3);
      tl.fromTo(svg.querySelector(".K-lock"), { opacity: 0, y: -7 }, { opacity: 1, y: 0, duration: 0.25, ease: "back.out(2)" }, t + dur);
    },
    /** The scene's own heading line. */
    fig(t = S + 0.05) { tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }, t); },
    in(sel, t, o = {}) { k.rise(typeof sel === "string" ? $(sel) : sel, t, { y: o.y ?? 16, dur: o.dur ?? 0.5, ...o }); },
  };
  return G;
}

/** A scene's motion with the rig beside it, as one piece of text for the engine. */
export function staged(fn) {
  const src = `function motion(tl, S, T, k, seg, el) { const G = (${rig.toString()})(tl, S, T, k, seg, el); return (${fn.toString()})(tl, S, T, G.kit, seg, el, G); }`;
  const f = function motion() {};
  f.toString = () => src;
  return f;
}

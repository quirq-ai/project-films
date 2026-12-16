// 15 · Every step of one real program, a dot each (lab/out.txt, step 7): 14,488 of them, sorted
// by what holds them. First the ones that can fail, from the last frame; then the ones that read
// or write memory; then the rest. A chain runs along the top as far as the steps that had no
// choice go: three quarters of the way. The last quarter bobs.

import fs from "node:fs";
import { act, chain, layer, worldCss } from "./_world.mjs";

const LAB = fs.readFileSync(new URL("../../lab/out.txt", import.meta.url), "utf8");
const num = (v) => v.toLocaleString("en-US");
const ALL = 14488, HELD = 10772;
const BANDS = [["fail", "can fail", 2604], ["mem", "read or write memory", 4360], ["test", "test or return", 2693], ["call", "call", 991], ["own", "V8's own check", 124], ["free", "free to move", 3716]];
for (const v of [ALL, HELD, ...BANDS.map((b) => b[2])]) if (!LAB.includes(num(v)) && !LAB.includes(` ${v} `)) throw new Error(`not in lab/out.txt: ${v}`);
if (BANDS.reduce((s, b) => s + b[2], 0) !== ALL || BANDS.slice(0, 5).reduce((s, b) => s + b[2], 0) !== HELD) throw new Error("the bands do not add up");

const ROWS = 60, D = 7, X = 110, Y = 324, cols = Math.ceil(ALL / ROWS);
/** The dots from s to e, column by column, as rectangles of whole dots. */
const cells = (s, e, step = 999) => {
  const out = [];
  for (let i = s; i < e; ) {
    const c = Math.floor(i / ROWS), r = i % ROWS;
    if (r || e - i < ROWS) { const m = Math.min(ROWS - r, e - i); out.push([c, r, 1, m]); i += m; }
    else { const f = Math.min(step, Math.floor((e - i) / ROWS)); out.push([c, 0, f, ROWS]); i += f * ROWS; }
  }
  if (out.reduce((s2, [, , w, h]) => s2 + w * h, 0) !== e - s) throw new Error("dots lost");
  return out;
};
let at = 0;
const bands = BANDS.map(([id, name, n]) => { const b = { id, name, n, s: at, e: at + n }; at += n; b.c0 = Math.floor(b.s / ROWS); b.c1 = Math.floor((b.e - 1) / ROWS); b.x0 = X + (b.s / ROWS) * D; b.x1 = X + (b.e / ROWS) * D; return b; });
const rects = (list, cls, c0 = 0) => list.map(([c, r, w, h], i) => `<i class="${cls}" data-i="${i}" style="left:${(c - c0) * D}px;top:${r * D}px;width:${w * D}px;height:${h * D}px"></i>`).join("");
const [a, b] = [X + 8, bands[4].x1 - 8], rail = chain("s15-k", [[a, 298], [a + (b - a) / 3, 298], [a + ((b - a) * 2) / 3, 298], [b, 298]]);

export default {
  id: "15",
  css: `${worldCss("#s15")}
#s15 .fld { position: absolute; top: ${Y}px; height: ${ROWS * D}px; }
#s15 .fld i { position: absolute; display: block; }
#s15 .on { background: radial-gradient(circle at 3.5px 3.5px, var(--ink) 2.1px, transparent 2.7px) 0 0 / ${D}px ${D}px; }
#s15 #s15-f-mem .on, #s15 #s15-f-call .on { opacity: .7; }
#s15 #s15-k .cs { display: none; }
#s15 .off { background: radial-gradient(circle at 3.5px 3.5px, color-mix(in oklab, var(--ink) 34%, var(--bg)) 1.5px, transparent 2.1px) 0 0 / ${D}px ${D}px; }
#s15 .lab { position: absolute; top: ${Y + ROWS * D + 18}px; white-space: nowrap; }
#s15 .lab b { display: block; font: var(--display-w) 48px/1 var(--display); color: var(--ink); }
#s15 .lab span { display: block; margin-top: 4px; font: italic var(--serif-w) 29px/1.1 var(--serif); color: var(--ink); }
#s15 .lab::before { content: ""; position: absolute; left: -10px; top: -8px; height: 84px; width: 2px; background: var(--ink); opacity: .55; }
#s15 .lab.r { text-align: right; }
#s15 .lab.r::before { left: auto; right: -10px; }
#s15 .prog { position: absolute; left: 640px; top: 220px; font: italic var(--serif-w) 38px/1 var(--serif); color: var(--ink); white-space: nowrap; }
#s15 .sum { position: absolute; right: 110px; top: 206px; font: var(--display-w) 58px/1.08 var(--display); color: var(--ink); white-space: nowrap; }
#s15 .sm { left: 120px; top: 854px; }`,
  html(ctx) {
    const free = bands[5];
    return `${ctx.fig(13, "LOCAL RUN · ONE REAL PROGRAM IN V8 13.6, NODE 24.21 · EVERY DOT IS A STEP")}
<div class="hd" id="s15-hd">Steps with no choice</div>
<div class="prog" id="s15-prog">in Prettier, formatting the code of GSAP</div>
<div class="sum" id="s15-sum">${num(HELD)} of ${num(ALL)}</div>
<div class="fld" id="s15-base" style="left:${X}px;width:${cols * D}px">${rects(cells(0, HELD), "off")}<span id="s15-free">${rects(cells(free.s, free.e, 6), "off")}</span></div>
${bands.slice(0, 5).map((b) => `<div class="fld" id="s15-f-${b.id}" style="left:${X + b.c0 * D}px;width:${(b.c1 - b.c0 + 1) * D}px">${rects(cells(b.s, b.e), "on", b.c0)}</div>`).join("")}
${layer(rail)}
${bands.map((b) => `<div class="lab${b.id === "free" ? " r" : ""}" id="s15-l-${b.id}" style="${b.id === "free" ? `right:${1920 - X - cols * D + 10}px` : `left:${(b.x0 + 12).toFixed(1)}px`}"><b>${num(b.n)}</b><span>${b.name}</span></div>`).join("")}
<div class="sm" id="s15-sm">HELD: ON V8'S CONTROL OR EFFECT LINES. THREE SMALLER PROGRAMS: 60 TO 73%.</div>`;
  },
  motion: act((tl, S, T, k, seg, el, h) => {
    const { $, $$, w } = h;
    const LAB = "STEPS WITH NO CHOICE";
    // the chain along the top grows with the bands
    const lk = $$("#s15-k .lk"), part = (n0, n1, at, dur) => { const q = lk.slice(Math.round((lk.length * n0) / 10772), Math.round((lk.length * n1) / 10772)); tl.fromTo(q, { opacity: 0 }, { opacity: 1, duration: 0.05, ease: "none", stagger: dur / q.length }, at); };
    const fill = (id, at, dur) => {
      tl.fromTo($("#s15-f-" + id), { clipPath: "inset(0% 100% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: dur, ease: "none" }, at);
      k.rise($("#s15-l-" + id), at + 0.05, { y: 10, dur: 0.4 });
    };
    k.counter(S, LAB, 0, 0.1);
    k.rise($("#s15-hd"), S + 0.02, { y: 14, dur: 0.45 });
    tl.fromTo($("#s15-base"), { clipPath: "inset(-4% 100% -4% 0%)" }, { clipPath: "inset(-4% 0% -4% 0%)", duration: 0.9, ease: "power2.inOut" }, S);
    // the free ones are never still
    $$("#s15-free i").forEach((e, i) => { const half = 1.7, n = Math.ceil(T / half) + 1; tl.fromTo(e, { y: -5 }, { y: 5, duration: half, ease: "sine.inOut", repeat: n, yoyo: true }, S - (i * 0.42) % 1.7); });
    // the ones that can fail, from the frame before
    const a = S + 0.35;
    fill("fail", a, 0.6);
    part(0, 2604, a, 0.6);
    k.counter(a + 0.1, LAB, 2604, 0.6);
    // the ones that read or write memory
    const b = w("reads") - 0.1, db = w("memory") + 0.25 - b;
    fill("mem", b, db);
    part(2604, 6964, b, db);
    k.counter(b + 0.2, LAB, 6964, db);
    // whose steps these are
    k.rise($("#s15-prog"), w("real") - 0.1, { y: 10, dur: 0.45 });
    k.rise($("#s15-l-free"), w("program") + 0.1, { y: 10, dur: 0.4 });
    k.rise($("#s15-sm"), w("program") + 0.1, { y: 8, dur: 0.4 });
    // three in four
    const c = w("three") - 0.1, d = w("no") - c;
    fill("test", c, d * 0.62);
    fill("call", c + d * 0.62, d * 0.28);
    fill("own", c + d * 0.9, d * 0.1);
    part(6964, 10772, c, d);
    k.counter(c + 0.1, LAB, 10772, d);
    k.rise($("#s15-sum"), w("no") - 0.15, { y: 14, dur: 0.45 });
  }),
  sfx: (ctx) => [{ name: "keys", at: ctx.word("reads"), vol: 0.14 }, { name: "keys", at: ctx.word("three"), vol: 0.16 }, { name: "seal", at: ctx.word("no"), vol: 0.22 }],
};

// 07 · Stopped (FIG. 4, LOCAL RUN). Real output of ./library at 39b1c59, dry runs on two
// made-up projects (FACTS.md: card-guards): acme/leaky holds a made-up token in conf.js, and
// acme/ci has a GitHub workflow while library.json says "actions_off": false. Both are
// refused before anything is copied (library:409-417). One card per run, each 124 columns
// wide, so the second message wraps as a terminal of that width wraps it (at a space).
// "nothing was copied" is underlined on "stops", the file and line on "naming", the
// workflows on "workflows", and the setting on "Actions", each callout under its own card.

import { termCss, termBody, bar, geometry } from "./_term.mjs";

const LEAKY = "acme/leaky: possible secrets, so nothing was copied: conf.js:1 (GitHub token). Check them; --allow-secrets copies anyway.";
const CI = 'acme/ci: it has GitHub workflows, which would run here on push. Turn Actions off for this repo (Settings, Actions, General, "Disable actions"), then set "actions_off": true in library.json.';
const COLS = 124;
// Two runs, two cards: each callout hangs under its own card, clear of the other's text.
const L1 = [
  ["c", "./library add acme/leaky --dry-run"],
  ["o", LEAKY],
];
const L2 = [
  ["c", "./library add acme/ci --dry-run"],
  ["o", CI.slice(0, COLS)],
  ["o", CI.slice(COLS)],
];
const CHW = 12; // JetBrains Mono at 20 px
const PADX = 30;
const W = COLS * CHW + 2 * PADX + 4;
const X0 = Math.round((1920 - W) / 2);
const T1 = { x: X0, y: 226, w: W, lh: 36, pad: 20, gap: 16 };
const G1 = geometry(T1, L1);
const T2 = { x: X0, y: 528, w: W, lh: 36, pad: 20, gap: 16 };
const G2 = geometry(T2, L2);
const colX = (c) => X0 + 2 + PADX + c * CHW;
// each callout hangs under its phrase, below its own card
const A = { x: Math.round((colX(53) + colX(53 + 24)) / 2), y0: G1.top(1) + T1.lh - 2, y1: T1.y + G1.H + 34 };
const B = { x: Math.round((colX(29) + colX(29 + 19)) / 2), y0: G2.top(2) + T2.lh - 2, y1: T2.y + G2.H + 34 };

export default {
  id: "07",
  css: `${termCss("#s07", { font: 20, lh: T1.lh, pad: T1.pad, padX: PADX, gap: T1.gap })}
#s07 .t1 { left: ${T1.x}px; top: ${T1.y}px; width: ${T1.w}px; height: ${G1.H}px; }
#s07 .t2 { left: ${T2.x}px; top: ${T2.y}px; width: ${T2.w}px; height: ${G2.H}px; }
`,
  html(ctx) {
    return `${ctx.fig(4, "STOPPED · LOCAL RUN")}
<div class="term t1" id="s07-term">${bar("LOCAL RUN · ./library AT 39b1c59 · MADE-UP PROJECT · <b>NOTHING COPIED</b>")}<div class="body">${termBody(ctx, "s07a", L1, { 1: ["nothing was copied", "conf.js:1 (GitHub token)"] })}</div></div>
<div class="term t2" id="s07-term2">${bar("LOCAL RUN · ./library AT 39b1c59 · MADE-UP PROJECT · <b>NOTHING COPIED</b>")}<div class="body">${termBody(ctx, "s07b", L2, { 1: "GitHub workflows", 2: '"actions_off": true' })}</div></div>
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <path pathLength="100" id="s07-kA" d="M${A.x} ${A.y0 + 8}V${A.y1 - 8}"/>
  <path pathLength="100" id="s07-kB" d="M${B.x} ${B.y0 + 8}V${B.y1 - 8}"/>
</svg>
<div class="callout-label" id="s07-nA" style="left:${A.x - 18}px;top:${A.y1}px">the file and the line, never the value</div>
<div class="callout-label" id="s07-nB" style="left:${B.x - 18}px;top:${B.y1}px">set it once Actions is off for the repo</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s07-term"), { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, S + 0.03);
    k.typeOn($("#s07a-c0"), S + 0.15, 0.6);
    tl.fromTo($("#s07a-l1"), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, S + 0.85);
    k.strike($("#s07a-u1-0"), k.word(seg, "stops") - 0.05, 0.45, 0);
    const nm = k.word(seg, "naming");
    k.strike($("#s07a-u1-1"), nm - 0.05, 0.5, 0);
    k.draw([$("#s07-kA")], nm + 0.2, 0.35, 0, "power2.out");
    k.rise($("#s07-nA"), nm + 0.4, { y: 8, dur: 0.5 });
    // the second project, in its own card
    const c3 = k.word(seg, "line") + 0.35;
    tl.fromTo($("#s07-term2"), { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, c3 - 0.2);
    k.typeOn($("#s07b-c0"), c3, 0.5);
    tl.fromTo([$("#s07b-l1"), $("#s07b-l2")], { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none", stagger: 0.1 }, c3 + 0.6);
    k.strike($("#s07b-u1"), k.word(seg, "workflows") - 0.05, 0.45, 0);
    const ac = k.word(seg, "Actions");
    k.strike($("#s07b-u2"), ac - 0.05, 0.45, 0);
    k.draw([$("#s07-kB")], ac + 0.2, 0.35, 0, "power2.out");
    k.rise($("#s07-nB"), ac + 0.4, { y: 8, dur: 0.5 });
  },
  sfx(ctx) {
    return [
      { name: "keys", at: ctx.seg.start + 0.14, vol: 0.26 },
      { name: "keys", at: ctx.word("line") + 0.35, vol: 0.22 },
    ];
  },
};

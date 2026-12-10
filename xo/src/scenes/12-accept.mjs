// 12 · Accept. Excerpts of the real `xo accept --help` and `xo install --help` from the LOCAL RUN
// ("…" marks the lines left out: the usage and the options every command shares). The lines
// arrive dim and light as the narrator names them: the id on "ID" (16 hex characters,
// server.py:212; "xo list shared" underlined on "list"), --yes on "accept" (without it xo shows what it adds and asks,
// cli.py:1298-1336), --as on "own" (a space of your own at rev 1, server.py:2368-2420), and the
// install usage on "install" (its GitHub projects at their refs, cli.py:1270-1287).

import { termCard, termCss } from "./_term.mjs";

const LINES = [
  ["c", "xo accept --help"],
  ["m", "…"],
  ["o", "  ID                 the invite's id, as xo list shared shows it"],
  ["m", "…"],
  ["o", "  --as NAME          accept a space under another name (when you already have"],
  ["o", "                     one called that)"],
  ["m", "…"],
  ["o", "  --yes              accept without asking"],
  ["g", ""],
  ["c", "xo install --help"],
  ["o", "usage: xo install [-h] [--api-key KEY|-] [--url URL] [--spec FILE]"],
  ["o", "                  [--timeout TIMEOUT]"],
  ["o", "                  project:NAME|space:NAME"],
  ["m", "…"],
];
const TM = { x: 150, y: 236, w: 1020, lh: 32, pad: 22, gap: 14 };
const top = (i) => TM.y + 2 + 56 + TM.pad + LINES.slice(0, i).reduce((a, [c]) => a + (c === "g" ? TM.gap : TM.lh), 0);
const mid = (i) => top(i) + TM.lh / 2;
const H = top(LINES.length) + TM.pad + 2 - TM.y;
const BX = TM.x + TM.w + 16;
const NOTES = [
  ["A", 2, 2, "its id: 16 hex characters"],
  ["B", 4, 5, "a space of your own, at rev 1"],
  ["C", 7, 7, "it shows what it adds, then asks"],
  ["D", 10, 12, "the same GitHub repos, at their refs"],
];

export default {
  id: "12",
  css: `${termCss("#s12", { font: 20, lh: TM.lh, pad: TM.pad })}
#s12 .term { left: ${TM.x}px; top: ${TM.y}px; width: ${TM.w}px; height: ${H}px; }
#s12 .gap { height: ${TM.gap}px; }
#s12 .lab { left: ${BX + 54}px; }
`,
  html(ctx) {
    const e = ctx.esc;
    const paths = NOTES.map(([n, i0, i1]) => {
      const y = Math.round((mid(i0) + mid(i1)) / 2);
      return `<path pathLength="100" id="s12-b${n}" d="M${BX - 8} ${top(i0) + 5}H${BX}V${top(i1) + TM.lh - 5}H${BX - 8}"/><path pathLength="100" id="s12-k${n}" d="M${BX + 4} ${y}H${BX + 42}"/>`;
    }).join("");
    const labels = NOTES.map(([n, i0, i1, s]) => `<div class="callout-label lab" id="s12-n${n}" style="top:${Math.round((mid(i0) + mid(i1)) / 2) - 18}px">${e(s)}</div>`).join("");
    return `${ctx.fig(7, "ACCEPTING · LOCAL RUN")}
<div class="term" id="s12-term">${termCard(ctx, "s12", { label: "LOCAL RUN · xo 0.1.0", lines: LINES, under: { 2: "xo list shared" } })}</div>
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">${paths}</svg>
${labels}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const L = (i) => $("#s12-l" + i);
    tl.fromTo($("#s12-term"), { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, S + 0.03);
    k.typeOn($("#s12-c0"), S + 0.15, 0.45);
    tl.fromTo([1, 2, 3, 4, 5, 6, 7].map(L), { opacity: 0 }, { opacity: 0.3, duration: 0.25, ease: "none", stagger: 0.04 }, S + 0.7);
    const lit = (idx, at, stagger = 0.06) => tl.fromTo(idx.map(L), { opacity: 0.3 }, { opacity: 1, duration: 0.3, ease: "none", stagger, immediateRender: false }, at);
    const note = (n, at) => {
      k.draw([$("#s12-b" + n), $("#s12-k" + n)], at, 0.4, 0.2, "power2.inOut");
      k.rise($("#s12-n" + n), at + 0.25, { y: 8, dur: 0.5 });
    };
    const id = k.word(seg, "ID");
    lit([2], id - 0.1);
    note("A", id);
    k.strike($("#s12-u2"), k.word(seg, "list") - 0.05, 0.45, 0);
    const acc = k.word(seg, "accept");
    lit([7], acc - 0.15);
    note("C", acc);
    const own = k.word(seg, "own");
    lit([4, 5], own - 0.2, 0.08);
    note("B", own - 0.05);
    // the second command: its prompt on "then", typed, then its usage on "install"
    const then = k.word(seg, "then");
    tl.fromTo(L(9), { opacity: 0 }, { opacity: 1, duration: 0.15, ease: "none" }, then - 0.25);
    k.typeOn($("#s12-c9"), then - 0.1, 0.45);
    const inst = k.word(seg, "install");
    tl.fromTo([10, 11, 12, 13].map(L), { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "none", stagger: 0.05 }, inst + 0.2);
    note("D", inst + 0.3);
  },
  sfx(ctx) {
    return [
      { name: "keys", at: ctx.seg.start + 0.14, vol: 0.28 },
      { name: "keys", at: ctx.word("then") - 0.1, vol: 0.26 },
    ];
  },
};

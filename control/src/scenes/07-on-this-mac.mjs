// 07 · On this Mac. A typeset terminal card of the LOCAL RUN (FACTS.md "Local run"): the
// controller alice's three `control run` commands and their output, exact, from
// $S/run/out/alice-term.txt (10 Dec 2026, 22:26 UTC). Each block arrives as the narrator
// names it; JOBS QUEUED moves to 2 on "listing" and 3 on "command"; the refusal's reason is
// underlined on "reason". The answer times on the right are from the run's own clock
// ("exit 0 after 13s", 15 s, 17 s; the node polls every 15 s).

import { termCss, termCard } from "./_term.mjs";

const FONT = 19, LH = 30, PAD = 22, PADX = 30;
const C = { x: 116, y: 200, w: 960 };
const LINES = [
  ["c", "control run -- echo hello from box"],
  ["o2", "control: queued 20261210T222628308Z-3095dfe8 on box, waiting for the result"],
  ["o", "hello from box"],
  ["o", "box/20261210T222628308Z-3095dfe8: ok, exit 0, 16ms"],
  ["c", "control run -- ls site"],
  ["o2", "control: queued 20261210T222641385Z-c6aa93da on box, waiting for the result"],
  ["o", "index.html"],
  ["o", "logo.svg"],
  ["o", "notes.md"],
  ["o", "box/20261210T222641385Z-c6aa93da: ok, exit 0, 17ms"],
  ["c", "control run -- rm -r site"],
  ["o2", "control: queued 20261210T222656532Z-b58e50ff on box, waiting for the result"],
  ["o", "control: rejected: command not allowed by policy: rm"],
  ["o", "box/20261210T222656532Z-b58e50ff: rejected, command not allowed by policy: rm"],
];
const top = (i) => C.y + 2 + 56 + PAD + i * LH;
const BX = C.x + C.w + 16, LX = BX + 40;
// [first line, last line, label, small line]
const BLOCKS = [
  [0, 3, "an echo", "ANSWERED IN 13 S"],
  [4, 9, "a listing", "ANSWERED IN 15 S"],
  [10, 13, "refused, with a reason", "ANSWERED IN 17 S · EXIT 2"],
];

export default {
  id: "07",
  css: `${termCss("#s07", { font: FONT, lh: LH, pad: PAD, padX: PADX })}
#s07 .a-term { left: ${C.x}px; top: ${C.y}px; width: ${C.w}px; }
#s07 .lab { left: ${LX}px; }
#s07 .lab .sm { display: block; margin-top: 8px; font: 500 15px/1.3 "JetBrains Mono", monospace; letter-spacing: 2px; color: var(--muted); }
`,
  html(ctx) {
    const card = termCard(ctx, "s07", { label: "LOCAL RUN · alice, THE CONTROLLER · BOTH ENDS ON THIS MAC", lines: LINES, under: { 12: "command not allowed by policy: rm" } });
    const br = BLOCKS.map(([a, b], n) => {
      const y0 = top(a) + 4, y1 = top(b) + LH - 4, ym = (y0 + y1) / 2;
      return `<path pathLength="100" id="s07-k${n}" d="M${BX - 10} ${y0}H${BX}V${y1}H${BX - 10}M${BX} ${ym}H${LX - 12}"/>`;
    }).join("");
    const labs = BLOCKS.map(([a, b, s, sm], n) => {
      const ym = (top(a) + top(b) + LH) / 2;
      return `<div class="callout-label lab" id="s07-lab${n}" style="top:${Math.round(ym - 20)}px">${s}<span class="sm">${sm}</span></div>`;
    }).join("");
    return `${ctx.fig(4, "LOCAL RUN · THE CONTROLLER · 10 DEC 2026 · 22:26 UTC")}
<div class="term a-term" id="s07-t">${card}</div>
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">${br}</svg>
${labs}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.1);
    tl.fromTo($("#s07-t"), { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, S + 0.03);
    const rows = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => $("#s07-l" + (a + i)));
    const block = (n, a, b, t, lab) => {
      tl.fromTo($("#s07-l" + a), { opacity: 0 }, { opacity: 1, duration: 0.05, ease: "none" }, t);
      k.typeOn($("#s07-c" + a), t + 0.05, 0.45);
      tl.fromTo(rows(a + 1, b), { opacity: 0 }, { opacity: 1, duration: 0.15, ease: "none", stagger: 0.12 }, t + 0.6);
      k.draw([$("#s07-k" + n)], lab, 0.45, 0, "power2.out");
      k.rise($("#s07-lab" + n), lab + 0.2, { y: 8, dur: 0.45 });
    };
    block(0, 0, 3, S + 0.15, k.word(seg, "echo") - 0.1);
    const li = k.word(seg, "listing") - 0.5;
    block(1, 4, 9, li, li + 0.7);
    k.counter(li + 0.6, "JOBS QUEUED", 2, 0.3);
    const cm = k.word(seg, "command") - 0.4;
    block(2, 10, 13, cm, k.word(seg, "refused") - 0.15);
    k.counter(cm + 0.6, "JOBS QUEUED", 3, 0.3);
    k.strike($("#s07-u12"), k.word(seg, "reason") - 0.15, 0.5, 0);
  },
  sfx(ctx) {
    const S = ctx.seg.start;
    return [
      { name: "keys", at: S + 0.2, vol: 0.22 },
      { name: "keys", at: ctx.word("listing") - 0.45, vol: 0.2 },
      { name: "keys", at: ctx.word("command") - 0.35, vol: 0.2 },
      { name: "tick", at: ctx.word("listing") + 0.1, vol: 0.14 },
      { name: "tick", at: ctx.word("command") + 0.2, vol: 0.14 },
    ];
  },
};

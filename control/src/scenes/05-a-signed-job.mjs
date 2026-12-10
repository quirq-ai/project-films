// 05 · A signed job. A code card of the LOCAL RUN (FACTS.md "Local run"): the first job file,
// nodes/box/jobs/20261210T222628308Z-3095dfe8.json, 439 bytes, every line exact. The card
// opens as JOBS QUEUED ticks to 1; a bracket on "program" (argv, the program and its
// arguments), the expiry underlined on "expiry" (24 hours after createdAt; src/envelope.js:13),
// and the signature bracketed on "signature" (Ed25519 over every other field; DESIGN.md:59-67).

import { termCss, termCard } from "./_term.mjs";

const FONT = 17, LH = 25, PAD = 18, PADX = 26;
const CH = FONT * 0.6; // JetBrains Mono advance
const C = { x: 116, y: 200, w: 1112 };
const JOB = [
  "{",
  '  "v": 1,',
  '  "type": "job",',
  '  "id": "20261210T222628308Z-3095dfe8",',
  '  "node": "box",',
  '  "createdAt": "2026-12-10T22:26:28.308Z",',
  '  "expiresAt": "2026-12-11T22:26:28.308Z",',
  '  "cmd": {',
  '    "argv": [',
  '      "echo",',
  '      "hello",',
  '      "from",',
  '      "box"',
  "    ]",
  "  },",
  '  "sig": {',
  '    "alg": "ed25519",',
  '    "keyId": "239a4e4e4c44513d",',
  '    "value": "87gzqc+nJ1BHUOzseRa+vcRpey+0CD71L9tps9PWI2KdredP/2MfaczUhTSBzUoek/xoBe3Xt00eyFdH5Q/1BA=="',
  "  }",
  "}",
];
const LINES = JOB.map((s) => ["o", s]);
const UNDER = { 6: '"2026-12-11T22:26:28.308Z"', 16: '"ed25519"' };
// the middle of line i on screen, and the end of its text
const midY = (i) => C.y + 2 + 56 + PAD + i * LH + LH / 2;
const endX = (i) => Math.round(C.x + 2 + PADX + JOB[i].length * CH);
const LAB = 1290;

export default {
  id: "05",
  css: `${termCss("#s05", { font: FONT, lh: LH, pad: PAD, padX: PADX })}
#s05 .j-term { left: ${C.x}px; top: ${C.y}px; width: ${C.w}px; }
#s05 .lab { left: ${LAB}px; }
#s05 .lab .sm { display: block; margin-top: 6px; font: 500 15px/1.3 "JetBrains Mono", monospace; letter-spacing: 2px; font-style: normal; color: var(--muted); }
`,
  html(ctx) {
    const card = termCard(ctx, "s05", { label: "nodes/box/jobs/20261210T222628308Z-3095dfe8.json · 439 BYTES", lines: LINES, under: UNDER });
    const bx = endX(10) + 30; // right of the longest argv string
    const ay0 = midY(9) - 12, ay1 = midY(12) + 12, ay = (ay0 + ay1) / 2;
    const sx = C.x + C.w + 14, sy0 = midY(15) - 12, sy1 = midY(19) + 12, sy = (sy0 + sy1) / 2;
    const ey = midY(6);
    return `${ctx.fig(2, "LOCAL RUN · THE FIRST JOB, EXACT · 10 DEC 2026 · 22:26 UTC")}
<div class="term j-term" id="s05-t">${card}</div>
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <path pathLength="100" id="s05-k0" d="M${bx - 10} ${ay0}H${bx}V${ay1}H${bx - 10}M${bx} ${ay}H${LAB - 16}"/>
  <path pathLength="100" id="s05-k1" d="M${endX(6) + 14} ${ey}H${LAB - 16}"/>
  <path pathLength="100" id="s05-k2" d="M${sx} ${sy0}H${sx + 10}V${sy1}H${sx}M${sx + 10} ${sy}H${LAB - 12}"/>
</svg>
<div class="callout-label lab" id="s05-lab0" style="top:${ay - 20}px">the program and its arguments<span class="sm">ARGV</span></div>
<div class="callout-label lab" id="s05-lab1" style="top:${ey - 20}px">an expiry, 24 hours on<span class="sm">createdAt + 24 H</span></div>
<div class="callout-label lab" id="s05-lab2" style="top:${sy - 38}px">an Ed25519 signature<br>over every other field<span class="sm">A KEY MADE FOR THIS RUN</span></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.1);
    tl.fromTo($("#s05-t"), { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, S + 0.03);
    const rows = Array.from({ length: 21 }, (_, i) => $("#s05-l" + i));
    tl.fromTo(rows, { opacity: 0 }, { opacity: 1, duration: 0.12, ease: "none", stagger: 0.035 }, S + 0.25);
    k.counter(S + 0.5, "JOBS QUEUED", 1, 0.3);
    const mark = (n, t, u) => {
      if (u !== undefined) k.strike($("#s05-u" + u), t, 0.4, 0);
      k.draw([$("#s05-k" + n)], t + 0.15, 0.5, 0, "power2.out");
      k.rise($("#s05-lab" + n), t + 0.45, { y: 8, dur: 0.5 });
    };
    mark(0, k.word(seg, "program") - 0.15);
    mark(1, k.word(seg, "expiry") - 0.15, 6);
    mark(2, k.word(seg, "Ed25519") - 0.05, 16);
  },
  sfx(ctx) {
    return [
      { name: "page", at: ctx.seg.start + 0.1, vol: 0.2 },
      { name: "tick", at: ctx.seg.start + 0.55, vol: 0.16 },
      { name: "seal", at: ctx.word("signature") - 0.1, vol: 0.18 },
    ];
  },
};

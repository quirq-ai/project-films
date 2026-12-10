// 08 · The node's side. Three typeset cards of the LOCAL RUN (FACTS.md "Local run"), exact:
// the node box's own log (serve-box.txt); `lsof` on the node's process while it served, both
// printing nothing (lsof-node.txt, lsof-other.txt), on "listens", with the HUD padlock
// shutting on "port"; and the queue's history (`git log` in alice's clone, gitlog.txt): three
// jobs by alice underlined on "job", three answers by box on "answer", on "commit" the count.

import { termCss, termCard } from "./_term.mjs";

const FONT = 17, LH = 26, PAD = 18, PADX = 26;
const A = { x: 116, y: 200, w: 930 };
const B = { x: 116, y: 484, w: 640 };
const G = { x: 1086, y: 200, w: 720 };
const SERVE = [
  ["o", "control: serving node box (poll 15s)"],
  ["o", "control: running 20261210T222628308Z-3095dfe8 for alice"],
  ["o", "control: 20261210T222628308Z-3095dfe8 -> ok"],
  ["o", "control: running 20261210T222641385Z-c6aa93da for alice"],
  ["o", "control: 20261210T222641385Z-c6aa93da -> ok"],
  ["o", "control: 20261210T222656532Z-b58e50ff -> rejected: command not allowed by policy: rm"],
];
const LSOF = [
  ["c", "lsof -nP -iTCP -sTCP:LISTEN -a -p 11925"],
  ["o", ""],
  ["c", "lsof -nP -iTCP -a -p 11925"],
  ["o", ""],
];
const LOG = [
  ["c", "git log --format='%an  %s'"],
  ["o", "box  control: result 20261210T222656532Z-b58e50ff (rejected)"],
  ["o", "alice  control: job 20261210T222656532Z-b58e50ff for box"],
  ["o", "box  control: result 20261210T222641385Z-c6aa93da (ok)"],
  ["o", "alice  control: job 20261210T222641385Z-c6aa93da for box"],
  ["o", "box  control: result 20261210T222628308Z-3095dfe8 (ok)"],
  ["o", "alice  control: job 20261210T222628308Z-3095dfe8 for box"],
];
const UNDER = { 1: "box", 2: "alice", 3: "box", 4: "alice", 5: "box", 6: "alice" };
const rowMid = (c, i) => c.y + 2 + 56 + PAD + i * LH + LH / 2;

export default {
  id: "08",
  css: `${termCss("#s08", { font: FONT, lh: LH, pad: PAD, padX: PADX })}
#s08 .s-term { left: ${A.x}px; top: ${A.y}px; width: ${A.w}px; }
#s08 .l-term { left: ${B.x}px; top: ${B.y}px; width: ${B.w}px; }
#s08 .g-term { left: ${G.x}px; top: ${G.y}px; width: ${G.w}px; }
#s08 .lab .sm { display: block; margin-top: 8px; font: 500 15px/1.3 "JetBrains Mono", monospace; letter-spacing: 2px; color: var(--muted); }
`,
  html(ctx) {
    const y0 = rowMid(B, 0) - 12, y3 = rowMid(B, 3) + 12, ym = (y0 + y3) / 2, bx = B.x + B.w + 14, lx = bx + 40;
    return `${ctx.fig(5, "LOCAL RUN · THE NODE · 10 DEC 2026 · 22:26 UTC")}
<div class="term s-term" id="s08-a">${termCard(ctx, "s08a", { label: "LOCAL RUN · box, THE NODE · ITS OWN LOG", lines: SERVE })}</div>
<div class="term l-term" id="s08-b">${termCard(ctx, "s08b", { label: "THE NODE'S PROCESS, WHILE IT SERVED", lines: LSOF })}</div>
<div class="term g-term" id="s08-g">${termCard(ctx, "s08g", { label: "THE QUEUE'S HISTORY · alice'S CLONE", lines: LOG, under: UNDER })}</div>
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <path pathLength="100" id="s08-k0" d="M${bx - 10} ${y0}H${bx}V${y3}H${bx - 10}"/>
  <path pathLength="100" id="s08-k1" d="M${bx} ${ym}H${lx - 12}"/>
</svg>
<div class="callout-label lab" id="s08-lab0" style="left:${lx}px; top:${Math.round(ym - 20)}px">nothing: no port, no socket<span class="sm">NO OUTPUT, EXIT 1, BOTH TIMES</span></div>
<div class="callout-label lab" id="s08-lab1" style="left:${G.x + 6}px; top:${G.y + 2 + 56 + PAD * 2 + LOG.length * LH + 26}px">six commits, three each way<span class="sm">JOBS BY alice, ANSWERS BY box</span></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.1);
    tl.fromTo($("#s08-a"), { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, S + 0.03);
    const rows = (p, a, b) => Array.from({ length: b - a + 1 }, (_, i) => $("#" + p + "-l" + (a + i)));
    tl.fromTo(rows("s08a", 0, 5), { opacity: 0 }, { opacity: 1, duration: 0.12, ease: "none", stagger: 0.14 }, S + 0.25);
    // the node's sockets: two commands, no output
    const li = k.word(seg, "listens") - 0.45;
    tl.fromTo($("#s08-b"), { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.45, ease: "power3.out" }, li);
    k.typeOn($("#s08b-c0"), li + 0.2, 0.45);
    tl.fromTo($("#s08b-l2"), { opacity: 0 }, { opacity: 1, duration: 0.05, ease: "none" }, li + 0.75);
    k.typeOn($("#s08b-c2"), li + 0.8, 0.4);
    const port = k.word(seg, "port");
    k.draw([$("#s08-k0")], port - 0.05, 0.4, 0, "power2.out");
    k.draw([$("#s08-k1")], port + 0.2, 0.35, 0, "power2.out");
    k.rise($("#s08-lab0"), port + 0.35, { y: 8, dur: 0.45 });
    k.lockHud(port + 0.1);
    k.pulseMeter(port, 1.6);
    // the queue's history
    const jb = k.word(seg, "job");
    tl.fromTo($("#s08-g"), { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.45, ease: "power3.out" }, jb - 0.55);
    tl.fromTo(rows("s08g", 1, 6), { opacity: 0 }, { opacity: 1, duration: 0.1, ease: "none", stagger: 0.05 }, jb - 0.3);
    k.strike([$("#s08g-u2"), $("#s08g-u4"), $("#s08g-u6")], jb + 0.05, 0.35, 0.08);
    k.strike([$("#s08g-u1"), $("#s08g-u3"), $("#s08g-u5")], k.word(seg, "answer") - 0.05, 0.35, 0.08);
    k.rise($("#s08-lab1"), k.word(seg, "commit") - 0.1, { y: 8, dur: 0.45 });
  },
  sfx(ctx) {
    return [
      { name: "keys", at: ctx.word("listens") - 0.25, vol: 0.2 },
      { name: "lock", at: ctx.word("port") + 0.1, vol: 0.3 },
      { name: "page", at: ctx.word("job") - 0.5, vol: 0.16 },
    ];
  },
};

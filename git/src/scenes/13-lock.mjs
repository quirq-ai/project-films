// 13 · Why index.lock exists. The message everyone has met, from the lab (lab/out.txt, step 5:
// a lock file left behind, then `git add`). Its own words explain it: the lock is underlined on
// "lock", the two causes on "another Git" and "crashed". "..." marks the cut path.

import { termCss, termCard } from "./_term.mjs";

const C = { x: 160, y: 236, w: 1600 };
const FONT = 29, LH = 49, PAD = 30, PADX = 42;
const LINES = [
  ["c", "git add README"],
  ["o", "fatal: Unable to create '.../.git/index.lock': File exists."],
  ["g", ""],
  ["o2", "Another git process seems to be running in this repository, e.g."],
  ["o2", "an editor opened by 'git commit'. Please make sure all processes"],
  ["o2", "are terminated then try again. If it still fails, a git process"],
  ["o2", "may have crashed in this repository earlier:"],
  ["o2", "remove the file manually to continue."],
];

export default {
  id: "13",
  css: `${termCss("#s13", { font: FONT, lh: LH, pad: PAD, padX: PADX })}
#s13 .a-term { left: ${C.x}px; top: ${C.y}px; width: ${C.w}px; }
#s13 .tagl { position: absolute; font: italic var(--serif-w) 36px/1.1 var(--serif); color: var(--link); white-space: nowrap; }
#s13 .wire { position: absolute; inset: 0; width: 1920px; height: 1080px; overflow: visible; fill: none; stroke: var(--link); stroke-width: 3; stroke-linecap: round; stroke-linejoin: round; }
#s13 .wire path { stroke-dasharray: 100 110; }
#s13 .foot { position: absolute; left: ${C.x}px; top: 806px; display: flex; align-items: baseline; gap: 26px; white-space: nowrap; }
#s13 .foot .b { font: var(--display-w) 62px/1 var(--display); color: var(--ink); }
#s13 .foot .s { font: italic var(--serif-w) 34px/1 var(--serif); color: var(--ink2); }
`,
  html(ctx) {
    const card = termCard(ctx, "s13", { label: "LOCAL RUN · A LOCK LEFT BEHIND", lines: LINES, under: { 1: "index.lock", 3: "Another git process", 6: "may have crashed" } });
    return `${ctx.fig(9, "THE NEW COPY IS ALSO THE LOCK")}
<div class="term a-term" id="s13-t">${card}</div>
<div class="foot"><span class="b" id="s13-f1">One writer at a time.</span><span class="s" id="s13-f2">The second finds the file there, and stops.</span></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const w = (x, n) => k.word(seg, x, n);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.05);
    tl.fromTo($("#s13-t"), { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, S + 0.03);
    k.typeOn($("#s13-c0"), S + 0.3, 0.6);
    const at = w("lock") + 0.35;
    tl.fromTo($("#s13-l1"), { opacity: 0 }, { opacity: 1, duration: 0.12, ease: "none" }, at);
    tl.fromTo([3, 4, 5, 6, 7].map((i) => $("#s13-l" + i)), { opacity: 0 }, { opacity: 1, duration: 0.12, ease: "none", stagger: 0.1 }, at + 0.25);
    k.strike($("#s13-u1"), w("index.lock") - 0.05, 0.55, 0);
    k.strike($("#s13-u3"), w("another") - 0.05, 0.55, 0);
    k.strike($("#s13-u6"), w("crashed") - 0.05, 0.55, 0);
    k.rise($("#s13-f1"), w("exists") - 0.1, { y: 16, dur: 0.5 });
    k.rise($("#s13-f2"), w("another") + 0.35, { y: 12, dur: 0.5 });
  },
  sfx(ctx) {
    return [
      { name: "keys", at: ctx.seg.start + 0.35, vol: 0.2 },
      { name: "tick", at: ctx.word("index.lock"), vol: 0.16 },
      { name: "tick", at: ctx.word("another"), vol: 0.14 },
      { name: "tick", at: ctx.word("crashed"), vol: 0.14 },
    ];
  },
};

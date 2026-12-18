// 11 · Six seconds. The local program's own window from the LOCAL RUN, its lines as printed
// ("…" marks what is left out: the data folder's path, and the lines between). Under it two
// figures land on their words: the call's 28 seconds of sound, and the 6 seconds the Light
// model took to write it out, here, on 8 processor threads.

import { termCss, termCard } from "./_term.mjs";

const C = { x: 160, y: 236, w: 1600 };
const LINES = [
  ["o", "  Minutes is running at http://localhost:47710"],
  ["o2", "  Recordings are kept in …"],
  ["o2", "  Keep this window open while you use it. Close it to stop."],
  ["m", "…"],
  ["o", "Transcribed 28 s of sound in 6 s on 8 processor threads"],
];

export default {
  id: "11",
  css: `${termCss("#s11", { font: 28, lh: 46, pad: 26, padX: 40 })}
#s11 .a-term { left: ${C.x}px; top: ${C.y}px; width: ${C.w}px; }
#s11 .fg { position: absolute; top: 640px; }
#s11 .fg .big { font: var(--display-w) 150px/0.86 var(--display); color: var(--ink); white-space: nowrap; }
#s11 .fg .big small { font-size: 72px; margin-left: 10px; }
#s11 .fg .rule { margin-top: 22px; width: 560px; height: 2px; background: var(--ink); transform-origin: 0 50%; }
#s11 .fg .unit { margin-top: 20px; font: 500 20px/1 "JetBrains Mono", monospace; letter-spacing: 5px; color: var(--muted); white-space: nowrap; }
#s11 .fg .unit b { font-weight: 500; color: var(--link); }
#s11 .arrow { position: absolute; left: 790px; top: 690px; width: 200px; height: 40px; }
#s11 .arrow path { stroke: var(--ink2); stroke-width: 2.4; fill: none; stroke-linecap: round; stroke-linejoin: round; }
`,
  html(ctx) {
    const card = termCard(ctx, "s11", { label: "LOCAL RUN · THE PROGRAM'S WINDOW", lines: LINES, under: { 4: "in 6 s" } });
    return `${ctx.fig(7, "TRANSCRIBED ON THIS MAC · LOCAL RUN")}
<div class="term a-term" id="s11-t">${card}</div>
<div class="fg" style="left:160px"><div class="big" id="s11-b1">28<small>s</small></div><div class="rule" id="s11-r1"></div><div class="unit" id="s11-n1">OF SOUND · THE WHOLE CALL</div></div>
<svg class="arrow" id="s11-ar" viewBox="0 0 200 40"><path pathLength="100" d="M6 20L190 20M174 8L190 20L174 32"/></svg>
<div class="fg" style="left:1060px"><div class="big" id="s11-b2">6<small>s</small></div><div class="rule" id="s11-r2"></div><div class="unit" id="s11-n2"><b>LIGHT</b> · 8 THREADS · MEASURED HERE</div></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s11-t"), { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, S + 0.03);
    tl.fromTo([$("#s11-l0"), $("#s11-l1"), $("#s11-l2"), $("#s11-l3"), $("#s11-l4")], { opacity: 0 }, { opacity: 1, duration: 0.15, ease: "none", stagger: 0.12 }, S + 0.2);
    tl.fromTo([$("#s11-r1"), $("#s11-r2")], { scaleX: 0 }, { scaleX: 1, duration: 0.8, ease: "expo.inOut", stagger: 0.15 }, S + 0.4);
    k.fade([$("#s11-n1"), $("#s11-n2")], S + 0.7, 0.5);
    const a = k.word(seg, "twenty-eight-second") - 0.3;
    tl.fromTo($("#s11-b1"), { opacity: 0, x: -30 }, { opacity: 1, x: 0, duration: 0.6, ease: "power3.out" }, a);
    const b = k.word(seg, "six") - 0.25;
    tl.fromTo($("#s11-ar"), { opacity: 0 }, { opacity: 1, duration: 0.05, ease: "none" }, b + 0.2);
    k.draw([$("#s11-ar path")], b + 0.2, 0.45, 0, "power2.out");
    tl.fromTo($("#s11-b2"), { opacity: 0, x: -30 }, { opacity: 1, x: 0, duration: 0.6, ease: "power3.out" }, b);
    k.strike($("#s11-u4"), b + 0.1, 0.45, 0);
  },
  sfx(ctx) {
    return [
      { name: "page", at: ctx.seg.start + 0.1, vol: 0.12 },
      { name: "tick", at: ctx.word("six") - 0.2, vol: 0.22 },
    ];
  },
};

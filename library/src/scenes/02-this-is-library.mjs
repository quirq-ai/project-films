// 02 · This is library. The shelf from 01 arrives through the cross seam and sinks to a ghost;
// the name "library" (typeset in the theme's display serif: the repo has no logo) draws its
// outline on "library" and fills; the README's line (README.md:3) rises under it. The two
// reserved branches arrive as pills on their words: main ("the tool and the index") on
// "Main", attic ("the retired ones") on "attic" (README.md:3, library:31-32).

import { plateAt } from "./_term.mjs";

const PL = plateAt(114);

export default {
  id: "02",
  css: `
#s02 .ghost { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s02 .ghost .plate-svg .K { color: var(--ink); }
#s02 .ghost .plate-svg .K text { fill: var(--ink2); }
#s02 .wm { position: absolute; left: 0; right: 0; top: 214px; height: 250px; }
#s02 .wm svg { width: 100%; height: 100%; overflow: visible; }
#s02 .wm text { font-family: var(--display); font-weight: var(--display-w); font-size: 230px; letter-spacing: 0; fill: var(--ink); stroke: var(--ink); stroke-width: 1.4; stroke-dasharray: 2600; paint-order: stroke; }
#s02 .dek { position: absolute; left: 0; right: 0; top: 486px; text-align: center; font: italic var(--serif-w) 42px/1.25 var(--serif); color: var(--ink2); }
#s02 .tabs { position: absolute; left: 0; right: 0; top: 608px; display: flex; justify-content: center; gap: 30px; }
#s02 .tab { height: 84px; display: flex; align-items: center; gap: 18px; padding: 0 34px 0 26px; background: var(--surface); border: 2px solid var(--line); border-radius: 42px; box-shadow: 0 1px 2px rgba(28,27,24,.05), 0 18px 40px -22px rgba(28,27,24,.35); }
#s02 .tab svg { width: 34px; height: 34px; stroke: var(--ink2); stroke-width: 2; fill: none; stroke-linecap: round; stroke-linejoin: round; flex: none; }
#s02 .tab .b { font: 500 30px/1 "JetBrains Mono", monospace; color: var(--ink); }
#s02 .tab .g { font: italic var(--serif-w) 31px/1 var(--serif); color: var(--ink2); }
`,
  html(ctx) {
    // a branch glyph (main) and a lidded box (attic)
    const branch = `<svg viewBox="0 0 24 24"><circle cx="6" cy="5" r="2.2"/><circle cx="6" cy="19" r="2.2"/><circle cx="18" cy="8" r="2.2"/><path d="M6 7.2v9.6M18 10.2c0 4-6 3.4-11.3 7"/></svg>`;
    const box = `<svg viewBox="0 0 24 24"><path d="M3 6.5h18v4H3z"/><path d="M4.5 10.5v9h15v-9"/><path d="M9.5 14h5"/></svg>`;
    return `<div class="ghost" id="s02-ghost">${ctx.plate("shelf")}</div>
<div class="wm" id="s02-wm"><svg viewBox="0 0 1920 250"><text x="960" y="196" text-anchor="middle">library</text></svg></div>
<div class="dek" id="s02-dek">One repo, one branch per GitHub project.</div>
<div class="tabs"><div class="tab" id="s02-t1">${branch}<span class="b">main</span><span class="g">the tool and the index</span></div><div class="tab" id="s02-t2">${box}<span class="b">attic</span><span class="g">the retired ones</span></div></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    // the shelf arrives as 01 left it, then sinks to a ghost before the name draws
    tl.fromTo($("#s02-ghost"), { opacity: 1, scale: 1.03, x: -10, y: -6, transformOrigin: "50% 50%" }, { opacity: 0.07, scale: 1.07, x: 0, y: 0, duration: 0.9, ease: "power2.inOut" }, S);
    tl.fromTo($("#s02-ghost"), { scale: 1.07 }, { scale: 1.1, duration: Math.max(0.2, T - 0.9), ease: "none", immediateRender: false }, S + 0.9);
    const w0 = k.word(seg, "library");
    const text = $("#s02-wm text");
    tl.fromTo($("#s02-wm"), { opacity: 0 }, { opacity: 1, duration: 0.1, ease: "none" }, w0 - 0.35);
    tl.fromTo(text, { strokeDashoffset: 2600, fillOpacity: 0 }, { strokeDashoffset: 0, duration: 1.3, ease: "power2.inOut" }, w0 - 0.35);
    tl.fromTo(text, { fillOpacity: 0 }, { fillOpacity: 1, duration: 0.7, ease: "power1.inOut", immediateRender: false }, w0 + 0.55);
    tl.fromTo($("#s02-wm"), { scale: 1.04, y: 10 }, { scale: 1, y: 0, duration: 2.0, ease: "expo.out" }, w0 - 0.35);
    k.rise($("#s02-dek"), w0 + 0.75, { y: 14, dur: 0.8 });
    k.rise($("#s02-t1"), k.word(seg, "Main") - 0.15, { y: 22, dur: 0.7, ease: "back.out(1.6)" });
    k.rise($("#s02-t2"), k.word(seg, "attic") - 0.15, { y: 22, dur: 0.7, ease: "back.out(1.6)" });
  },
  sfx(ctx) {
    return [{ name: "pencil", at: ctx.word("library") - 0.35, vol: 0.14 }];
  },
};

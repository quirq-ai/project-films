// 02 · Two ideas. The name, and the whole film in two rows: a drawer that keeps what it is
// given ("adds"), and a small pointer that moves ("moves"). The rows are the two chapters.

import { iconCss, STORE, POINTER } from "./_icons.mjs";

export default {
  id: "02",
  css: `
#s02 .wm { position: absolute; left: 96px; top: 300px; width: 620px; height: 400px; }
#s02 .wm svg { width: 100%; height: 100%; overflow: visible; }
#s02 .wm text { font-family: var(--display); font-weight: var(--display-w); font-size: 370px; fill: var(--ink); stroke: var(--ink); stroke-width: 1.6; stroke-dasharray: 3000; paint-order: stroke; }
#s02 .two { position: absolute; left: 132px; top: 716px; font: 500 22px/1 "JetBrains Mono", monospace; letter-spacing: 9px; color: var(--muted); }
#s02 .rowx { position: absolute; left: 780px; width: 1030px; height: 250px; }
#s02 .r1 { top: 250px; }
#s02 .r2 { top: 560px; }
${iconCss("#s02")}
#s02 .rowx svg { position: absolute; left: 0; top: 14px; width: 250px; height: 210px; }
#s02 .rowx .k { position: absolute; left: 310px; top: 34px; font: 500 20px/1 "JetBrains Mono", monospace; letter-spacing: 6px; color: var(--link); white-space: nowrap; }
#s02 .rowx .t { position: absolute; left: 306px; top: 74px; font: var(--display-w) 76px/1.04 var(--display); color: var(--ink); white-space: nowrap; }
#s02 .sep { position: absolute; left: 780px; top: 528px; width: 1030px; height: 2px; background: var(--line); transform-origin: 0 50%; }
`,
  html() {
    return `<div class="wm" id="s02-wm"><svg viewBox="0 0 620 400"><text x="20" y="318">Git</text></svg></div>
<div class="two" id="s02-two" data-layout-allow-overlap>TWO IDEAS</div>
<div class="sep" id="s02-sep"></div>
<div class="rowx r1" id="s02-r1">
  <svg class="ic" viewBox="0 0 250 210">
    ${STORE}
  </svg>
  <div class="k" id="s02-k1">I · THE STORE</div><div class="t" id="s02-t1">files that never change</div>
</div>
<div class="rowx r2" id="s02-r2">
  <svg class="ic" viewBox="0 0 250 210">
    ${POINTER("s02-ptr")}
  </svg>
  <div class="k" id="s02-k2">II · THE POINTERS</div><div class="t" id="s02-t2">one small pointer, moved</div>
</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const text = $("#s02-wm text");
    tl.fromTo(text, { strokeDashoffset: 3000, fillOpacity: 0 }, { strokeDashoffset: 0, duration: 1.1, ease: "power2.inOut" }, S + 0.02);
    tl.fromTo(text, { fillOpacity: 0 }, { fillOpacity: 1, duration: 0.7, ease: "power1.inOut", immediateRender: false }, S + 0.75);
    k.rise($("#s02-two"), k.word(seg, "ideas") - 0.1, { y: 12, dur: 0.5 });
    tl.fromTo($("#s02-sep"), { scaleX: 0 }, { scaleX: 1, duration: 0.9, ease: "expo.inOut" }, S + 1.1);
    const row = (n, at) => {
      k.draw(Array.from($("#s02-r" + n).querySelectorAll("svg path, svg rect, svg circle")), at - 0.35, 0.6, 0.5);
      k.rise($("#s02-k" + n), at - 0.1, { y: 8, dur: 0.4 });
      k.rise($("#s02-t" + n), at + 0.1, { y: 18, dur: 0.6 });
    };
    row(1, k.word(seg, "adds"));
    const m = k.word(seg, "moves");
    row(2, m - 0.1);
    // the pointer steps from the older commit to the newer one
    tl.fromTo($("#s02-ptr"), { x: 0 }, { x: 144, duration: 0.8, ease: "power3.inOut" }, k.word(seg, "pointer") - 0.1);
  },
  sfx(ctx) {
    return [
      { name: "pencil", at: ctx.seg.start + 0.1, vol: 0.14 },
      { name: "tick", at: ctx.word("adds"), vol: 0.16 },
      { name: "tick", at: ctx.word("pointer") + 0.55, vol: 0.2 },
    ];
  },
};

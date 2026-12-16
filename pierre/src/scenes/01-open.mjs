// 01 · 711 megabytes, and one tab. The change as a road of text, from Linux v6.0 to v7.0, drawn
// line by line to the horizon (the vista plate), and a browser tab held up in front of it, far
// too small. 19 closes on the same road and the same tab, the other way round.
// Numbers: FACTS.md, frame 01.

import { TAB } from "../../assets/plates/src/vista-geo.mjs";

const V = { x: 160, y: 150 }; // the plate at its own size
const cx = V.x + TAB.x + TAB.w / 2, cy = V.y + TAB.y + TAB.bar + (TAB.h - TAB.bar) / 2;

export default {
  id: "01",
  css: `
#s01 .pw { position: absolute; left: ${V.x}px; top: ${V.y}px; width: 1600px; height: 1000px; }
#s01 .plate-svg .K-tab { color: var(--link); }
#s01 .plate-svg .K-tab path { fill: var(--bg); }
#s01 .big { position: absolute; left: 146px; top: 172px; font: var(--display-w) 236px/1 var(--display); color: var(--ink); letter-spacing: -0.015em; white-space: nowrap; }
#s01 .what { position: absolute; left: 800px; white-space: nowrap; }
#s01 .w1 { top: 222px; font: var(--display-w) 60px/1 var(--display); color: var(--ink); }
#s01 .w2 { top: 300px; font: italic var(--serif-w) 35px/1.1 var(--serif); color: var(--ink2); }
#s01 .w3 { top: 358px; font: 500 20px/1 "JetBrains Mono", monospace; letter-spacing: 1.5px; color: var(--ink2); }
#s01 .ask { position: absolute; left: ${cx - 100}px; top: ${cy - 94}px; width: 200px; height: 188px; display: grid; place-items: center; font: var(--display-w) 188px/1 var(--display); color: var(--link); }
`,
  html(ctx) {
    return `<div class="pw" id="s01-pw">${ctx.plate("vista")}</div>
<div class="big" id="s01-big">711 MB</div>
<div class="what w1" id="s01-w1">Linux, v6.0 to v7.0</div>
<div class="what w2" id="s01-w2">October 2022 to April 2026</div>
<div class="what w3" id="s01-w3">76,872 FILES CHANGED</div>
<div class="ask" id="s01-q" data-layout-allow-overlap>?</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const w = (x, n) => k.word(seg, x, n);
    const svg = $(".plate-svg");
    k.drawPlate(svg, S - 0.1, T, { lbl: 0.9, mainSpread: 0.16, detSpread: 0.4 });
    tl.fromTo($("#s01-pw"), { scale: 1.035, transformOrigin: "62% 30%" }, { scale: 1, duration: T, ease: "none" }, S);
    k.rise($("#s01-w1"), w("Linux") - 0.15, { y: 16, dur: 0.6 });
    k.rise($("#s01-w2"), w("three") - 0.1, { y: 12, dur: 0.5 });
    k.countUp($("#s01-big"), w("711") - 0.15, 1.1, 0, 711, (v) => Math.round(v) + " MB");
    tl.fromTo($("#s01-big"), { opacity: 0, x: -30 }, { opacity: 1, x: 0, duration: 0.5, ease: "power3.out" }, w("711") - 0.2);
    k.rise($("#s01-w3"), w("text") - 0.2, { y: 10, dur: 0.45 });
    // the tab, held up in front of the road
    const g = svg.querySelector(".K-tab"), b = w("browser") - 0.35;
    tl.fromTo(g, { opacity: 0, scale: 0.86, transformOrigin: "50% 60%" }, { opacity: 1, scale: 1, duration: 0.55, ease: "power3.out" }, b);
    k.draw(Array.from(g.querySelectorAll("path")), b, 0.7, 0.2);
    k.pop($("#s01-q"), w("tab") - 0.1, { from: 0.5, dur: 0.6 });
  },
  sfx(ctx) {
    return [
      { name: "tick", at: ctx.word("711"), vol: 0.16 },
      { name: "seal", at: ctx.word("tab"), vol: 0.24 },
    ];
  },
};

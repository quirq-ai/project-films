// 09 A heap is not a memory. The forty remarks of the lab's notes fall in the order they were
// typed. Under them, when you were at the computer on seven days (an example): where the row of
// nights is empty the program knows that you are away. Then the lamp goes on upstairs.

import { css, house, homeLabel, drawerFront } from "./_parts.mjs";
import { heap, heapCss } from "./_heap.mjs";
import { drawer } from "../../assets/plates/src/house-geo.mjs";

const [dx, dy, dw, dh] = drawer(0);
// Seven days of half hours, from noon to noon, so that the night is in the middle. Made up, with
// the project's own rule in mind: a half hour is yours if you were there on three days in ten.
const G = { x: 1064, y: 668, w: 15.4, h: 19 };
const DAYS = ["TUE", "WED", "THU", "FRI", "SAT", "SUN", "MON"];
const NIGHT = "0000000000000000"; // 23:00 to 7:00
const on = [
  "110111111110" + "0000" + "011110" + NIGHT + "11" + "0000" + "1111",
  "111011111100" + "0000" + "111100" + NIGHT + "01" + "0000" + "1111",
  "100111011111" + "1000" + "001111" + NIGHT + "11" + "0000" + "1101",
  "111111100000" + "0000" + "111111" + "1100000000000000" + "00" + "0000" + "0111",
  "001100000110" + "0000" + "011110" + NIGHT + "00" + "0000" + "0011",
  "000011100001" + "1100" + "000000" + NIGHT + "00" + "0110" + "1000",
  "111101111111" + "0000" + "001111" + NIGHT + "11" + "0000" + "1111",
];
const q0 = 22, q1 = 38; // eight hours, the longest run the project's rule allows

export default {
  id: "09",
  css: `
${css("#s09")}
${heapCss("#s09")}
#s09 .K-light .solid { fill: color-mix(in oklab, var(--ink) 15%, var(--bg)); stroke: none; }
#s09 .cell { fill: color-mix(in oklab, var(--ink) 13%, var(--bg)); } #s09 .cell.on { fill: var(--ink2); }
#s09 .day { font: 500 15px "JetBrains Mono", monospace; fill: var(--muted); letter-spacing: 1px; }
#s09 .away { fill: color-mix(in oklab, var(--link) 18%, transparent); stroke: var(--link); stroke-width: 2.6; }
`,
  html(ctx) {
    const cells = on.map((row, d) => `<g class="gridrow" id="s09-g${d}"><text class="day" x="1000" y="${G.y + d * G.h + 13}">${DAYS[d]}</text>${[...row].map((c, i) => `<rect class="cell${c === "1" ? " on" : ""}" x="${(G.x + i * G.w).toFixed(1)}" y="${G.y + d * G.h}" width="${G.w - 2.4}" height="${G.h - 4}"/>`).join("")}</g>`).join("\n");
    const hours = [["12:00", 0], ["18:00", 12], ["0:00", 24], ["6:00", 36], ["12:00", 48]].map(([t, i]) => `<text class="day" x="${G.x + i * G.w}" y="${G.y + 7 * G.h + 18}" text-anchor="middle">${t}</text>`).join("");
    return `${ctx.fig(5, "THE SEVENTH NIGHT, AND FORTY REMARKS")}
${house(ctx, "s09", { on: ["cab", "row0", "row1", "row2", "row3", "row4", "up", "night"], hide: ["hands10"] })}
${homeLabel("s09")}
<svg class="ov" viewBox="0 0 1920 1080">${drawerFront({ id: "s09-d0", x: dx, y: dy, w: dw, h: dh })}</svg>
<svg class="ov" id="s09-heap" viewBox="0 0 1920 1080">${heap("s09")}</svg>
<div class="say hot" id="s09-mine" style="left:1000px;top:300px;font-size:34px">yours lies at<br>the bottom</div>
<svg class="ov" viewBox="0 0 1920 1080"><path class="hot" pathLength="100" id="s09-lead" d="M1072,396Q1040,452 1060,512"/>
<g id="s09-hours">${hours}</g>${cells}
<rect class="away" id="s09-away" x="${(G.x + q0 * G.w - 2).toFixed(1)}" y="${G.y - 5}" width="${((q1 - q0) * G.w + 1.6).toFixed(1)}" height="${7 * G.h + 6}" rx="4"/></svg>
<div class="tag" id="s09-gt" style="left:1000px;top:626px;font-size:17px;letter-spacing:1.6px">YOU AT THE COMPUTER, SEVEN DAYS (EXAMPLE)</div>
<div class="fine" id="s09-rule" style="left:1000px;top:${G.y + 7 * G.h + 32}px;font-size:17px">Until it has seen a week: 2:00 to 6:00.</div>
<div class="say hot" id="s09-q" style="left:${Math.round(G.x + ((q0 + q1) / 2) * G.w)}px;top:${G.y + 7 * G.h + 26}px;transform:translateX(-50%)">usually away</div>`;
  },
  motion(tl, S, T, k, seg) {
    const { $, $$ } = k, w = (x, n) => k.word(seg, x, n);
    k.fade($("#s09 .fig"), S + 0.05, 0.3);
    // the night comes on over the house
    k.draw($$("path", $("#s09-house .K-night")), S + 0.1, 0.8, 0.5);
    // forty cards, one after another
    const t0 = S + 0.15, t1 = w("heap") - 0.9;
    for (let i = 0; i < 40; i++) {
      const t = t0 + ((t1 - t0) * i) / 39;
      tl.fromTo($("#s09-h" + i), { y: -90 - (i % 3) * 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.34, ease: "power2.in" }, t);
    }
    k.rise($("#s09-mine"), w("heap") - 0.1, { y: 12 });
    k.draw([$("#s09-lead")], w("heap") + 0.2, 0.5, 0);
    // when you are there, day by day
    const l = w("so") - 0.1;
    k.fade([$("#s09-gt"), $("#s09-hours")], l, 0.4);
    for (let d = 0; d < 7; d++) tl.fromTo($("#s09-g" + d), { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", duration: 0.5, ease: "none" }, l + 0.15 + d * 0.13);
    k.fade($("#s09-rule"), l + 0.9, 0.4);
    const a = w("away") - 0.2;
    k.fade($("#s09-away"), a, 0.4);
    tl.fromTo($("#s09-q"), { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "none" }, a + 0.15);
    // and then the lamp
    k.fade($("#s09-house .K-light"), w("sorts") - 0.05, 0.25);
  },
  sfx(ctx) {
    const S = ctx.seg.start;
    return [{ name: "page", at: S + 0.3, vol: 0.2 }, { name: "page", at: S + 1.6, vol: 0.16 }, { name: "page", at: S + 3.0, vol: 0.16 }, { name: "page", at: S + 4.3, vol: 0.14 }, { name: "tick", at: ctx.word("sorts") - 0.05, vol: 0.4 }];
  },
};

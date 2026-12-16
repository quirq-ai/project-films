// 11 · The way back. Each agent says one number in its own words: the real lines from the lab
// (lab/out.txt, "came back"), cut with "...". Claude Code needed 14 lines for it and Codex 16: one
// page each, with the line that holds the number marked. The translators pick the number out, and
// the app shows the same thing four times.

import { withKit } from "./_motion.mjs";
import { STRIP } from "../../assets/plates/src/geo.mjs";
import { FOLDERS, leafHtml, mapCss, minisHtml, noteCss, noteHtml, platesHtml, roomNames, routesHtml, rowY, slipCss, slipHtml, stripCss, stripTop, winCss, winHtml } from "./_map.mjs";

const N = `"<b>391</b>"`;
const BACK = [
  `{"type":"stream_event","event":{...,"delta":\n{"type":"text_delta","text":${N}}},...}`,
  `{"method":"item/agentMessage/delta","params":\n{...,"itemId":"msg_1","delta":${N}},...}`,
  `data: {"choices":[{"index":0,"delta":\n{"content":${N}},"finish_reason":null}]}`,
  `data: {"choices":[{"index":0,"delta":\n{"content":${N}},"finish_reason":null}]}`,
];
// How long each line was, and which one held the number (the lab's recording, wire/).
const PAGES = [
  { hit: 6, len: [17741, 188, 2957, 156, 434, 263, 264, 422, 220, 289, 672, 204, 2096, 185] },
  { hit: 9, len: [260, 212, 1924, 1327, 196, 167, 297, 357, 361, 312, 204, 319, 483, 292, 148, 417] },
];
PAGES[1].hit = PAGES[1].len.indexOf(204);
const PW = 150, PX = STRIP.x + STRIP.w - PW;
// a page is as wide as its longest lines: longer ones run off its edge, as they do on a screen
const width = (n) => Math.min(PW - 16, 10 + n * 0.21);

export default {
  id: "11",
  css: `${mapCss("#s11")}${slipCss("#s11")}${stripCss("#s11")}${winCss("#s11")}${noteCss("#s11")}
#s11 .core .K:not(.K-stand):not(.K-standd) { display: none; }
#s11 .rooms .K-t4, #s11 .rooms .K-t4d, #s11 .rooms .K-a4, #s11 .rooms .K-a4d, #s11 .rooms .K-a4c { display: none; }
#s11 .st { width: ${STRIP.w - PW - 14}px; font-size: 18px; }
#s11 .pg rect { fill: var(--surface); stroke: var(--ink); stroke-width: 1.8; }
#s11 .pg path { stroke: color-mix(in oklab, var(--ink) 62%, transparent); stroke-width: 2.3; }
#s11 .pg path.hit { stroke: var(--link); stroke-width: 3.6; }
#s11 .cnt { position: absolute; left: ${STRIP.x}px; font: var(--display-w) 38px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s11 .cnt b { font-weight: var(--display-w); color: var(--link); }
#s11 .si { position: absolute; left: ${STRIP.x}px; font: 500 17px/1 "JetBrains Mono", monospace; letter-spacing: 2px; color: var(--muted); white-space: nowrap; }
#s11 .pick { position: absolute; width: 84px; height: 40px; margin: -20px 0 0 -42px; display: grid; place-items: center; background: var(--link); color: var(--surface); border-radius: 6px; font: 700 25px/1 "JetBrains Mono", monospace; z-index: 5; }
#s11 .ul { position: absolute; left: 132px; width: 78px; height: 4px; background: var(--link); transform-origin: 0 50%; border-radius: 2px; }`,
  html(ctx) {
    const four = [0, 1, 2, 3];
    const page = (p, i) => {
      const y = stripTop(i), g = 55 / (p.len.length - 1), y0 = y + 6.5;
      return `<g id="s11-pg${i}"><rect x="${PX}" y="${y}" width="${PW}" height="${STRIP.h}" rx="4"/>${p.len.map((n, j) => `<path class="${j === p.hit ? "hit" : ""}" d="M${PX + 8} ${y0 + j * g}h${width(n).toFixed(1)}"/>`).join("")}</g>`;
    };
    return `${ctx.fig(ctx.seg.fig, "THE WAY BACK")}
<div class="map core">${ctx.plate("core")}</div>
${winHtml("s11", { answers: true })}
${four.map((i) => `<div class="ul" id="s11-ul${i}" style="top:${rowY(i) + 105}px"></div>`).join("")}
<div class="map rooms">${ctx.plate("rooms")}</div>
${routesHtml("s11")}
<div class="map front">${ctx.plate("front")}</div>
${leafHtml("s11-leaf")}
${platesHtml("s11")}${roomNames("s11")}
${four.map((i) => `<div class="slot" id="s11-slot${i}" style="top:${stripTop(i)}px"></div><div class="st" id="s11-st${i}" style="top:${stripTop(i)}px">${BACK[i]}</div>`).join("")}
<svg class="over pg">${PAGES.map(page).join("")}</svg>
${["<b>14</b> lines", "<b>16</b> lines"].map((t, i) => `<div class="cnt" id="s11-n${i}" style="top:${stripTop(i) - 41}px">${t}</div>`).join("")}
${[2, 3].map((i) => `<div class="si" id="s11-si${i}" style="top:${stripTop(i) - 29}px">A STAND-IN ANSWERED</div>`).join("")}
${minisHtml("s11")}
${noteHtml("s11", "THE APP STILL LISTENS IN TWO WAYS: ONE FOR THE FIRST TWO, ONE FOR THE OTHER TWO.")}
${slipHtml("s11", ["openclaw"])}
${four.map((i) => `<div class="pick" id="s11-pick${i}" data-layout-allow-overlap style="left:880px;top:${stripTop(i) + 14}px">391</div>`).join("")}`;
  },
  motion: withKit(function (tl, S, T, k, seg, el, H, G, $, $$, w) {
    const four = [0, 1, 2, 3];
    four.forEach((i) => tl.fromTo($("#s11-way" + i), { strokeDashoffset: 0, opacity: 0.28 }, { strokeDashoffset: 0, opacity: 0.28, duration: 0.01 }, S));
    // the answers come back, each in its own words
    const back = [w("answers"), w("come"), w("back"), w("just")];
    four.forEach((i) => {
      const t = back[i] - 0.35;
      tl.fromTo($("#s11-slot" + i), { opacity: 1 }, { opacity: 0, duration: 0.2, ease: "none" }, t);
      k.fade($("#s11-st" + i), t, 0.1);
      H.wipe($("#s11-st" + i), t, 0.7, true);
    });
    // how much it took to say one number
    k.fade([$("#s11-si2"), $("#s11-si3")], w("different") - 0.1, 0.35);
    [w("Claude"), w("Codex")].forEach((t, i) => {
      k.fade($("#s11-pg" + i + " rect"), t - 0.15, 0.25);
      const ls = $$("#s11-pg" + i + " path"), end = i ? w("sixteen") + 0.35 : w("fourteen") + 0.45;
      ls.forEach((p, j) => tl.fromTo(p, { scaleX: 0, opacity: 0 }, { scaleX: 1, opacity: 1, transformOrigin: "0% 50%", duration: 0.16, ease: "none" }, t + ((end - t - 0.16) * j) / (ls.length - 1)));
    });
    k.rise($("#s11-n0"), w("fourteen") - 0.08, { y: 12, dur: 0.4 });
    k.rise($("#s11-n1"), w("sixteen") - 0.08, { y: 12, dur: 0.4 });
    // each translator picks out what the app needs
    const p0 = w("picks"), land = [w("see"), w("same"), w("four"), w("times")];
    H.door($("#s11-leaf"), w("needs") - 0.15, w("times") + 0.55);
    k.fade($("#s11-lab3"), w("app") - 0.2, 0.4);
    four.forEach((i) => {
      const c = $("#s11-pick" + i), from = [1308, 1330, 1125, 1125][i] - 880, t = p0 + i * 0.12;
      tl.fromTo(c, { opacity: 0, x: from, y: 33, scale: 0.72 }, { opacity: 1, x: from, y: 33, scale: 0.72, duration: 0.15, ease: "none" }, t);
      tl.fromTo(c, { x: from, y: 33, scale: 0.72 }, { x: 0, y: 0, scale: 1, duration: 0.7, ease: "power2.inOut", immediateRender: false }, t + 0.2);
      tl.fromTo($("#s11-mini" + i), { opacity: 1 }, { opacity: 0, duration: 0.2, ease: "none" }, t + 0.75);
      // behind the wall, down to the door, and out of it into the app
      const go = land[i] - 0.62, top = G.ST[i] + 14;
      tl.fromTo(c, { x: 0, y: 0, scale: 1 }, { x: -85, y: 8, scale: 0.6, duration: 0.2, ease: "power1.in", immediateRender: false }, go - 0.3);
      tl.fromTo(c, { opacity: 1 }, { opacity: 0, duration: 0.08, ease: "none", immediateRender: false }, go - 0.14);
      tl.fromTo(c, { opacity: 0 }, { opacity: 1, duration: 0.08, ease: "none", immediateRender: false }, go + 0.06);
      tl.fromTo(c, { x: 712 - 880, y: 760 - top, scale: 0.5 }, { x: 171 - 880, y: G.RY[i] + 82 - top, scale: 1, duration: 0.5, ease: "power2.out", immediateRender: false }, go + 0.06);
      tl.fromTo(c, { opacity: 1 }, { opacity: 0, duration: 0.15, ease: "none", immediateRender: false }, land[i] - 0.02);
      tl.fromTo($("#s11-wd" + i), { opacity: 1 }, { opacity: 0, duration: 0.2, ease: "none" }, go + 0.1);
      tl.fromTo($("#s11-wa" + i), { opacity: 0, scale: 0.8, transformOrigin: "0% 50%" }, { opacity: 1, scale: 1, duration: 0.3, ease: "back.out(2)" }, land[i] - 0.04);
    });
    k.counter(w("see"), "ANSWERS", 4, 1.4);
    // three hundred and ninety-one
    k.strike(four.map((i) => $("#s11-ul" + i)), w("three") - 0.05, 0.35, 0.16);
    k.pulseMeter(w("three") - 0.1, 2.2);
  }, { ST: [0, 1, 2, 3].map(stripTop), RY: [0, 1, 2, 3].map(rowY) }),
  sfx(ctx) {
    return [
      { name: "keys", at: ctx.word("answers") - 0.2, vol: 0.2 }, { name: "keys", at: ctx.word("Claude") + 0.2, vol: 0.16 }, { name: "keys", at: ctx.word("Codex") + 0.1, vol: 0.16 },
      { name: "tick", at: ctx.word("picks") + 0.05, vol: 0.2 }, { name: "lock", at: ctx.word("needs"), vol: 0.2 },
      ...["see", "same", "four", "times"].map((x) => ({ name: "seal", at: ctx.word(x) - 0.04, vol: 0.18 })),
    ];
  },
};

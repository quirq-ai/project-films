// 04 · One question suits both. The crowd as two walls of the same 1,024 things, in the same
// order: marks for the drawings on the left, and on the right the same marks, which go on "only
// their names" and leave a rule as long as each name is. A glass over the same nine tiles shows
// what each model was given. The drawings in it are ours (FACTS.md).

import { draw, icon, iconCss, smallCss, thingCss } from "./_parts.mjs";
import { GRID, WALL, marks, rules } from "../../assets/plates/src/world.mjs";

const Q = 0.965, SIDE = WALL.side * Q, TOP = 246, LX = 120, RX = 1800 - SIDE;
const T = { c: 14, r: 20 }; // the violin's tile, the same on both walls
const G = 150, Z = 98; // the glass, and the size of a tile in it
const at = (x0) => [x0 + (T.c + 0.5) * WALL.t * Q, TOP + (T.r + 0.5) * WALL.t * Q];
const NEAR = [["lipstick", "lipstick"], ["plug", "electric plug"], ["syringe", "syringe"], ["keyboard", "musical keyboard"], ["violin", "violin"], ["shoe", "mans shoe"], ["horn", "postal horn"], ["microphone", "microphone"], ["pushpin", "pushpin"]];
const skip = [];
for (let r = -1; r <= 1; r++) for (let c = -1; c <= 1; c++) skip.push(`${T.c + c},${T.r + r}`);
const rows = marks({ skip }), names = rules({ skip });
// in the wall itself the nine are a drawing 17 units high, or their rule
const tiny = NEAR.map(([d], i) => draw(d, { x: (T.c - 1 + (i % 3) + 0.5) * WALL.t, y: (T.r - 1 + Math.floor(i / 3) + 0.5) * WALL.t, fit: 17, sw: 1 })).join("");
const wall = (id, x, two) => `<svg class="wall" id="s04-${id}" style="left:${x}px;top:${TOP}px" width="${SIDE}" height="${SIDE}" viewBox="0 0 ${WALL.side} ${WALL.side}"><path class="grid" pathLength="100" d="${GRID}"/><g class="marks">${rows.map((d) => `<path d="${d}"/>`).join("")}<g class="nine">${tiny}</g></g>${two ? `<g class="rules">${names.map((d) => `<path d="${d}"/>`).join("")}</g>` : ""}</svg>`;
const glass = (id, x0, kind) => {
  const [x, y] = at(x0), o = G - 1.5 * Z;
  let inner = `<svg width="${2 * G}" height="${2 * G}" style="position:absolute;left:0;top:0;overflow:visible"><path class="gl" d="M${[0, 1, 2, 3].map((i) => `${o + i * Z} -20V${2 * G + 20}M-20 ${o + i * Z}H${2 * G + 20}`).join("M")}"/><rect class="me" x="${o + Z}" y="${o + Z}" width="${Z}" height="${Z}"/>${kind === "pic" ? NEAR.map(([d], i) => draw(d, { x: o + ((i % 3) + 0.5) * Z, y: o + (Math.floor(i / 3) + 0.5) * Z, fit: 78, sw: 1.9 })).join("") : ""}</svg>`;
  if (kind === "word") inner += NEAR.map(([, n], i) => `<b class="${i === 4 ? "v" : ""}" style="left:${o + (i % 3) * Z}px;top:${o + Math.floor(i / 3) * Z}px;width:${Z}px;height:${Z}px">${n.replace(" ", "<br>")}</b>`).join("");
  return `<div class="glass" id="s04-${id}" style="left:${x - G}px;top:${y - G}px">${inner}</div>`;
};

export default {
  id: "04",
  css: `${thingCss("#s04")}${iconCss("#s04")}${smallCss("#s04")}
#s04 .wall { position: absolute; overflow: visible; fill: none; }
#s04 .wall .grid { stroke: var(--line); stroke-width: 1; stroke-dasharray: 100 110; }
#s04 .wall .marks > path { stroke: var(--ink); stroke-width: 1.3; }
#s04 .wall .rules path { stroke: var(--ink); stroke-width: 1.9; }
#s04 .wall .nine { opacity: 1; }
#s04 .glass { position: absolute; width: ${2 * G}px; height: ${2 * G}px; border-radius: 50%; background: var(--surface); overflow: hidden; border: 5px solid var(--ink); box-shadow: 0 34px 70px -28px rgba(28,27,24,.5), inset 0 0 0 3px var(--surface), inset 0 0 0 4.5px var(--con); box-sizing: content-box; margin: -5px; }
#s04 .glass .gl { stroke: var(--line); stroke-width: 1.5; fill: none; }
#s04 .glass .me { stroke: var(--link); stroke-width: 3.4; fill: color-mix(in oklab, var(--link) 8%, transparent); }
#s04 .glass .th .tm path { fill: var(--surface); }
#s04 .glass b { position: absolute; display: grid; place-content: center; text-align: center; font: var(--display-w) 23px/1 var(--display); color: var(--ink); }
#s04 .glass b.v { color: var(--link); font-size: 35px; }
#s04 .hd { position: absolute; top: 198px; display: flex; align-items: center; gap: 14px; font: 500 22px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--ink); white-space: nowrap; }
#s04 .mid { position: absolute; left: ${LX + SIDE}px; width: ${RX - LX - SIDE}px; text-align: center; }
#s04 .n { top: 252px; font: var(--display-w) 136px/1 var(--display); color: var(--ink); font-variant-numeric: tabular-nums; }
#s04 .u { top: 392px; font: 400 20px/1 "JetBrains Mono", monospace; letter-spacing: 6px; color: var(--muted); }
#s04 .ask { top: 474px; font: var(--display-w) 58px/1.04 var(--display); color: var(--ink); }
#s04 .ask em { font-style: normal; color: var(--link); }
#s04 .over { position: absolute; inset: 0; overflow: visible; fill: none; }
#s04 .wire { stroke: var(--link); stroke-width: 2.4; stroke-dasharray: 100 110; }
#s04 .dot { fill: var(--link); }`,
  html(ctx) {
    const [lx, y] = at(LX), [rx] = at(RX);
    return `${ctx.fig(1, "RUN ON THIS MAC · TWO MODELS THAT SHIP WITH MACOS · 1,024 EMOJI AND THEIR NAMES")}
<div class="hd" id="s04-hl" style="left:${LX}px">${icon("sees", 38)}<span>SEES</span></div>
<div class="hd" id="s04-hr" style="left:${RX}px">${icon("reads", 38)}<span>READS</span></div>
${wall("wl", LX, false)}${wall("wr", RX, true)}
<div class="mid n" id="s04-n" data-layout-allow-overlap>1,024</div><div class="mid u" id="s04-u" data-layout-allow-overlap>EMOJI</div>
<div class="mid ask" id="s04-ask"><span id="s04-a1" data-layout-allow-overlap>Which ten<br>are most like</span><br><em id="s04-a2" data-layout-allow-overlap>a violin?</em></div>
<svg class="over" viewBox="0 0 1920 1080"><path class="wire" id="s04-w1" pathLength="100" d="M900 ${y + 78}C840 ${y + 92} ${lx + 250} ${y + 70} ${lx + G + 4} ${y + 24}"/><path class="wire" id="s04-w2" pathLength="100" d="M1020 ${y + 78}C1080 ${y + 92} ${rx - 250} ${y + 70} ${rx - G - 4} ${y + 24}"/>
<g id="s04-v">${draw("violin", { x: 960, y: 762, fit: 178, rot: 35, sw: 2.5 })}</g></svg>
${glass("gl", LX, "pic")}${glass("gr", RX, "word")}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.1);
    // the same question, to both: two empty walls
    k.draw($$(".wall .grid"), S + 0.05, 1.1, 0.1);
    k.rise($$("#s04-hl, #s04-hr"), S + 0.2, { y: 10, dur: 0.5, stagger: 0.1 });
    k.draw($$(".hd .ico path, .hd .ico circle"), S + 0.25, 0.6, 0.5);
    tl.fromTo($$(".nine"), { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none" }, w("thousand") + 0.5);
    // a thousand emoji: both walls fill, row by row
    for (const id of ["#s04-wl", "#s04-wr"]) tl.fromTo($$(id + " .marks > path"), { opacity: 0 }, { opacity: 1, duration: 0.12, ease: "none", stagger: 0.03 }, w("thousand") - 0.2);
    k.rise($("#s04-n"), w("thousand") - 0.15, { y: 18, dur: 0.5 });
    k.countUp($("#s04-n"), w("thousand") - 0.1, 1.0, 1, 1024);
    k.counter(w("thousand") - 0.1, "THE CROWD", 1024, 1.0);
    k.rise($("#s04-u"), w("emoji") - 0.1, { y: 8, dur: 0.4 });
    k.rise($("#s04-a1"), w("which") - 0.05, { y: 16, dur: 0.5 });
    k.rise($("#s04-a2"), w("violin") - 0.15, { y: 16, dur: 0.5 });
    const v = $("#s04-v");
    tl.fromTo(v, { opacity: 0 }, { opacity: 1, duration: 0.15, ease: "none" }, w("violin") - 0.1);
    k.draw([...v.querySelectorAll("path")], w("violin") - 0.1, 0.5, 0.6);
    // one gets the pictures
    const open = (sel, at) => tl.fromTo($(sel), { opacity: 0, scale: 0.12 }, { opacity: 1, scale: 1, duration: 0.6, ease: "back.out(1.35)" }, at);
    k.draw($$("#s04-w1"), w("gets") - 0.1, 0.5, 0);
    open("#s04-gl", w("pictures") - 0.35);
    // the other keeps only their names
    k.draw($$("#s04-w2"), w("other") + 0.05, 0.5, 0);
    tl.fromTo($$("#s04-wr .marks > path, #s04-wr .nine"), { opacity: 1 }, { opacity: 0, duration: 0.2, ease: "none", stagger: 0.016, immediateRender: false }, w("gets", 1) - 0.15);
    tl.fromTo($$("#s04-wr .rules path"), { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none", stagger: 0.016 }, w("gets", 1) - 0.02);
    open("#s04-gr", w("only") - 0.05);
  },
  sfx(ctx) {
    return [
      { name: "keys", at: ctx.word("thousand") - 0.1, vol: 0.18 },
      { name: "tick", at: ctx.word("pictures"), vol: 0.18 },
      { name: "page", at: ctx.word("only"), vol: 0.2 },
      { name: "tick", at: ctx.word("names"), vol: 0.18 },
    ];
  },
};

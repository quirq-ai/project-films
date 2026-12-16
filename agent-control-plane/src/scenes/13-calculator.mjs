// 13 · Night. If the core doesn't know who's there, anything should fit. So: bc, the calculator in
// the terminal. The door stays shut, because it has no card. Then it gets one, and a translator.
// The two files are shown as they are (lab/calculator/), with one line of each enlarged.

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { withKit } from "./_motion.mjs";
import { AGENT, BC, CALC, CORE, PLATES, STRIP, room } from "../../assets/plates/src/geo.mjs";
import { C } from "../../assets/plates/src/figures.mjs";
import { boxesHtml, leafHtml, mapCss, platesHtml, railHtml, roomNames, slipCss, slipHtml } from "./_map.mjs";

const lab = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../lab/calculator");
const read = (f) => fs.readFileSync(path.join(lab, f), "utf8").trimEnd().split("\n");
const CARD = read("manifest.json"), CODE = read("adapter.py");
if (CARD.length !== 8 || CODE.length !== 17) throw new Error("the calculator is not 8 and 17 lines any more");
const F = room(4).top, hitCard = CARD.findIndex((l) => l.includes('"binary"')), hitCode = CODE.findIndex((l) => l.includes('"times"'));
const B = { x: 812, y: 213, w: 984, h: 520 };

export default {
  id: "13",
  css: `${mapCss("#s13")}${slipCss("#s13")}
#s13 .np .q { position: absolute; }
#s13 .qm { position: absolute; right: ${1920 - STRIP.x - STRIP.w}px; width: 40px; text-align: center; font: italic var(--serif-w) 40px/1 var(--serif); color: var(--link); }
#s13 .spot { stroke: var(--link); stroke-width: 2.4; stroke-dasharray: 8 8; }
#s13 .any { position: absolute; left: ${STRIP.x}px; top: ${F + 44}px; width: ${STRIP.w}px; text-align: right; font: italic var(--serif-w) 40px/1 var(--serif); color: var(--link); white-space: nowrap; }
#s13 .calc { transform-origin: ${CALC.x}px ${CALC.y}px; }
#s13 .calc .K { color: var(--ink); } #s13 .calc .K-calcd { color: var(--ink2); }
#s13 .bc { position: absolute; left: ${CALC.x + CALC.s * C.plate[0]}px; top: ${CALC.y + CALC.s * C.plate[1]}px; width: ${CALC.s * C.plate[2]}px; height: ${CALC.s * C.plate[3]}px; display: grid; place-items: center; font: 700 25px/1 "JetBrains Mono", monospace; color: var(--link); }
#s13 .t1 { position: absolute; left: 126px; top: 218px; font: 700 78px/1 "JetBrains Mono", monospace; letter-spacing: -2px; color: var(--link); }
#s13 .t2 { position: absolute; left: 244px; top: 222px; font: var(--display-w) 43px/43px var(--display); color: var(--ink); white-space: nowrap; }
#s13 .t3 { position: absolute; left: 128px; top: 325px; font: 500 17px/1 "JetBrains Mono", monospace; letter-spacing: 1.6px; color: var(--muted); white-space: nowrap; }
#s13 .no { position: absolute; left: 836px; top: ${F + 24}px; font: 500 17px/1 "JetBrains Mono", monospace; letter-spacing: 2px; color: var(--muted); white-space: nowrap; }
#s13 .no2 { position: absolute; left: 836px; top: ${F + 58}px; font: 500 33px/1 "JetBrains Mono", monospace; color: var(--ink); white-space: pre; }
#s13 .no2 b { font-weight: 700; color: var(--link); }
#s13 .pn { position: absolute; box-sizing: border-box; border: 2.2px solid var(--ink); border-radius: 12px; background: var(--surface); z-index: 3; }
#s13 .pn .hd { position: absolute; left: 22px; right: 22px; top: 12px; height: 38px; display: flex; justify-content: space-between; align-items: baseline; font: var(--display-w) 37px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s13 .pn .hd span:last-child { color: var(--link); }
#s13 .pn .rl { position: absolute; left: 0; right: 0; top: 58px; border-top: 1.5px solid var(--line); }
#s13 .cd { position: absolute; font-family: "JetBrains Mono", monospace; font-variant-ligatures: none; color: var(--ink2); white-space: pre; }
#s13 .cd .hit { color: var(--ink); background: color-mix(in oklab, var(--link) 26%, transparent); }
#s13 .big { position: absolute; display: flex; align-items: center; justify-content: center; box-sizing: border-box; border: 2.4px solid var(--link); border-radius: 8px; background: var(--surface); font-family: "JetBrains Mono", monospace; font-variant-ligatures: none; font-weight: 600; color: var(--ink); white-space: pre; }
#s13 .big b { font-weight: 700; color: var(--link); }
#s13 .bl { position: absolute; font: italic var(--serif-w) 29px/1 var(--serif); color: var(--link); white-space: nowrap; }
#s13 .sum { position: absolute; left: ${STRIP.x}px; top: ${F + 22}px; width: ${STRIP.w}px; text-align: center; font: var(--display-w) 66px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s13 .sum2 { position: absolute; left: ${STRIP.x}px; top: ${F + 96}px; width: ${STRIP.w}px; text-align: center; font: 500 17px/1 "JetBrains Mono", monospace; letter-spacing: 2px; color: var(--muted); white-space: nowrap; }`,
  html(ctx) {
    const e = ctx.esc, four = [0, 1, 2, 3];
    const marked = (l) => l.slice(0, l.length - l.trimStart().length) + `<span class="hit">${e(l.trimStart())}</span>`;
    const code = (ls, hit) => ls.map((l, i) => (i === hit ? marked(l) : e(l))).join("\n");
    return `${ctx.fig(ctx.seg.fig, "A FIFTH PLACE")}
<div class="map core" id="s13-core">${ctx.plate("core")}</div>
<div id="s13-front54">${boxesHtml("s13-boxes")}${railHtml("THE CORE", "s13-rail")}</div>
<div class="map calc" id="s13-calc">${ctx.plate("calc")}</div>
<div class="bc" id="s13-bc">bc</div>
<div class="t1" id="s13-t1">bc</div><div class="t2" id="s13-t2">the calculator<br>in the terminal</div><div class="t3" id="s13-t3">/usr/bin/bc &nbsp;IT COMES WITH macOS</div>
<div class="map rooms" id="s13-rooms">${ctx.plate("rooms")}</div>
<div class="map front">${ctx.plate("front")}</div>
${leafHtml("s13-leaf")}
${platesHtml("s13", 5)}${roomNames("s13", 4)}
${four.map((i) => `<div class="qm" id="s13-qm${i}" style="top:${room(i).top + 6}px">?</div>`).join("")}
<svg class="over"><rect class="spot" id="s13-spot" x="${AGENT.x - 4}" y="${F + 8}" width="118" height="${room(4).floor - F - 12}" rx="8"/></svg>
<div class="any" id="s13-any">anything that fits?</div>
<div class="no" id="s13-no">THE APP'S REPLY</div><div class="no2" id="s13-no2"><b>404</b>  No agent is named 'calculator'; ...</div>
<div class="pn" id="s13-pa" style="left:${CORE.x}px;top:${CORE.y}px;width:${CORE.w}px;height:${CORE.b - CORE.y}px"><div class="hd"><span>its card</span><span>8 lines</span></div><div class="rl"></div>
<div class="cd" style="left:17px;top:74px;font-size:16.4px;line-height:27px">${code(CARD, hitCard)}</div>
<div class="bl" id="s13-bla" style="left:22px;top:326px">which program to start</div>
<div class="big" id="s13-biga" style="left:20px;top:370px;width:436px;height:78px;font-size:29px">"binary": <b>"/usr/bin/bc"</b></div></div>
<div class="pn" id="s13-pb" style="left:${B.x}px;top:${B.y}px;width:${B.w}px;height:${B.h}px"><div class="hd"><span>its translator</span><span>17 lines</span></div><div class="rl"></div>
<div class="cd" style="left:22px;top:72px;font-size:14.7px;line-height:25.4px">${code(CODE, hitCode)}</div>
<div class="bl" id="s13-blb" style="left:382px;top:226px">a word becomes a sign</div>
<div class="big" id="s13-bigb" style="left:380px;top:262px;width:578px;height:66px;font-size:30px">question.replace(<b>"times"</b>, <b>"*"</b>)</div></div>
<div class="sum" id="s13-sum">26 lines in all</div><div class="sum2" id="s13-sum2">8 + 17, AND 1 LINE OF SETTINGS</div>
${slipHtml("s13", ["calculator"])}`;
  },
  motion: withKit(function (tl, S, T, k, seg, el, H, G, $, $$, w) {
    const four = [0, 1, 2, 3], slip = $("#s13-slip"), tag = $("#s13-tag-calculator"), string = $("#s13-string");
    const K = (n) => $$("#s13-rooms .K-" + n);
    // the fifth pair is not there yet
    tl.fromTo([...K("a4"), ...K("a4d"), ...K("a4c")], { opacity: 0 }, { opacity: 0, duration: 0.01 }, S);
    tl.fromTo($("#s13-np4"), { opacity: 0 }, { opacity: 0, duration: 0.01 }, S);
    // the core doesn't know who's there
    four.forEach((i) => {
      tl.fromTo($("#s13-rn" + i), { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none" }, w("know") - 0.15 + i * 0.1);
      k.pop($("#s13-qm" + i), w("know") + 0.05 + i * 0.1, { from: 0.4, dur: 0.4 });
      tl.fromTo($("#s13-qm" + i), { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none", immediateRender: false }, w("small") + i * 0.05);
      tl.fromTo($("#s13-rn" + i), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none", immediateRender: false }, w("small") + 0.2 + i * 0.05);
    });
    tl.fromTo($("#s13-spot"), { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "none" }, S + 0.1);
    k.rise($("#s13-any"), w("anything") - 0.1, { y: 10, dur: 0.45 });
    tl.fromTo($("#s13-any"), { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none", immediateRender: false }, w("small"));
    // a calculator, in place of the cabinet
    const c = w("tried") - 0.35;
    const cab = ["carc", "carcd", "small", "knob", "large", "lock"].flatMap((n) => $$("#s13-core .K-" + n));
    tl.fromTo([...cab, $("#s13-front54")], { opacity: 1 }, { opacity: 0, duration: 0.35, ease: "none" }, c);
    H.on(["calc"], c + 0.2, 0.5, 0.9); H.on(["calcd"], c + 0.5, 0.4, 0.8); H.on(["crank"], c + 0.9, 0.4, 0.3);
    k.fade($("#s13-bc"), w("calculator") + 0.2, 0.3);
    k.rise([$("#s13-t1"), $("#s13-t2")], w("calculator") + 0.1, { y: 14, dur: 0.5, stagger: 0.1 });
    k.rise($("#s13-t3"), w("comes") - 0.1, { y: 8, dur: 0.4 });
    k.draw([string], w("comes") + 0.2, 0.4, 0);
    k.pop(tag, w("this") + 0.1, { from: 0.5, dur: 0.45 });
    // the app turned it away: the door stays shut
    const h = w("turned") - 0.42;
    tl.fromTo(slip, { x: 0, y: 0, scale: 1, rotation: 0 }, { x: 306, y: -24, scale: 0.28, rotation: 0, duration: 0.45, ease: "power2.in" }, h);
    tl.fromTo(slip, { x: 306, y: -24, scale: 0.28, rotation: 0 }, { x: 236, y: 22, scale: 0.36, rotation: -14, duration: 0.3, ease: "power2.out", immediateRender: false }, h + 0.45);
    tl.fromTo(slip, { x: 236, y: 22, scale: 0.36, rotation: -14 }, { x: 0, y: 0, scale: 1, rotation: 0, duration: 0.7, ease: "power2.inOut", immediateRender: false }, h + 0.95);
    tl.fromTo($("#s13-leaf"), { x: 0 }, { x: 3, duration: 0.05, ease: "none" }, h + 0.45);
    tl.fromTo($("#s13-leaf"), { x: 3 }, { x: 0, duration: 0.35, ease: "elastic.out(1, 0.3)", immediateRender: false }, h + 0.5);
    k.fade($("#s13-no"), h + 0.5, 0.2); H.wipe($("#s13-no2"), h + 0.5, 0.35);
    const off = w("card") + 0.3;
    tl.fromTo([$("#s13-no"), $("#s13-no2")], { opacity: 1 }, { opacity: 0, duration: 0.25, ease: "none", immediateRender: false }, off);
    // so we gave it a card
    const g = w("gave") - 0.1;
    tl.fromTo([$("#s13-t1"), $("#s13-t2"), $("#s13-t3"), $("#s13-bc")], { opacity: 1 }, { opacity: 0, duration: 0.25, ease: "none", immediateRender: false }, g);
    const m = G.MOVE;
    tl.fromTo($("#s13-calc"), { x: 0, y: 0, scale: 1 }, { x: m.x, y: m.y, scale: m.s, duration: 0.9, ease: "power2.inOut" }, g + 0.05);
    tl.fromTo($("#s13-calc"), { opacity: 1 }, { opacity: 0, duration: 0.15, ease: "none", immediateRender: false }, g + 0.95);
    tl.fromTo([...K("a4"), ...K("a4d"), ...K("a4c")], { opacity: 0 }, { opacity: 1, duration: 0.15, ease: "none", immediateRender: false }, g + 0.88);
    tl.fromTo($("#s13-spot"), { opacity: 1 }, { opacity: 0, duration: 0.2, ease: "none", immediateRender: false }, g + 0.85);
    tl.fromTo($("#s13-pa"), { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, w("card") - 0.2);
    k.rise([$("#s13-bla"), $("#s13-biga")], w("card") + 0.25, { y: 12, dur: 0.4, stagger: 0.08 });
    tl.fromTo($("#s13-np4"), { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.45, ease: "back.out(2)", immediateRender: false }, w("card") + 0.1);
    // and a translator
    tl.fromTo($("#s13-pb"), { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, w("translator") - 0.25);
    tl.fromTo(four.map((i) => $("#s13-rn" + i)), { opacity: 1 }, { opacity: 0, duration: 0.25, ease: "none", immediateRender: false }, w("translator") - 0.2);
    k.rise([$("#s13-blb"), $("#s13-bigb")], w("translator") + 0.2, { y: 12, dur: 0.4, stagger: 0.08 });
    H.on(["t4"], w("translator") - 0.1, 0.45, 0.3); H.on(["t4d"], w("translator") + 0.1, 0.4, 0.2);
    tl.fromTo(K("fill4"), { opacity: 1 }, { opacity: 0, duration: 0.1, ease: "none" }, w("translator") - 0.1);
    k.rise($("#s13-sum"), w("twenty-six") - 0.1, { y: 16, dur: 0.45 });
    k.rise($("#s13-sum2"), w("twenty-six") + 0.25, { y: 8, dur: 0.4 });
  }, { MOVE: { x: BC.x - CALC.x, y: BC.y - CALC.y, s: BC.s / CALC.s } }),
  sfx(ctx) {
    return [
      { name: "pencil", at: ctx.word("tried"), vol: 0.22 }, { name: "seal", at: ctx.word("this") + 0.1, vol: 0.2 },
      { name: "lock", at: ctx.word("turned") + 0.03, vol: 0.34 },
      { name: "whoosh", at: ctx.word("gave"), vol: 0.14 }, { name: "page", at: ctx.word("card") - 0.15, vol: 0.2 }, { name: "page", at: ctx.word("translator") - 0.2, vol: 0.2 },
      { name: "seal", at: ctx.word("twenty-six"), vol: 0.2 },
    ];
  },
};

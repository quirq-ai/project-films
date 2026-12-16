// 12 · What the map doesn't say. The shore at night, and thirty-six lanterns that are in the list: they
// light one by one along the water, and each lights the lines of the plan round it. Their two labels
// find no row in the key and drop out. Then the day map slides over, with everything the table knows
// and not one lantern; their light shows through the paper for a moment and is gone. (A dark layer goes
// with the sheet, under the lights, so that the light comes through and the night's lettering doesn't.)
// The warm light is this film's only colour beside the accent, and it stands for real things only.

import { keyCss, rowBox } from "./_key.mjs";
import { over, PLAN, shoreCss, without } from "./_shore.mjs";
import { benches, fences, gateSign, kitCss, names, ROAD_AT, tag, thingsCss, toilets } from "./_kit.mjs";
import { LANTERNS } from "../../assets/plates/src/shore-geo.mjs";
import { PALETTE } from "../film.mjs";

const day = Object.entries(PALETTE.day).map(([k, v]) => `--${k}:rgb(${v})`).join(";") + `;--line:rgba(${PALETTE.day.ink},.18);--con:rgba(${PALETTE.day.ink},.3)`;
const warm = "--ink:rgb(255,206,140);--ink2:rgb(255,190,112);--bg:rgb(60,44,22)";
const lights = [...LANTERNS].sort((a, b) => a[0] - b[0]); // as someone would light them, walking along the shore
const [, Y0, , RH] = rowBox("tree");

export default {
  id: "12",
  css: `${shoreCss("#s12")}${keyCss("#s12")}${kitCss("#s12")}${thingsCss("#s12")}
#s12 .wrap { position: absolute; left: ${PLAN.x}px; top: ${PLAN.y}px; width: ${PLAN.w}px; height: ${PLAN.h}px; overflow: hidden; }
#s12 .wrap > svg { position: absolute; left: 0; top: 0; width: ${PLAN.w}px; height: ${PLAN.h}px; overflow: visible; fill: none; }
#s12 .lit svg { width: ${PLAN.w}px; height: ${PLAN.h}px; }
#s12 .core { fill: rgb(255,236,200); }
#s12 .sheet { position: absolute; inset: 0; background: var(--bg); color: var(--ink); box-shadow: -34px 0 70px rgba(0,0,0,.55); }
#s12 .under { position: absolute; inset: 0; background: var(--bg); }
#s12 .sheet .plan { left: 0; top: 0; }
#s12 .num { position: absolute; left: 148px; top: 222px; font: var(--display-w) 80px/1 var(--display); white-space: nowrap; }
#s12 .sheet .num { left: 38px; top: 18px; color: var(--ink); }
#s12 .cmp { position: absolute; left: ${rowBox("tree")[0]}px; top: ${Y0}px; width: ${rowBox("tree")[2]}px; height: ${RH}px; box-shadow: inset 0 0 0 3px var(--ink); }
`,
  html(ctx) {
    const shore = ctx.plate("shore"), A = tag({ id: "s12-ta", x: 1040, y: 383, text: "lamp", size: 22, h: 44 }), B = tag({ id: "s12-tb", x: 877, y: 565, text: "toro", size: 22, h: 44 });
    return `${ctx.fig(1, "THE SHORE OF THE TWO GATES, AT NIGHT")}
<div class="plan" id="s12-plan">${without(shore, "dots", "names")}</div>
<div class="wrap"><svg viewBox="0 0 ${PLAN.w} ${PLAN.h}">
<defs><radialGradient id="s12-gw"><stop offset="0" stop-color="rgb(255,224,168)" stop-opacity=".95"/><stop offset=".1" stop-color="rgb(255,196,112)" stop-opacity=".6"/><stop offset=".42" stop-color="rgb(255,172,84)" stop-opacity=".17"/><stop offset="1" stop-color="rgb(255,160,70)" stop-opacity="0"/></radialGradient>
<radialGradient id="s12-gm"><stop offset="0" stop-color="#fff"/><stop offset=".45" stop-color="#fff" stop-opacity=".7"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
<mask id="s12-m" maskUnits="userSpaceOnUse" x="0" y="0" width="${PLAN.w}" height="${PLAN.h}">${lights.map(([x, y]) => `<circle class="lm" cx="${x}" cy="${y}" r="66" fill="url(#s12-gm)"/>`).join("")}</mask></defs>
<g class="lit" mask="url(#s12-m)" style="${warm}">${without(shore, "dots", "names", ".L-lbl")}</g></svg></div>
<div class="num" id="s12-n" style="color:rgb(255,206,140)">36</div><div class="sp" id="s12-nt" style="left:150px;top:308px">LANTERNS IN THE LIST</div>
<svg class="over" viewBox="0 0 1920 1080">${names("s12-nm")}</svg>
<div class="wrap"><div class="under" id="s12-un"></div></div>
<div class="wrap"><svg viewBox="0 0 ${PLAN.w} ${PLAN.h}">
${lights.map(([x, y]) => `<g class="lt"><circle cx="${x}" cy="${y}" r="46" fill="url(#s12-gw)"/><circle class="core" cx="${x}" cy="${y}" r="3.3"/></g>`).join("")}
</svg></div>
<div class="wrap"><div class="sheet" id="s12-sh" style="${day}"><div class="plan">${over(without(shore, "dots"))}</div>
<svg class="over" style="left:-${PLAN.x}px;top:-${PLAN.y}px" viewBox="0 0 1920 1080">${benches()}${toilets()}${fences()}${gateSign(ROAD_AT, "s12-sg", "hot", 42)}</svg>
<div class="num" data-layout-allow-overlap>0</div><div class="sp" data-layout-allow-overlap style="left:40px;top:104px">LANTERNS ON THE MAP</div></div></div>
<div class="key" id="s12-key">${ctx.plate("key")}</div>
<div class="cmp" id="s12-cmp"></div>
<div class="kfoot" id="s12-f"><span id="s12-f1">NO ROW, SO NOTHING IS DRAWN.</span><span id="s12-f2">AND NOTHING IS SAID.</span></div>
<svg class="over" viewBox="0 0 1920 1080">${A.svg}${B.svg}</svg>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    const to = (e, a, b, at, dur, ease = "none") => tl.fromTo(e, a, { ...b, duration: dur, ease, immediateRender: false }, at);
    $(".plate-key .K-wait").style.display = "none";
    const key = $("#s12-key"), cmp = $("#s12-cmp"), H = 84;
    tl.fromTo($("#s12-plan"), { opacity: 0 }, { opacity: 0.5, duration: 0.5, ease: "none" }, S);
    k.fade([$(".fig"), $("#s12-nm")], S, 0.4);
    k.fade(key, S, 0.3);
    // it goes down the table, finds none, and doesn't say so
    const scan = (at, dur) => { to(cmp, { y: 0 }, { y: 5 * H }, at, dur); to(cmp, { opacity: 1 }, { opacity: 0 }, at + dur, 0.15); };
    tl.fromTo(cmp, { opacity: 0 }, { opacity: 1, duration: 0.12, ease: "none" }, S + 0.2);
    scan(S + 0.35, w("none") - S - 0.35);
    k.fade($("#s12-f1"), w("none") + 0.05, 0.3);
    k.fade($("#s12-f2"), w("say") - 0.05, 0.3);
    to(key, { opacity: 1 }, { opacity: 0.45 }, w("The") - 0.3, 0.6);
    // the lanterns, one by one
    const lt = $$(".lt"), lm = $$(".lm"), t0 = w("list") - 0.1, step = (w("shore") + 0.25 - t0) / lt.length;
    tl.fromTo(lt, { opacity: 0, scale: 0.35, transformOrigin: "50% 50%" }, { opacity: 1, scale: 1, duration: 0.6, ease: "power2.out", stagger: step }, t0);
    tl.fromTo(lm, { opacity: 0, scale: 0.35, transformOrigin: "50% 50%" }, { opacity: 1, scale: 1, duration: 0.8, ease: "power2.out", stagger: step }, t0);
    k.rise($("#s12-n"), w("thirty-six") - 0.05, { y: 14, dur: 0.5 });
    k.fade($("#s12-nt"), w("lanterns") - 0.1, 0.35);
    // their labels go to the key, and find no row
    const a = $("#s12-ta"), b = $("#s12-tb"), go = w("labels") - 0.1;
    k.fade([a, b], w("Their") - 0.45, 0.2);
    to(key, { opacity: 0.45 }, { opacity: 1 }, w("Their"), 0.3);
    to(a, { x: 0, y: 0 }, { x: 1232 - 1155, y: 341 - 405 }, go, 0.4, "power3.inOut");
    to(b, { x: 0, y: 0 }, { x: 1232 - 992, y: 425 - 587 }, go, 0.45, "power3.inOut");
    to(cmp, { opacity: 0 }, { opacity: 1 }, go + 0.32, 0.08);
    scan(go + 0.4, w("no") + 0.12 - go - 0.4);
    [[a, 77, -64, -13], [b, 240, -162, 12]].forEach(([e, x, y, r], i) => {
      to(e, { x, y, rotation: 0, transformOrigin: "84% 50%" }, { x: x - 22, y: y + 150, rotation: r }, w("row") - 0.05 + i * 0.07, 0.62, "power2.in");
      to(e, { opacity: 1 }, { opacity: 0 }, w("row") + 0.3 + i * 0.07, 0.27);
    });
    // the map as it is, laid over them: their light shows through the paper, then not
    const on = w("so", 1) - 0.15;
    to(key, { opacity: 1 }, { opacity: 0.45 }, on, 0.6);
    tl.fromTo([$("#s12-sh"), $("#s12-un")], { x: 1150 }, { x: 0, duration: 1.15, ease: "power3.inOut" }, on);
    tl.fromTo($("#s12-sh"), { opacity: 0.87 }, { opacity: 1, duration: 0.9, ease: "power1.inOut" }, w("as") + 0.05);
  },
  sfx(ctx) {
    const w = (x, n) => ctx.word(x, n);
    return [{ name: "tick", at: w("none"), vol: 0.12 }, { name: "bell", at: w("lanterns") - 0.1, vol: 0.12 }, { name: "tick", at: w("row"), vol: 0.14 }, { name: "whoosh", at: w("so", 1), vol: 0.16 }];
  },
};

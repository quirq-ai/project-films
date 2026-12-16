// 14 · From a thousand to fifteen million. If it were the same picture, a glass over the violin's
// corner would show the same things on both. A thousand things is the wall of frame 04; fifteen
// million is 14,648 of those walls, drawn to scale: the blue one is the first.

import { mapCss, smallCss, thingCss } from "./_parts.mjs";
import { PAIR, coast, glass, heads, lanes, mapAt, pairCss, sheet, sight } from "./_maps.mjs";
import { GRID, WALL, marks } from "../../assets/plates/src/world.mjs";

const Y = 528, SAME = ["guitar", "trumpet", "saxophone"];
// the field: 196 walls across, 74 rows and 144 more make 14,648 walls of 1,024: 15 million
const F = { x: 120, y: 218, cols: 196, rows: 74, more: 144 };
const CELL = 1680 / F.cols, K = CELL / WALL.side, Z = WALL.side / CELL;
const ME = { c: 62, r: 22 }, bx = F.x + ME.c * CELL, by = F.y + ME.r * CELL;
const rows = marks();

export default {
  id: "14",
  css: `${thingCss("#s14")}${mapCss("#s14")}${pairCss("#s14")}${smallCss("#s14")}
#s14 .eqs { position: absolute; left: 910px; width: 100px; top: ${Y - 62}px; text-align: center; font: var(--display-w) 120px/1 var(--display); color: var(--link); }
#s14 .zw { position: absolute; inset: 0; clip-path: inset(${F.y}px 120px ${1080 - F.y - Math.ceil((F.rows + 1) * CELL)}px 120px); }
#s14 .zw svg { position: absolute; inset: 0; overflow: visible; fill: none; }
#s14 .wm { stroke: var(--ink); stroke-width: 1.3; }
#s14 .wg { stroke: var(--line); stroke-width: 1; }
#s14 .sq { fill: color-mix(in oklab, var(--ink) 54%, var(--bg)); }
#s14 .one { fill: var(--link); }
#s14 .big { position: absolute; font: var(--display-w) 168px/0.9 var(--display); color: var(--ink); font-variant-numeric: tabular-nums; white-space: nowrap; }
#s14 .sub { position: absolute; font: italic var(--serif-w) 40px/1.1 var(--serif); color: var(--ink2); white-space: nowrap; }
#s14 .slab { position: absolute; background: var(--surface); border: 2px solid var(--ink); border-radius: 6px; box-shadow: 0 30px 60px -30px rgba(28,27,24,.6); }
#s14 #s14-card { left: 822px; top: 520px; width: 784px; height: 212px; }
#s14 #s14-num { left: 43px; top: 30px; font-size: 184px; line-height: .84; }
#s14 #s14-tag { left: ${Math.round(bx + 74)}px; top: ${Math.round(by - 34)}px; width: 300px; height: 70px; }
#s14 #s14-tag b { position: absolute; left: 20px; top: 12px; font: var(--display-w) 46px/1 var(--display); color: var(--link); }
#s14 #s14-tag i { position: absolute; left: 128px; top: 20px; font: italic var(--serif-w) 28px/1 var(--serif); color: var(--ink2); white-space: nowrap; }
#s14 .lead { stroke: var(--link); stroke-width: 3; stroke-dasharray: 100 110; }`,
  html(ctx) {
    return `${ctx.fig(9, "FROM A THOUSAND THINGS TO FIFTEEN MILLION, DRAWN TO SCALE")}
<div id="s14-pair"><svg class="over" viewBox="0 0 1920 1080">${mapAt("s14-ma", "l", Y, sheet() + coast() + lanes("A"))}${mapAt("s14-mb", "r", Y, sheet() + coast() + lanes("A"))}${sight("s14-sa", "l", Y, "A")}${sight("s14-sb", "r", Y, "A")}</svg>
${heads("s14", Y)}<div class="eqs" id="s14-eq">=</div>${glass("s14-ga", "l", Y, "A", SAME)}${glass("s14-gb", "r", Y, "A", SAME)}</div>
<div class="zw" id="s14-zw"><svg viewBox="0 0 1920 1080"><defs>
<pattern id="s14-pm" patternUnits="userSpaceOnUse" x="${F.x}" y="${F.y}" width="${CELL}" height="${CELL}"><g transform="scale(${K})"><path class="wg" d="M0 0H${WALL.side}V${WALL.side}H0Z"/>${rows.map((d) => `<path class="wm" d="${d}"/>`).join("")}</g></pattern>
<pattern id="s14-ps" patternUnits="userSpaceOnUse" x="${F.x}" y="${F.y}" width="${CELL}" height="${CELL}"><rect class="sq" x="0.9" y="0.9" width="${CELL - 1.8}" height="${CELL - 1.8}"/></pattern></defs>
<g id="s14-zoom" data-fx="${bx + CELL / 2}" data-fy="${by + CELL / 2}" data-z="${Z}">
${["pm", "ps"].map((p) => `<g id="s14-f${p}"><rect fill="url(#s14-${p})" x="${F.x}" y="${F.y}" width="${F.cols * CELL}" height="${F.rows * CELL}"/><rect fill="url(#s14-${p})" x="${F.x}" y="${F.y + F.rows * CELL}" width="${F.more * CELL}" height="${CELL}"/></g>`).join("")}
<g id="s14-mine" transform="translate(${bx} ${by}) scale(${K})"><rect x="0" y="0" width="${WALL.side}" height="${WALL.side}" style="fill:var(--bg)"/><path class="wg" d="${GRID}"/>${rows.map((d) => `<path class="wm r" d="${d}"/>`).join("")}</g>
<rect class="one" id="s14-one" x="${bx + 0.3}" y="${by + 0.3}" width="${CELL - 0.6}" height="${CELL - 0.6}"/></g></svg></div>
<div class="big" id="s14-n1" data-layout-allow-overlap style="left:116px;top:420px">1,024</div><div class="sub" id="s14-n2" data-layout-allow-overlap style="left:122px;top:588px">things: a small crowd</div>
<div class="big" id="s14-y" data-layout-allow-overlap style="left:1336px;top:420px">2026</div><div class="sub" id="s14-y2" data-layout-allow-overlap style="left:1342px;top:588px">Back into Plato's Cave</div>
<div class="small" id="s14-y3" style="left:1342px;top:646px">KOEPKE, ZVEREV, GINOSAR, EFROS</div>
<svg class="over" viewBox="0 0 1920 1080"><path class="lead" id="s14-lead" pathLength="100" d="M${bx + CELL / 2 + 20} ${by + CELL / 2}H${Math.round(bx + 74)}"/><circle class="lead" id="s14-ring" pathLength="100" cx="${bx + CELL / 2}" cy="${by + CELL / 2}" r="18"/></svg>
<div class="slab" id="s14-tag"><b>1,024</b><i>was one tile</i></div>
<div class="slab" id="s14-card"><div class="big" id="s14-num">15,000,000</div></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.1);
    // the same picture: one map, twice
    tl.fromTo($$("#s14-ma, #s14-mb"), { opacity: 0, y: "+=14" }, { opacity: 1, y: "-=14", duration: 0.5, ease: "power2.out", stagger: 0.08 }, S + 0.02);
    k.draw($$("#s14-ma .m-coast path, #s14-mb .m-coast path, #s14-ma .m-mains path, #s14-mb .m-mains path"), S + 0.1, 0.8, 0.2);
    k.rise($$(".hd"), S + 0.15, { y: 10, dur: 0.4, stagger: 0.1 });
    k.pop($("#s14-eq"), w("picture") - 0.2, { from: 0.5 });
    // would mean the same details
    k.draw($$(".sight circle, .sight path"), w("mean") - 0.2, 0.4, 0.15);
    tl.fromTo($$("#s14-ga, #s14-gb"), { opacity: 0, scale: 0.15 }, { opacity: 1, scale: 1, duration: 0.55, ease: "back.out(1.3)", stagger: 0.08 }, w("same", 1) - 0.25);
    // a thousand things
    const toWall = w("thousand") - 0.4;
    tl.fromTo($("#s14-pair"), { opacity: 1 }, { opacity: 0, duration: 0.35, ease: "none", immediateRender: false }, toWall);
    tl.fromTo($("#s14-zw"), { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none" }, toWall + 0.2);
    tl.fromTo($$("#s14-mine .r"), { opacity: 0 }, { opacity: 1, duration: 0.12, ease: "none", stagger: 0.024 }, toWall + 0.25);
    k.rise($("#s14-n1"), w("thousand") - 0.1, { y: 18, dur: 0.5 });
    k.rise($("#s14-n2"), w("things") - 0.1, { y: 12, dur: 0.5 });
    k.rise($("#s14-y"), w("In") + 0.1, { y: 18, dur: 0.5 });
    k.rise($$("#s14-y2, #s14-y3"), w("2026") - 0.05, { y: 12, dur: 0.4, stagger: 0.1 });
    // let it grow: the camera draws back until all fifteen million are in view
    const g = $("#s14-zoom"), fx = +g.dataset.fx, fy = +g.dataset.fy, Z = +g.dataset.z;
    const mid = [960, 538], o = { p: 0 };
    const apply = () => {
      const s = Math.pow(Z, 1 - o.p), e = (s - 1) / (Z - 1);
      const x = fx + (mid[0] - fx) * e, y = fy + (mid[1] - fy) * e;
      g.setAttribute("transform", `translate(${x.toFixed(3)} ${y.toFixed(3)}) scale(${s.toFixed(5)}) translate(${-fx} ${-fy})`);
    };
    apply();
    const go = w("let") - 0.15, dur = w("million") + 0.15 - go;
    tl.fromTo(o, { p: 0 }, { p: 1, duration: dur, ease: "power2.inOut", onUpdate: apply }, go);
    tl.fromTo($$("#s14-n1, #s14-n2, #s14-y, #s14-y2, #s14-y3"), { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none", immediateRender: false }, go);
    tl.fromTo($("#s14-fpm"), { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "none" }, go + 0.1);
    tl.fromTo($("#s14-fpm"), { opacity: 1 }, { opacity: 0, duration: 0.4, ease: "none", immediateRender: false }, go + dur * 0.55);
    tl.fromTo($("#s14-fps"), { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "none" }, go + dur * 0.5);
    tl.fromTo($("#s14-one"), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, go + dur * 0.5);
    const end = go + dur;
    k.draw($$("#s14-ring, #s14-lead"), end - 0.35, 0.35, 0.15);
    k.rise($("#s14-tag"), end - 0.2, { y: 8, dur: 0.3 });
    k.rise($("#s14-card"), w("fifteen") + 0.1, { y: 18, dur: 0.4 });
    k.countUp($("#s14-num"), w("fifteen") + 0.1, 0.8, 1024, 15000000);
    k.counter(w("grow"), "THE CROWD", 15000000, 1.4);
  },
  sfx(ctx) {
    return [
      { name: "tick", at: ctx.word("details"), vol: 0.16 },
      { name: "keys", at: ctx.word("thousand") - 0.1, vol: 0.14 },
      { name: "whoosh", at: ctx.word("grow"), vol: 0.16 },
      { name: "seal", at: ctx.word("million"), vol: 0.2 },
    ];
  },
};

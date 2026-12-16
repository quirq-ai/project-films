// 13 · When the missing piece matters. One of the lanterns leaves the shore and hangs in a shop: a page
// made up for this film. It works like the map: the same table with two columns, with other rows. Each
// row that is found puts a piece on the page. One label finds no row, and the price is a hole.
// Then that record gets a mark of its own, and stands in the hole: a page may not skip it any more.

import { keyCss, rowBox } from "./_key.mjs";
import { PLAN, without } from "./_shore.mjs";
import { kitCss, tag } from "./_kit.mjs";
import { H as LH, W as LW } from "../../assets/plates/src/lantern-geo.mjs";

const BAR = 40, PIC = { x: 30, y: 70, w: 440, h: 568 }, COL = { x: 512, w: 518 }, HOLE = { x: 512, y: 276, w: 518, h: 128 };
const LAN = { x: PLAN.x + PIC.x + (PIC.w - LW) / 2, y: PLAN.y + PIC.y }; // where the lantern hangs in the page
const hole = { x: PLAN.x + HOLE.x, y: PLAN.y + HOLE.y, w: HOLE.w, h: HOLE.h };
const dashes = ({ x, y, w, h }) => {
  const line = (a, b, f) => { const n = Math.round((b - a) / 15), u = (b - a) / n; return Array.from({ length: n }, (_, i) => f(a + i * u + u * 0.2, u * 0.6)).join(""); };
  return line(x, x + w, (a, l) => `M${a.toFixed(1)},${y}h${l.toFixed(1)}M${a.toFixed(1)},${y + h}h${l.toFixed(1)}`) + line(y, y + h, (a, l) => `M${x},${a.toFixed(1)}v${l.toFixed(1)}M${x + w},${a.toFixed(1)}v${l.toFixed(1)}`);
};
const ROW1 = rowBox("tree"), EMPTY = rowBox("cgate");
const ST = { x: hole.x + 226, y: hole.y + 33, w: 268, h: 62 };

export default {
  id: "13",
  css: `${keyCss("#s13")}${kitCss("#s13")}
#s13 .win { position: absolute; left: ${PLAN.x}px; top: ${PLAN.y}px; width: ${PLAN.w}px; height: ${PLAN.h}px; background: var(--surface); box-shadow: 0 0 0 2px color-mix(in oklab, var(--ink) 60%, var(--bg)), 0 40px 80px -30px rgba(0,0,0,.7); }
#s13 .wb { position: absolute; left: 0; top: 0; right: 0; height: ${BAR}px; border-bottom: 1.5px solid color-mix(in oklab, var(--ink) 45%, var(--bg)); }
#s13 .wb i { position: absolute; top: 14px; width: 11px; height: 11px; border: 1.8px solid var(--ink2); border-radius: 50%; }
#s13 .wb span { position: absolute; top: 11px; font: 500 17px/1 "JetBrains Mono", monospace; color: var(--ink); white-space: nowrap; }
#s13 .pic { position: absolute; left: ${PIC.x}px; top: ${PIC.y}px; width: ${PIC.w}px; height: ${PIC.h}px; background: rgb(17,15,12); box-shadow: inset 0 0 0 1.5px color-mix(in oklab, var(--ink) 35%, var(--bg)); }
#s13 .lan { position: absolute; left: ${LAN.x}px; top: ${LAN.y}px; width: ${LW}px; height: ${LH}px; }
#s13 .glow { position: absolute; left: -15px; top: 0; width: 440px; height: 568px; background: radial-gradient(ellipse 219px 283px at 50% 47%, rgba(255,176,88,.6), rgba(255,164,76,.34) 45%, rgba(255,150,60,.1) 75%, rgba(255,150,60,0) 100%); }
#s13 .lan svg { position: absolute; left: 0; top: 0; width: ${LW}px; height: ${LH}px; overflow: visible; color: rgb(255,221,170); }
#s13 .lan .skin { fill: url(#s13-sk); }
#s13 .lan .L-main { color: rgb(255,226,180); } #s13 .lan .L-det { color: rgb(120,66,20); } #s13 .lan .fo { opacity: .75; }
#s13 .lan .L-det > path:last-child { color: rgb(255,214,158); }
#s13 .pn1 { position: absolute; left: ${COL.x}px; top: 74px; font: var(--display-w) 78px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s13 .pt1 { position: absolute; left: ${COL.x + 2}px; top: 168px; font: var(--serif-w) 29px/1.36 var(--serif); color: var(--ink2); white-space: nowrap; }
#s13 .hole { position: absolute; left: ${HOLE.x}px; top: ${HOLE.y}px; width: ${HOLE.w}px; height: ${HOLE.h}px; background: rgb(6,6,6); box-shadow: inset 0 10px 26px rgba(0,0,0,.9); }
#s13 .sz { position: absolute; left: ${COL.x}px; top: 444px; display: flex; gap: 16px; }
#s13 .sz b { width: 68px; height: 68px; display: flex; align-items: center; justify-content: center; font: 500 24px/1 "JetBrains Mono", monospace; color: var(--ink); box-shadow: inset 0 0 0 2px color-mix(in oklab, var(--ink) 60%, var(--bg)); }
#s13 .btn { position: absolute; left: ${COL.x}px; top: 552px; width: 420px; height: 86px; display: flex; align-items: center; justify-content: center; background: var(--ink); color: var(--bg); font: 500 24px/1 "JetBrains Mono", monospace; letter-spacing: 2px; }
#s13 .hb { stroke: var(--link); stroke-width: 2.6; stroke-linecap: butt; }
#s13 .L { position: absolute; left: 0; top: 0; }
#s13 .tg { fill: var(--ink); } #s13 .tt { fill: var(--bg); } #s13 .th { fill: var(--bg); stroke: var(--bg); }
#s13 .seal { position: absolute; left: ${ST.x}px; top: ${ST.y}px; width: ${ST.w}px; height: ${ST.h}px; display: flex; align-items: center; justify-content: center; border: 4px solid var(--link); color: var(--link); font: 500 27px/1 "JetBrains Mono", monospace; letter-spacing: 2.4px; white-space: nowrap; }
#s13 .wantd { stroke: var(--link); stroke-width: 2; opacity: .8; }
`,
  html(ctx) {
    const small = tag({ id: "s13-ta", x: EMPTY[0] - 19 - 128, y: EMPTY[1] + 20, text: "price", size: 22, h: 44 });
    const big = tag({ id: "s13-tb", x: hole.x + 22, y: hole.y + 26, text: "price", size: 40, h: 76, w: 184 });
    return `${ctx.fig(5, "EXAMPLE: A LANTERN FOR SALE")}
<svg class="L" width="0" height="0"><defs><radialGradient id="s13-sk" gradientUnits="userSpaceOnUse" cx="205" cy="268" r="190"><stop offset="0" stop-color="rgb(255,240,205)"/><stop offset=".4" stop-color="rgb(255,206,130)"/><stop offset="1" stop-color="rgb(206,118,44)"/></radialGradient></defs></svg>
<div class="win" id="s13-win"><div class="wb"><i style="left:16px"></i><i style="left:37px"></i><i style="left:58px"></i><span style="left:90px">a shop page</span><span style="right:18px;color:var(--muted);letter-spacing:1.5px">MADE UP FOR THIS FILM</span></div>
<div class="pic"></div><div class="hole" id="s13-hole"></div>
<div class="pn1" id="s13-p2">Paper lantern</div><div class="pt1" id="s13-p3">It folds flat, and hangs<br>on a single cord.</div>
<div class="sz" id="s13-p4"><b>S</b><b>M</b><b>L</b></div><div class="btn" id="s13-p5">ADD TO BASKET</div></div>
<div class="lan" id="s13-lan"><div class="glow" id="s13-gl"></div>${ctx.plate("lantern")}</div>
<div class="key" id="s13-k1">${ctx.plate("key")}</div><div class="key" id="s13-k2">${without(ctx.plate("shop-key"), ".L-con", ".L-main", ".L-lbl")}</div>
<div class="row" id="s13-row" style="left:${ROW1[0]}px;top:${ROW1[1]}px;width:${ROW1[2]}px;height:${ROW1[3]}px"></div>
<div class="kfoot" id="s13-f"><span>PNG PICTURES WORK THIS WAY: A PIECE WHOSE NAME</span><span>STARTS WITH A CAPITAL MAY NOT BE SKIPPED</span></div>
<svg class="over" viewBox="0 0 1920 1080"><path class="hb" id="s13-hb" d="${dashes(hole)}"/><path class="hb" id="s13-eb" d="${dashes({ x: EMPTY[0] + 14, y: EMPTY[1] + 13, w: EMPTY[2] - 28, h: EMPTY[3] - 26 })}"/>
<path class="wantd" id="s13-sd" d="${dashes({ x: ST.x + 2, y: ST.y + 2, w: ST.w - 4, h: ST.h - 4 })}"/>${small.svg}${big.svg}</svg>
<div class="seal" id="s13-st">DON'T SKIP ME</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    const to = (e, a, b, at, dur, ease = "none") => tl.fromTo(e, a, { ...b, duration: dur, ease, immediateRender: false }, at);
    $("#s13-k1 .K-wait").style.display = "none";
    const H = 84, lan = $("#s13-lan"), shop = w("shop");
    // one of them, by itself
    tl.fromTo(lan, { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "none" }, S);
    tl.fromTo($("#s13-gl"), { opacity: 0.35 }, { opacity: 1, duration: 1.6, ease: "power1.inOut" }, S + 0.1);
    tl.fromTo($("#s13-k1"), { opacity: 0 }, { opacity: 0.45, duration: 0.4, ease: "none" }, S);
    k.fade($(".fig"), S, 0.4);
    // it goes to hang in a shop
    tl.fromTo(lan, { x: 280, y: -44 }, { x: 0, y: 0, duration: 0.85, ease: "power3.inOut" }, w("many") - 0.2);
    tl.fromTo($("#s13-win"), { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" }, shop - 0.1);
    // the same table, with other rows
    to($("#s13-k1"), { opacity: 0.45 }, { opacity: 1 }, shop, 0.3);
    ["tree", "bench", "toilets", "building", "fence", "cgate"].forEach((id, i) => to($$(`#s13-k1 .K-l-${id}, #s13-k1 .K-d-${id}`), { opacity: 1 }, { opacity: 0 }, shop + i * 0.07, 0.18));
    ["picture", "name", "text", "sizes", "button"].forEach((id, i) => tl.fromTo($$(`#s13-k2 .K-l-${id}, #s13-k2 .K-d-${id}`), { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "none" }, shop + 0.2 + i * 0.07));
    tl.fromTo($("#s13-k2 .K-wait"), { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "none" }, shop + 0.55);
    // each row that is found puts a piece on the page
    const row = $("#s13-row"), go = w("work") - 0.05, st = (w("too") + 0.25 - go) / 4;
    tl.fromTo(row, { opacity: 0 }, { opacity: 1, duration: 0.1, ease: "none" }, go - 0.1);
    for (let i = 1; i < 5; i++) to(row, { y: H * (i - 1) }, { y: H * i }, go + st * i - 0.1, 0.1, "power2.inOut");
    ["#s13-p2", "#s13-p3", "#s13-p4", "#s13-p5"].forEach((id, i) => k.rise($(id), go + st * (i + 1), { y: 12, dur: 0.4 }));
    to(row, { opacity: 1 }, { opacity: 0 }, go + st * 4 + 0.35, 0.25);
    // the missing piece: no row in the table, a hole in the page
    const miss = w("missing") - 0.05;
    tl.fromTo([$("#s13-hole"), $("#s13-hb"), $("#s13-eb")], { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "none" }, miss);
    to($("#s13-k2 .K-wait"), { opacity: 1 }, { opacity: 0 }, miss, 0.25);
    const a = $("#s13-ta"), off = w("So") - 0.1;
    tl.fromTo(a, { opacity: 0 }, { opacity: 1, duration: 0.1, ease: "none" }, w("price") - 0.05);
    tl.fromTo(a, { x: -46 }, { x: 0, duration: 0.3, ease: "power3.out" }, w("price") - 0.05);
    to(a, { y: 0, rotation: 0, transformOrigin: "84% 50%" }, { y: 120, rotation: -12 }, off, 0.6, "power2.in");
    to(a, { opacity: 1 }, { opacity: 0 }, off + 0.33, 0.27);
    // a record that matters, and its mark
    const b = $("#s13-tb");
    tl.fromTo(b, { opacity: 0 }, { opacity: 1, duration: 0.15, ease: "none" }, w("record") - 0.1);
    tl.fromTo(b, { y: 90 }, { y: 0, duration: 0.6, ease: "power3.out" }, w("record") - 0.1);
    to($("#s13-eb"), { opacity: 1 }, { opacity: 0.35 }, w("record"), 0.5);
    k.fade($("#s13-f"), w("So") - 0.05, 0.35);
    tl.fromTo($("#s13-sd"), { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "none" }, w("mark") - 0.05);
    to($("#s13-sd"), { opacity: 1 }, { opacity: 0 }, w("don't") - 0.02, 0.08);
    tl.fromTo($("#s13-st"), { opacity: 0 }, { opacity: 1, duration: 0.08, ease: "none" }, w("don't") - 0.04);
    tl.fromTo($("#s13-st"), { scale: 1.5, rotation: -9 }, { scale: 1, rotation: -4, duration: 0.28, ease: "power3.in" }, w("don't") - 0.2);
  },
  sfx(ctx) {
    const w = (x, n) => ctx.word(x, n), go = w("work") - 0.05, st = (w("too") + 0.25 - go) / 4;
    return [{ name: "whoosh", at: w("many"), vol: 0.14 }, ...[0, 1, 2, 3, 4].map((i) => ({ name: "tick", at: go + st * i, vol: 0.12 })), { name: "lock", at: w("missing"), vol: 0.16 }, { name: "page", at: w("record") - 0.1, vol: 0.16 }, { name: "seal", at: w("don't"), vol: 0.34 }];
  },
};

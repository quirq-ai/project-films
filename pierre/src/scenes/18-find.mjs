// 18 · What isn't drawn can't be found. The browser's own text search, called from a script on
// the live page (window.find): it finds a word that is on the screen, and not one that is half
// the road away and not drawn. The page's own Find goes there: 1 of 4, within half a second.
// The word is on line 5,664 of the file of 07 and 08. lab/live.mjs, step 7; FACTS.md, frame 18.

import { HALF, ROAD, roadBox, sx } from "../../assets/plates/src/geo.mjs";
import { SMALL } from "./_small-tab.mjs";

const RY = 792, K = 0.43, M = { x: 1248, y: 216, w: Math.round(1266 * K), h: 500 }, PIN = sx(HALF);

export default {
  id: "18",
  css: `
#s18 .rd { position: absolute; }
#s18 .mount img { position: absolute; left: 0; top: 0; width: ${M.w}px; }
#s18 .emp { position: absolute; left: ${M.x}px; top: ${M.y}px; width: ${M.w}px; height: ${M.h}px; border: 1.6px dashed var(--con); box-sizing: border-box; }
#s18 .ttl { position: absolute; left: 126px; font: var(--display-w) 58px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s18 .rw { position: absolute; left: 130px; width: 1040px; height: 62px; border-bottom: 1.5px solid var(--line); }
#s18 .rw code { position: absolute; left: 0; bottom: 16px; font: 500 28px/1 "JetBrains Mono", monospace; color: var(--ink); white-space: nowrap; font-variant-ligatures: none; }
#s18 .rw em { position: absolute; left: 500px; bottom: 15px; font: italic var(--serif-w) 30px/1 var(--serif); color: var(--ink2); white-space: nowrap; }
#s18 .rw b { position: absolute; right: 0; bottom: 8px; font: var(--display-w) 52px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s18 .rw b.a { color: var(--link); }
#s18 .gh { position: absolute; left: 130px; top: 606px; width: 1040px; height: 1.5px; background: var(--line); }
#s18 .tb { position: absolute; left: 140px; top: ${RY - 73}px; }
#s18 .tb svg { overflow: visible; fill: none; stroke: var(--link); stroke-width: 2.6; stroke-linejoin: round; stroke-linecap: round; }
#s18 .tb .b { fill: color-mix(in oklab, var(--link) 26%, var(--bg)); }
#s18 .on { position: absolute; top: ${RY - 46}px; font: italic var(--serif-w) 30px/1 var(--serif); color: var(--link); white-space: nowrap; }
#s18 svg.ov { position: absolute; left: 0; top: 0; overflow: visible; fill: none; stroke: var(--link); stroke-width: 2.8; stroke-linecap: round; stroke-linejoin: round; }
#s18 svg.ov path { stroke-dasharray: 100 110; }
`,
  html(ctx) {
    const p = `pathLength="100"`;
    const row = (id, y, code, where, r, a = "") => `<div class="rw" id="s18-${id}" style="top:${y}px"><code>${code}</code><em>${where}</em><b id="s18-${id}b"${a}>${r}</b></div>`;
    return `${ctx.fig(14, "BOTH TRIED ON THE LIVE PAGE, THE BROWSER'S FROM A SCRIPT (window.find)")}
<div class="ttl" id="s18-t1" style="top:216px">Your browser's Find</div>
${row("r1", 282, "__for_each_thread", "on the screen", "found")}
${row("r2", 356, "ice_aq_set_phy_rec_clk_out", "not drawn", "not found", ` class="a"`)}
<div class="ttl" id="s18-t0" style="top:478px;color:var(--muted)" data-layout-allow-overlap>DiffsHub's own</div><div class="gh" id="s18-gh"></div>
<div class="ttl" id="s18-t2" style="top:478px" data-layout-allow-overlap>DiffsHub's own</div>
${row("r3", 544, "ice_aq_set_phy_rec_clk_out", "not drawn until now", "1 of 4", ` class="a"`)}
<div class="emp" id="s18-e"></div>
<div class="mount" id="s18-m" style="left:${M.x}px;top:${M.y}px;width:${M.w}px;height:${M.h}px"><div class="shot"><img src="${ctx.capture("find.png")}" alt="DiffsHub's own Find box over the line it found"></div></div>
<div class="rd" style="${roadBox(RY)}" id="s18-rd">${ctx.plate("road-line")}</div>
<div class="tb" id="s18-tb">${SMALL}</div><div class="on" id="s18-o1" style="left:256px">drawn</div>
<svg class="ov" viewBox="0 0 1920 1080" width="1920" height="1080"><path ${p} id="s18-pn" d="M${PIN.toFixed(1)} ${RY + 30}V${RY - 62}"/><path ${p} id="s18-ln" d="M1180 576H1204V646H1226M1214 636L1228 646L1214 656"/></svg>
<div class="on" id="s18-o2" style="left:${(PIN + 16).toFixed(1)}px">the word is here, 51.8 km down</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const w = (x, n) => k.word(seg, x, n);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }, S + 0.1);
    k.drawPlate($("#s18-rd .plate-svg"), S - 0.2, 2.2, { lbl: 0.4, lblSpan: 0.3, mainSpread: 0.12, detSpread: 0.12 });
    k.rise($("#s18-t1"), S + 0.1, { y: 16, dur: 0.5 });
    k.rise($("#s18-r1"), S + 0.35, { y: 10, dur: 0.4 });
    k.rise($("#s18-tb"), S + 0.35, { y: 12, dur: 0.45 });
    k.rise($("#s18-o1"), S + 0.55, { y: 8, dur: 0.4 });
    k.fade($("#s18-e"), S + 0.3, 0.4);
    k.fade([$("#s18-t0"), $("#s18-gh")], S + 0.6, 0.5); // its place, until the voice comes to it
    k.pop($("#s18-r1b"), w("Find") + 0.05, { from: 0.7, dur: 0.4 });
    // not drawn, so not there for the browser
    k.rise($("#s18-r2"), w("can't") - 0.2, { y: 10, dur: 0.4 });
    k.pop($("#s18-r2b"), w("see") + 0.05, { from: 0.7, dur: 0.4 });
    k.draw([$("#s18-pn")], w("isn't") - 0.1, 0.45, 0);
    k.rise($("#s18-o2"), w("isn't") + 0.05, { y: 8, dur: 0.4 });
    // the page's own goes there
    k.fade($("#s18-t2"), w("DiffsHub") - 0.1, 0.3);
    tl.fromTo([$("#s18-t0"), $("#s18-gh")], { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none", immediateRender: false }, w("DiffsHub") + 0.05);
    k.fade($("#s18-r3"), w("DiffsHub") + 0.05, 0.3);
    tl.fromTo($("#s18-m"), { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.55, ease: "power3.out" }, w("brings") - 0.1);
    k.draw([$("#s18-ln")], w("brings") + 0.1, 0.5, 0);
    k.pop($("#s18-r3b"), w("own") - 0.05, { from: 0.7, dur: 0.4 });
  },
  sfx(ctx) {
    return [
      { name: "tick", at: ctx.word("Find") + 0.05, vol: 0.18 },
      { name: "seal", at: ctx.word("see") + 0.05, vol: 0.18 },
      { name: "page", at: ctx.word("brings"), vol: 0.2 },
    ];
  },
};

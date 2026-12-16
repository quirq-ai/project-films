// 10 · No page can be that tall. The road of 06, same scale and same place. The page is laid
// along it as a band, as far as it has to go to be scrolled; then Chrome stops it at 8.9 km, and
// the rest of the road has no page to stand on. Asked for 391,316,711 px, Chrome 153 on this
// Mac made an element of 33,554,428 (lab/cap.mjs; FACTS.md, frame 10).

import { CHROME, ROAD, roadBox, sx } from "../../assets/plates/src/geo.mjs";
import { SMALL } from "./_small-tab.mjs";

const RY = 668, CX = sx(CHROME); // 272.3

export default {
  id: "10",
  css: `
#s10 .full { position: absolute; top: 0; height: 1080px; overflow: hidden; }
#s10 .in { position: absolute; top: 0; width: 1920px; height: 1080px; }
#s10 .rd { position: absolute; }
#s10 .lab { position: absolute; font: 500 18px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--ink2); white-space: nowrap; }
#s10 .num { position: absolute; top: 240px; font: var(--display-w) 148px/1 var(--display); letter-spacing: -0.01em; white-space: nowrap; font-variant-numeric: tabular-nums; }
#s10 .band { position: absolute; left: ${ROAD.x0}px; top: ${RY}px; width: ${ROAD.x1 - ROAD.x0}px; height: 23.4px; background: var(--link); opacity: 0.42; transform-origin: 0 50%; }
#s10 svg.ov { position: absolute; left: 0; top: 0; overflow: visible; fill: none; stroke: var(--link); stroke-width: 2.8; stroke-linecap: round; stroke-linejoin: round; }
#s10 svg.ov path { stroke-dasharray: 100 110; }
#s10 svg.ov .bd { fill: var(--bg); stroke-width: 2.6; }
#s10 svg.ov .st { stroke-width: 7; stroke-linecap: butt; }
#s10 .tb { position: absolute; left: 0; top: 0; }
#s10 .tb svg { position: absolute; left: -48px; top: ${RY - 73}px; overflow: visible; fill: none; stroke: var(--link); stroke-width: 2.6; stroke-linejoin: round; stroke-linecap: round; }
#s10 .tb .b { fill: var(--surface); }
#s10 #s10-near .serif-i { display: none; }
#s10 .ttl { position: absolute; left: 126px; top: 236px; font: var(--display-w) 66px/1.12 var(--display); color: var(--ink); white-space: nowrap; }
#s10 .sm { position: absolute; left: 130px; top: 852px; font: 400 19px/1 "JetBrains Mono", monospace; color: var(--muted); white-space: nowrap; }
`,
  html(ctx) {
    const p = `pathLength="100"`;
    const road = `<div class="rd" style="${roadBox(RY)}">${ctx.plate("road")}</div>`;
    const board = (y) => `<path ${p} class="bd" d="M${CX + 3} ${y}h116v34h-116Z"/>` + [0, 1, 2, 3].map((i) => `<path ${p} class="st" d="M${CX + 10 + i * 29} ${y + 33}l20 -32"/>`).join("");
    return `${ctx.fig(7, "ASKING CHROME FOR A PAGE THAT TALL, ON THIS MAC")}
<div class="ttl" id="s10-t">To scroll all of it, one page<br>has to be as tall as the road</div>
<div class="lab" id="s10-l2" style="right:130px;top:214px">THE WHOLE CHANGE</div>
<div class="num" id="s10-len" style="right:126px;color:var(--ink)" data-layout-allow-overlap>103.5 km</div>
<div class="lab" id="s10-p2" style="right:130px;top:400px">391,316,711 PIXELS</div>
<div class="lab" id="s10-l1" style="left:130px;top:214px">CHROME STOPS AT</div>
<div class="num" id="s10-cap" style="left:124px;color:var(--link)" data-layout-allow-overlap>8.9 km</div>
<div class="lab" id="s10-p1" style="left:130px;top:400px">33,554,428 PIXELS</div>
<div class="full" id="s10-far" style="left:0;width:1920px"><div class="in" style="left:0">${road}</div></div>
<div class="full" id="s10-near" style="left:0;width:${CX.toFixed(1)}px"><div class="in" style="left:0">${road.replaceAll("<text ", "<text data-layout-allow-overlap ")}</div></div>
<div class="band" id="s10-band"></div>
<div class="tb" id="s10-tab">${SMALL}</div>
<svg class="ov" id="s10-bar" viewBox="0 0 1920 1080" width="1920" height="1080"><path ${p} d="M${CX.toFixed(1)} ${RY + 34}V448" style="stroke-width:5"/>${board(528)}${board(592)}</svg>
<div class="sm" id="s10-sm">Other browsers stop at other heights, but they all stop.</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    const X0 = 130, X1 = 1790, CX = X0 + (1660 * 33554428) / 391316711;
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }, S + 0.1);
    k.drawPlate($("#s10-far .plate-svg"), S - 0.15, 3.2, { lbl: 0.5, lblSpan: 0.5, mainSpread: 0.12, detSpread: 0.18 });
    k.drawPlate($("#s10-near .plate-svg"), S - 0.15, 3.2, { lbl: 0.4, lblSpan: 0.5, mainSpread: 0.12, detSpread: 0.18 });
    k.rise($("#s10-t"), S + 0.15, { y: 18, dur: 0.6 });
    k.rise([$("#s10-l2"), $("#s10-len")], S + 0.4, { y: 14, dur: 0.6, stagger: 0.06 });
    // the page goes down the road, as far as it must
    const a = w("scroll") - 0.1, b = w("tall") + 0.15, D = b - a, band = $("#s10-band"), tb = $("#s10-tab");
    k.fade(tb, S + 0.35, 0.4);
    tl.fromTo(band, { scaleX: 0 }, { scaleX: 1, duration: D, ease: "power1.inOut" }, a);
    tl.fromTo(tb, { x: X0 }, { x: X1, duration: D, ease: "power1.inOut" }, a);
    const len = $("#s10-len"), q = (p) => (p <= 0 ? 0 : p >= 1 ? 1 : p < 0.5 ? 2 * p * p : 1 - 2 * (1 - p) * (1 - p)), c = { t: S };
    tl.fromTo(c, { t: S }, { t: S + T, duration: T, ease: "none", onUpdate: () => { len.textContent = (103.536 * q((c.t - a) / D)).toFixed(1) + " km"; } }, S);
    k.rise($("#s10-p2"), b - 0.3, { y: 8, dur: 0.4 });
    // Chrome stops it
    const s = w("stops") - 0.05;
    const ch = w("Chrome") - 0.15;
    tl.fromTo($("#s10-t"), { opacity: 1 }, { opacity: 0, duration: 0.25, ease: "none", immediateRender: false }, ch - 0.15);
    k.rise($("#s10-l1"), ch + 0.1, { y: 10, dur: 0.4 });
    k.fade($("#s10-bar"), ch + 0.1, 0.12);
    k.draw($$("#s10-bar path"), w("Chrome") + 0.05, 0.4, 0.45);
    tl.fromTo(band, { scaleX: 1 }, { scaleX: (CX - X0) / (X1 - X0), duration: 0.62, ease: "power3.inOut", immediateRender: false }, s);
    tl.fromTo(tb, { x: X1 }, { x: CX - 47, duration: 0.62, ease: "power3.inOut", immediateRender: false }, s);
    tl.fromTo($("#s10-far"), { opacity: 1 }, { opacity: 0.26, duration: 0.6, ease: "none" }, s + 0.1);
    tl.fromTo([len, $("#s10-l2"), $("#s10-p2")], { opacity: 1 }, { opacity: 0.4, duration: 0.5, ease: "none", immediateRender: false }, s + 0.1);
    tl.fromTo($("#s10-cap"), { opacity: 0, x: -30 }, { opacity: 1, x: 0, duration: 0.5, ease: "power3.out" }, w("nine") - 0.45);
    k.rise($("#s10-p1"), w("nine") - 0.1, { y: 8, dur: 0.4 });
    k.fade($("#s10-sm"), w("nine") + 0.05, 0.4);
  },
  sfx(ctx) {
    return [
      { name: "whoosh", at: ctx.word("stops") - 0.1, vol: 0.14 },
      { name: "seal", at: ctx.word("stops") + 0.5, vol: 0.26 },
    ];
  },
};

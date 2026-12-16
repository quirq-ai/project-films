// 12 · A list whose folders close. The real list at the left, 21 rows of it; the whole list
// beside it as a cabinet, to scale, so those rows are one thin line on it. Each folder starts at
// a row that is a running total, and shutting one drawer makes every total below it wrong: 22,746
// rows move. Captures and counts: lab/live.mjs, lab/count.mjs; FACTS.md, frame 12.

import { CAB, yOf } from "../../assets/plates/src/cabinet-geo.mjs";
import { ROWS, cabinetCss, leaders } from "./_cabinet.mjs";

const M = { x: 136, y: 218, w: 400, h: 630 }; // the list at 1.25, 21 rows of 30
const HAIR = CAB.y + yOf(26118); // where those rows are in the whole list

export default {
  id: "12",
  css: `${cabinetCss("#s12")}
#s12 .mount img { position: absolute; left: 0; top: 0; width: 400px; height: 840px; }
#s12 svg.ov { position: absolute; left: 0; top: 0; overflow: visible; fill: none; stroke: var(--link); stroke-width: 2.6; stroke-linecap: round; stroke-linejoin: round; }
#s12 svg.ov path, #s12 svg.ov rect { stroke-dasharray: 100 110; }
#s12 .cur { position: absolute; left: 0; top: 0; }
#s12 .cur svg { position: absolute; left: 0; top: 0; overflow: visible; fill: var(--ink); stroke: var(--bg); stroke-width: 2; stroke-linejoin: round; }
#s12 .ttl { position: absolute; left: 1196px; top: 206px; font: var(--display-w) 66px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s12 .nm i { position: absolute; right: 236px; width: 112px; top: 19px; height: 3px; background: var(--link); transform-origin: 0 50%; }
#s12 .ax { position: absolute; left: 1186px; width: 212px; top: 242px; height: 4px; background: var(--link); }
#s12 svg.ov .gh { stroke: var(--ink2); stroke-width: 1.6; stroke-dasharray: 9 8; }
#s12 .bad { position: absolute; left: 1630px; top: 507px; font: var(--display-w) 52px/1 var(--display); color: var(--link); white-space: nowrap; }
`,
  html(ctx) {
    const p = `pathLength="100"`, n = (v) => v.toLocaleString("en-US");
    const rows = ROWS.map((r) => `<div class="nm" id="s12-n${r.i}" style="top:${r.y}px"><em>${r.name}</em><b>${n(r.row)}</b>${r.i > 2 ? "<i></i>" : ""}</div>`).join("");
    return `${ctx.fig(9, "THE LIST OF FILES, AND ALL OF IT TO SCALE")}
<div class="mount" id="s12-m" style="left:${M.x}px;top:${M.y}px;width:${M.w}px;height:${M.h}px"><div class="shot"><img src="${ctx.capture("list-open.png")}" alt="The list of files beside the code on DiffsHub's page"><img id="s12-cl" src="${ctx.capture("list-closed.png")}" alt="The same list with the drivers folder closed"></div></div>
<div class="cab" id="s12-cab">${ctx.plate("cabinet")}</div>
${leaders("s12")}
<svg class="ov" viewBox="0 0 1920 1080" width="1920" height="1080">
<rect ${p} id="s12-pk" x="${M.x + 46}" y="${M.y + 15 * 30 + 1}" width="${M.w - 62}" height="28" rx="6"/>
<path ${p} class="lp" style="stroke-width:1.5" d="M${M.x + M.w} ${M.y}L${CAB.x + 60} ${HAIR}"/><path ${p} class="lp" style="stroke-width:1.5" d="M${M.x + M.w} ${M.y + M.h}L${CAB.x + 60} ${HAIR}"/>
<path ${p} class="lp" style="stroke-width:4" d="M${CAB.x + 60} ${HAIR}h372"/>
<path class="gh" id="s12-gh" d="M${CAB.x + 50} 650V838H${CAB.x + 442}V650M${CAB.x + 442} 838L${CAB.x + 498} 807V622"/>
<path ${p} id="s12-br" d="M1588 446h16v176h-16M1604 534h14"/>
</svg>
<div class="ttl" id="s12-t">The whole list</div>
<div class="all" id="s12-all">82,612</div><div class="ax" id="s12-ax"></div><div class="alt" id="s12-alt">rows, all counted</div>
<div class="hd" id="s12-hd">STARTS AT ROW</div>
${rows}
<div class="bad" id="s12-bad">all wrong</div>
<div class="cur" id="s12-cur"><svg viewBox="0 0 24 34" width="27" height="38"><path d="M1 1V26L7.500 20.500L12 31.500L17 29.500L12.500 18.500L21 18Z"/></svg></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    const D0 = 299.04, DH = 228.77, DROP = 214.77, nm = $$(".nm");
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }, S + 0.1);
    tl.fromTo($("#s12-m"), { opacity: 0, y: 60 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, S + 0.1);
    // the whole list, drawer by drawer
    const svg = $("#s12-cab .plate-svg");
    k.rise($("#s12-t"), S + 0.2, { y: 18, dur: 0.6 });
    k.drawPlate(svg, S + 0.15, 4, { mainSpread: 0.3, detSpread: 0.1 });
    k.draw(Array.from(svg.querySelectorAll(".K-drivers rect, .K-drivers path")), S + 0.9, 0.6, 1.0);
    k.draw(Array.from(svg.querySelectorAll(".K-below rect, .K-below path")), S + 1.5, 0.6, 1.3);
    // pick a file from it
    const cur = $("#s12-cur"), pk = w("pick") - 0.15;
    k.fade(cur, pk - 0.9, 0.3);
    tl.fromTo(cur, { x: 620, y: 780 }, { x: 372, y: 682, duration: 0.8, ease: "power2.inOut" }, pk - 0.75);
    k.draw([$("#s12-pk")], pk, 0.45, 0);
    // what the window shows is one thin line of it
    const li = w("list") - 0.2;
    k.draw($$(".lp"), li, 0.6, 0.5);
    k.draw($$("#s12-la path, #s12-lo path"), li + 0.1, 0.4, 0.6);
    nm.forEach((r, i) => k.rise(r.querySelector("em"), li + 0.15 + i * 0.08, { y: 8, dur: 0.35 }));
    // 82,612 rows, and a running total for each
    const e = w("eighty-two") - 0.15;
    tl.fromTo($("#s12-t"), { opacity: 1 }, { opacity: 0, duration: 0.22, ease: "none", immediateRender: false }, e - 0.2);
    tl.fromTo($("#s12-all"), { opacity: 0, x: -20 }, { opacity: 1, x: 0, duration: 0.45, ease: "power3.out" }, e);
    k.countUp($("#s12-all"), e, 0.9, 0, 82612);
    const c = w("counted") - 0.35;
    k.rise($("#s12-alt"), c, { y: 8, dur: 0.4 });
    k.fade($("#s12-hd"), c, 0.35);
    nm.forEach((r, i) => k.rise(r.querySelector("b"), c + 0.1 + i * 0.09, { y: 8, dur: 0.35 }));
    // shut a drawer
    const x = w("close") - 0.05, y = w("folder") + 0.1, D = 0.85, E = "power2.inOut";
    tl.fromTo(cur, { x: 372, y: 682 }, { x: 172, y: 384, duration: 0.6, ease: "power2.inOut", immediateRender: false }, x - 0.3);
    tl.fromTo(cur, { opacity: 1 }, { opacity: 0, duration: 0.4, ease: "none", immediateRender: false }, y + 0.5);
    tl.fromTo($("#s12-pk"), { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none" }, x - 0.2);
    tl.fromTo($("#s12-cl"), { opacity: 0 }, { opacity: 1, duration: 0.12, ease: "none" }, y);
    tl.fromTo(svg.querySelector(".K-drivers"), { scaleY: 1, svgOrigin: "60 " + D0 }, { scaleY: 14 / DH, svgOrigin: "60 " + D0, duration: D, ease: E }, y);
    tl.fromTo(svg.querySelector(".K-drivers"), { opacity: 1 }, { opacity: 0, duration: 0.15, ease: "none" }, y + D - 0.15);
    k.fade(svg.querySelector(".K-shut"), y + D - 0.2, 0.2);
    tl.fromTo(svg.querySelector(".K-below"), { y: 0 }, { y: -DROP, duration: D, ease: E }, y);
    nm.slice(2).forEach((r, i) => tl.fromTo(r, { y: 0 }, { y: i ? -170 : -105, duration: D, ease: E }, y));
    tl.fromTo($("#s12-lo"), { opacity: 1 }, { opacity: 0, duration: 0.2, ease: "none" }, y);
    k.fade($("#s12-ls"), y + D - 0.1, 0.3);
    k.fade($("#s12-gh"), y + 0.5, 0.5);
    // every total below it is wrong
    k.strike([$("#s12-ax"), ...$$(".nm i")], w("running") - 0.15, 0.35, 0.14);
    k.draw([$("#s12-br")], w("below") - 0.1, 0.5, 0);
    k.rise($("#s12-bad"), w("wrong") - 0.2, { y: 12, dur: 0.45 });
  },
  sfx(ctx) {
    return [
      { name: "tick", at: ctx.word("pick"), vol: 0.18 },
      { name: "keys", at: ctx.word("counted") - 0.2, vol: 0.12 },
      { name: "page", at: ctx.word("folder") + 0.1, vol: 0.22 },
      { name: "seal", at: ctx.word("wrong"), vol: 0.2 },
    ];
  },
};

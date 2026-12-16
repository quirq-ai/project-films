// 13 · Thirty thousand rows, two counts. The cabinet stands as 12 left it, shut; the voice starts
// again, so it opens again, and now every folder has a counter: the rows it is showing, one for itself and whatever its inside shows
// (path-store/canonical.ts:1243-1320). Shut `drivers` and 33,748 rows go; only its own counter
// and the whole list's are written again. The numbers are the live page's (FACTS.md, frame 13).

import { CAB } from "../../assets/plates/src/cabinet-geo.mjs";
import { ROWS, cabinetCss, leaders } from "./_cabinet.mjs";

export default {
  id: "13",
  css: `${cabinetCss("#s13")}
#s13 .nm b { right: 228px; top: -1px; padding: 0 12px; height: 32px; border: 1.8px solid var(--ink); border-radius: 5px; background: var(--surface); font-size: 25px; line-height: 29px; margin-top: 5px; }
#s13 .all { top: 186px; }
#s13 .alt { top: 228px; }
#s13 .ttl { position: absolute; left: 126px; top: 214px; font: var(--display-w) 64px/1.06 var(--display); color: var(--ink); white-space: nowrap; }
#s13 .rw { position: absolute; left: 130px; width: 440px; height: 62px; border-bottom: 1.5px solid var(--line); font: 500 23px/1 "JetBrains Mono", monospace; color: var(--ink); }
#s13 .rw em { position: absolute; left: 0; bottom: 15px; font: italic var(--serif-w) 33px/1 var(--serif); }
#s13 .rw span { position: absolute; right: 0; bottom: 17px; white-space: nowrap; }
#s13 .two { position: absolute; left: 126px; top: 672px; font: var(--display-w) 64px/1.06 var(--display); color: var(--link); white-space: nowrap; }
#s13 .tw2 { position: absolute; left: 130px; top: 756px; font: 500 21px/1.5 "JetBrains Mono", monospace; color: var(--ink2); white-space: nowrap; }
#s13 svg.ov { position: absolute; left: 0; top: 0; overflow: visible; fill: none; stroke: var(--link); stroke-width: 3; stroke-linecap: round; stroke-linejoin: round; }
#s13 svg.ov path { stroke-dasharray: 100 110; }
#s13 svg.ov .gh { stroke: var(--ink2); stroke-width: 1.6; stroke-dasharray: 9 8; }
#s13 .gone { position: absolute; left: ${CAB.x + 60}px; width: 372px; top: 668px; text-align: center; font: var(--display-w) 104px/1 var(--display); color: var(--link); letter-spacing: -0.01em; font-variant-numeric: tabular-nums; }
#s13 .gon2 { position: absolute; left: ${CAB.x + 60}px; width: 372px; top: 778px; text-align: center; font: italic var(--serif-w) 34px/1 var(--serif); color: var(--link); }
#s13 .ok { position: absolute; left: 1630px; top: 518px; font: italic var(--serif-w) 32px/1 var(--serif); color: var(--ink2); white-space: nowrap; }
`,
  html(ctx) {
    const p = `pathLength="100"`, n = (v) => v.toLocaleString("en-US");
    const rows = ROWS.map((r) => `<div class="nm" id="s13-n${r.i}" style="top:${r.y}px"><em>${r.name}</em><b>${n(r.rows)}</b></div>`).join("");
    const ring = (x0, x1, y0, y1) => { const cx = (x0 + x1) / 2, rx = (x1 - x0) / 2, cy = (y0 + y1) / 2, ry = (y1 - y0) / 2; return `M${cx - rx * 0.6} ${y0 + 3}C${x1 - 10} ${y0 - 8} ${x1 + 8} ${cy - ry * 0.4} ${x1} ${cy + 4}C${x1 - 8} ${y1 + 6} ${x0 + 14} ${y1 + 8} ${x0} ${cy + 4}C${x0 - 8} ${y0 + 6} ${cx - rx * 0.4} ${y0 - 6} ${cx + rx * 0.3} ${y0 - 3}`; };
    return `${ctx.fig(10, "THE SAME LIST, WITH A COUNTER ON EVERY FOLDER")}
<div class="ttl" id="s13-t">Each folder counts<br>the rows it shows</div>
<div class="rw" id="s13-r0" style="top:374px"><em>open</em><span>1 + all it shows</span></div>
<div class="rw" id="s13-r1" style="top:436px"><em>closed</em><span>1</span></div>
<div class="cab" id="s13-cab">${ctx.plate("cabinet")}</div>
${leaders("s13")}
<div class="all" id="s13-all">82,612</div><div class="alt" id="s13-alt">rows, the whole list</div>
<div class="hd" id="s13-hd">SHOWING</div>
${rows}
<svg class="ov" viewBox="0 0 1920 1080" width="1920" height="1080">
<path class="gh" id="s13-gh" d="M${CAB.x + 50} 650V838H${CAB.x + 442}V650M${CAB.x + 442} 838L${CAB.x + 498} 807V622"/>
<path ${p} id="s13-o1" d="${ring(1184, 1440, 190, 282)}"/><path ${p} id="s13-o2" d="${ring(1438, 1592, 394, 442)}"/>
<path ${p} id="s13-br" style="stroke:var(--ink2);stroke-width:1.8" d="M1588 446h16v176h-16M1604 534h14"/>
</svg>
<div class="gone" id="s13-g" data-layout-allow-overlap>33,748</div><div class="gon2" id="s13-g2">rows gone</div>
<div class="ok" id="s13-ok">no change</div>
<div class="two" id="s13-2">Two folders recount</div><div class="tw2" id="s13-22">drivers, and the whole list</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    const D0 = 299.04, DH = 228.77, DROP = 214.77, nm = $$(".nm"), svg = $("#s13-cab .plate-svg");
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }, S + 0.1);
    k.rise($("#s13-t"), S + 0.15, { y: 18, dur: 0.6 });
    const D = 0.85, E = "power2.inOut", SHUT = 14 / DH, at = "60 " + D0;
    const dr = svg.querySelector(".K-drivers"), be = svg.querySelector(".K-below"), sh = svg.querySelector(".K-shut"), up = (i) => (i ? -170 : -105);
    const fade = (e, a, b, t, d) => tl.fromTo(e, { opacity: a }, { opacity: b, duration: d, ease: "none", immediateRender: t < S + 2 }, t);
    // the same cabinet, shut as it was, opens again
    const o = S + 0.35;
    tl.fromTo(dr, { scaleY: SHUT, svgOrigin: at }, { scaleY: 1, svgOrigin: at, duration: D, ease: E }, o);
    fade(dr, 0, 1, o, 0.12);
    fade(sh, 1, 0, o + 0.08, 0.2);
    tl.fromTo(be, { y: -DROP }, { y: 0, duration: D, ease: E }, o);
    nm.slice(2).forEach((r, i) => tl.fromTo(r, { y: up(i) }, { y: 0, duration: D, ease: E }, o));
    fade($("#s13-ls"), 1, 0, o, 0.2);
    fade($("#s13-lo"), 0, 1, o + D - 0.1, 0.3);
    fade($("#s13-gh"), 1, 0, o + 0.2, 0.4);
    // a counter on each
    const c = w("count") - 0.25;
    nm.forEach((r, i) => k.pop(r.querySelector("b"), c + i * 0.1, { from: 0.7, dur: 0.4 }));
    const h = w("rows") - 0.2;
    k.fade($("#s13-hd"), h, 0.35);
    tl.fromTo($("#s13-all"), { opacity: 0, x: -20 }, { opacity: 1, x: 0, duration: 0.45, ease: "power3.out" }, h + 0.1);
    k.rise($("#s13-alt"), h + 0.25, { y: 8, dur: 0.4 });
    k.rise($("#s13-r0"), w("showing") - 0.2, { y: 8, dur: 0.4 });
    k.rise($("#s13-r1"), w("Close") - 0.1, { y: 8, dur: 0.4 });
    // shut it
    const y = w("drivers") - 0.05;
    tl.fromTo(dr, { scaleY: 1, svgOrigin: at }, { scaleY: SHUT, svgOrigin: at, duration: D, ease: E, immediateRender: false }, y);
    fade(dr, 1, 0, y + D - 0.15, 0.15);
    fade(sh, 0, 1, y + D - 0.2, 0.2);
    tl.fromTo(be, { y: 0 }, { y: -DROP, duration: D, ease: E, immediateRender: false }, y);
    nm.slice(2).forEach((r, i) => tl.fromTo(r, { y: 0 }, { y: up(i), duration: D, ease: E, immediateRender: false }, y));
    fade($("#s13-lo"), 1, 0, y, 0.2);
    fade($("#s13-ls"), 0, 1, y + D - 0.1, 0.3);
    fade($("#s13-gh"), 0, 1, y + 0.5, 0.5);
    const g = w("thirty") - 0.2;
    tl.fromTo($("#s13-g"), { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.45, ease: "power3.out" }, g);
    k.countUp($("#s13-g"), g, 0.9, 0, 33748);
    k.rise($("#s13-g2"), w("disappear") - 0.2, { y: 8, dur: 0.4 });
    // two of them count again; the rest have nothing to do
    const t = w("two") - 0.15;
    k.rise($("#s13-2"), t, { y: 14, dur: 0.5 });
    k.draw([$("#s13-o1"), $("#s13-o2")], t, 0.6, 0.3);
    k.rise($("#s13-22"), w("folders") - 0.05, { y: 8, dur: 0.4 });
    const r = w("recount") - 0.35, roll = (e, a, b) => { const o = { v: a }; tl.fromTo(o, { v: a }, { v: b, duration: 0.8, ease: "power2.inOut", onUpdate: () => { e.textContent = Math.round(o.v).toLocaleString("en-US"); } }, r); };
    roll($("#s13-n2 b"), 33749, 1);
    roll($("#s13-all"), 82612, 48864);
    k.draw([$("#s13-br")], r + 0.5, 0.45, 0);
    k.rise($("#s13-ok"), r + 0.6, { y: 8, dur: 0.4 });
  },
  sfx(ctx) {
    return [
      { name: "page", at: ctx.seg.start + 0.4, vol: 0.12 },
      { name: "keys", at: ctx.word("count"), vol: 0.12 },
      { name: "page", at: ctx.word("drivers"), vol: 0.22 },
      { name: "tick", at: ctx.word("two"), vol: 0.16 },
      { name: "seal", at: ctx.word("recount") + 0.3, vol: 0.22 },
    ];
  },
};

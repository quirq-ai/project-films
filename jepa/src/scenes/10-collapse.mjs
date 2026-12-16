// 10 · A perfect score for knowing nothing. The lab's version with no guard, seed 0, on one clock:
// 312 pictures as dots on the map, its error curve, and what it writes for three pictures. From
// round 0 to 1,200 every dot, every point of the curve and every number is the run's own.
// The map stays in this place for frames 12 and 13.

import { kitCss, list } from "./_kit.mjs";
import { dotCss, dotsSvg, map, MAP, onMap, runAttr } from "./_map.mjs";
import { DATA, pic, pixCss } from "./_toy.mjs";

const A = DATA.arms.none, STEPS = Object.keys(A.map);
const C = { x0: 826, x1: 1786, y0: 470, y1: 262 };
const cx = (r) => C.x0 + ((C.x1 - C.x0) * r) / 1200, cy = (e) => C.y0 + (C.y1 - C.y0) * Math.min(1.05, e);
const one = (v) => (Math.abs(v) < 0.05 ? " 0.0" : (v < 0 ? "-" : "+") + Math.abs(v).toFixed(1));
const COL = [0, 1, 2].map((i) => 796 + i * 338), PY = 566, c = 6, LH = 212;

export default {
  id: "10",
  css: `${kitCss("#s10")}${pixCss("#s10")}${dotCss("#s10")}
#s10 .ax { stroke: var(--ink2); stroke-width: 2; fill: none; }
#s10 .cu { stroke: var(--link); stroke-width: 4; fill: none; stroke-linejoin: round; }
#s10 .pen { fill: var(--link); }
#s10 .at { stroke: var(--muted); stroke-width: 1.6; stroke-dasharray: 5 6; }
#s10 .tk { font: 500 19px/1 "JetBrains Mono", monospace; fill: var(--muted); letter-spacing: 1px; }
#s10 .ring { fill: none; stroke: var(--link); stroke-width: 3; }
#s10 .ld { fill: none; stroke: var(--link); stroke-width: 2.4; stroke-dasharray: 100 110; }
#s10 .rd { left: ${MAP.x - 200}px; width: 400px; top: 806px; font-size: 50px; line-height: 1; text-align: center; }
#s10 .e { left: 986px; top: 252px; font-size: 124px; line-height: 1; color: var(--link); }
#s10 .es { left: 1330px; top: 266px; font-size: 25px; }
#s10 .ls { border-color: var(--ink2); }
#s10 .bl { position: absolute; border: 3px solid var(--link); border-radius: 12px; }
#s10 .wd { left: ${MAP.x - 220}px; width: 440px; top: ${MAP.y - 56}px; font-size: 104px; line-height: 1; text-align: center; text-shadow: 0 0 16px var(--bg), 0 0 16px var(--bg), 0 0 10px var(--bg); }
#s10 .wh { left: ${MAP.x - 60}px; width: ${258 - 34 + 60 - 8}px; top: ${MAP.y - 60}px; text-align: right; text-shadow: 0 0 12px var(--bg), 0 0 12px var(--bg), 0 0 7px var(--bg); }
#s10 .sm { left: 796px; top: 838px; white-space: nowrap; font-size: 24px; }
`,
  html(ctx) {
    const spot = onMap([A.map["1200"][0]], MAP.r)[0], P = DATA.photo;
    const curve = A.curve.map(([r, e], i) => `${i ? "L" : "M"}${cx(r).toFixed(1)} ${cy(e).toFixed(1)}`).join("");
    return `${ctx.fig(6, "LOCAL RUN, FIVE SEEDS · NO GUARD")}
<div class="lab" id="s10-h0" style="left:126px;top:208px">EACH DOT IS ONE PICTURE</div>
${map({ id: "s10-m", ...MAP, dots: `${dotsSvg("s10-d", onMap(A.map["0"], MAP.r))}<circle class="ring" id="s10-o" r="24" cx="${spot[0]}" cy="${spot[1]}"/><path class="ld" id="s10-ld" pathLength="100" d="M176 -8C196 -14 214 -22 ${spot[0] - 23} ${spot[1] + 8}"/>` })}
<i id="s10-run" data-run='${runAttr(A.map, STEPS, MAP.r)}' data-three='${JSON.stringify(STEPS.map((s) => A.three[s]))}' data-curve='${JSON.stringify(A.curve.map(([r, e]) => [r, +e.toFixed(6)]))}'></i>
<div class="dis rd" id="s10-rd">round 0</div>
<svg class="ov" width="1920" height="1080" viewBox="0 0 1920 1080"><clipPath id="s10-cl"><rect id="s10-cr" x="${C.x0 - 4}" y="${C.y1 - 24}" width="4" height="${C.y0 - C.y1 + 40}"/></clipPath>
<g id="s10-ax"><path class="ax" d="M${C.x0} ${C.y1 - 8}V${C.y0}H${C.x1}"/><text class="tk" x="${C.x0 - 14}" y="${cy(1) + 7}" text-anchor="end">1</text><text class="tk" x="${C.x0 - 14}" y="${C.y0 + 6}" text-anchor="end">0</text><text class="tk" x="${C.x0}" y="${C.y0 + 30}" text-anchor="middle">0</text><text class="tk" x="${cx(100) + 2}" y="${C.y0 + 30}" text-anchor="middle">100</text><text class="tk" x="${C.x1}" y="${C.y0 + 30}" text-anchor="end">1,200 rounds</text></g>
<line class="at" id="s10-at" x1="${cx(100)}" x2="${cx(100)}" y1="${C.y1 - 4}" y2="${C.y0}"/>
<path class="cu" clip-path="url(#s10-cl)" d="${curve}"/><circle class="pen" id="s10-pen" r="8" transform="translate(${cx(0)} ${cy(1.0)})"/></svg>
<div class="lab" id="s10-h1" style="left:796px;top:208px">ITS ERROR</div>
<div class="dis e" id="s10-e">0.0002</div><div class="src es" id="s10-es">the error at round 100, down from 1.0<br>five runs: 0.0002 to 0.0004<br>0 is perfect</div>
${["left", "right", "none"].map((q, i) => `<div id="s10-c${i}">${pic({ id: "s10-p" + i, x: COL[i], y: PY, cell: c, grid: P[q] })}${list({ id: "s10-l" + i, x: COL[i] + 208, y: PY - 6, w: 98, h: LH, v: A.three["0"][i].map(one), fs: 21 })}<div class="bl" id="s10-b${i}" style="left:${COL[i] - 14}px;top:${PY - 17}px;width:${338 - 8}px;height:${LH + 22}px"></div></div>
<div class="lab" id="s10-n${i}" style="left:${COL[i] - 5}px;top:${PY - 42}px">${["CUP ON THE LEFT", "CUP ON THE RIGHT", "NO CUP"][i]}</div>`).join("")}
<div class="it wh" id="s10-wh">all 312, in one spot</div><svg class="ov" id="s10-wl" width="1920" height="1080" viewBox="0 0 1920 1080"><path class="ld" style="stroke-dasharray:none" d="M${Math.round(MAP.x + spot[0]) - 34} ${Math.round(MAP.y + spot[1])}H${Math.round(MAP.x + spot[0]) - 13}"/></svg>
<div class="dis wd" id="s10-wd">collapse</div>
<div class="src sm" id="s10-s">Where is the cup, of 25 places? Right 3.4 to 5.0% of the time. Pure guessing: 4%.</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const w = (x, n) => k.word(seg, x, n);
    const d = $("#s10-run").dataset, run = JSON.parse(d.run), three = JSON.parse(d.three), curve = JSON.parse(d.curve);
    const dots = Array.from($("#s10-d").children), rd = $("#s10-rd"), pen = $("#s10-pen"), clip = $("#s10-cr");
    const C = { x0: 826, x1: 1786, y0: 470, y1: 262 };
    const one = (v) => (Math.abs(v) < 0.05 ? " 0.0" : (v < 0 ? "-" : "+") + Math.abs(v).toFixed(1));
    const cells = [0, 1, 2].map((i) => [0, 1, 2, 3, 4, 5, 6, 7].map((j) => $("#s10-l" + i + "-" + j)));
    const at = (arr, r, key) => { let i = 0; while (i < arr.length - 2 && r > key(arr[i + 1])) i++; const a = arr[i], b = arr[i + 1]; return [i, a, b, k.clamp((r - key(a)) / (key(b) - key(a)), 0, 1)]; };
    const show = (r) => {
      const [i, a, b, f] = at(run, r, (s) => s[0]);
      dots.forEach((e, j) => e.setAttribute("transform", `translate(${(a[1 + 2 * j] + (b[1 + 2 * j] - a[1 + 2 * j]) * f).toFixed(1)} ${(a[2 + 2 * j] + (b[2 + 2 * j] - a[2 + 2 * j]) * f).toFixed(1)})`));
      for (let q = 0; q < 3; q++) for (let j = 0; j < 8; j++) cells[q][j].textContent = one(three[i][q][j] + (three[i + 1][q][j] - three[i][q][j]) * f);
      const [, p, n, g] = at(curve, r, (s) => s[0]), e = p[1] + (n[1] - p[1]) * g, x = C.x0 + ((C.x1 - C.x0) * r) / 1200;
      pen.setAttribute("transform", `translate(${x.toFixed(1)} ${(C.y0 + (C.y1 - C.y0) * e).toFixed(1)})`);
      clip.setAttribute("width", (x - C.x0 + 4).toFixed(1));
      rd.textContent = "round " + Math.round(r).toLocaleString("en-US");
    };
    // everything stands at round 0 in the first second: dots everywhere, three different lists
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.1);
    tl.fromTo($("#s10-m"), { opacity: 0 }, { opacity: 1, duration: 0.45, ease: "none" }, S + 0.02);
    k.rise([$("#s10-h0"), $("#s10-rd"), $("#s10-h1")], S + 0.2, { y: 8, dur: 0.45, stagger: 0.06 });
    k.fade([$("#s10-ax"), $("#s10-pen")], S + 0.3, 0.4);
    for (let i = 0; i < 3; i++) {
      tl.fromTo($("#s10-c" + i), { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, S + 0.3 + i * 0.1);
      k.rise($("#s10-n" + i), S + 0.4 + i * 0.1, { y: 8, dur: 0.4 });
    }
    // the run: left alone, rounds 0 to 100 until "its score", then on to 1,200
    const a = w("finds") - 0.1, b = w("score") + 0.05, c = w("But", 0) > 0 ? w("cup") - 0.1 : b + 1.5;
    const o = { v: 0 };
    tl.fromTo(o, { v: 0 }, { v: 100, duration: b - a, ease: "none", onUpdate: () => show(o.v) }, a);
    const o2 = { v: 100 };
    tl.fromTo(o2, { v: 100 }, { v: 1200, duration: c - b - 0.5, ease: "power1.inOut", immediateRender: false, onUpdate: () => { if (tl.time() >= b + 0.5) show(o2.v); } }, b + 0.5);
    k.fade($("#s10-at"), b - 0.1, 0.3);
    k.rise($("#s10-e"), w("all") - 0.15, { y: 16, dur: 0.5 });
    k.rise($("#s10-es"), w("perfect") - 0.05, { y: 10, dur: 0.5 });
    // where the dots went, until the word for it comes
    k.rise($("#s10-wh"), w("its") + 0.3, { y: 10, dur: 0.45 });
    k.fade($("#s10-wl"), w("its") + 0.5, 0.3);
    tl.fromTo([$("#s10-wh"), $("#s10-wl")], { opacity: 1 }, { opacity: 0, duration: 0.25, ease: "none", immediateRender: false }, w("That's") - 0.35);
    // left, right, none: the same eight numbers
    [["left", 1], ["right", 0], ["no", 0]].forEach(([q, nth], i) => tl.fromTo($("#s10-b" + i), { opacity: 0, scale: 1.05 }, { opacity: 1, scale: 1, duration: 0.35, ease: "power3.out" }, w(q, nth) - 0.1));
    const s = w("same");
    for (let j = 0; j < 8; j++) tl.fromTo(cells.map((r) => r[j]), { color: "rgba(28,27,24,1)" }, { color: "rgba(42,82,196,1)", duration: 0.2, ease: "none" }, s + j * 0.07);
    k.rise($("#s10-s"), w("get") - 0.05, { y: 8, dur: 0.5 });
    // its name
    tl.fromTo($("#s10-o"), { opacity: 0, scale: 2.4, transformOrigin: "50% 50%" }, { opacity: 1, scale: 1, duration: 0.5, ease: "power3.out" }, w("That's") - 0.1);
    tl.fromTo($("#s10-wd"), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, w("collapse") - 0.15);
    k.draw([$("#s10-ld")], w("collapse"), 0.5, 0);
  },
  sfx(ctx) {
    return [
      { name: "keys", at: ctx.word("Within"), vol: 0.16 },
      { name: "tick", at: ctx.word("perfect"), vol: 0.2 },
      { name: "tick", at: ctx.word("same"), vol: 0.18 },
      { name: "seal", at: ctx.word("collapse") - 0.05, vol: 0.28 },
    ];
  },
};

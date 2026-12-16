// 14 · One line of the log. The log as one long strip of paper, a cell for every hundred lines,
// to scale, with the line in its middle marked. Zipped in one piece it is a roll: to read it,
// everything wound before it has to come off. Zipped a hundred lines at a time it is a row of
// little rolls, and only one is opened. The lines on the sheet are the log's own (film.log).

import fs from "node:fs";
import { folderCss, folderHtml, withFolder } from "./_folder.mjs";
import { N, com } from "./_numbers.mjs";

const LOG = fs.readFileSync(new URL("../../lab/shown/film.log", import.meta.url), "utf8").split("\n").filter(Boolean);
const mid = Math.floor(LOG.length / 2), cells = LOG.length / 100;
const X0 = 112, X1 = 1808, TOP = 372, HIGH = 140, CELL = (X1 - X0) / cells;
const xm = X0 + (mid / LOG.length) * (X1 - X0), home = X0 + 64;
const piece = Math.floor(mid / 100), xr = (i) => X0 + (i + 0.5) * ((X1 - X0) / Math.ceil(cells));
const SH = { x: 560, w: 800, y: 660, h: 120 };
// a real line, cut where "..." stands
const cut = (l) => { const f = l.match(/(frame=\s*\d+ q=\s*[\d.]+ f_size=\s*\d+) .*(type= \w)/); return `... ${f[1]} ... ${f[2]}`; };

const rolls = (a, b) => Array.from({ length: b - a }, (_, i) => { const x = xr(a + i).toFixed(1), y = 570, h = 50; return `M${x - 8.5} ${y}v${h}a8.5 3 0 0 0 17 0v${-h}a8.5 3 0 1 0 -17 0a8.5 3 0 1 0 17 0M${(x - 4).toFixed(1)} ${y}a4 1.5 0 1 0 8 0a4 1.5 0 1 0 -7 -0.6`; }).join("");

export default {
  id: "14",
  css: `${folderCss("#s14")}
#s14 .pw { position: absolute; left: 160px; top: 40px; width: 1600px; height: 1000px; }
#s14 .pw .plate-svg { position: absolute; left: 0; top: 0; width: 1600px; height: 1000px; }
#s14 .body { position: absolute; left: 0; top: 0; width: 1600px; height: 1000px; overflow: visible; fill: color-mix(in oklab, var(--surface) 86%, var(--bg)); stroke: none; }
#s14 .strip { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; overflow: visible; fill: none; stroke-linecap: round; }
#s14 .strip .pp { fill: var(--surface); } #s14 .strip .eg { stroke: var(--ink); stroke-width: 2.4; } #s14 .strip .wr { stroke: color-mix(in oklab, var(--ink) 46%, var(--bg)); stroke-width: 1.5; } #s14 .strip .dv { stroke: color-mix(in oklab, var(--ink) 22%, var(--bg)); stroke-width: 1.2; }
#s14 .gone { position: absolute; left: ${X0}px; top: ${TOP}px; width: ${X1 - X0}px; height: ${HIGH}px; box-sizing: border-box; border: 1.8px dashed color-mix(in oklab, var(--ink) 34%, var(--bg)); }
#s14 .mk { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; overflow: visible; fill: none; stroke: var(--link); stroke-width: 3; stroke-linecap: round; } #s14 .mk path { stroke-dasharray: 100 110; } #s14 .mk .t { stroke-width: 2; }
#s14 .fl { position: absolute; font: 600 17px/1 "JetBrains Mono", monospace; letter-spacing: 2px; color: var(--link); white-space: nowrap; }
#s14 .lt { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; overflow: visible; fill: color-mix(in oklab, var(--surface) 80%, var(--bg)); stroke: color-mix(in oklab, var(--ink) 72%, var(--bg)); stroke-width: 1.7; stroke-linejoin: round; } #s14 .lt .me { fill: color-mix(in oklab, var(--link) 20%, var(--surface)); stroke: var(--link); stroke-width: 2.6; }
#s14 .row { position: absolute; left: ${X0}px; top: 628px; width: ${X1 - X0}px; border-top: 1.6px solid color-mix(in oklab, var(--ink) 30%, var(--bg)); }
#s14 .sh { position: absolute; left: ${SH.x}px; top: ${SH.y}px; width: ${SH.w}px; height: ${SH.h}px; box-sizing: border-box; border: 1.8px dashed color-mix(in oklab, var(--ink) 40%, var(--bg)); border-radius: 3px; }
#s14 .pg { position: absolute; left: ${SH.x}px; top: ${SH.y}px; width: ${SH.w}px; height: ${SH.h}px; box-sizing: border-box; border: 2px solid var(--ink); border-radius: 3px; background: var(--surface); padding: 12px 0 0; }
#s14 .pg div { height: 31px; padding: 0 20px; font: 500 21.5px/31px "JetBrains Mono", monospace; font-variant-ligatures: none; color: var(--ink2); white-space: pre; } #s14 .pg .it { color: var(--ink); font-weight: 600; background: color-mix(in oklab, var(--link) 20%, transparent); }
#s14 .n { position: absolute; white-space: nowrap; } #s14 .n b { display: block; font: var(--display-w) 92px/1 var(--display); color: var(--ink); } #s14 .n i { display: block; margin-top: 4px; font: italic var(--serif-w) 30px/1.1 var(--serif); color: var(--ink2); }
#s14 .n.s b { font-size: 74px; color: var(--link); } #s14 .n.s i { color: var(--ink); } #s14 .n.l b { font-size: 46px; line-height: 1.05; }
#s14 .bar { position: absolute; left: ${X0}px; height: 15px; transform-origin: 0 50%; background: var(--ink); }
#s14 .lb { position: absolute; font: 500 16px/1 "JetBrains Mono", monospace; letter-spacing: 1.8px; color: var(--ink2); white-space: nowrap; } #s14 .lb em { font-style: normal; color: var(--link); font-weight: 600; }
`,
  html(ctx) {
    const R = (i) => `M${(X0 + i * CELL).toFixed(1)}`;
    let wr = "", dv = "";
    for (let i = 0; i < cells; i++) {
      const x = X0 + i * CELL, w = Math.min(CELL, X1 - x) - 8;
      if (i) dv += `${R(i)} ${TOP + 1}v${HIGH - 2}`;
      if (w > 4) for (let j = 0; j < 12; j++) wr += `M${(x + 4).toFixed(1)} ${TOP + 13 + j * 10.4}h${(w * (0.78 + 0.22 * Math.abs(Math.sin(i * 7.3 + j * 2.1)))).toFixed(1)}`;
    }
    const s = 1 / 100, one = N.log.one * s, hun = N.log.hundred * s;
    const C = [800, 314];
    return `${ctx.fig(10, `THE LOG: ${com(LOG.length)} LINES, ONE FOR EVERY PICTURE`)}${folderHtml("14", { on: ["log"] })}
<div class="gone" id="s14-gone"></div>
<div class="pw" id="s14-roll"><svg class="body" viewBox="0 0 1600 1000"><path d="M${C[0] - 64} ${C[1]}v140a64 18 0 0 0 128 0v-140a64 18 0 1 0 -128 0"/></svg>${ctx.plate("roll")}</div>
<svg class="strip" id="s14-strip" viewBox="0 0 1920 1080"><rect class="pp" x="${X0}" y="${TOP}" width="${X1 - X0}" height="${HIGH}"/><path class="dv" d="${dv}"/><path class="wr" d="${wr}"/><path class="eg" d="M${X1} ${TOP}H${X0}V${TOP + HIGH}H${X1}"/></svg>
<svg class="mk" viewBox="0 0 1920 1080"><path pathLength="100" id="s14-m1" d="M${(xm - CELL * 0.8).toFixed(1)} ${TOP + 112}h${(CELL * 1.0).toFixed(1)}"/><path pathLength="100" class="t" id="s14-m2" d="M${xm.toFixed(1)} ${TOP + HIGH + 6}V${SH.y - 4}"/><path pathLength="100" class="t" id="s14-m3" d="M${xr(piece).toFixed(1)} 628V${SH.y - 4}"/></svg>
<div class="fl" id="s14-fl" style="left:${xm + 14}px;top:${TOP + HIGH + 14}px">LINE ${com(mid)}</div>
<div class="row" id="s14-row"></div>
<svg class="lt" viewBox="0 0 1920 1080">${Array.from({ length: Math.ceil(Math.ceil(cells) / 8) }, (_, g) => `<path class="g8" d="${rolls(g * 8, Math.min(Math.ceil(cells), g * 8 + 8))}"/>`).join("")}<path class="me" id="s14-me" d="${rolls(piece, piece + 1)}"/></svg>
<div class="sh" id="s14-sh"></div>
<div class="pg" id="s14-pg">${[mid - 1, mid, mid + 1].map((i) => `<div${i === mid ? ' class="it"' : ""}>${ctx.esc(cut(LOG[i]))}</div>`).join("")}</div>
<div class="n" id="s14-c0" style="left:1088px;top:378px"><b>${com(N.log.one)}</b><i>bytes, zipped in one piece</i></div>
<div class="n" id="s14-c1" style="left:1088px;top:378px"><b id="s14-n1">${com(N.log.before)}</b><i>letters unpacked, to read one line</i></div>
<div class="n l" id="s14-c2" style="left:${X0}px;top:672px"><b>${N.log.pieces} pieces,<br>a hundred lines each</b></div>
<div class="n s" id="s14-c3" style="left:${SH.x + SH.w + 34}px;top:664px"><b>${com(N.log.piece)}</b><i>letters, for the same line</i></div>
<div class="bar" id="s14-b1" style="top:806px;width:${one.toFixed(1)}px"></div><div class="bar" id="s14-b2" style="top:832px;width:${one.toFixed(1)}px"></div><div class="bar" id="s14-b3" style="top:832px;left:${(X0 + one).toFixed(1)}px;width:${(hun - one).toFixed(1)}px;background:var(--link)"></div>
<div class="lb" id="s14-l1" style="left:${(X0 + one + 16).toFixed(0)}px;top:806px">ZIPPED IN ONE PIECE</div><div class="lb" id="s14-l2" style="left:${(X0 + hun + 16).toFixed(0)}px;top:832px">A HUNDRED AT A TIME: <em>${N.log.more}% MORE</em></div>
<div class="lb" id="s14-cut" style="left:${X0}px;top:864px;font-size:15px">${N.cut}</div>`;
  },
  motion: withFolder("14", function (tl, S, T, k, seg, el, F) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    const show = (e, at, dur = 0.3) => tl.fromTo(e, { opacity: 0 }, { opacity: 1, duration: dur, ease: "none" }, at);
    const hide = (e, at, dur = 0.3) => tl.fromTo(e, { opacity: 1 }, { opacity: 0, duration: dur, ease: "none", immediateRender: false }, at);
    const num = (s) => Number(s.replace(/,/g, ""));
    const X0 = 112, X1 = 1808, HOME = 176, MID = 960, at = (x) => `inset(0px ${1920 - x}px 0px 0px)`;
    F.dots();
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }, S + 0.1);
    // the log, laid out
    tl.fromTo($("#s14-strip"), { clipPath: at(X0 - 4) }, { clipPath: at(X1 + 6), duration: 0.75, ease: "power2.inOut" }, S + 0.05);
    show([$("#s14-sh"), $("#s14-row")], S + 0.2);
    k.draw([$("#s14-m1")], S + 0.75, 0.25, 0);
    show($("#s14-fl"), S + 0.85, 0.25);
    k.draw([$("#s14-m2")], S + 0.95, 0.3, 0);
    tl.fromTo($("#s14-pg"), { opacity: 1, clipPath: "inset(0 0 100% 0)" }, { opacity: 1, clipPath: "inset(0 0 0% 0)", duration: 0.4, ease: "power2.out" }, S + 1.15);
    // zipped in one piece: rolled up from its end, so its first lines are outside
    const z = w("Zip") - 0.05, up = { duration: 1.1, ease: "power2.inOut", immediateRender: false };
    k.drawPlate($("#s14-roll .plate-svg"), z - 0.3, 0.5, { mainSpread: 0.1, detSpread: 0.2 });
    show($("#s14-roll .body"), z - 0.1, 0.2);
    tl.fromTo($("#s14-roll"), { x: X1 - MID }, { x: HOME - MID, duration: up.duration, ease: up.ease }, z + 0.1);
    tl.fromTo($("#s14-strip"), { clipPath: at(X1 + 6) }, { clipPath: at(HOME), ...up }, z + 0.1);
    show($("#s14-gone"), z + 0.4, 0.4);
    hide([$("#s14-m1")], z + 0.45, 0.1);
    hide([$("#s14-pg"), $("#s14-m2")], z + 0.4, 0.25);
    k.rise($("#s14-c0"), w("piece") - 0.2, { y: 10, dur: 0.4 });
    // to read one line, every line before it
    const u = w("unpack") - 0.15, off = { duration: 1.45, ease: "power1.inOut", immediateRender: false };
    hide($("#s14-c0"), u - 0.25, 0.2);
    tl.fromTo($("#s14-roll"), { x: HOME - MID }, { x: 0, ...off }, u);
    tl.fromTo($("#s14-strip"), { clipPath: at(HOME) }, { clipPath: at(MID), ...off }, u);
    show($("#s14-c1"), u, 0.2);
    k.countUp($("#s14-n1"), u, 1.45, 0, num($("#s14-n1").textContent));
    tl.fromTo([$("#s14-m1"), $("#s14-m2"), $("#s14-pg")], { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none", immediateRender: false }, u + 1.4);
    // a hundred lines at a time
    const h = w("So") - 0.1;
    hide([$("#s14-pg"), $("#s14-m2"), $("#s14-fl")], h, 0.25);
    tl.fromTo($$(".g8"), { opacity: 0, y: -10 }, { opacity: 1, y: 0, duration: 0.3, ease: "power2.out", stagger: 0.13 }, h + 0.15);
    k.rise($("#s14-c2"), w("hundred") - 0.1, { y: 10, dur: 0.4 });
    show($("#s14-me"), w("lines") + 0.1, 0.2);
    k.draw([$("#s14-m3")], w("at"), 0.25, 0);
    tl.fromTo($("#s14-pg"), { opacity: 1, clipPath: "inset(0 0 100% 0)" }, { opacity: 1, clipPath: "inset(0 0 0% 0)", duration: 0.4, ease: "power2.out", immediateRender: false }, w("at") + 0.2);
    k.rise($("#s14-c3"), w("time") - 0.1, { y: 10, dur: 0.4 });
    F.fill("log", w("time") - 0.05);
    // a little more room
    const b = w("takes") - 0.2, grow = (e, t, d) => tl.fromTo(e, { scaleX: 0 }, { scaleX: 1, duration: d, ease: "power2.inOut" }, t);
    grow([$("#s14-b1"), $("#s14-b2")], b, 0.7);
    show($("#s14-l1"), b + 0.5); show($("#s14-cut"), b + 0.3);
    grow($("#s14-b3"), w("little") - 0.4, 0.3);
    show($("#s14-l2"), w("little") - 0.35, 0.25);
  }),
  sfx(ctx) {
    return [
      { name: "page", at: ctx.seg.start + 0.1, vol: 0.18 },
      { name: "whoosh", at: ctx.word("Zip") + 0.1, vol: 0.16 },
      { name: "page", at: ctx.word("unpack"), vol: 0.24 },
      { name: "keys", at: ctx.word("we"), vol: 0.18 },
      { name: "page", at: ctx.word("at") + 0.2, vol: 0.18 },
      { name: "tick", at: ctx.word("little"), vol: 0.2 },
    ];
  },
};

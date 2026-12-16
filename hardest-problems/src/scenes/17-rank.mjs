// 17 · Rank them by what moves. Dawn, and the map of frame 01 with everything that has landed on
// it. The question comes back; then every dot leaves its place and lines up, one bar for each
// problem, five dots to a column. The seven that are open come first, the three that fell after
// them, each with its state in a shape and in words. The film's sentence, then the shared close.
import { MARKS, ORDER, SETS, COUNT, at, mapCss, mapHtml, view, withMap } from "./_map.mjs";
import { dots } from "../../assets/plates/src/map-geo.mjs";
import { closeCss, closeHtml } from "./_close.mjs";
import { typeCss } from "./_type.mjs";

const V = view(800, 475, 960, 575, 0.86);
const X0 = 782, P = 5.8, R = 2.4; // the bars: left edge, dot pitch, dot radius
const OPEN = ["pnp", "langlands", "bsd", "twin", "hodge", "collatz", "ym"], FELL = ["riemann", "abc", "ns"];
const STATE = { pnp: "open", langlands: "open", bsd: "open", twin: "open", hodge: "open", collatz: "open", ym: "half open", riemann: "proof checked", abc: "proof checked", ns: "apparently settled" };
const NOTE = { ym: "the theory exists, the mass gap is still open", ns: "with an outside force" };
const ROW = {}; // the middle of each row
OPEN.forEach((k, i) => { ROW[k] = i ? 363 + (i - 1) * 32 : 312; });
FELL.forEach((k, i) => { ROW[k] = 589 + i * 32; });
const f = (n) => +n.toFixed(1);
const gone = (k) => SETS[k].own + SETS[k].wide;
const bar = (k) => {
  const cols = [];
  dots(k).forEach((p, i) => {
    const c = Math.floor(i / 5), x = X0 + c * P, y = ROW[k] + ((i % 5) - 2) * P, [mx, my] = at(V, p[0], p[1]);
    (cols[c] ??= []).push(`<circle class="${i < gone(k) ? "g" : "w"}" cx="${x}" cy="${y}" r="${i < gone(k) ? R : R - 0.6}" data-x="${f(mx - x)}" data-y="${f(my - y)}"/>`);
  });
  return cols.map((c, i) => `<g class="cl" data-c="${i}">${c.join("")}</g>`).join("");
};
const glyph = (k) => {
  const x = 500, y = ROW[k], r = k === "pnp" ? 12 : 9.5, [mx, my] = at(V, MARKS[k].x, MARKS[k].y);
  const full = STATE[k] === "proof checked", core = k === "ns", half = k === "ym";
  return `<g class="gm" data-x="${f(mx - x)}" data-y="${f(my - y)}"><circle class="r" cx="${x}" cy="${y}" r="${r}"/>${half ? `<path class="f" d="M${x} ${y - r}a${r} ${r} 0 0 0 0 ${2 * r}z"/>` : ""}${full ? `<circle class="f" cx="${x}" cy="${y}" r="${r - 0.5}"/>` : ""}${core ? `<circle class="f" cx="${x}" cy="${y}" r="${r * 0.52}"/>` : ""}</g>`;
};
const wd = (l) => l.split(" ").map((x) => `<span class="wd">${x}</span>`).join(" ");
export default {
  id: "17",
  css: `${mapCss("#s17")}${typeCss("#s17")}${closeCss("#s17")}
#s17 .dots .vl { opacity: 1; }
#s17 .when { left: 120px; top: 146px; }
#s17 .top { left: 0; right: 0; top: 182px; text-align: center; font-size: 60px; }
#s17 .top span, #s17 .big span { display: inline-block; }
#s17 .big { left: 0; right: 0; top: 724px; text-align: center; font-size: 92px; }
#s17 .big .lead { font: italic var(--serif-w) 46px/1 var(--serif); color: var(--ink2); margin-right: 26px; }
#s17 .big .x { position: relative; margin: 0 60px; }
#s17 .big .x em { position: absolute; left: -14px; right: -14px; top: 56px; height: 6px; background: var(--link); transform-origin: 0 50%; }
#s17 .fly { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; overflow: visible; }
#s17 .fly .w { fill: var(--bg); stroke: var(--ink); stroke-width: 1.2; }
#s17 .fly .g { fill: var(--link); }
#s17 .fly .r { fill: var(--bg); stroke: var(--ink); stroke-width: 2.6; }
#s17 .fly .f { fill: var(--link); }
#s17 .hd { left: 120px; }
#s17 .hd.e { left: auto; right: 120px; }
#s17 .hd i { display: inline-block; width: 11px; height: 11px; margin: 0 9px 0 22px; border-radius: 50%; box-sizing: border-box; border: 2px solid var(--ink); }
#s17 .hd i.on { border: 0; background: var(--link); }
#s17 .nm { left: 120px; font-size: 32px; }
#s17 .nm.one { font-size: 50px; }
#s17 .st { left: 524px; font-size: 24px; line-height: 1; }
#s17 .ct { left: 640px; width: 120px; text-align: right; font-size: 32px; }
#s17 .ct.one { font-size: 42px; }
#s17 .nt { font-size: 23px; line-height: 1; }
`,
  html(ctx) {
    const row = (k) => { const one = k === "pnp", y = ROW[k], n = one ? 50 : 32; return `<div class="rw" id="s17-r-${k}"><div class="dis nm ${one ? "one" : ""}" data-layout-allow-overlap style="top:${y - n / 2}px">${MARKS[k].name}</div><div class="it st" style="top:${y - 13}px">${STATE[k]}</div><div class="dis ct ${one ? "one" : ""}" data-layout-allow-overlap style="top:${y - (one ? 21 : 16)}px">${COUNT[k]}</div>${NOTE[k] ? `<div class="it nt" style="left:${X0 + 34}px;top:${y - 12}px">${NOTE[k]}</div>` : ""}</div>`; };
    const all = [...OPEN, ...FELL];
    return `<div id="s17-sheet" style="position:absolute;inset:0">${mapHtml(ctx, "17", { marks: [], views: { v: V }, seven: true })}</div>
<div class="lab when" id="s17-when">THE TEN, AS OF 16 DECEMBER 2026</div>
<svg class="fly" viewBox="0 0 1920 1080">${all.map((k) => `<g class="br b-${k}">${bar(k)}</g>`).join("")}${ORDER.map(glyph).join("")}</svg>
<svg class="ov" viewBox="0 0 1920 1080"><rect class="acc" id="s17-box" pathLength="100" x="98" y="283" width="${X0 + Math.ceil(COUNT.pnp / 5) * P + 20 - 98}" height="58" rx="10"/></svg>
<div class="lab sm hd" id="s17-h1" style="top:253px">STILL OPEN, MOST IFS FIRST</div>
<div class="lab sm hd e" id="s17-h2" style="top:253px"><i></i>RESULT THAT WAITS<i class="on"></i>ITS IF IS GONE</div>
<div class="lab sm hd" id="s17-h3" style="top:546px">FALLEN THIS AUTUMN</div>
<div class="lab sm hd e" id="s17-h4" style="top:546px">ABOUT 250 OF RIEMANN'S STILL WAIT, MOST ON ITS WIDEST FORM</div>
${all.map(row).join("")}
<div class="dis top" id="s17-q">${wd("Which unsolved problem would change mathematics the most?")}</div>
<div class="dis big" id="s17-a"><span class="lead" id="s17-a0">today, by this count:</span><span id="s17-a1">P versus NP</span></div>
<div class="dis big" id="s17-n"><span class="x" id="s17-n1">by fame<em></em></span><span class="x" id="s17-n2">by use<em></em></span></div>
<div class="dis big" id="s17-b">${wd("Rank them by")} <span class="ac">${wd("how much else moves")}</span> ${wd("when they fall.")}</div>
<div class="dis top" id="s17-t">Rank them by <span class="ac">how much else moves</span> when they fall.</div>
${closeHtml("s17")}`;
  },
  motion: withMap(function (tl, S, T, k, seg, el, M) {
    const { $, $$, v } = M, w = (x, n) => k.word(seg, x, n);
    const pop = (els, at, dur = 0.35) => tl.fromTo(els, { opacity: 0 }, { opacity: 1, duration: dur, ease: "none" }, at);
    const off = (els, at, dur = 0.25) => tl.fromTo(els, { opacity: 1 }, { opacity: 0, duration: dur, ease: "none", immediateRender: false }, at);
    tl.fromTo($(".mapw"), { ...v.v }, { ...v.v, duration: 0.01 }, S);
    pop([$("#s17-sheet"), $(".fly")], S, 0.35);
    pop($("#s17-when"), S + 0.1);
    // the question again
    const said = ["which", "unsolved", "problem", "would", "change", "mathematics", "the", "most?"].map((x) => w(x));
    $$("#s17-q .wd").forEach((s, i) => k.rise(s, i ? said[i] - 0.25 : S + 0.15, { y: 18, dur: 0.4 }));
    // every dot leaves the map and takes its place in a bar
    const a = w("Today,") - 0.35, c = $$(".fly circle.w, .fly circle.g"), m = $$(".gm");
    off($("#s17-sheet"), a, 0.8);
    tl.fromTo(c, { x: (i, t) => +t.dataset.x, y: (i, t) => +t.dataset.y }, { x: 0, y: 0, duration: 1.05, ease: "power2.inOut", stagger: 0.5 / c.length }, a);
    tl.fromTo(m, { x: (i, t) => +t.dataset.x, y: (i, t) => +t.dataset.y, scale: 1.25, transformOrigin: "50% 50%" }, { x: 0, y: 0, scale: 1, duration: 1.05, ease: "power2.inOut", stagger: 0.04 }, a);
    const rows = $$(".rw");
    k.rise(rows, a + 0.85, { y: 10, dur: 0.4, stagger: 0.05 });
    pop($$("#s17-h1, #s17-h2"), a + 0.8);
    pop($$("#s17-h3, #s17-h4"), a + 1.25);
    // the first of the open ones
    k.draw([$("#s17-box")], w("P") - 0.1, 0.6, 0);
    k.rise($("#s17-a0"), w("this") - 0.1, { y: 14, dur: 0.4 });
    k.rise($("#s17-a1"), w("P") - 0.25, { y: 18, dur: 0.4 });
    off($("#s17-a"), w("Don't") - 0.2, 0.2);
    // not by fame, not by use
    k.rise($$("#s17-n1, #s17-n2"), w("Don't"), { y: 18, dur: 0.4, stagger: 0.08 });
    k.strike($("#s17-n1 em"), w("fame,") + 0.1, 0.35);
    k.strike($("#s17-n2 em"), w("use.") + 0.1, 0.35);
    // by what moves
    off($("#s17-n"), w("Rank", 1) - 0.2, 0.2);
    const t = [w("Rank", 1), w("them", 1), w("by", 3), w("how"), w("much"), w("else"), w("moves"), w("when"), w("they"), w("fall.")];
    $$("#s17-b .wd").forEach((s, i) => k.rise(s, t[i] - 0.1, { y: 18, dur: 0.4 }));
    const cols = $$(".cl"), mv = w("moves") - 0.05;
    cols.forEach((g) => {
      const at = mv + +g.dataset.c * 0.009;
      tl.fromTo(g, { y: 0 }, { y: -7, duration: 0.16, ease: "power2.out", immediateRender: false }, at);
      tl.fromTo(g, { y: -7 }, { y: 0, duration: 0.34, ease: "power2.inOut", immediateRender: false }, at + 0.16);
    });
    const end = seg.voStart + seg.vo.duration;
    // the answer takes the question's place, and the shared row lands under the ranking
    const sw = end + 1.1;
    tl.fromTo($("#s17-b"), { opacity: 1, y: 0 }, { opacity: 0, y: -46, duration: 0.3, ease: "power2.in", immediateRender: false }, sw);
    off($("#s17-q"), sw, 0.25);
    k.rise($("#s17-t"), sw + 0.2, { y: 24, dur: 0.4 });
    k.rise($("#s17-more"), sw + 0.3, { y: 16, dur: 0.6 });
    k.rise($("#s17-url"), sw + 0.5, { y: 16, dur: 0.6 });
    k.rise($("#s17-credit"), sw + 0.85, { y: 12, dur: 0.7 });
  }),
  sfx(ctx) {
    const a = ctx.word("Today,") - 0.3;
    return [{ name: "whoosh", at: a, vol: 0.12 }, ...Array.from({ length: 10 }, (_, i) => ({ name: "tick", at: a + 0.6 + i * 0.1, vol: 0.05 })), { name: "seal", at: ctx.word("P"), vol: 0.2 }, { name: "pencil", at: ctx.word("fame,"), vol: 0.12 }, { name: "pencil", at: ctx.word("use."), vol: 0.12 }, { name: "bell", at: ctx.word("fall."), vol: 0.14 }];
  },
};

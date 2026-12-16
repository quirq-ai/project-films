// 15 · Twelve fetched, one opened (FIG. 11, night). "Price" taken at its word: a bill. Every page that the
// browser fetches early prints one line on it, with the bytes the lab measured. Then one page is opened.
// Under the pages two bars on one scale: the list page itself, and all that was asked for early.

import { strip, stripCss, SKY, page, skyCss, withKit } from "./_parts.mjs";

// lab/out.txt, part 3: the bytes on the wire for each page, and for the four small questions about their shape
const BYTES = { bootes: 2141, cassiopeia: 2023, crux: 1986, cygnus: 2071, gemini: 2205, leo: 2160, lyra: 2041, orion: 2121, pegasus: 2095, scorpius: 2277, taurus: 2111, "ursa-major": 2107 };
const SHAPES = 629 + 633 + 628 + 629, LIST_PAGE = 7240;
const ROWS = SKY.map((c) => BYTES[c.slug]);
const SUM = ROWS.reduce((a, b) => a + b, 0) + SHAPES; // 27,857
const n = (v) => v.toLocaleString("en-US");

const G = { x: 126, y: 208, w: 118, dx: 134.4, dy: 170 };
const H = Math.round(G.w * 1.28);
const place = (i) => [G.x + (i % 6) * G.dx, G.y + Math.floor(i / 6) * G.dy];
const OR = SKY.findIndex((c) => c.slug === "orion");
const BAR = { x: 126, w: 790, a: 604, b: 702, h: 46 }, PX = BAR.w / SUM;
const R = { x: 1010, y: 200, w: 452, head: 62, row: 33.5 };
const RH = R.head + 13 * R.row + 78;
const BIG = { x: 1540, y: 262, w: 250 };
const edge = (() => { let d = `M0 0H${R.w}V${RH}`; for (let x = R.w, i = 0; x > 0; x -= R.w / 22, i++) d += `L${(x - R.w / 44).toFixed(1)} ${RH + 12}L${(x - R.w / 22).toFixed(1)} ${RH}`; return d + "Z"; })();

export default {
  id: "15",
  css: `${stripCss("#s15")}${skyCss("#s15")}
#s15 .ep { position: absolute; width: ${G.w}px; height: ${H}px; border: 2px dashed var(--con); border-radius: 8px; display: flex; align-items: center; justify-content: center; font: 500 20px/1 var(--serif); color: var(--ink2); white-space: nowrap; }
#s15 .ep i { position: absolute; inset: -5px; border: 4px solid var(--link); border-radius: 12px; }
#s15 .bill { position: absolute; left: ${R.x}px; top: ${R.y}px; width: ${R.w}px; height: ${RH + 14}px; }
#s15 .bill > svg { position: absolute; inset: 0; width: ${R.w}px; height: ${RH + 14}px; overflow: visible; fill: var(--surface); stroke: var(--ink); stroke-width: 2.4; stroke-linejoin: round; }
#s15 .bill .h { position: absolute; left: 28px; right: 28px; top: 0; height: ${R.head - 8}px; border-bottom: 2px solid var(--ink); display: flex; align-items: center; justify-content: space-between; font: 600 19px/1 "JetBrains Mono", monospace; letter-spacing: 2.4px; color: var(--ink); white-space: nowrap; }
#s15 .bill .r { position: absolute; left: 28px; right: 28px; height: ${R.row}px; display: flex; align-items: center; justify-content: space-between; font: 500 22px/1 "JetBrains Mono", monospace; letter-spacing: -0.2px; color: var(--ink); white-space: nowrap; }
#s15 .bill .t { position: absolute; left: 28px; right: 28px; top: ${R.head + 13 * R.row + 8}px; height: 62px; border-top: 2px solid var(--ink); display: flex; align-items: center; justify-content: space-between; font: 600 22px/1 "JetBrains Mono", monospace; letter-spacing: 2px; color: var(--ink); white-space: nowrap; }
#s15 .bill .t b { font: var(--display-w) 62px/1 var(--display); letter-spacing: 0; color: var(--link); }
#s15 .bill .o { position: absolute; left: 16px; right: 16px; height: ${R.row + 2}px; border: 3px solid var(--link); border-radius: 9px; }
#s15 .bl { position: absolute; left: ${BAR.x}px; font: 500 19px/1 "JetBrains Mono", monospace; letter-spacing: 2px; color: var(--ink); white-space: nowrap; }
#s15 .bar { position: absolute; left: ${BAR.x}px; height: ${BAR.h}px; transform-origin: 0 50%; }
#s15 .bar i { position: absolute; top: 0; bottom: 0; background: color-mix(in oklab, var(--ink) 62%, var(--bg)); border-right: 2px solid var(--bg); }
#s15 .bar i.o { background: var(--link); }
#s15 .one { position: absolute; left: ${BIG.x}px; width: ${BIG.w}px; top: ${BIG.y + Math.round(BIG.w * 1.28) + 26}px; text-align: center; font: italic var(--serif-w) 42px/1.1 var(--serif); color: var(--link); white-space: nowrap; }
#s15 .one.z { color: var(--ink2); }
#s15 .op { position: absolute; left: ${BIG.x}px; top: ${BIG.y}px; width: ${BIG.w}px; height: ${Math.round(BIG.w * 1.28)}px; border: 2px dashed var(--con); border-radius: 10px; }
`,
  html(ctx) {
    let at = 0;
    const seg = [...ROWS, SHAPES].map((b, i) => { const x = at * PX; at += b; return `<i id="s15-g${i}" class="${i === OR ? "o" : ""}" style="left:${x.toFixed(1)}px;width:${(b * PX).toFixed(1)}px"></i>`; }).join("");
    const [ox, oy] = place(OR);
    return `${ctx.fig(11, "LOCAL RUN · NEXT.JS 16.5.1 · BEFORE ANY CLICK")}
${SKY.map((c, i) => { const [x, y] = place(i); return `<div class="ep" id="s15-e${i}" style="left:${x.toFixed(1)}px;top:${y}px"><span>${c.name}</span><i id="s15-l${i}"></i></div>`; }).join("")}
${SKY.map((c, i) => { const [x, y] = place(i); return page(c.slug, { id: `s15-p${i}`, x, y, w: G.w, size: 18, mark: i === OR }); }).join("")}
<div class="bl" id="s15-ta" style="top:${BAR.a - 30}px">THE LIST PAGE ITSELF: ${n(LIST_PAGE)} BYTES</div><div class="bar" id="s15-ba" style="top:${BAR.a}px;width:${(LIST_PAGE * PX).toFixed(1)}px"><i style="left:0;width:100%"></i></div>
<div class="bl" id="s15-tb" style="top:${BAR.b - 30}px">ALL THAT WAS ASKED FOR EARLY: ${n(SUM)} BYTES</div><div class="bar" id="s15-bb" style="top:${BAR.b}px;width:${BAR.w}px">${seg}</div>
<div class="bill" id="s15-bill"><svg viewBox="0 0 ${R.w} ${RH + 14}"><path d="${edge}"/></svg>
<div class="h"><span>FETCHED EARLY</span><span>BYTES</span></div>
${SKY.map((c, i) => `<div class="r" id="s15-r${i}" style="top:${(R.head + i * R.row).toFixed(1)}px"><span>/stars/${c.slug}</span><span>${n(ROWS[i])}</span></div>`).join("")}
<div class="r" id="s15-r12" style="top:${(R.head + 12 * R.row).toFixed(1)}px"><span>4 small questions first</span><span>${n(SHAPES)}</span></div>
<div class="t" id="s15-t"><span>IN ALL</span><b id="s15-n">0</b></div><div class="o" id="s15-o" style="top:${(R.head + OR * R.row - 1).toFixed(1)}px"></div></div>
<div class="op" id="s15-op"></div>
${page("orion", { id: "s15-big", x: BIG.x, y: BIG.y, w: BIG.w, size: 34, mark: true, attr: `data-x="${(ox + G.w / 2 - BIG.x - BIG.w / 2).toFixed(1)}" data-y="${(oy + H / 2 - BIG.y - (BIG.w * 1.28) / 2).toFixed(1)}" data-s="${(G.w / BIG.w).toFixed(4)}"` })}
<div class="one z" id="s15-zero">opened: none yet</div><div class="one" id="s15-one">opened: one</div>
<div id="s15-d" data-sum='${JSON.stringify([...ROWS, SHAPES])}' data-i="${OR}"></div>
${strip("s15", { left: ["ask", "find", "make", "send"], right: ["show"], small: true })}`;
  },
  motion: withKit("s15", function (tl, S, T, k, seg, el, h) {
    const { $, $$, id, w } = h;
    const parts = JSON.parse(id("d").dataset.sum), OR = +id("d").dataset.i;
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.1);
    $$(".ep").forEach((e, i) => tl.fromTo(e, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" }, S + 0.05 + i * 0.045));
    $$(".ep i").forEach((e) => h.off(e, S, 0.01, 0));
    k.rise([id("ta"), id("tb")], S + 0.5, { y: 8, dur: 0.4 });
    tl.fromTo(id("ba"), { scaleX: 0 }, { scaleX: 1, duration: 0.6, ease: "power3.inOut" }, S + 0.6);
    h.on(id("op"), S + 0.5, 0.4);
    k.rise(id("zero"), S + 0.7, { y: 8, dur: 0.4 });
    // the bill comes out
    tl.fromTo(id("bill"), { clipPath: "inset(-4px -4px 100% -4px)" }, { clipPath: "inset(-4px -4px -20px -4px)", duration: 0.9, ease: "power2.inOut" }, w("early") + 0.1);
    h.off(id("o"), S, 0.01, 0);
    // twelve links came into view
    const li = w("links");
    $$(".ep i").forEach((e, i) => h.on(e, w("Twelve") - 0.05 + i * 0.09, 0.1));
    // the browser fetched twelve pages: each prints its line
    const f = w("fetched") - 0.2, st = 0.092, N = id("n"), o = { v: 0 };
    let sum = 0;
    for (let i = 0; i < 13; i++) {
      const t = f + i * st, row = id("r" + i), a = sum;
      sum += parts[i];
      if (i < 12) {
        k.pop(id("p" + i), t, { from: 0.7, dur: 0.3 });
        h.off(id("l" + i), t + 0.05, 0.1);
        h.off(id("e" + i).querySelector("span"), t, 0.05);
      }
      tl.fromTo(row, { opacity: 0, x: -10 }, { opacity: 1, x: 0, duration: 0.14, ease: "none" }, t + 0.04);
      tl.fromTo(id("g" + i), { opacity: 0 }, { opacity: 1, duration: 0.08, ease: "none" }, t + 0.04);
      tl.fromTo(o, { v: a }, { v: sum, duration: st, ease: "none", immediateRender: i === 0, onUpdate: () => (N.textContent = Math.round(o.v).toLocaleString("en-US")) }, t + 0.04);
    }
    // you opened one
    const op = w("opened") - 0.15, big = id("big"), d = big.dataset;
    for (let i = 0; i < 12; i++) if (i !== OR) { h.dim(id("p" + i), op, 1, 0.34, 0.4); h.dim(id("r" + i), op, 1, 0.66, 0.4); }
    h.dim(id("r12"), op, 1, 0.66, 0.4);
    h.on(id("o"), op, 0.15);
    h.on(big, op, 0.03);
    tl.fromTo(big, { x: +d.x, y: +d.y, scale: +d.s }, { x: 0, y: 0, scale: 1, duration: 0.6, ease: "power3.inOut" }, op);
    h.off(id("op"), op + 0.5, 0.1);
    h.light("show", op, 2.4);
    h.off(id("zero"), op, 0.15);
    k.rise(id("one"), w("one") - 0.05, { y: 10, dur: 0.4 });
  }),
  sfx(ctx) {
    const f = ctx.word("fetched") - 0.2;
    return [{ name: "pencil", at: ctx.seg.start + 0.1, vol: 0.14 }, { name: "page", at: ctx.word("early") + 0.2, vol: 0.2 }, { name: "keys", at: f, vol: 0.24 }, { name: "keys", at: f + 0.7, vol: 0.2 }, { name: "page", at: ctx.word("opened"), vol: 0.24 }];
  },
};

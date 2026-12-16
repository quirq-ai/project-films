// 05  A table that never asks how you got here.  Each page opens in turn and its clicks fill its
// row. How the reader arrived (the ghost of the ribbon) is asked for and struck out; the open page
// is the row, and gets its name: the state.
import { CATS, DATA, GHOST, MID, TB, band, cellX, kitCss, mapPages, nowOn, ribbon, rowY, table, tableLabel, tableRules, way } from "./_kit.mjs";

const T = { ...TB }, V = DATA.ahead["1"].table;
const pairs = CATS.flatMap((a, r) => CATS.map((b, c) => [r, c, a, b])).filter(([r, c]) => r !== c);

export default {
  id: "05",
  css: `${kitCss("#s05")}
#s05-box { position: absolute; left: ${T.x - 12}px; top: ${T.y - 1}px; width: 812px; height: ${5 * T.rh + 2}px; }
#s05-hit { position: absolute; left: ${T.x - 5}px; top: ${T.y + 6}px; width: 798px; height: ${T.rh - 13}px; border: 3.4px solid var(--link); border-radius: 12px; box-shadow: 0 0 0 5px color-mix(in oklab, var(--link) 15%, transparent); }
#s05-how { left: 328px; top: 238px; font-size: 27px; line-height: 1.16; white-space: normal; width: 110px; }
#s05 .st { position: absolute; left: 323px; width: 106px; height: 3px; background: var(--ink); transform-origin: 0 50%; }
#s05-state { left: 124px; top: 668px; font-size: 104px; color: var(--link); }
#s05-sub { left: 130px; top: 778px; font-size: 30px; }
`,
  html: (ctx) => `${ctx.fig(2, "NOVEMBER 2026, THESE FIVE PAGES ONLY")}
<svg class="ov"><g id="s05-ghost">${ribbon({ id: "s05-r", d: GHOST, W: 22 })}</g>${pairs.map(([r, c, a, b]) => band({ id: `s05-way-${r}-${c}`, k: b, d: way(a, b), w: Math.max(4, DATA.clicks[r][c] * 0.052) })).join("")}${tableRules(T)}<rect id="s05-fr" class="dr" pathLength="100" x="${T.x - 12}" y="${T.y - 1}" width="812" height="${5 * T.rh + 2}" rx="6" stroke="var(--ink)" stroke-width="2.4"/></svg>
${mapPages("s05")}${CATS.map((k) => `<div id="s05-o-${k}" class="ab">${nowOn(`s05-${k}`, k)}</div>`).join("")}
${tableLabel("s05-tl", T)}${table("s05", T, { values: V })}<div id="s05-hit"></div>
<div class="it" id="s05-how">how they got here</div><i class="st" style="top:254px"></i><i class="st" style="top:285px;width:90px"></i>
<div class="dis" id="s05-state">the state</div><div class="it" id="s05-sub">where they are now</div>`,
  motion(tl, S, T, k, seg, el) {
    const w = (x, n) => k.word(seg, x, n), $ = (q) => el.querySelector(q), $$ = (q) => [...el.querySelectorAll(q)];
    const PX = 1.75, FULL = 60, CATS = ["tiger", "lion", "leopard", "jaguar", "cheetah"];
    const to = (els, at, from, t, d = 0.3) => tl.fromTo(els, { opacity: from }, { opacity: t, duration: d, ease: "none", immediateRender: false }, at);
    tl.set($("#s05-r-m"), { strokeDashoffset: 0 }, S);
    // as the last frame left it: the tiger's row, and its four bands
    const bands = (r) => [0, 1, 2, 3, 4].filter((c) => c !== r).map((c) => $(`#s05-way-${r}-${c}`));
    tl.set(bands(0).flatMap((g) => [...g.querySelectorAll(".dr")]), { strokeDashoffset: 0 }, S);
    tl.set($$(".bd"), { opacity: 1 }, S);
    // four more pages, one after the other at an even pace, from "same" to "pages"
    const first = w("same") - 0.17, step = (w("pages") - 0.03 - first) / 3, open = [S, first, first + step, first + 2 * step, first + 3 * step];
    const end = w("and") + 0.5;
    [1, 2, 3, 4].forEach((r) => k.counter(open[r] + 0.15, "ROWS", r + 1, 0.01)); // as each row comes in
    for (let r = 0; r < 5; r++) {
      const at = open[r], off = r < 4 ? open[r + 1] : end;
      if (r) {
        bands(r).forEach((g, i) => {
          tl.fromTo([...g.querySelectorAll(".dr")], { strokeDashoffset: 101 }, { strokeDashoffset: 0, duration: 0.36, ease: "power2.out" }, at + i * 0.02);
          tl.fromTo(g.querySelector(".tp"), { opacity: 0 }, { opacity: 1, duration: 0.12, ease: "none" }, at + 0.26);
        });
        tl.fromTo($("#s05-rh-" + r), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.35, ease: "power3.out" }, at);
        for (let c = 0; c < 5; c++) {
          const bar = $(`#s05-b-${r}-${c}`), num = $(`#s05-n-${r}-${c}`), x1 = Number(num.style.transform.match(/-?[\d.]+/)[0]);
          tl.fromTo(bar, { x: -FULL * PX }, { x: x1 - FULL * PX, duration: 0.6, ease: "power3.out" }, at + 0.08 + c * 0.04);
          tl.fromTo(num, { x: 0, opacity: 0 }, { x: x1, opacity: 1, duration: 0.6, ease: "power3.out" }, at + 0.08 + c * 0.04);
        }
      }
      bands(r).forEach((g) => to(g, off, 1, 0.1, 0.4));
      // now moves from page to page
      const o = $("#s05-o-" + CATS[r]);
      if (r) tl.fromTo(o, { opacity: 0 }, { opacity: 1, duration: 0.1, ease: "none" }, at);
      if (r) tl.fromTo(o, { opacity: 1 }, { opacity: 0, duration: 0.1, ease: "none", immediateRender: false }, off);
      else { to(o, off, 1, 0, 0.1); to(o, end, 0, 1, 0.3); }
    }
    // a table, one row for each
    k.draw([$("#s05-fr")], w("table") - 0.25, 0.8, 0);
    [0, 1, 2, 3, 4].forEach((r) => tl.fromTo($("#s05-rh-" + r), { scale: 1 }, { scale: 1.14, duration: 0.16, ease: "power2.out", yoyo: true, repeat: 1, immediateRender: false }, w("one") + r * 0.17));
    // it never asks how they arrived
    const h = w("how") - 0.15, x = w("arrived");
    tl.fromTo($("#s05-ghost"), { opacity: 0.15 }, { opacity: 0.36, duration: 0.5, ease: "power1.inOut" }, h);
    k.rise($("#s05-how"), h + 0.1, { y: 10, dur: 0.4 });
    tl.fromTo($$(".st"), { scaleX: 0 }, { scaleX: 1, duration: 0.28, ease: "power3.inOut", stagger: 0.14 }, x + 0.1);
    tl.fromTo($("#s05-ghost"), { opacity: 0.36 }, { opacity: 0.15, duration: 0.7, ease: "power1.inOut", immediateRender: false }, x + 0.45);
    to($$("#s05-how, .st"), x + 1.1, 1, 0.34, 0.6);
    // only where they are now
    const n = w("where") - 0.1;
    tl.fromTo($("#s05-hit"), { opacity: 0, scale: 1.03 }, { opacity: 1, scale: 1, duration: 0.45, ease: "power3.out" }, n);
    tl.fromTo($("#s05-tiger-now"), { scale: 1 }, { scale: 1.07, duration: 0.25, ease: "power2.out", yoyo: true, repeat: 1 }, n);
    k.rise($("#s05-sub"), w("where"), { y: 10, dur: 0.4 });
    k.pulseMeter(w("now"), 2.0);
    k.rise($("#s05-state"), w("state") - 0.12, { y: 20, dur: 0.5 });
  },
  sfx: (ctx) => [
    { name: "page", at: ctx.word("same"), vol: 0.2 },
    { name: "page", at: ctx.word("five") - 0.1, vol: 0.16 },
    { name: "pencil", at: ctx.word("table") - 0.2, vol: 0.18 },
    { name: "seal", at: ctx.word("state"), vol: 0.24 },
  ],
};
